import {afterAll,beforeAll,describe,expect,it} from 'vitest';
import {build} from 'esbuild';
import {Miniflare,Response as LocalResponse,convertV4MiniflareOptions} from 'miniflare';
import fs from 'node:fs';
import path from 'node:path';
import {mediaObjectKey} from '../../services/private-media/worker';
import {previewImport} from '../../services/private-finance/validation';
import {toBase64} from '../../services/shared/safe-json';
import {makeFixture} from './fixtures.mjs';
import {operationsFixture} from './operations-fixture';

// The other suites call the handlers inside Node, whose fetch accepts options
// the Workers runtime rejects. This one runs the real bundles, wired through
// service bindings, in local workerd. Cloudflare's endpoints are stubbed; every
// key, identity and record is synthetic and nothing leaves the machine.
const compatibilityDate='2026-07-07'; // Recorded for the Pages project, with no flags.
const subject='11111111-1111-4111-8111-111111111111',account='1'.repeat(32),app='22222222-2222-4222-8222-222222222222';
const issuer='https://synthetic-owner.cloudflareaccess.com',audience='synthetic-app-audience',nonce='synthetic_nonce_001';
const encoder=new TextEncoder();
const base64url=(value:Uint8Array)=>toBase64(value).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
let mf:Miniflare;let token='';let redirectKeys=false;

async function bundle(contents:string):Promise<string>{
 const result=await build({stdin:{contents,resolveDir:process.cwd(),loader:'ts'},bundle:true,format:'esm',platform:'neutral',target:'es2022',write:false,logLevel:'silent'});
 return result.outputFiles[0].text;
}
const pagesEntry=`
import {onRequest as root} from './functions/_middleware';
import {onRequest as apiMiddleware} from './functions/api/_middleware';
import {onRequest as workspace} from './functions/api/workspace/[[path]]';
export default {fetch(incoming,env){
 // Miniflare itself refuses a non-local Origin header, so it travels under another name.
 const headers=new Headers(incoming.headers);const origin=headers.get('X-Test-Origin');headers.delete('X-Test-Origin');if(origin)headers.set('Origin',origin);
 const request=new Request(incoming,{headers});
 const pathname=new URL(request.url).pathname;const prefix='/api/workspace/';
 const page=async()=>new Response('workspace shell',{headers:{'Content-Type':'text/html'}});
 const api=()=>apiMiddleware({request,env,next:()=>workspace({request,env,params:{path:pathname.slice(prefix.length).split('/')}})});
 return root({request,env,next:pathname.startsWith(prefix)?api:page});
}};`;
const redirectingMedia=`export default {fetch(){return new Response(null,{status:302,headers:{Location:'https://elsewhere.invalid/'}});}};`;

beforeAll(async()=>{
 const pair=await crypto.subtle.generateKey({name:'RSASSA-PKCS1-v1_5',modulusLength:2048,publicExponent:new Uint8Array([1,0,1]),hash:'SHA-256'},true,['sign','verify']) as CryptoKeyPair;
 const jwk={...await crypto.subtle.exportKey('jwk',pair.publicKey),kid:'synthetic-key',use:'sig',alg:'RS256'};
 const now=Math.floor(Date.now()/1000);
 const unsigned=[{alg:'RS256',typ:'JWT',kid:'synthetic-key'},{sub:subject,iss:issuer,aud:[audience],type:'app',iat:now-10,nbf:now-10,exp:now+1800,identity_nonce:nonce}].map(part=>base64url(encoder.encode(JSON.stringify(part)))).join('.');
 token=unsigned+'.'+base64url(new Uint8Array(await crypto.subtle.sign('RSASSA-PKCS1-v1_5',pair.privateKey,encoder.encode(unsigned))));
 // Stands in for the Access certificate endpoint and the session API.
 const cloudflare=async(request:{url:string})=>{
  const url=new URL(request.url);
  if(url.href===issuer+'/cdn-cgi/access/certs')return redirectKeys?new LocalResponse(null,{status:302,headers:{Location:issuer+'/moved-keys'}}):LocalResponse.json({keys:[jwk]});
  if(url.href===issuer+'/moved-keys')return LocalResponse.json({keys:[jwk]});
  const sessions='/client/v4/accounts/'+account+'/access/users/'+subject+'/active_sessions';
  if(url.hostname==='api.cloudflare.com'&&url.pathname===sessions+'/'+nonce)return LocalResponse.json({success:true,result:{account_id:account,user_uuid:subject,isActive:true}});
  if(url.hostname==='api.cloudflare.com'&&url.pathname===sessions)return LocalResponse.json({success:true,result:[{metadata:{nonce,iat:now-10,expires:now+3600,apps:{synthetic:{uid:app}}}}]});
  return new LocalResponse('unexpected outbound request',{status:500});
 };
 const [pages,auth,access,store,media]=await Promise.all([pagesEntry,...['owner-auth','access-provider','private-finance','private-media'].map(name=>`export {default} from './services/${name}/worker';`)].map(bundle));
 const owner={OWNER_SUBJECT:subject,OWNER_AUTH_ISSUER:issuer,OWNER_AUTH_AUDIENCE:audience};
 const approvals={FINANCE_STORE_APPROVED:'true',FINANCE_IMPORT_APPROVED:'true',FINANCE_MEDIA_APPROVED:'true'};
 const worker=(name:string,script:string,rest:Record<string,unknown>={})=>({name,script,modules:true,compatibilityDate,...rest});
 const pagesWorker=(name:string,mediaService:string)=>worker(name,pages,{bindings:{...owner,...approvals},serviceBindings:{OWNER_AUTH:'auth',FINANCE_STORE:'store',FINANCE_MEDIA:mediaService}});
 mf=new Miniflare(convertV4MiniflareOptions({workers:[
  pagesWorker('pages','media'),pagesWorker('pages-redirecting-media','redirecting-media'),
  worker('auth',auth,{bindings:{OWNER_AUTH_APPROVED:'true',OWNER_ISSUER:issuer,OWNER_AUDIENCE:audience,OWNER_SUBJECT:subject},serviceBindings:{OWNER_KEYS:'access',OWNER_SESSION_STATUS:'access'}}),
  worker('access',access,{bindings:{OWNER_ACCESS_PROVIDER_APPROVED:'true',OWNER_ISSUER:issuer,OWNER_AUDIENCE:audience,OWNER_SUBJECT:subject,CLOUDFLARE_ACCOUNT_ID:account,CLOUDFLARE_ACCESS_APP_ID:app,CLOUDFLARE_ACCESS_READ_TOKEN:'synthetic-not-a-real-token'},outboundService:cloudflare}),
  worker('store',store,{bindings:{...owner,...approvals,FINANCE_ENCRYPTION_KEY:toBase64(crypto.getRandomValues(new Uint8Array(32)))},serviceBindings:{OWNER_AUTH:'auth'},d1Databases:{FINANCE_DB:'synthetic-runtime-db'}}),
  worker('media',media,{bindings:{...owner,...approvals},serviceBindings:{OWNER_AUTH:'auth',FINANCE_STORE:'store'},r2Buckets:{FINANCE_MEDIA_BUCKET:'synthetic-runtime-media'}}),
  worker('redirecting-media',redirectingMedia),
 ]} as any));
 const db=await mf.getD1Database('FINANCE_DB','store');
 const sql=fs.readFileSync(path.resolve('services/private-finance/migrations/0001_encrypted_store.sql'),'utf8');
 for(const statement of sql.match(/CREATE TABLE[\s\S]*?;|CREATE TRIGGER[\s\S]*?END;/g)!)await db.prepare(statement).run();
 const bucket=await mf.getR2Bucket('FINANCE_MEDIA_BUCKET','media');
 await bucket.put(await mediaObjectKey(subject,'synthetic-private-media'),'0123456789abcdef',{httpMetadata:{contentType:'video/mp4'}});
},60000);
afterAll(async()=>{await mf?.dispose();});

async function call(route:string,body?:unknown,worker='pages',headers:Record<string,string>={}){
 const target=await mf.getWorker(worker);
 return target.fetch('https://m3mm.net'+route,{redirect:'manual',method:body===undefined?'GET':'POST',headers:{Cookie:'CF_Authorization='+token,...(body===undefined?{}:{'X-Test-Origin':'https://m3mm.net','Content-Type':'application/json'}),...headers},body:body===undefined?undefined:JSON.stringify(body)});
}

describe('Private workspace in the Workers runtime',()=>{
 it('serves the workspace page to the verified owner',async()=>{
  const response=await call('/workspace/');
  expect([response.status,await response.text()]).toEqual([200,'workspace shell']);
 });
 it('still refuses a visitor without a session',async()=>{
  expect((await call('/workspace/',undefined,'pages',{Cookie:'unrelated=1'})).status).toBe(401);
 });
 it('imports and reads records through the encrypted store',async()=>{
  const state=makeFixture();state.mode='private';state.operations=operationsFixture();
  for(const item of [...state.accounts,...state.silver,...state.cds])for(const point of item.history)point.sourceType='user';
  const {digest}=await previewImport(state);
  const imported=await call('/api/workspace/import/commit',{state,digest,expectedRevision:0,confirmation:'IMPORT VERIFIED RECORDS'});
  expect([imported.status,await imported.json()]).toMatchObject([200,{confirmed:true,revision:1}]);
  const response=await call('/api/workspace/state');
  expect(response.status).toBe(200);
  expect((await response.json() as any).cds).toHaveLength(5);
 });
 it('serves registered private media',async()=>{
  const response=await call('/api/workspace/media/synthetic-private-media',undefined,'pages',{Range:'bytes=2-5'});
  expect([response.status,await response.text()]).toEqual([206,'2345']);
 });
 it('does not follow a redirect from the signing-key source',async()=>{
  redirectKeys=true;
  try{expect((await call('/workspace/')).status).toBe(503);}finally{redirectKeys=false;}
 });
 it('does not relay a redirect from the media service',async()=>{
  const response=await call('/api/workspace/media/synthetic-private-media',undefined,'pages-redirecting-media');
  expect(response.status).toBe(503);
  expect(response.headers.get('Location')).toBeNull();
 });
});
