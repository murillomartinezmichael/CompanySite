import {afterAll,beforeAll,beforeEach,describe,expect,it} from 'vitest';
import fs from 'node:fs';import path from 'node:path';import os from 'node:os';import http from 'node:http';
import puppeteer,{type Browser,type Page} from 'puppeteer-core';
import {Miniflare,convertV4MiniflareOptions} from 'miniflare';
import {onRequest as pagesApi} from '../../functions/api/workspace/[[path]]';
import storeWorker,{type StoreEnvironment} from '../../services/private-finance/worker';
import {FinanceRepository,type PrivateDatabase} from '../../services/private-finance/repository';
import {toBase64} from '../../services/shared/safe-json';
import type {FinanceState} from '../../src/lib/finance/model';
import {operationsFixture} from './operations-fixture';
import {activityCsv} from '../../src/lib/finance/model';
import {makeActivity,makeFixture} from './fixtures.mjs';

// The built workspace in Chrome against the real Pages API and store on a local
// D1. Synthetic records only; each test starts from its own imported state.
const root=path.resolve('.'),base=path.join(root,'dist'),owner='synthetic-owner';
const files=fs.mkdtempSync(path.join(os.tmpdir(),'m3mm-workspace-ui-'));
let mf:Miniflare,db:PrivateDatabase,env:StoreEnvironment,server:http.Server,origin:string,browser:Browser,page:Page;
/** Network faults. 'drop' never reaches the store; 'lose-response' is stored but the reply is lost. */
let intercept:((route:string,method:string)=>'drop'|'lose-response'|'sign-in-page'|undefined)|undefined;
let posts:Array<{route:string;key:string|null;body:any}>=[];
const types:Record<string,string>={'.html':'text/html','.css':'text/css','.js':'text/javascript','.png':'image/png','.woff2':'font/woff2'};
const privateState=():FinanceState=>{const state=makeFixture();state.mode='private';for(const item of [...state.accounts,...state.silver,...state.cds])for(const point of item.history)point.sourceType='user';return state;};
const repository=()=>new FinanceRepository(db,owner,env.FINANCE_ENCRYPTION_KEY!);
const stored=async()=>(await repository().load())!.document.state;
async function seed(change:(state:FinanceState)=>void=()=>{}){
 const state=privateState();change(state);const repo=repository(),current=await repo.load();
 expect(await repo.commit({state,receipts:[],refreshRunIds:[],refreshRunDigests:[]},current?.revision??0,current?'activity':'initial-import')).toBe(true);
}
const open=async(view:string)=>{await page.goto(origin+'/workspace/'+(view?view+'/':''),{waitUntil:'networkidle0'});};
const text=(selector='#finance-app')=>page.$eval(selector,element=>(element as HTMLElement).innerText.replace(/\s+/g,' '));
const status=(form:string)=>page.waitForFunction(selector=>{const element=document.querySelector<HTMLElement>(selector+' [role=status]');const button=document.querySelector<HTMLButtonElement>(selector+' button[type=submit]');return element&&!element.hidden&&!button?.disabled?element.textContent:false;},{timeout:5000},form).then(handle=>handle.jsonValue() as Promise<string>);
async function fill(selector:string,values:Record<string,string|boolean>){await page.$eval(selector,(form,values)=>{for(const [name,value] of Object.entries(values)){const input=(form as HTMLFormElement).elements.namedItem(name) as HTMLInputElement;if(!input)throw new Error('Missing form field '+name);if(input.type==='checkbox')input.checked=Boolean(value);else input.value=String(value);input.dispatchEvent(new Event('input',{bubbles:true}));input.dispatchEvent(new Event('change',{bubbles:true}));}},values);}
/** Table rows under the section with this heading, as cell text. */
const rows=(heading:string)=>page.$$eval('#finance-app .ws-section',(sections,heading)=>{const section=sections.find(s=>s.querySelector('h2')?.textContent===heading);return[...section?.querySelectorAll('tbody tr')||[]].map(row=>[...row.children].map(cell=>cell.textContent||''));},heading);
const deposit={accountId:'fidelity',kind:'deposit',date:'2026-10-17',contributorId:'example-owner',amount:'25.50',fees:'0',cashDirection:'inflow',sourceRef:'Synthetic deposit receipt'};

beforeAll(async()=>{
 mf=new Miniflare(convertV4MiniflareOptions({name:'synthetic-ui-test',modules:true,script:'export default {fetch(){return new Response("synthetic")}}',compatibilityDate:'2026-08-27',d1Databases:{DB:'synthetic-ui-db'}}));
 db=await mf.getD1Database('DB') as unknown as PrivateDatabase;
 const sql=fs.readFileSync(path.join(root,'services/private-finance/migrations/0001_encrypted_store.sql'),'utf8');
 for(const statement of sql.match(/CREATE TABLE[\s\S]*?;|CREATE TRIGGER[\s\S]*?END;/g)!)await db.prepare(statement).run();
 env={OWNER_AUTH:{fetch:async()=>Response.json({authenticated:true,subject:owner,issuer:'synthetic-issuer',audience:'synthetic-audience',expiresAt:new Date(Date.now()+600000).toISOString()})},OWNER_SUBJECT:owner,OWNER_AUTH_ISSUER:'synthetic-issuer',OWNER_AUTH_AUDIENCE:'synthetic-audience',FINANCE_STORE_APPROVED:'true',FINANCE_IMPORT_APPROVED:'true',FINANCE_DB:db,FINANCE_ENCRYPTION_KEY:toBase64(crypto.getRandomValues(new Uint8Array(32)))};
 server=http.createServer(async(req,res)=>{
  // Chrome silently resends a request when a reused connection drops; a fresh one reports it.
  res.setHeader('Connection','close');const url=new URL(req.url!,origin);const chunks:Uint8Array[]=[];for await(const chunk of req)chunks.push(chunk);const body=Buffer.concat(chunks);
  if(url.pathname.startsWith('/api/workspace/')){
   const route=url.pathname.slice('/api/workspace/'.length);
   if(req.method==='POST')posts.push({route,key:String(req.headers['idempotency-key']||'')||null,body:JSON.parse(body.toString())});
   const fault=intercept?.(route,req.method!);
   if(fault==='drop'){req.socket.destroy();return;}
   if(fault==='sign-in-page'){res.writeHead(200,{'Content-Type':'text/html'});res.end('<!doctype html><title>Sign in</title>');return;}
   const headers=new Headers({Cookie:'synthetic=owner'});for(const name of ['origin','content-type','idempotency-key'])if(req.headers[name])headers.set(name,String(req.headers[name]));
   const response=await (pagesApi as any)({request:new Request(url,{method:req.method,headers,body:req.method==='POST'?body:undefined}),env:{...env,FINANCE_STORE:{fetch:(r:Request)=>storeWorker.fetch(r,env)}},params:{path:route.split('/')}}) as Response;
   const content=Buffer.from(await response.arrayBuffer());
   if(fault==='lose-response'){req.socket.destroy();return;}
   res.writeHead(response.status,Object.fromEntries(response.headers.entries()));res.end(content);return;
  }
  let target=path.join(base,decodeURIComponent(url.pathname));if(target.startsWith(base)&&fs.existsSync(target)&&fs.statSync(target).isDirectory())target=path.join(target,'index.html');
  if(!target.startsWith(base)||!fs.existsSync(target)){res.writeHead(404);res.end();return;}
  res.writeHead(200,{'Content-Type':types[path.extname(target)]||'application/octet-stream'});res.end(fs.readFileSync(target));
 });
 await new Promise<void>(resolve=>server.listen(0,'127.0.0.1',resolve));origin='http://127.0.0.1:'+(server.address() as any).port;
 const chrome=[process.env.CHROME_PATH,process.env.PUPPETEER_EXECUTABLE_PATH,'C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Google/Chrome/Application/chrome.exe','/usr/bin/google-chrome','/usr/bin/google-chrome-stable','/usr/bin/chromium','/usr/bin/chromium-browser','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].filter((value):value is string=>Boolean(value)).find(file=>fs.existsSync(file));
 if(!chrome)throw new Error('Chrome is required for the workspace UI tests. Configure CHROME_PATH or PUPPETEER_EXECUTABLE_PATH; do not skip this test.');
 browser=await puppeteer.launch({executablePath:chrome,headless:true,args:['--disable-background-networking','--disable-component-update','--disable-sync','--no-first-run']});
 page=await browser.newPage();await page.setViewport({width:1280,height:1000});
},30000);
beforeEach(async()=>{intercept=undefined;posts=[];await seed();});
afterAll(async()=>{await browser?.close();if(server)await new Promise<void>(resolve=>server.close(()=>resolve()));await mf?.dispose();fs.rmSync(files,{recursive:true,force:true});},15000);


describe('A recorded activity whose ledger reload fails',()=>{
 it('reports the save, says the list is old, and does not invite a second entry',async()=>{
  await open('activity');await fill('#activity-form',deposit);
  let sent=false;intercept=route=>{if(route==='activity')sent=true;return route==='state'&&sent?'drop':undefined;};
  await page.click('#activity-form button[type=submit]');const message=await status('#activity-form');
  expect((await stored()).activity).toHaveLength(3);
  expect(message).toContain('Activity recorded. Reference: ');expect(message).toContain('could not be refreshed');
 },15000);
 it('keeps the plain confirmation when the list is refreshed',async()=>{
  await open('activity');await fill('#activity-form',deposit);await page.click('#activity-form button[type=submit]');
  expect(await status('#activity-form')).not.toContain('could not be refreshed');
  expect(await text('#activity-ledger-table')).toContain('Synthetic deposit receipt');
 },15000);
});

describe('A save with no usable answer',()=>{
 it('calls a dropped activity unconfirmed, keeps the entry and retries it with the same key',async()=>{
  await open('activity');await fill('#activity-form',deposit);intercept=route=>route==='activity'?'lose-response':undefined;
  await page.click('#activity-form button[type=submit]');expect(await status('#activity-form')).toContain('Save was not confirmed');
  expect(await page.$eval('#activity-form [name=amount]',input=>(input as HTMLInputElement).value)).toBe('25.50');
  intercept=undefined;await page.click('#activity-form button[type=submit]');
  await page.waitForFunction(()=>document.querySelector('#activity-form [role=status]')?.textContent?.includes('Already recorded'),{timeout:5000});
  expect(new Set(posts.map(post=>post.key)).size).toBe(1);expect((await stored()).activity).toHaveLength(3);
 },15000);
 it('calls an activity answered by a sign-in page unconfirmed',async()=>{
  await open('activity');await fill('#activity-form',deposit);intercept=route=>route==='activity'?'sign-in-page':undefined;
  await page.click('#activity-form button[type=submit]');expect(await status('#activity-form')).toContain('Save was not confirmed');
 },15000);
 it('calls a dropped goal unconfirmed',async()=>{
  await open('budget-goals');await fill('#goal-form',{target:'100'});intercept=route=>route==='goal'?'drop':undefined;
  await page.click('#goal-form button[type=submit]');expect(await status('#goal-form')).toContain('Goal save was not confirmed');
 },15000);
 it('calls a dropped observation unconfirmed',async()=>{
  await open('activity');await page.$eval('#observation-form',form=>{form.closest('details')!.open=true;});
  await fill('#observation-form',{accountId:'cd-0',kind:'cd-balance',observedAt:'2026-10-20T12:00:00Z',priceDate:'2026-10-20',value:'211.25',source:'Synthetic statement',userConfirmed:true});
  intercept=route=>route==='observation'?'drop':undefined;
  await page.click('#observation-form button[type=submit]');expect(await status('#observation-form')).toContain('was not confirmed');
 },15000);
 it('calls a dropped operations import unconfirmed',async()=>{
  await open('operations');await page.$eval('#operations-preview-form',form=>{form.closest('details')!.open=true;});
  const file=path.join(files,'operations.json');fs.writeFileSync(file,JSON.stringify(operationsFixture()));
  await(await page.$('#operations-source-file'))!.uploadFile(file);await page.click('#operations-preview-form button');await status('#operations-preview-form');
  await fill('#operations-commit-form',{confirmation:'IMPORT PRIVATE OPERATIONS'});intercept=route=>route==='operations'?'drop':undefined;
  await page.click('#operations-commit-form button');expect(await status('#operations-commit-form')).toContain('import was not confirmed');
 },15000);
 it('still names the field problem when nothing was sent',async()=>{
  await open('activity');await fill('#activity-form',{...deposit,kind:'purchase'});await page.click('#activity-form button[type=submit]');
  expect(await status('#activity-form')).toBe('Verify the exact security or asset identity first.');expect(posts).toEqual([]);
 },15000);
});

describe('Importing activity JSON',()=>{
 const records=()=>[1,2,3].map(n=>makeActivity({id:'import-'+n,requestId:'import-request-'+n,sourceRef:'Synthetic import row '+n}));
 const choose=async(rows:unknown[])=>{const file=path.join(files,'activity.json');fs.writeFileSync(file,JSON.stringify(rows));await(await page.$('#activity-import'))!.uploadFile(file);};
 const message=(part:string)=>page.waitForFunction(part=>{const value=document.querySelector('#import-status')?.textContent||'';return value.includes(part)?value:false;},{timeout:5000},part).then(handle=>handle.jsonValue() as Promise<string>);
 it('lists imported records and offers them for correction without a page reload',async()=>{
  await open('activity');await choose(records());await message('3 records added');
  expect(await text('#activity-ledger-table')).toContain('Synthetic import row 3');
  expect(await page.$$eval('#activity-form [name=correctsId] option',options=>options.map(option=>(option as HTMLOptionElement).value))).toContain('import-3');
 },15000);
 it('says how far a partial import got, lists those rows, and retries when the same file is chosen again',async()=>{
  await open('activity');let sent=0;intercept=route=>route==='activity'&&++sent===2?'drop':undefined;
  await choose(records());expect(await message('not confirmed')).toContain('1 of 3 records');
  expect(await text('#activity-ledger-table')).toContain('Synthetic import row 1');
  intercept=undefined;await choose(records());expect(await message('records added')).toContain('2 records added; 1 duplicates skipped');
  expect((await stored()).activity).toHaveLength(5);
 },20000);
 it('says nothing was recorded when the file is rejected before sending',async()=>{
  await open('activity');await choose([...records(),{...records()[0],accountId:'missing'}]);
  const result=await message('Select a known account.');expect(result).toContain('Nothing from this file was sent');expect(result).not.toContain('remain recorded');expect(posts).toEqual([]);
 },15000);
});

describe('Planning goals after a save',()=>{
 it('shows the saved goal and does not offer the old values for the next save',async()=>{
  await open('budget-goals');await fill('#goal-form',{goalId:'school'});await fill('#goal-form',{target:'1200.50',saved:'75',targetDate:'2028-02-29'});
  await page.click('#goal-form button[type=submit]');expect(await status('#goal-form')).toContain('Planning goal recorded');
  const cards=await text('#finance-app .ws-grid');for(const value of ['$1,200.50','$75.00','2028-02-29'])expect(cards).toContain(value);
  await fill('#goal-form',{goalId:'travel'});await fill('#goal-form',{goalId:'school'});
  expect(await page.$$eval('#goal-form input',inputs=>inputs.map(input=>(input as HTMLInputElement).value))).toEqual(['1200.50','2028-02-29','75.00']);
 },15000);
 it('keeps the previous goal on screen when the save is not confirmed',async()=>{
  await open('budget-goals');await fill('#goal-form',{target:'1200.50'});intercept=route=>route==='goal'?'drop':undefined;
  await page.click('#goal-form button[type=submit]');await status('#goal-form');
  expect(await text('#finance-app .ws-grid')).not.toContain('$1,200.50');
  expect(await page.$eval('#goal-form [name=target]',input=>(input as HTMLInputElement).value)).toBe('1200.50');
 },15000);
});

describe('Investor ledger',()=>{
 it('keeps the whole ledger readable when one repayment proposal is too long to list',async()=>{
  // $25,000 at $20 a month is 1,250 payments; the listing stops at 1,200.
  await seed(state=>{Object.assign(state.obligations[0],{reportedCents:2500000,monthlyCents:2000});});await open('investor-ledger');
  const page=await text();expect(page).not.toContain('Data needs review');
  expect(page).toContain('$25,000.00');expect(page).toContain('more than 1,200 payments');expect(page).toContain('12 proposed payments');expect(page).toContain('Recorded activity');
 },15000);

 it('lists contributions to CDs and silver so the account rows add up to each total',async()=>{
  await seed(state=>{state.activity.push(makeActivity({id:'cd-deposit',requestId:'cd-deposit-request',accountId:'cd-1',kind:'deposit',amountCents:5025,symbol:null,quantity:null,identityVerified:false,cashDirection:'inflow',sourceRef:'Synthetic CD deposit'}));});
  await open('investor-ledger');
  expect((await rows('Contributors'))[0]).toEqual(['Example owner','owner','$200.25']);
  const accounts=await rows('Contributions by account');expect(accounts.filter(row=>row[0]==='Example owner')).toEqual([['Example owner','Robinhood','$0.00'],['Example owner','Fidelity Individual','$150.00'],['Example owner','Example CD B','$50.25']]);
  expect(accounts.filter(row=>row[0]==='Example contributor')).toHaveLength(2);
 },15000);

 it('shows which bookings were voided or replaced, on screen and in the CSV',async()=>{
  await seed(state=>{const common={kind:'correction',symbol:null,quantity:null,identityVerified:false,cashDirection:'none'};state.activity.push(
   makeActivity({...common,id:'void-1',requestId:'void-request-1',correctsId:'activity-owner',correctionAction:'void',sourceRef:'Synthetic void'}),
   makeActivity({...common,id:'replace-1',requestId:'replace-request-1',correctsId:'activity-investor',contributorId:'example-investor',correctionAction:'replace',replacementKind:'withdrawal',sourceRef:'Synthetic replacement'}));});
  await open('investor-ledger');
  const byId=Object.fromEntries((await rows('Recorded activity')).map(row=>[row[0],row[3]]));
  expect(byId).toEqual({'activity-owner':'deposit · voided','activity-investor':'deposit · replaced','void-1':'correction · voids activity-owner','replace-1':'correction · replaces activity-investor as withdrawal'});
  const csv=activityCsv((await stored()).activity).split('\r\n').map(line=>line.slice(1,-1).split('","'));
  const column=(name:string)=>csv.slice(1).map(line=>line[csv[0].indexOf(name)]);
  expect(column('Correction action')).toEqual(['','','void','replace']);expect(column('Corrected type')).toEqual(['','','','withdrawal']);
 },15000);
 it('does not guess the effect of a correction without an action',async()=>{
  await seed(state=>{state.activity.push(makeActivity({id:'legacy-1',requestId:'legacy-request-1',kind:'correction',correctsId:'activity-owner',sourceRef:'Synthetic legacy correction'}));});
  await open('investor-ledger');const byId=Object.fromEntries((await rows('Recorded activity')).map(row=>[row[0],row[3]]));
  expect(byId['activity-owner']).toBe('deposit · correction needs review');expect(byId['legacy-1']).toBe('correction · action not recorded for activity-owner');
 },15000);
});

describe('Private records that cannot be loaded',()=>{
 const blocked=async()=>{await page.goto(origin+'/workspace/',{waitUntil:'load'});await page.waitForSelector('#finance-retry',{timeout:5000});return text();};
 it('does not claim that records were never imported during a storage outage',async()=>{
  const key=env.FINANCE_ENCRYPTION_KEY;env.FINANCE_ENCRYPTION_KEY='unreadable';let shown='';try{shown=await blocked();}finally{env.FINANCE_ENCRYPTION_KEY=key;}
  expect(shown).not.toContain('have not been imported');expect(shown).not.toContain('Setup blocked');expect(shown).toContain('did not respond');
  await page.click('#finance-retry');await page.waitForFunction(()=>document.querySelector('#finance-app')?.textContent?.includes('$5,426.00'),{timeout:5000});
 },15000);
 it('does not call the operations catalog empty when its records did not load',async()=>{
  await seed(state=>{state.operations=operationsFixture();});intercept=route=>route==='state'?'drop':undefined;
  await page.goto(origin+'/workspace/operations/catalog/',{waitUntil:'load'});await page.waitForSelector('#finance-retry',{timeout:5000});expect(await text()).not.toContain('No private operations records imported');
 },15000);
 it('describes a lost connection in plain words',async()=>{intercept=route=>route==='state'?'drop':undefined;const shown=await blocked();expect(shown).not.toContain('Failed to fetch');expect(shown).toContain('did not respond');},15000);
 it('still reports missing setup as setup',async()=>{
  env.FINANCE_STORE_APPROVED='false';let shown='';try{shown=await blocked();}finally{env.FINANCE_STORE_APPROVED='true';}
  expect(shown).toContain('Setup blocked');expect(shown).toContain('have not been imported');
 },15000);
});

describe('Charts',()=>{
 const measure=(selector:string)=>page.$eval(selector,svg=>{const panel=svg.closest('.ws-panel')!.getBoundingClientRect();const boxes=[...svg.querySelectorAll('text')].map(label=>label.getBoundingClientRect());const scale=(svg as SVGSVGElement).getScreenCTM()!.a;
  return{size:parseFloat(getComputedStyle(svg.querySelector('text')!).fontSize)*scale,inside:boxes.every(box=>box.left>=panel.left&&box.right<=panel.right),dates:boxes.at(-1)!.left-boxes.at(-2)!.right};});
 it('keeps axis amounts and dates legible and inside the panel at every width',async()=>{
  await seed(state=>{for(const point of state.accounts[0].history)point.valueCents=point.valueCents!*1000;});
  try{for(const [width,view] of [[1280,'silver'],[1280,'brokerage/robinhood'],[375,'brokerage/robinhood'],[320,'brokerage/robinhood'],[320,'cds']] as const){
   await page.setViewport({width,height:900});await open(view);const result=await measure('.ws-chart svg');
   expect([width,view,result.size>=10,result.inside,result.dates>0]).toEqual([width,view,true,true,true]);
  }
  await page.setViewport({width:375,height:900});await open('silver');await page.click('#combined-silver');expect((await measure('#combined-silver-panel svg')).size).toBeGreaterThanOrEqual(10);
  }finally{await page.setViewport({width:1280,height:1000});}
 },30000);
});

// Leftovers from the 2026-12-06 workspace session (findings-54), each a reported wrong statement or dead end.
describe('Workspace leftovers',()=>{
 it('says a short chart range holds no values when older values exist',async()=>{
  await seed(state=>{state.silver[0].history=[{...state.silver[0].history[0],id:'old',observedAt:'2026-08-01T16:00:00Z',priceDate:'2026-08-01',valueCents:190000},{...state.silver[0].history[0],id:'gap',observedAt:'2026-10-07T16:00:00Z',priceDate:'2026-10-07',valueCents:null}];});
  await open('silver');await page.click('[data-chart=silver-0] [data-range="30"]');
  const shown=await text('[data-chart=silver-0]');expect(shown).not.toContain('No dated observations yet');expect(shown).toContain('No recorded values in the last 30 days');
  await page.click('[data-chart=silver-0] [data-range=all]');expect(await page.$('[data-chart=silver-0] svg')).not.toBeNull();
 },15000);
 it('calls unscheduled repayments none when every reported repayment has a schedule',async()=>{
  await seed(state=>{for(const o of state.obligations)if(o.status==='reported')o.monthlyCents=10000;});
  await open('budget-goals');expect(await text()).toMatch(/Unscheduled repayments None/);
  await seed(state=>{state.obligations=[];});await open('budget-goals');expect(await text()).toMatch(/Unscheduled repayments Unavailable/);
 },15000);
 it('keeps keyboard focus on the workspace after retrying the private connection',async()=>{
  intercept=route=>route==='state'?'drop':undefined;await page.goto(origin+'/workspace/',{waitUntil:'load'});await page.waitForSelector('#finance-retry',{timeout:5000});
  await page.focus('#finance-retry');await page.keyboard.press('Enter');await page.waitForFunction(()=>!document.querySelector('#finance-app')?.hasAttribute('aria-busy'),{timeout:5000});
  expect(await page.evaluate(()=>document.activeElement?.id)).toBe('finance-retry');
  intercept=undefined;await page.keyboard.press('Enter');await page.waitForFunction(()=>document.querySelector('#finance-app')?.textContent?.includes('$5,426.00'),{timeout:5000});
  expect(await page.evaluate(()=>document.activeElement===document.body)).toBe(false);
 },15000);
 it('accepts an amount typed with a leading decimal point',async()=>{
  await open('activity');await fill('#activity-form',{...deposit,amount:'.50'});await page.click('#activity-form button[type=submit]');
  expect(await status('#activity-form')).toContain('Activity recorded');expect((await stored()).activity.at(-1)!.amountCents).toBe(50);
 },15000);
 it('explains why a changed entry is refused after its first version was stored with a lost reply',async()=>{
  await open('activity');await fill('#activity-form',deposit);intercept=route=>route==='activity'?'lose-response':undefined;
  await page.click('#activity-form button[type=submit]');expect(await status('#activity-form')).toContain('Save was not confirmed');
  intercept=undefined;await fill('#activity-form',{amount:'26.50'});await page.click('#activity-form button[type=submit]');
  const shown=await status('#activity-form');expect(shown).not.toContain('Retry the same record');expect(shown).toContain('already saved');expect((await stored()).activity).toHaveLength(3);
 },15000);
 it('stores a silver reading the source could not supply as a gap',async()=>{
  await open('activity');await page.$eval('#observation-form',form=>{form.closest('details')!.open=true;});
  await page.select('#observation-form [name=kind]','silver-spot-estimate');
  await fill('#observation-form',{accountId:'american',observedAt:'2026-10-20T12:00:00Z',priceDate:'2026-10-20',source:'Synthetic spot source',unavailable:true,userConfirmed:true});
  await page.click('#observation-form button[type=submit]');expect(await status('#observation-form')).toContain('Observation saved');
  expect((await stored()).silver[0].history.at(-1)).toMatchObject({priceDate:'2026-10-20',valueCents:null});
 },15000);
 it('saves a purchase and a priced silver reading typed with a leading decimal point',async()=>{
  await open('activity');await fill('#activity-form',{accountId:'fidelity',kind:'purchase',date:'2026-10-17',contributorId:'example-owner',symbol:'SYN-A',identityVerified:true,quantity:'.5',amount:'40.00',fees:'0',cashDirection:'outflow',sourceRef:'Synthetic purchase receipt'});
  await page.click('#activity-form button[type=submit]');expect(await status('#activity-form')).toContain('Activity recorded');expect((await stored()).activity.at(-1)!.quantity).toBe('0.5');
  await page.$eval('#observation-form',form=>{form.closest('details')!.open=true;});await page.select('#observation-form [name=kind]','silver-spot-estimate');
  await fill('#observation-form',{accountId:'american',observedAt:'2026-10-20T12:00:00Z',priceDate:'2026-10-20',value:'15.00',ounces:'.5',unitPrice:'30.00',source:'Synthetic spot source',userConfirmed:true});
  await page.click('#observation-form button[type=submit]');expect(await status('#observation-form')).toContain('Observation saved');
  expect((await stored()).silver[0].history.at(-1)).toMatchObject({quantityAtObservation:'0.5',valueCents:1500});
 },15000);
 it('lists the dated gaps of a lot that has no recorded values yet',async()=>{
  await seed(state=>{state.silver[0].history=[{...state.silver[0].history[0],id:'gap',observedAt:'2026-10-08T16:00:00Z',priceDate:'2026-10-08',valueCents:null}];});
  await open('silver');const shown=await text('[data-chart=silver-0]');
  expect(shown).not.toContain('No dated observations yet');expect(shown).toContain('1 dated reading was unavailable');
  expect(await page.$$eval('[data-chart=silver-0] tbody tr',rows=>rows.map(r=>r.textContent))).toEqual([expect.stringContaining('2026-10-08')]);
 },15000);
 it('redraws charts at the new width when the screen rotates',async()=>{
  try{await page.setViewport({width:375,height:800});await open('brokerage/robinhood');const before=await page.$eval('.ws-chart svg',svg=>svg.getAttribute('viewBox'));
   await page.setViewport({width:800,height:375});await page.waitForFunction(b=>document.querySelector('.ws-chart svg')?.getAttribute('viewBox')!==b,{timeout:3000},before);
  }finally{await page.setViewport({width:1280,height:1000});}
 },15000);
});
