import {expect,it} from 'vitest';
import {onRequest} from '../../functions/workspace/operations/fleet/[[view]]';
it('reattaches duplicate submissions and reads the same receipt on reload',async()=>{
  const origin='https://m3mm.net';
  const id='3ea13dd8-a219-4230-a090-6b0d80805c54';
  const path='/workspace/operations/fleet/refresh?run='+id;
  const calls:string[]=[];
  const env={OWNER_SUBJECT:'owner',OWNER_AUTH_ISSUER:'issuer',OWNER_AUTH_AUDIENCE:'operations',
    OWNER_AUTH:{fetch:async()=>Response.json({authenticated:true,subject:'owner',issuer:'issuer',audience:'operations',expiresAt:new Date(Date.now()+60000).toISOString()})},
    OPERATIONS_REFRESH_REQUEST_ID:id, OPERATIONS_REFRESH_SUBMIT:'true', OPERATIONS_REFRESH:{fetch:async(req:Request)=>{
      expect(req.headers.has('cookie')).toBe(false);
      expect(new URL(req.url).pathname).toBe('/refresh/'+id);
      calls.push(req.method);
      return Response.json({id,state:'VERIFIED'});
    }}};
  const call=(method:string,headers:Record<string,string>)=>onRequest({request:new Request(origin+path,{method,headers}),env} as never);
  const owner={Cookie:'session=fixture',Origin:origin};
  expect((await call('POST',{})).status).toBe(401);
  expect((await call('POST',{...owner,Origin:'https://elsewhere.example'})).status).toBe(403);
  for(const response of await Promise.all([call('POST',owner),call('POST',owner)])){
    expect(response.status).toBe(303);expect(response.headers.get('location')).toBe(path);
  }
  for(let reload=0;reload<2;reload++) expect(await (await call('GET',owner)).text()).toContain('Snapshot validation passed');
  env.OPERATIONS_REFRESH_REQUEST_ID='c100f85e-303e-4251-85ce-0abb54c5f6d0';
  expect((await call('POST',owner)).status).toBe(403);
  env.OPERATIONS_REFRESH_SUBMIT='false';
  env.OPERATIONS_REFRESH_REQUEST_ID=id;
  const dashboardEnv={...env,FLEET_SNAPSHOT:{get:async()=>({projects:[],jobs:[]})}};
  for(const view of ['', '/automations']){
    const request=new Request(origin+'/workspace/operations/fleet'+view,{headers:owner});
    const dashboard=await onRequest({request,env:dashboardEnv} as never);
    expect(dashboard.status).toBe(200);
    const html=await dashboard.text();
    expect(html).toContain('href="'+path+'">Check snapshot run');
    expect(html).not.toContain('action="'+path+'"');
  }
  expect((await call('POST',owner)).status).toBe(403);
  expect(await (await call('GET',owner)).text()).toContain('Snapshot validation passed');
  expect(calls).toEqual(['POST','POST','GET','GET','GET']);
});

it('resolves a lost acknowledgement using only GET and displays a confirmed failure',async()=>{
  const id='b104a0bb-66c4-4d78-ae65-abe0994f6905';
  const origin='https://m3mm.net';
  const path='/workspace/operations/fleet/refresh?run='+id;
  const methods:string[]=[];
  const env={OWNER_SUBJECT:'owner',OWNER_AUTH_ISSUER:'issuer',OWNER_AUTH_AUDIENCE:'ops',
    OWNER_AUTH:{fetch:async()=>Response.json({subject:'owner',authenticated:true,issuer:'issuer',audience:'ops',expiresAt:'2099-01-01'})},
    OPERATIONS_REFRESH_REQUEST_ID:id, OPERATIONS_REFRESH_SUBMIT:'true', OPERATIONS_REFRESH:{fetch:async(req:Request)=>{
      methods.push(req.method);
      if(req.method==='POST') throw new Error('acknowledgement lost');
      if(methods.length===2) return new Response(null,{status:503});
      if(methods.length===3) return Response.json({id,state:'RUNNING'});
      return Response.json({id,state:'FAILED'});
    }}};
  const call=(method:string)=>onRequest({request:new Request(origin+path,{method,headers:{Origin:origin,Cookie:'session=fixture'}}),env} as never);
  const post=await call('POST');
  expect(post.status).toBe(303);
  expect(post.headers.get('location')).toBe(path);
  const unavailable=await call('GET');
  expect(unavailable.status).toBe(503);
  const waiting=await unavailable.text();
  expect(waiting).toContain('Run '+id);
  expect(waiting).toContain('href="'+path+'"');
  expect((await call('GET')).headers.get('Refresh')).toBe('5; url='+path);
  for(let i=0;i<2;i++){
    const failed=await call('GET');
    expect(failed.headers.has('Refresh')).toBe(false);
    expect(await failed.text()).toContain('Refresh failed');
  }
  expect(methods).toEqual(['POST','GET','GET','GET','GET']);
});

it('escapes unfamiliar schedule rules and displays only a recorded next run',async()=>{
  const row={name:'Pilot',schedule:'<img src=x>',status:'ACTIVE',scheduler:'fixture'};
  const env={OWNER_SUBJECT:'owner',OWNER_AUTH_ISSUER:'issuer',OWNER_AUTH_AUDIENCE:'ops',
    OWNER_AUTH:{fetch:async()=>Response.json({subject:'owner',authenticated:true,issuer:'issuer',audience:'ops',expiresAt:'2099-01-01'})},
    FLEET_SNAPSHOT:{get:async()=>({projects:[],jobs:[],automations:{items:[row,{...row,nextRun:'2026-11-07T01:23:00Z'}]}})}};
  const request=new Request('https://m3mm.net/workspace/operations/fleet/automations',{headers:{Cookie:'session=fixture'}});
  const html=await (await onRequest({request,env} as never)).text();
  expect(html).toContain('&lt;img src=x&gt;');
  expect(html).not.toContain('<img src=x>');
  expect(html).toContain('Next run</dt><dd>Not observed');
  expect(html).toContain('Next run</dt><dd>2026-11-07 01:23 UTC');
});

it('offers a failed refresh a retry only under a distinct open run grant',async()=>{
  const failedId='b104a0bb-66c4-4d78-ae65-abe0994f6905';
  const nextId='3ea13dd8-a219-4230-a090-6b0d80805c54';
  const origin='https://m3mm.net';
  const base='/workspace/operations/fleet/refresh?run=';
  const env={OWNER_SUBJECT:'owner',OWNER_AUTH_ISSUER:'issuer',OWNER_AUTH_AUDIENCE:'ops',
    OWNER_AUTH:{fetch:async()=>Response.json({subject:'owner',authenticated:true,issuer:'issuer',audience:'ops',expiresAt:'2099-01-01'})},
    OPERATIONS_REFRESH_REQUEST_ID:failedId,OPERATIONS_REFRESH_SUBMIT:'true',
    OPERATIONS_REFRESH:{fetch:async(req:Request)=>{
      expect(req.method).toBe('GET');
      return Response.json({id:failedId,state:'FAILED'});
    }}};
  const read=async()=> (await onRequest({request:new Request(origin+base+failedId,{headers:{Cookie:'session=fixture'}}),env} as never)).text();
  expect(await read()).not.toContain('<button>Retry refresh');
  env.OPERATIONS_REFRESH_REQUEST_ID=nextId;
  expect(await read()).toContain('action="'+base+nextId+'"><button>Retry refresh');
  env.OPERATIONS_REFRESH_SUBMIT='false';
  expect(await read()).not.toContain('<button>Retry refresh');
});

it('reads confirmed pause and resume state on reload and ignores stale forms',async()=>{
  const origin='https://m3mm.net';
  const path='/workspace/operations/fleet/hourly-schedule';
  let state='ACTIVE', revision=1, changes=0;
  const env={OWNER_SUBJECT:'owner',OWNER_AUTH_ISSUER:'issuer',OWNER_AUTH_AUDIENCE:'ops',
    OWNER_AUTH:{fetch:async()=>Response.json({subject:'owner',authenticated:true,issuer:'issuer',audience:'ops',expiresAt:'2099-01-01'})},
    HOURLY_SCHEDULER:{fetch:async(r:Request)=>{
      expect(r.url).toBe('https://scheduler.internal/refresh-private-m3mm-operations');
      if(r.method==='PUT'){
        if(r.headers.get('If-Match')!=='"'+revision+'"') return new Response(null,{status:412});
        state=(await r.json()).state;
        revision++; changes++;
      }
      return Response.json({state,revision:String(revision)});
    }}};
  const read=async()=> (await onRequest({request:new Request(origin+path,{headers:{Cookie:'session=fixture'}}),env} as never)).text();
  const submit=(query:string)=>onRequest({request:new Request(origin+path+query,{method:'POST',headers:{Origin:origin,Cookie:'session=fixture'}}),env} as never);
  expect(await read()).toContain('Schedule active');
  expect((await submit('?state=PAUSED&revision=1')).status).toBe(303);
  expect(await read()).toContain('Schedule paused');
  expect(await read()).toContain('Schedule paused');
  expect((await submit('?state=ACTIVE&revision=2')).status).toBe(303);
  await submit('?state=PAUSED&revision=1');
  expect(await read()).toContain('Schedule active');
  expect(changes).toBe(2);
  env.HOURLY_SCHEDULER.fetch=async()=>new Response(null,{status:202});
  const queued=await submit('?state=PAUSED&revision=3');
  expect(queued.status).toBe(503);
  expect(await queued.text()).toContain('Schedule change unconfirmed');
});
