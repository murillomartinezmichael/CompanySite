import {afterAll,beforeAll,describe,expect,it} from 'vitest';
import {Miniflare,convertV4MiniflareOptions} from 'miniflare';
import fs from 'node:fs';
import path from 'node:path';
import {onRequest as rootMiddleware} from '../../functions/_middleware';
import {API_SECURITY_HEADERS} from '../../functions/_lib/security-headers';
import {onRequest as pagesApi} from '../../functions/api/workspace/[[path]]';
import storeWorker,{type StoreEnvironment} from '../../services/private-finance/worker';
import type {PrivateDatabase} from '../../services/private-finance/repository';
import {applyObservation,previewImport} from '../../services/private-finance/validation';
import {toBase64} from '../../services/shared/safe-json';
import type {FinanceState} from '../../src/lib/finance/model';
import {makeActivity,makeFixture} from './fixtures.mjs';

// Pages facade and private store together, on a local D1. Synthetic records only.
const owner='synthetic-owner';let mf:Miniflare;let db:PrivateDatabase;let env:StoreEnvironment;
const privateState=():FinanceState=>{const state=makeFixture();state.mode='private';for(const item of [...state.accounts,...state.silver,...state.cds])for(const point of item.history)point.sourceType='user';return state;};

async function call(route:string,body?:unknown,key?:string){
 const request=new Request('https://m3mm.net/api/workspace/'+route,{method:body===undefined?'GET':'POST',headers:{Cookie:'synthetic=owner',...(body===undefined?{}:{Origin:'https://m3mm.net','Content-Type':'application/json'}),...(key?{'Idempotency-Key':key}:{})},body:body===undefined?undefined:JSON.stringify(body)});
 const response=await (pagesApi as any)({request,env:{...env,FINANCE_STORE:{fetch:(r:Request)=>storeWorker.fetch(r,env)}},params:{path:route.split('/')}}) as Response;
 return{status:response.status,body:await response.json() as any};
}
beforeAll(async()=>{
 mf=new Miniflare(convertV4MiniflareOptions({name:'synthetic-review-test',modules:true,script:'export default {fetch(){return new Response("synthetic")}}',compatibilityDate:'2026-08-27',d1Databases:{DB:'synthetic-review-db'}}));
 db=await mf.getD1Database('DB') as unknown as PrivateDatabase;
 const sql=fs.readFileSync(path.resolve('services/private-finance/migrations/0001_encrypted_store.sql'),'utf8');
 for(const statement of sql.match(/CREATE TABLE[\s\S]*?;|CREATE TRIGGER[\s\S]*?END;/g)!)await db.prepare(statement).run();
 env={OWNER_AUTH:{fetch:async()=>Response.json({authenticated:true,subject:owner,issuer:'synthetic-issuer',audience:'synthetic-audience',expiresAt:new Date(Date.now()+600000).toISOString()})},OWNER_SUBJECT:owner,OWNER_AUTH_ISSUER:'synthetic-issuer',OWNER_AUTH_AUDIENCE:'synthetic-audience',FINANCE_STORE_APPROVED:'true',FINANCE_IMPORT_APPROVED:'true',FINANCE_RESTORE_APPROVED:'true',FINANCE_DB:db,FINANCE_ENCRYPTION_KEY:toBase64(crypto.getRandomValues(new Uint8Array(32)))};
 const state=privateState();const {digest}=await previewImport(state);
 expect((await call('import/commit',{state,digest,expectedRevision:0,confirmation:'IMPORT VERIFIED RECORDS'})).status).toBe(200);
},30000);
afterAll(async()=>{await mf?.dispose();});

describe('Retrying a save whose response was lost',()=>{
 it('confirms a correction that was already recorded',async()=>{
  const correction=makeActivity({id:'retry-correction',requestId:'retry-correction-request',kind:'correction',correctionAction:'void',correctsId:'activity-owner',sourceRef:'Synthetic correction receipt'});
  expect((await call('activity',correction,correction.requestId)).status).toBe(201);
  expect(await call('activity',correction,correction.requestId)).toEqual({status:200,body:{ok:true,confirmed:true,recordId:'retry-correction',duplicate:true}});
 });
 it('still refuses a second, different correction of the same record',async()=>{
  const second=makeActivity({id:'second-correction',requestId:'second-correction-request',kind:'correction',correctionAction:'void',correctsId:'activity-owner',sourceRef:'Another synthetic receipt'});
  expect((await call('activity',second,second.requestId)).status).toBe(400);
 });
 it('confirms an imported row that carries no record ID',async()=>{
  const {id:_,...row}=makeActivity({requestId:'retry-without-id-request',sourceRef:'Synthetic row without an ID'});
  const first=await call('activity',row,row.requestId);expect(first.status).toBe(201);
  const retry=await call('activity',row,row.requestId);
  expect(retry).toMatchObject({status:200,body:{duplicate:true,recordId:first.body.recordId}});
 });
 it('accepts a row without a record ID whose request key is not a valid or free record ID',async()=>{
  for(const requestId of ['_leading-underscore','-leading-hyphen','activity-owner']){
   const {id:_,...row}=makeActivity({requestId,sourceRef:'Synthetic row keyed '+requestId});
   const first=await call('activity',row,requestId);expect([requestId,first.status]).toEqual([requestId,201]);
   expect(await call('activity',row,requestId)).toMatchObject({status:200,body:{duplicate:true,recordId:first.body.recordId}});
  }
 });
 it('refuses the same request key with different content',async()=>{
  const {id:_,...row}=makeActivity({requestId:'retry-without-id-request',sourceRef:'Different synthetic content'});
  expect((await call('activity',row,row.requestId)).status).toBe(409);
 });
});

describe('Current CD balance after late statements',()=>{
 const observe=(state:FinanceState,id:string,priceDate:string,observedAt:string,valueCents:number|null)=>applyObservation(state,{accountId:'cd-0',kind:'cd-balance',observation:{id,priceDate,observedAt,source:'Synthetic statement',sourceType:'user',userConfirmed:true,valueCents}}).state;
 it('keeps the newest-dated balance when two older statements arrive in date order',()=>{
  // The fixture balance is dated 2026-10-16.
  let state=privateState();const current=state.cds[0].balanceCents;
  state=observe(state,'late-one','2026-10-01','2026-10-20T10:00:00Z',100);
  state=observe(state,'late-two','2026-10-05','2026-10-20T11:00:00Z',200);
  expect(state.cds[0].balanceCents).toBe(current);
 });
 it('accepts a newer balance after an unavailable reading with a later date',()=>{
  let state=observe(privateState(),'gap','2026-10-22','2026-10-22T10:00:00Z',null);
  state=observe(state,'statement','2026-10-21','2026-10-23T10:00:00Z',22222);
  expect(state.cds[0].balanceCents).toBe(22222);
 });
});

describe('Restoring where the audit trail survived the state row',()=>{
 it('records the restore and keeps accepting writes',async()=>{
  const backup=(await call('backup')).body;
  const audit=()=>db.prepare('SELECT COUNT(*) AS count, MAX(revision) AS latest FROM finance_audit').first<any>();
  const before=await audit();
  await db.prepare('DELETE FROM finance_state').run();
  expect((await call('restore',{backup,confirmation:'RESTORE INTO EMPTY STORE'})).status).toBe(200);
  const restored=await db.prepare('SELECT event_type FROM finance_audit ORDER BY revision DESC LIMIT 1').first<any>();
  expect.soft(restored!.event_type).toBe('restore');
  expect.soft((await audit())!.count).toBe(before!.count+1);
  expect((await call('goal',{id:'school',targetCents:500,targetDate:null,savedCents:null},'goal-after-restore')).status).toBe(200);
 });
});

describe('Denied private responses',()=>{
 it.each(['/workspace/','/api/workspace/state'])('carry the site security headers on %s',async route=>{
  const response=await (rootMiddleware as any)({request:new Request('https://m3mm.net'+route),env,next:async()=>new Response('private')}) as Response;
  expect(response.status).toBe(401);
  for(const name of Object.keys(API_SECURITY_HEADERS))expect.soft(response.headers.get(name),name).not.toBeNull();
  expect(response.headers.get('Referrer-Policy')).toBe('no-referrer');
 });
});
