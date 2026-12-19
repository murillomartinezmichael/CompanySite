import {readJson} from '../shared/safe-json';

type Environment = {
  REFRESH_ORIGIN?: {fetch(request:Request):Promise<Response>};
  REFRESH_PILOT_TOKEN?: string;
  OPERATIONS_REFRESH_REQUEST_ID?: string;
  REFRESH_RECEIPTS?: Pick<KVNamespace,'get'|'put'>;
};

const terminalStates = new Set(['VERIFIED', 'PUBLISHED_VERIFIED', 'FAILED']);

// Private service binding only. Provision a credential for the refresh-only listener.
export default {
  async fetch(request:Request,env:Environment):Promise<Response> {
    const url=new URL(request.url);
    const match=/^\/refresh\/([0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})$/.exec(url.pathname);
    if(url.origin!=='https://operations-refresh.internal' || !match || url.search) return new Response(null,{status:404});
    if(!['GET','POST'].includes(request.method)) return new Response(null,{status:405});
    if(request.body!==null) return new Response(null,{status:400});
    if(request.method==='POST' && match[1]!==env.OPERATIONS_REFRESH_REQUEST_ID) return new Response(null,{status:403});
    try {
      const key='run/'+match[1];
      const isLookup=request.method==='GET';
      if(isLookup && env.REFRESH_RECEIPTS){
        const saved=await env.REFRESH_RECEIPTS.get(key);
        if(saved!==null){
          if(!terminalStates.has(saved)) throw new Error();
          return Response.json({id:match[1],state:saved},{headers:{'Cache-Control':'no-store'}});
        }
      }
      if(!env.REFRESH_ORIGIN || !env.REFRESH_PILOT_TOKEN) return new Response(null,{status:503});
      const response=await env.REFRESH_ORIGIN.fetch(new Request('http://refresh-pilot.internal'+url.pathname,{
        method:request.method,redirect:'manual',signal:AbortSignal.timeout(8000),
        headers:{Authorization:'Bearer '+env.REFRESH_PILOT_TOKEN}
      }));
      const expected=request.method==='POST'?202:200;
      if(response.status!==expected) throw new Error();
      const receipt=await readJson(response,4096) as {id?:string;state?:string};
      if(receipt.id!==match[1] || !['ACCEPTED','RUNNING','VERIFIED','PUBLISHED_VERIFIED','FAILED'].includes(receipt.state??'')) throw new Error();
      if(isLookup && receipt.state && terminalStates.has(receipt.state) && env.REFRESH_RECEIPTS){
        await env.REFRESH_RECEIPTS.put(key,receipt.state);
      }
      return Response.json({id:receipt.id,state:receipt.state},{status:expected,headers:{'Cache-Control':'no-store'}});
    } catch {return new Response(null,{status:503});}
  }
};
