import assert from 'node:assert/strict';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { startPreview, base } from '../scripts/operations-preview.mjs';

const require=createRequire(import.meta.url);
const {chromium}=require(process.env.FLEET_PLAYWRIGHT || 'playwright');
const preview=await startPreview();
let browser;
try {
  browser=await chromium.launch({headless:true,executablePath:process.env.FLEET_CHROME || undefined});
  const guest=await browser.newContext();
  for(const suffix of ['', '/progress', '/cockpit','/automations','/tools','/progress?q=Hub']){
    const result=await guest.request.get(preview.origin+base+suffix);
    assert.equal(result.status(),401);
    assert.match(result.headers()['cache-control'],/no-store/);
    assert.equal((await result.json()).error,'owner_sign_in_required');
  }
  const forged=await guest.request.get(preview.origin+base+'/progress',{headers:{Authorization:'Bearer invented-token','X-Role':'owner'}});
  assert.equal(forged.status(),401);
  await guest.close();
  const context=await browser.newContext();
  const page=await context.newPage();
  await page.goto(preview.review);
  assert.equal((await page.request.get(preview.review,{maxRedirects:0})).status(),404);
  for(const width of [1440,390]){
    await page.setViewportSize({width,height:900});
    await page.goto(preview.origin+base);
    assert.equal(await page.title(),'Mission Control | M3MM Operations');
    await page.getByRole('heading',{name:'Needs attention',exact:true}).waitFor();
    assert.equal(await page.locator('.metrics > div').count(),4);
    await page.getByRole('link',{name:'Review undated evidence'}).click();
    await page.getByRole('button',{name:'Filter'}).click();
    assert.equal(new URL(page.url()).searchParams.get('attention'),'unknown');
    for(const date of await page.locator('article details small').allTextContents()) assert.equal(date,'Date unknown');
    await page.getByRole('link',{name:'Show all projects'}).click();
    assert.equal(await page.locator('article').count(),preview.count);
    await page.goto(preview.origin+base);
    await page.getByText('Recorded priority ladder',{exact:true}).click();
    assert.match(await page.locator('main').innerText(),/MONEY_LADDER.md/);
    await page.getByText('Recorded priority ladder',{exact:true}).click();
    await page.getByRole('heading',{name:'Recent changes',exact:true}).waitFor();
    await page.getByRole('heading',{name:'Service observations',exact:true}).waitFor();
    assert.ok((await page.locator('main > article').count())>0);
    await page.getByText(/^Saved AI and automation jobs/).click();
    assert.match(await page.locator('details[open]').first().innerText(),/\d+[hd] old|Less than 1 hour old/);
    await page.getByText(/^Saved AI and automation jobs/).click();
    await page.locator('summary').filter({hasText:/^Held or restricted/}).click();
    assert.ok(await page.locator('.hold').count()>0);
    await page.locator('summary').filter({hasText:/^Held or restricted/}).click();
    await page.evaluate(()=>window.scrollTo(0,0));
    await page.screenshot({path:path.join(tmpdir(),'operations-review-'+width+'.png')});
    const project=await page.locator('main > article h3').first().innerText();
    await page.getByRole('link',{name:'Review project evidence'}).first().click();
    assert.equal(await page.locator('article h3').first().innerText(),project);
    await page.getByText('Verification evidence').first().click();
    assert.match(await page.locator('main').innerText(),/Implementation preparation/);
    assert.match(await page.locator('main').innerText(),/Release acceptance/);
    await page.getByRole('link',{name:'Fleet Progress',exact:true}).click();
    assert.equal(await page.locator('article').count(),preview.count);
    assert.equal(preview.count,37);
    assert.equal(await page.locator('.distributions > div').count(),2);
    await page.getByLabel('Project or owner').fill('no-such-fixture-123');
    await page.getByRole('button',{name:'Filter'}).click();
    assert.equal(await page.locator('article').count(),0);
    await page.getByRole('link',{name:'Tools & reference',exact:true}).click();
    await page.getByRole('heading',{name:'Operator tools',exact:true}).waitFor();
    await page.getByRole('heading',{name:'Projects and launch links',exact:true}).waitFor();
    await page.getByLabel('Find a project or tool').fill('Validate command catalog');
    await page.getByRole('button',{name:'Filter',exact:true}).click();
    assert.equal(await page.locator('main details').count(),1);
    await page.getByRole('link',{name:'Automations',exact:true}).click();
    assert.match(await page.locator('main').innerText(),/recorded configuration/);
    assert.ok(preview.refresh, 'Expected the registered snapshot refresh');
    const refreshCard = page.locator('article').filter({
      has: page.getByRole('heading',{name:preview.refresh.name,exact:true})
    });
    const result = refreshCard.locator('dt').filter({hasText:'Last recorded result'}).locator('+ dd');
    const receipt = preview.refresh.lastRun;
    const expected = receipt ? receipt.outcome+' \u00b7 '+new Date(receipt.at).toISOString().slice(0,16).replace('T',' ')+' UTC' : 'Not observed';
    assert.equal(await result.innerText(),expected);
    await page.reload();
    assert.equal(await result.innerText(),expected);
    for (const [label, stamp] of [
      ['Last scheduler run', preview.refresh.lastScheduledRun], ['Next run', preview.refresh.nextRun]
    ]) {
      const shown = refreshCard.getByText(label,{exact:true}).locator('+ dd');
      const utc = stamp ? new Date(stamp).toISOString().slice(0,16).replace('T',' ')+' UTC' : 'Not observed';
      assert.equal(await shown.innerText(),utc);
    }
    assert.ok(await page.getByRole('button',{name:'Run now',exact:true}).count()>0);
    assert.equal(await page.locator('main button:not([disabled])').count(),0);
    await page.getByRole('link',{name:'Cockpit',exact:true}).click();
    assert.match(await page.locator('main').innerText(),/COCKPIT.html/);
    assert.match(await page.locator('main').innerText(),/Press L/);
    assert.match(await page.locator('main').innerText(),/Your local tools are preserved/);
    assert.equal(await page.evaluate(()=>localStorage.length),0);
    for(const suffix of ['','/progress','/cockpit','/automations','/tools']){
      await page.goto(preview.origin+base+suffix);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Horizontal overflow at '+width+suffix);
    }
    console.log(width+'px passed: owner queue, attention, changes, service observations, distributions, schedule metadata, tools search, 37 projects, Cockpit preservation and five-route width checks.');
  }
  console.log('Signed-out requests denied on all five routes and evidence queries.');
} finally{await browser?.close();await preview.close();}
