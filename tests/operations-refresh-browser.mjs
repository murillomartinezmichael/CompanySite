import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {startPreview,base} from '../scripts/operations-preview.mjs';

const {chromium}=createRequire(import.meta.url)(process.env.FLEET_PLAYWRIGHT || 'playwright');
const requests=[];
const approvedId='392340d2-7653-4dd6-b9d8-a06e18469c98';
const completed=new Map();
let starts=0;
let failurePreview;
let scheduleState='ACTIVE', revision=1;
const schedulerBinding={async fetch(request){
  if(request.method==='PUT'){
    if(request.headers.get('If-Match')!=='"'+revision+'"') return new Response(null,{status:412});
    scheduleState=(await request.json()).state;
    revision++;
  }
  return Response.json({state:scheduleState,revision:String(revision)});
}};
let previewClosed=false;
const preview=await startPreview({requestId:approvedId,schedulerBinding,refreshBinding:{async fetch(request){
  const id=new URL(request.url).pathname.split('/').pop();
  requests.push({id,method:request.method});
  assert.equal(id,approvedId);
  if(request.method==='POST' && !completed.has(id)){
    starts++;
    completed.set(id,'ACCEPTED');
  }
  assert.ok(completed.has(id));
  const state=completed.get(id);
  if(request.method==='GET' && state==='ACCEPTED') completed.set(id,'PUBLISHED_VERIFIED');
  return Response.json({id,state});
}}});
let browser;
try {
  browser=await chromium.launch({executablePath:process.env.FLEET_CHROME || undefined});
  const context=await browser.newContext();
  const page=await context.newPage();
  await page.goto(preview.review);
  for(const width of [1440,390]){
    await page.setViewportSize({width,height:900});
    await page.goto(preview.origin+base+(width===390?'/automations':''));
    const offset=requests.length;
    await page.getByRole('button',{name:'Run now',exact:true,disabled:false}).click();
    if(width===1440) await page.getByText('Queued',{exact:true}).waitFor();
    await page.getByText('Private snapshot published and verified',{exact:true}).waitFor();
    await page.getByText('Run '+approvedId,{exact:true}).waitFor();
    const receipt=page.url();
    await page.reload();
    await page.getByText('Private snapshot published and verified',{exact:true}).waitFor();
    await page.getByText('Run '+approvedId,{exact:true}).waitFor();
    assert.equal(page.url(),receipt);
    const observed=requests.slice(offset);
    assert.deepEqual(observed.map(r=>r.method),width===1440 ? ['POST','GET','GET','GET'] : ['POST','GET','GET']);
    assert.equal(new Set(observed.map(r=>r.id)).size,1);
    const guest=await browser.newContext();
    assert.equal((await guest.request.get(receipt)).status(),401);
    await guest.close();
  }
  await page.goto(preview.origin+base+'/automations');
  await page.getByRole('link',{name:'Manage hourly refresh schedule'}).click();
  const stale=await context.newPage();
  await stale.goto(page.url());
  await page.getByRole('button',{name:'Pause',exact:true}).click();
  await page.reload();
  await page.getByText('Schedule paused',{exact:true}).waitFor();
  await page.getByRole('button',{name:'Resume',exact:true}).click();
  await page.reload();
  await page.getByText('Schedule active',{exact:true}).waitFor();
  await stale.getByRole('button',{name:'Pause',exact:true}).click();
  await stale.getByRole('status').getByText(/form was out of date/).waitFor();
  await stale.getByText('Schedule active',{exact:true}).waitFor();
  assert.equal(revision,3);
  const signedOut=await browser.newContext();
  assert.equal((await signedOut.request.post(page.url()+'?state=PAUSED&revision=3')).status(),401);
  await signedOut.close();
  assert.equal(revision,3);
  console.log('Passed schedule pause, reload, resume, stale-tab replay and signed-out denial with test scheduler.');
  assert.equal(starts,1);
  await preview.close();
  previewClosed=true;
  const failedId='27c2452a-b688-4a75-bc04-cb089d3d70d9';
  let failedStarts=0;
  failurePreview=await startPreview({requestId:failedId,refreshBinding:{async fetch(request){
    const id=new URL(request.url).pathname.split('/').pop();
    assert.equal(id,failedId);
    requests.push({id,method:request.method});
    if(request.method==='POST'){failedStarts++;throw new Error('Acknowledgement lost');}
    assert.equal(failedStarts,1);
    return Response.json({id,state:'FAILED'});
  }}});
  await page.goto(failurePreview.review);
  const failureOffset=requests.length;
  await page.getByRole('button',{name:'Run now',exact:true,disabled:false}).click();
  await page.getByText('Refresh failed',{exact:true}).waitFor();
  await page.getByText('Run '+failedId,{exact:true}).waitFor();
  const failedReceipt=page.url();
  await page.reload();
  await page.getByText('Refresh failed',{exact:true}).waitFor();
  await page.getByText('Run '+failedId,{exact:true}).waitFor();
  assert.equal(page.url(),failedReceipt);
  const failureCalls=requests.slice(failureOffset);
  assert.deepEqual(failureCalls.map(r=>r.method),['POST','GET','GET']);
  assert.equal(new Set(failureCalls.map(r=>r.id)).size,1);
  await failurePreview.close();
  const retryId='af4d07d4-e3bc-440b-a5c9-4bc054d4f478';
  const retryCalls=[];
  failurePreview=await startPreview({requestId:retryId,refreshBinding:{async fetch(request){
    const id=new URL(request.url).pathname.split('/').pop();
    retryCalls.push([request.method,id]);
    if(id===failedId && request.method==='GET') return Response.json({id,state:'FAILED'});
    assert.equal(id,retryId);
    return Response.json({id,state:'PUBLISHED_VERIFIED'});
  }}});
  await page.goto(failurePreview.review);
  await page.goto(failurePreview.origin+base+'/refresh?run='+failedId);
  await page.getByRole('button',{name:'Retry refresh'}).click();
  for(let read=0;read<2;read++){
    if(read) await page.reload();
    await page.getByText('Run '+retryId,{exact:true}).waitFor();
    await page.getByText('Private snapshot published and verified',{exact:true}).waitFor();
  }
  assert.deepEqual(retryCalls,[['GET',failedId],['POST',retryId],['GET',retryId],['GET',retryId]]);
  console.log('Passed failed-receipt retry with one submission under the new grant and read-only reload.');
  console.log('Passed lost acknowledgement and persistent failed receipt without redispatch.');
  console.log('Passed desktop and mobile refresh clicks, receipt reload and guest denial with a test binding.');
} finally {await browser?.close();if(!previewClosed) await preview.close();await failurePreview?.close();}

