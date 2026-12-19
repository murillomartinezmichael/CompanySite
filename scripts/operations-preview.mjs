// Local review only. Identity and snapshot bindings are injected in memory.
import http from 'node:http';
import { randomUUID, randomBytes, generateKeyPairSync, sign, createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import { createServer } from 'vite';

const site = fileURLToPath(new URL('../', import.meta.url));
export const base = '/workspace/operations/fleet';
export async function startPreview({refreshBinding,schedulerBinding,requestId=randomUUID()} = {}) {
  const snapshot = JSON.parse(execFileSync(process.env.FLEET_PYTHON || 'python',
    [path.resolve(site,'../scripts/operations_snapshot.py'),'--control-center'],{encoding:'utf8',maxBuffer:4*1024*1024}));
  const vite = await createServer({root:site,configFile:false,envFile:false,appType:'custom',
    server:{middlewareMode:true,hmr:false,watch:null},logLevel:'error'});
  const route=await vite.ssrLoadModule('/functions/workspace/operations/fleet/[[view]].ts');
  const middleware=await vite.ssrLoadModule('/functions/_middleware.ts');
  const verifier=(await vite.ssrLoadModule('/services/owner-auth/worker.ts')).default;
  const {publicKey,privateKey}=generateKeyPairSync('rsa',{modulusLength:2048});
  const encode=obj=>Buffer.from(JSON.stringify(obj)).toString('base64url');
  const iat=Math.floor(Date.now()/1000);
  const signingInput=encode({typ:'JWT',alg:'RS256',kid:'preview'})+'.'+encode({type:'app',sub:'local-review-owner',
    iss:'local-review',aud:['fleet-preview'],iat,exp:iat+3600});
  const session=signingInput+'.'+sign('RSA-SHA256',Buffer.from(signingInput),privateKey).toString('base64url');
  const tokenHash=createHash('sha256').update(session).digest('hex');
  const ticket=randomBytes(24).toString('hex');
  let claimed=false;
  const env={OWNER_SUBJECT:'local-review-owner',OWNER_AUTH_ISSUER:'local-review',OWNER_AUTH_AUDIENCE:'fleet-preview',
    OWNER_AUTH:{fetch:req=>verifier.fetch(req,{OWNER_AUTH_APPROVED:'true',OWNER_ISSUER:'local-review',
      OWNER_AUDIENCE:'fleet-preview',OWNER_SUBJECT:'local-review-owner',
      OWNER_KEYS:{fetch:async()=>Response.json({keys:[{...publicKey.export({format:'jwk'}),kid:'preview',alg:'RS256'}]})},
      OWNER_SESSION_STATUS:{fetch:async request=>{
        const identity=await request.json();
        return Response.json({active:identity.tokenHash===tokenHash&&identity.subject==='local-review-owner',
          subject:identity.subject,tokenHash:identity.tokenHash,checkedAt:new Date().toISOString()});
      }}})},
    HOURLY_SCHEDULER:schedulerBinding, OPERATIONS_REFRESH:refreshBinding, OPERATIONS_REFRESH_SUBMIT:'true', OPERATIONS_REFRESH_REQUEST_ID:requestId,
    FLEET_SNAPSHOT:{async get(key){return key==='current'?snapshot:null;}}};
  const server=http.createServer(async(req,res)=>{
    try {
      const origin='http://127.0.0.1:'+server.address().port;
      if(req.headers.host!==new URL(origin).host){res.writeHead(403).end();return;}
      const target=new URL(req.url,origin);
      if(target.origin!==origin){res.writeHead(403).end();return;}
      if(!claimed && req.method==='GET' && target.pathname==='/local-review/'+ticket){
        claimed=true;
        res.writeHead(303,{'location':base,'set-cookie':'CF_Authorization='+session+'; Path=/; Max-Age=3600; HttpOnly; SameSite=Strict',
          'cache-control':'no-store','referrer-policy':'no-referrer'}).end();return;
      }
      const assets={'/official-logo.png':'image/png','/fonts/inter-latin.woff2':'font/woff2','/fonts/space-grotesk-latin.woff2':'font/woff2'};
      if(Object.hasOwn(assets,target.pathname)){
        const bytes=await readFile(path.join(site,'public',target.pathname));
        res.writeHead(200,{'content-type':assets[target.pathname]}).end(bytes);return;
      }
      if(!(target.pathname===base||target.pathname.startsWith(base+'/'))){res.writeHead(404).end();return;}
      const request=new Request(target,{headers:req.headers,method:req.method});
      const result=await middleware.onRequest({request,env,next:()=>route.onRequest({request,env})});
      res.writeHead(result.status,Object.fromEntries(result.headers)).end(Buffer.from(await result.arrayBuffer()));
    }catch{res.writeHead(500,{'cache-control':'no-store'}).end('Local preview error');}
  });
  await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve);});
  const origin='http://127.0.0.1:'+server.address().port;
  return {origin,review:origin+'/local-review/'+ticket, count:snapshot.projects.length,
    refresh:snapshot.automations?.items.find(item=>item.id==='refresh-private-m3mm-operations'),
    close:async()=>{server.closeAllConnections();await new Promise(r=>server.close(r));await vite.close();}};
}
if(process.argv[1] && import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href){
  const preview=await startPreview();
  console.log('Open this one-use owner review URL on this computer:\n'+preview.review);
  process.once('SIGINT',async()=>{await preview.close();process.exit(0);});
}
