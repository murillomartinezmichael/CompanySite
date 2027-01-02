import {it,expect} from 'vitest';
import {randomUUID} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {resolve} from 'node:path';
import bridge from '../../services/operations-refresh/worker';
import {existsSync} from 'node:fs';
import {createServer as httpServer} from 'node:http';
import {pathToFileURL} from 'node:url';

it('reloads the confirmed publication by ID after the Windows listener closes',async()=>{
  const id=randomUUID();
  const saved=new Map<string,string>();
  const methods:string[]=[];
  const env={
    REFRESH_RECEIPTS:{
      get:async(key:string)=>saved.get(key)??null,
      put:async(key:string,value:string)=>{saved.set(key,value);}
    },
    REFRESH_PILOT_TOKEN:'fixture',
    REFRESH_ORIGIN:{fetch:async(request:Request)=>{
      methods.push(request.method);
      if(methods.length>2) throw new Error('listener closed');
      return Response.json({id,state:methods.length===1?'RUNNING':'PUBLISHED_VERIFIED'});
    }}
  };
  const lookup=(key:string)=>bridge.fetch(new Request('https://operations-refresh.internal/refresh/'+key),env as never);
  expect((await (await lookup(id)).json()).state).toBe('RUNNING');
  expect(saved.size).toBe(0);
  for(let i=0;i<3;i++){
    expect(await (await lookup(id)).json()).toEqual({id,state:'PUBLISHED_VERIFIED'});
  }
  expect(methods).toEqual(['GET','GET']);
  expect((await lookup(randomUUID())).status).toBe(503);
});

it('returns a publication receipt only for the requested run',async()=>{
  const id=randomUUID();
  let receipt={id,state:'PUBLISHED_VERIFIED'};
  const methods:string[]=[];
  const env={REFRESH_PILOT_TOKEN:'fixture',REFRESH_ORIGIN:{fetch:async(request:Request)=>{
    methods.push(request.method);
    return Response.json(receipt);
  }}};
  const lookup=()=>bridge.fetch(new Request('https://operations-refresh.internal/refresh/'+id),env);
  expect(await (await lookup()).json()).toEqual(receipt);
  receipt={id:randomUUID(),state:'PUBLISHED_VERIFIED'};
  expect((await lookup()).status).toBe(503);
  receipt={id,state:'UNKNOWN'};
  expect((await lookup()).status).toBe(503);
  expect(methods).toEqual(['GET','GET','GET']);
});

// The real integration needs the sibling checkout and fleet projection script.
const launchPad = resolve('../LaunchPad/server.js');
const hasFleet = existsSync(launchPad) && existsSync(resolve('../scripts/operations_snapshot_pilot.py'));
for (const target of ['loopback', 'fleet']) {
it.skipIf(target === 'fleet' && !hasFleet)(target+' refresh accepts a single job and replays the receipt',async()=>{
  const token=randomUUID(), id=randomUUID();
  const receipts=new Map<string,string>();
  let starts=0;
  async function listener() {
    if (target === 'loopback') {
      return httpServer((req,res)=>{
        if (req.headers.authorization !== 'Bearer '+token || req.url !== '/refresh/'+id) {
          res.writeHead(403).end(); return;
        }
        if (req.method === 'POST' && !receipts.has(id)) {
          starts++;
          receipts.set(id,'VERIFIED');
        }
        res.writeHead(req.method === 'POST' ? 202 : 200, {'Content-Type':'application/json'});
        res.end(JSON.stringify({id,state:receipts.get(id)}));
      });
    }
    const {createServer} = await import(/* @vite-ignore */ pathToFileURL(launchPad).href);
    return createServer({token,jobs:[],root:process.cwd(),controller:{},refreshPilot:{
    submit(key:string){
      if(!receipts.has(key)){
        starts++;
        execFileSync('python',['-B','scripts/operations_snapshot_pilot.py'],{cwd:resolve('..'),stdio:'ignore',timeout:90000});
        receipts.set(key,'VERIFIED');
      }
      return receipts.get(key);
    },
    receipt(key:string){return receipts.get(key);}
  }});
  }
  const server=await listener();
  await new Promise<void>(r=>server.listen(0,'127.0.0.1',r));
  try {
    const env={OPERATIONS_REFRESH_REQUEST_ID:id,REFRESH_PILOT_TOKEN:token,REFRESH_ORIGIN:{fetch:(req:Request)=>fetch(
      'http://127.0.0.1:'+server.address().port+new URL(req.url).pathname,
      {headers:req.headers,method:req.method,redirect:'manual'})}};
    const request=(method:string,path='/refresh/'+id)=>bridge.fetch(new Request('https://operations-refresh.internal'+path,{method}),env);
    expect((await request('POST','/api/run')).status).toBe(404);
    expect((await request('POST','/refresh/'+randomUUID())).status).toBe(403);
    expect(starts).toBe(0);
    expect((await Promise.all([request('POST'),request('POST')])).map(r=>r.status)).toEqual([202,202]);
    env.OPERATIONS_REFRESH_REQUEST_ID='';
    expect((await request('POST')).status).toBe(403);
    for(let reload=0;reload<2;reload++) expect(await (await request('GET')).json()).toEqual({id,state:'VERIFIED'});
    expect(starts).toBe(1);
  } finally {server.closeAllConnections();await new Promise<void>(r=>server.close(r));}
},100000);
}
