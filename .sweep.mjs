import puppeteer from 'puppeteer-core';
const sm = await (await fetch('https://m3mm.net/sitemap.xml')).text();
const urls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]).concat(['https://m3mm.net/thanks/', 'https://m3mm.net/nope-404']);
const b = await puppeteer.launch({ executablePath: process.env.CHROME, headless: true, args: ['--no-sandbox'] });
const issues = [];
for (const u of urls) {
  const p = await b.newPage();
  await p.setViewport({ width: 375, height: 740, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
  await p.setRequestInterception(true);
  p.on('request', r => /\/api\/(track|lead|chat)/.test(r.url()) ? r.abort() : r.continue());
  p.on('pageerror', e => issues.push(`${u} JSERROR ${String(e.message).slice(0, 140)}`));
  p.on('console', m => { if (m.type() === 'error' && !/api\/(track|lead|chat)|ERR_FAILED/.test(m.text())) issues.push(`${u} CONSOLE ${m.text().slice(0, 160)}`); });
  p.on('requestfailed', r => { if (!/\/api\/(track|lead|chat)/.test(r.url())) issues.push(`${u} REQFAIL ${r.url()} ${r.failure()?.errorText}`); });
  p.on('response', r => { if (r.status() >= 400 && r.url() !== u && !/\/api\//.test(r.url())) issues.push(`${u} HTTP${r.status()} ${r.url()}`); });
  try { await p.goto(u, { waitUntil: 'networkidle2', timeout: 30000 }); } catch (e) { issues.push(`${u} GOTO ${e.message.slice(0, 80)}`); }
  const ov = await p.evaluate(() => {
    const w = document.documentElement.clientWidth; const bad = [];
    for (const el of document.querySelectorAll('body *')) { const r = el.getBoundingClientRect(); if (r.width && r.right > w + 1 && getComputedStyle(el).position !== 'fixed') { bad.push(`${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''}.${String(el.className).split(' ')[0]} right=${Math.round(r.right)}`); if (bad.length > 2) break; } }
    return { sw: document.documentElement.scrollWidth, w, bad };
  }).catch(() => null);
  if (ov && ov.sw > ov.w) issues.push(`${u} OVERFLOW scrollWidth=${ov.sw} > ${ov.w}: ${ov.bad.join(', ')}`);
  await p.close();
}
console.log(`${urls.length} pages swept`); console.log(issues.join('\n') || 'no issues');
await b.close();
