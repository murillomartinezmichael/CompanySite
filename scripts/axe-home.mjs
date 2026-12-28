/** Public templates and conversion pages at four viewport widths. Full route coverage also runs in redesign-browser-after.mjs. Build first. */
import { createServer } from 'node:http';
import { readFile, stat, mkdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, extname, normalize as normalizePath } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { createHash } from 'node:crypto';
import puppeteer from 'puppeteer-core';
import { checkIntakeDelivery } from './check-intake-delivery.mjs';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const DIST = join(ROOT, 'dist');
const require = createRequire(import.meta.url);
const AXE_SOURCE = await readFile(require.resolve('axe-core/axe.min.js'), 'utf8');
// ffprobe verified this exact file has one H.264 video stream and no audio
// (2026-09-09). A changed asset must be reviewed again, never silently exempted.
const silentReelVerified = createHash('sha256')
  .update(await readFile(join(DIST, 'videos/aries-scroll-v2.mp4'))).digest('hex')
  === '0f42c469c7cb916dc956075ea299b251b70b2825fad5dcfc831fb853adc8ad2c';

const ROUTES = ['/', '/process/', '/roadmap/', '/websites/', '/compare/website-options/',
  '/audit/', '/start/', '/start/thanks/', '/thanks/', '/resume/', '/policies/',
  '/accessibility/', '/roadmap/thanks/', '/for/construction/', '/for/home-services/', '/for/outdoor-living/', '/for/roofing/', '/for/landscaping/', '/for/hvac/', '/services/', '/projects/', '/roadmaps/', '/about/', '/contact/', '/ai-solutions/', '/es/soluciones-ia/', '/roadmaps/infrastructure/', '/roadmaps/infrastructure/hardware/'];
const VIEWPORTS = [
  { name: 'narrow', width: 320, height: 812, deviceScaleFactor: 1, isMobile: true },
  { name: 'tablet', width: 768, height: 1024, deviceScaleFactor: 1, isMobile: true },
  { name: 'mobile', width: 375, height: 812, deviceScaleFactor: 2, isMobile: true },
  { name: 'desktop', width: 1440, height: 900, deviceScaleFactor: 1, isMobile: false },
];
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'];

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf',
};

function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    process.env.PUPPETEER_EXECUTABLE_PATH,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    process.env.LOCALAPPDATA && join(process.env.LOCALAPPDATA, 'Google/Chrome/Application/chrome.exe'),
    '/usr/bin/google-chrome',
    '/usr/bin/chromium-browser',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  ].filter(Boolean);
  return candidates.find((path) => existsSync(path)) ?? null;
}

/**
 * Static server with exactly the resolution rules Cloudflare Workers static
 * assets uses: exact file, then `<path>/index.html`, then `<path>.html`, then
 * 404. No listings, no fallbacks, no invention.
 */
function serveDist() {
  const server = createServer(async (req, res) => {
    const url = new URL(req.url, 'http://localhost');
    const rel = normalizePath(decodeURIComponent(url.pathname)).replace(/^[\\/]+/, '');
    if (rel.includes('..')) {
      res.writeHead(403).end('forbidden');
      return;
    }
    const candidates = rel === '' ? ['index.html'] : [rel, join(rel, 'index.html'), `${rel}.html`];
    for (const candidate of candidates) {
      const abs = join(DIST, candidate);
      try {
        if (!(await stat(abs)).isFile()) continue;
        res.writeHead(200, { 'Content-Type': MIME[extname(abs)] ?? 'application/octet-stream' });
        res.end(await readFile(abs));
        return;
      } catch {
        /* next candidate */
      }
    }
    res.writeHead(404, { 'Content-Type': 'text/plain' }).end(`404 ${url.pathname}`);
  });
  return new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve(server)));
}

const chromePath = findChrome();
if (!chromePath) {
  console.error(
    'No Chrome binary found. Install Google Chrome, or set CHROME_PATH to its executable.\n' +
      'This check is optional; `npm test` covers the static accessibility baseline without a browser.',
  );
  process.exit(2);
}

if (!existsSync(join(DIST, 'index.html'))) {
  console.error('dist/ is not built. Run `npm run build` first.');
  process.exit(2);
}

const server = await serveDist();
const origin = `http://127.0.0.1:${server.address().port}`;
const browser = await puppeteer.launch({
  executablePath: chromePath,
  headless: true,
  args: ['--disable-dev-shm-usage'],
});

let failures = 0;
const evidence = [];
// Axe can miss fully transparent reading content. Check the actual painted
// state, including invisible ancestors, on both sides of enhancement.
async function checkReadingContent(page, route) {
  const hidden = await page.evaluate(() => {
    const targets = document.querySelectorAll('main .reveal, main .project-story, #released, #roadmap, #intake');
    return [...targets].filter(el => !el.checkVisibility({ opacityProperty: true, visibilityProperty: true }))
      .map(el => el.id || el.className);
  });
  if (hidden.length) throw new Error(`${route}: hidden reading content: ${hidden.join(', ')}`);
}

const artifacts = join(ROOT, 'output', 'design-qa');
await mkdir(artifacts, { recursive: true });
try {
  // Owner feedback: JS must not turn the default-visible menu into a
  // closed one, and footer directory groups must remain side by side.
  for (const route of ['/?lang=en', '/es/', '/policies/', '/es/politicas/', '/policies/full/']) {
    const page = await browser.newPage();
    const legacy = route === '/policies/full/';
    const prefix = legacy ? 'full-policy' : route === '/policies/' ? 'english-policy' : route === '/es/politicas/' ? 'spanish-policy' : route.startsWith('/es/') ? 'spanish' : 'english';
    await page.setRequestInterception(true);
    page.on('request', req => req.url().startsWith(origin + '/api/track') ? req.respond({status:204}) :
      req.url().startsWith(origin) || req.url().startsWith('data:') ? req.continue() : req.abort());
    await page.setViewport({width:375,height:812});
    await page.goto(origin + route, {waitUntil:'networkidle0'});
    const button = legacy ? '.m3-menu' : '#menuButton';
    const navigation = legacy ? '#company-navigation' : '#menu';
    const shown = () => page.evaluate(sel => {
      const links = [...document.querySelectorAll(sel + ' a')];
      return links.length >= 3 && links.every(a => {
        const r = a.getBoundingClientRect();
        return r.height >= 44 && r.width > 0 && r.left >= 0 && r.right <= innerWidth;
      });
    }, navigation);
    await page.waitForSelector(button, {visible:true});
    if (!await shown() || await page.$eval(button, el => el.getAttribute('aria-expanded')) !== 'true') {
      throw new Error(route + ': mobile menu must open by default');
    }
    await page.click(button);
    if (await page.$eval(navigation, nav => getComputedStyle(nav).display) !== 'none' ||
        await page.$eval(button, el => el.getAttribute('aria-expanded')) !== 'false') {
      throw new Error(route + ': manual menu collapse failed');
    }
    await page.click(button);
    if (!await shown()) throw new Error(route + ': manual menu expansion failed');
    await page.focus(navigation + ' a');
    await page.keyboard.press('Escape');
    if (!await page.$eval(button, el => document.activeElement === el && el.getAttribute('aria-expanded') === 'false')) {
      throw new Error(route + ': Escape must collapse the menu and return focus');
    }
    await page.setViewport({width:1280,height:900});
    await page.waitForFunction(sel => getComputedStyle(document.querySelector(sel)).display !== 'none', {}, navigation);
    if (!await shown()) throw new Error(route + ': desktop navigation must remain visible');
    const desktopRows = await page.evaluate(() => [...document.querySelectorAll('footer .footer-links')].every(group => {
      const [first, second] = group.querySelectorAll('a');
      if (!first || !second) return false;
      const a = first.getBoundingClientRect(), b = second.getBoundingClientRect();
      return b.left >= a.right - 1 && Math.abs(a.top - b.top) <= 1;
    }));
    if (!desktopRows) throw new Error(route + ': desktop footer links must flow across rows');
    await page.setViewport({width:375,height:812});
    await page.waitForFunction(sel => document.querySelector(sel).getAttribute('aria-expanded') === 'true', {}, button);
    if (!await shown()) throw new Error(route + ': returning to mobile must reopen navigation');
    await page.screenshot({path:join(artifacts,prefix+'-feedback-nav.png')});
    await page.evaluate(() => document.querySelector('footer').scrollIntoView({behavior:'instant'}));
    const directory = await page.evaluate(() => {
      const [explore, company] = document.querySelectorAll('footer .footer-directory nav');
      if (!explore || !company) return false;
      const a = explore.getBoundingClientRect(), b = company.getBoundingClientRect();
      return b.left >= a.right - 1 && Math.abs(a.top - b.top) <= 1 && b.right <= innerWidth;
    });
    if (!directory) throw new Error(route + ': footer navigation groups must be side by side at 375px');
    await page.evaluate(AXE_SOURCE);
    const chromeAudit = await page.evaluate(tags => window.axe.run(
      { include: [['header:has(nav[aria-label="Primary"])'], ['footer']] },
      { runOnly: {type:'tag',values:tags} }
    ), TAGS);
    if (chromeAudit.violations.length) {
      throw new Error(route + ': header/footer accessibility violations ' +
        JSON.stringify(chromeAudit.violations.map(v => ({id:v.id,nodes:v.nodes.map(n=>n.target)}))));
    }
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (overflow > 0) throw new Error(route + ': mobile page horizontal overflow ' + overflow + 'px');
    await page.screenshot({path:join(artifacts,prefix+'-feedback-footer.png')});
    evidence.push({route, mobileNavigationDefaultOpen:true, keyboardMenuCollapse:true, footerSideBySide:true});
    await page.close();
  }
  console.log('PASS M3MM feedback: default-open mobile menu, manual and keyboard collapse, responsive footer');
  for (const viewport of VIEWPORTS) {
    for (const route of ROUTES) {
      const page = await browser.newPage();
      const isHome = route === '/';
      const isRoadmap = route === '/roadmap/';
      const isComparison = route === '/compare/website-options/';
      const isSales = route === '/websites/';
      const prefix = isHome ? '' : isComparison ? 'comparison-' : route.slice(1).replaceAll('/', '-');
      const heading = isHome ? '#home-title' : isRoadmap ? 'main h1' : isComparison ? '#comparison-heading' : 'main h1';
      const consoleErrors = [];
      const failedRequests = [];
      page.on('pageerror', (error) => consoleErrors.push(String(error)));
      page.on('console', (msg) => msg.type() === 'error' && consoleErrors.push(msg.text()));
      page.on('requestfailed', (req) => failedRequests.push(req.url()));

      await page.setRequestInterception(true);
      page.on('request', (req) => {
        // Analytics is observed locally; this static gate never contacts production APIs.
        if (req.url().startsWith(origin + '/api/track')) req.respond({ status: 204 });
        else if (!req.url().startsWith(origin) && !req.url().startsWith('data:')) req.abort();
        else req.continue();
      });
      await page.setViewport(viewport);
      await page.goto(`${origin}${route}`, { waitUntil: 'networkidle0' });
      await page.evaluate(() => document.fonts.ready);
      if (!(await page.$(heading))) throw new Error(`Expected ${route}, not a fallback`);
      await checkReadingContent(page, route);
      const emailLinksWork = await page.evaluate(() => {
        const footerEmail = document.querySelector('[data-cta="footer-email"]');
        const urgentEmail = document.querySelector('[data-cta="thanks-urgent-email"]');
        return footerEmail?.getAttribute('href')?.startsWith('mailto:')
          && (!urgentEmail || (urgentEmail.textContent.trim() === 'email me directly'
            && new URL(urgentEmail.href).searchParams.get('subject')?.startsWith('Urgent')));
      });
      if (!emailLinksWork) throw new Error(`${route}: email hydration must preserve each link's label and destination`);
      const firstCta = await page.evaluate(() => document.querySelector('main a[href], main button:not([disabled])')?.getAttribute('data-cta'));
      if (!firstCta) throw new Error(`${route}: first main-content action has no tracking marker`);
      // Search/filter inputs may precede the first conversion CTA. The skip
      // control must reach the first visible main control, not an assumed link.
      const firstMainControl=await page.evaluate(()=>{
        const element=[...document.querySelectorAll('main a[href], main button:not([disabled]), main input:not([disabled]):not([type="hidden"]), main select:not([disabled]), main textarea:not([disabled]), main summary')].find(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0;});
        if(!element)return false;element.setAttribute('data-keyboard-probe','first-main-control');return true;
      });
      if(!firstMainControl)throw new Error('No usable main control on '+route);
      await page.screenshot({ path: join(artifacts, prefix+viewport.name+'-hero.png') });
      await page.keyboard.press('Tab');
      const skipVisible = await page.evaluate(() => {
        const a = document.activeElement, r = a.getBoundingClientRect();
        return a.getAttribute('href') === '#main' && r.top >= 0 && r.width > 1 && r.height > 1;
      });
      await page.keyboard.press('Enter');
      await page.keyboard.press('Tab');
      const skipWorks = await page.evaluate(() => document.activeElement.getAttribute('data-keyboard-probe') === 'first-main-control');
      const focusVisible = await page.evaluate(() => parseFloat(getComputedStyle(document.activeElement).outlineWidth) >= 2);
      await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
      const reducedMotion = await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior === 'auto');
      if (!skipVisible || !skipWorks || !focusVisible || !reducedMotion) {
        throw new Error(`Keyboard/motion regression on ${route} at ${viewport.width}px: ${JSON.stringify({ skipVisible, skipWorks, focusVisible, reducedMotion })}`);
      }
      await page.evaluate(() => { document.activeElement.blur(); window.scrollTo({ top: 0, behavior: 'instant' }); });
      await page.evaluate(AXE_SOURCE);
      const results = await page.evaluate(
        (tags) => window.axe.run(document, { runOnly: { type: 'tag', values: tags } }),
        TAGS,
      );

      // Horizontal overflow is not an axe rule but it is the failure mode a
      // 375px recruiter actually hits.
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );

      const label = `${route} @ ${viewport.name} (${viewport.width}px)`;
      const silentVideoReview = silentReelVerified && await page.evaluate(() => {
        const video = document.querySelector('video[aria-describedby="case-study-aries-details"]');
        const source = video?.querySelector('source');
        const path = source?.getAttribute('src') || source?.getAttribute('data-src');
        return path === '/videos/aries-scroll-v2.mp4' && Boolean(video.getAttribute('aria-label'))
          && document.getElementById('case-study-aries-details')?.textContent.trim().length > 100;
      });
      const reviewedIncomplete = results.incomplete.filter(finding =>
        finding.id === 'video-caption' && silentVideoReview && finding.nodes.length === 1
        && finding.nodes[0].html.includes('case-study-aries-details'));
      // Only the exact reviewed silent video is accepted; layout/contrast
      // incompletes remain failures and cannot be waived by a class selector.
      const unreviewed = results.incomplete.filter(finding => !reviewedIncomplete.includes(finding));
      const bad = results.violations.length + unreviewed.length;
      if (bad === 0 && overflow <= 0 && consoleErrors.length === 0 && failedRequests.length === 0) {
        console.log(`PASS  ${label} — ${results.passes.length} rules passed, 0 violations`);
      } else {
        failures += 1;
        console.error(`FAIL  ${label}`);
        for (const v of results.violations) {
          console.error(`  violation [${v.impact}] ${v.id}: ${v.help}`);
          for (const node of v.nodes) console.error(`    ${node.target.join(' ')}`);
        }
        for (const v of unreviewed) {
          console.error(`  incomplete ${v.id}: ${v.help}`);
          for (const node of v.nodes) console.error(`    ${node.target.join(' ')}: ${node.any.map(check => check.data?.messageKey).join(', ')}`);
        }
        if (overflow > 0) console.error(`  horizontal overflow: ${overflow}px`);
        for (const e of consoleErrors) console.error(`  console error: ${e}`);
        for (const r of failedRequests) console.error(`  failed request: ${r}`);
      }
      await page.click('#chat-trigger');
      await page.screenshot({ path: join(artifacts, `${prefix}${viewport.name}-chat.png`) });
      const chat = await page.evaluate((tags) => window.axe.run(document.getElementById('chat-widget'), {
        runOnly: { type: 'tag', values: tags }
      }), TAGS);
      // Reviewed in the screenshots: axe treats the greeting's wrapped inline
      // link as a partial overlap. Keep the raw finding, and independently
      // measure that specific message; never suppress violations or other nodes.
      const greetingReview = await page.evaluate(() => {
        const message = document.querySelector('.chat-msg-assistant');
        const viewport = document.querySelector('.chat-messages');
        const css = getComputedStyle(message);
        const link = getComputedStyle(message.querySelector('a'));
        const luminance = (color) => {
          const rgb = color.match(/[\d.]+/g).map(Number);
          if (rgb.length === 4 && rgb[3] !== 1) return NaN;
          return rgb.slice(0, 3).map(v => v / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4)
            .reduce((sum, v, i) => sum + v * [.2126, .7152, .0722][i], 0);
        };
        const ratio = (fg, bg) => (Math.max(luminance(fg), luminance(bg)) + .05) / (Math.min(luminance(fg), luminance(bg)) + .05);
        const m = message.getBoundingClientRect(), v = viewport.getBoundingClientRect();
        return { textRatio: ratio(css.color, css.backgroundColor), linkRatio: ratio(link.color, css.backgroundColor),
          unclipped: m.top >= v.top && m.bottom <= v.bottom && m.left >= v.left && m.right <= v.right };
      });
      const unreviewedChat = chat.incomplete.filter(finding => !(finding.id === 'color-contrast'
        && finding.nodes.every(node => node.target.length === 1 && node.target[0] === '.chat-msg')
        && greetingReview.textRatio >= 4.5 && greetingReview.linkRatio >= 4.5 && greetingReview.unclipped));
      if (chat.violations.length || unreviewedChat.length) {
        failures += 1;
        console.error('FAIL chat open', viewport.name, JSON.stringify([...chat.violations, ...chat.incomplete].map(v => ({ id: v.id, nodes: v.nodes.map(n => ({ target: n.target, summary: n.failureSummary })) }))));
      } else console.log(`PASS chat open @ ${viewport.name} — 0 violations; greeting review ${greetingReview.textRatio.toFixed(2)}:1 text, ${greetingReview.linkRatio.toFixed(2)}:1 link`);
      await page.click('#chat-close');
      const releaseSelector = isHome ? '#principles' : isRoadmap ? '#quarter-0' : isComparison ? '#options-heading' : isSales ? '#services' : 'main h1';
      // Avoid the global smooth-scroll transition in the screenshot.
      await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
      await page.evaluate(selector => document.querySelector(selector).scrollIntoView({ behavior: 'instant' }), releaseSelector);
      await page.screenshot({ path: join(artifacts, `${prefix}${viewport.name}-releases.png`) });
      for (const section of (isHome ? ['.experience', '.experience-grid', '.closing', 'footer'] : isRoadmap ? ['.roadmap-filters', '#quarter-2', '.signup', 'footer'] : isComparison ? ['#quote-heading', '.next-step', 'footer'] : isSales ? ['.section-nav', '#proof', '#intake', 'footer'] : ['footer'])) {
        await page.evaluate(selector => document.querySelector(selector).scrollIntoView({ behavior: 'instant' }), section);
        await page.screenshot({ path: join(artifacts, `${prefix}${viewport.name}-${section.replace(/[.#]/g, '')}.png`) });
      }
      evidence.push({ route, viewport, axeVersion: await page.evaluate(() => window.axe.version),
        violations: results.violations, incomplete: results.incomplete, reviewedIncomplete: reviewedIncomplete.map(v => v.id), silentVideoReview, overflow,
        skipVisible, skipWorks, focusVisible, reducedMotion, emailLinksWork,
        consoleErrors, failedRequests, chatViolations: chat.violations, chatIncomplete: chat.incomplete, greetingReview });
      await page.close();
    }
  }
  const noScript = await browser.newPage();
  await noScript.setJavaScriptEnabled(false);
  await noScript.setViewport({ width: 375, height: 812 });
  await noScript.setRequestInterception(true);
  noScript.on('request', req => req.url().startsWith(origin) || req.url().startsWith('data:') ? req.continue() : req.abort());
  for (const route of ROUTES) {
    await noScript.goto(origin + route, { waitUntil: 'networkidle0' });
    await checkReadingContent(noScript, route);
    const noScriptNavigation = await noScript.evaluate(() => {
      const nav = document.querySelector('nav[aria-label="Primary"]');
      return nav && nav.querySelectorAll('a').length >= 3 && [...nav.querySelectorAll('a')].every(a => {
        const r = a.getBoundingClientRect();
        return r.height >= 44 && r.width > 0 && r.left >= 0 && r.right <= innerWidth;
      });
    });
    if (!noScriptNavigation) throw new Error(`${route}: navigation must work without JavaScript`);
    evidence.push({ route, noScriptNavigation });
  }
  console.log('PASS keyboard skip, focus outline, reduced motion, and mobile navigation without JavaScript');
  await noScript.close();
  evidence.push(...await checkIntakeDelivery(browser, origin, artifacts));
} finally {
  await browser.close();
  server.close();
}

await writeFile(join(artifacts, 'axe-home.json'), JSON.stringify({ checkedAt: new Date().toISOString(), evidence }, null, 2));

console.log(
  failures === 0
    ? `\naxe-core: clean on ${ROUTES.length * VIEWPORTS.length} page × viewport combinations.`
    : `\naxe-core: ${failures} failing combination(s).`,
);
process.exit(failures === 0 ? 0 : 1);
