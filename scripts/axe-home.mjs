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

const ROUTES = ['/', '/process/', '/roadmap/', '/services/web/', '/compare/website-options/',
  '/audit/', '/start/', '/start/thanks/', '/thanks/', '/resume/', '/policies/',
  '/accessibility/', '/roadmap/thanks/', '/for/construction/', '/for/home-services/', '/for/outdoor-living/', '/for/roofing/', '/for/landscaping/', '/for/hvac/', '/services/', '/projects/', '/roadmaps/', '/about/', '/contact/', '/es/servicios/', '/roadmaps/infrastructure/', '/roadmaps/infrastructure/hardware/'];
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

/** Dropdowns on a page from each build: mouse, keyboard, Escape with focus return, and the phone menu. */
async function checkMenus(browser, origin) {
  for (const route of ['/', '/services/']) {
    const page = await browser.newPage();
    await page.setRequestInterception(true);
    page.on('request', req => req.url().startsWith(origin + '/api/') ? req.respond({ status: 204 }) : req.continue());
    const open = () => page.$$eval('[data-nav-item]', items => items.filter(item => item.querySelector('.nav-menu').checkVisibility()).map(item => item.querySelector('.nav-top').textContent.trim()));
    const expectOpen = async (names, step) => {
      const actual = await open();
      if (JSON.stringify(actual) !== JSON.stringify(names)) throw new Error(`${route} menu, ${step}: open ${JSON.stringify(actual)}, expected ${JSON.stringify(names)}`);
    };
    await page.setViewport({ width: 1440, height: 900 });
    await page.goto(origin + route, { waitUntil: 'networkidle0' });
    await expectOpen([], 'on load');
    await page.hover('[data-nav-item]:nth-child(2) .nav-top');
    await expectOpen(['Services'], 'mouse over Services');
    await page.click('[data-nav-item]:nth-child(2) .nav-toggle');
    await expectOpen(['Services'], 'click while hovering');
    await page.mouse.move(5, 700);
    await expectOpen([], 'mouse away');
    await page.focus('[data-nav-item]:nth-child(3) .nav-toggle');
    await page.keyboard.press('Enter');
    await expectOpen(['Projects'], 'Enter on the arrow');
    await page.keyboard.press('Tab');
    await expectOpen(['Projects'], 'Tab into the list');
    await page.keyboard.press('Escape');
    await expectOpen([], 'Escape');
    if (!await page.evaluate(() => document.activeElement.matches('[data-nav-item]:nth-child(3) .nav-toggle'))) throw new Error(`${route} menu: Escape must return focus to the arrow`);
    await page.setViewport({ width: 375, height: 812 });
    await page.reload({ waitUntil: 'networkidle0' });
    await page.click('.m3-menu');
    await page.click('[data-nav-item]:nth-child(5) .nav-toggle');
    await expectOpen(['Contact'], 'phone menu');
    const small = await page.$$eval('#company-navigation :is(a,button)', els => els.filter(el => el.checkVisibility() && el.getBoundingClientRect().height < 44).map(el => el.textContent.trim()));
    if (small.length) throw new Error(`${route} phone menu: targets under 44px: ${small.join(', ')}`);
    await page.close();
  }
  console.log('PASS dropdown menus: mouse, keyboard, Escape and phone');
}

const artifacts = join(ROOT, 'output', 'design-qa');
await mkdir(artifacts, { recursive: true });
try {
  for (const viewport of VIEWPORTS) {
    for (const route of ROUTES) {
      const page = await browser.newPage();
      const isHome = route === '/';
      const isRoadmap = route === '/roadmap/';
      const isComparison = route === '/compare/website-options/';
      const isSales = route === '/services/web/';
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
        const footerContact = document.querySelector('footer [data-cta="footer-contact"],footer [data-cta="home-footer-contact"]');
        const urgentEmail = document.querySelector('[data-cta="thanks-urgent-email"]');
        // The footer opens the contact page; it must never open a mail app.
        return ['/contact/', '/es/contacto/'].includes(footerContact?.getAttribute('href')) && !document.querySelector('footer a[href^="mailto:"]')
          && (!urgentEmail || (urgentEmail.textContent.trim() === 'email me directly'
            && new URL(urgentEmail.href).searchParams.get('subject')?.startsWith('Urgent')));
      });
      if (!emailLinksWork) throw new Error(`${route}: footer contact or email links lost their label or destination`);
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
      // The panel is opaque, but axe also looks at the page behind it: when a line of wrapped text has
      // different page content behind it than the next line, axe reports "partially overlaps" instead of
      // a ratio. Measure exactly those elements here: solid background, nothing on top, inside the panel.
      const overlapped = chat.incomplete.filter(finding => finding.id === 'color-contrast').flatMap(finding => finding.nodes)
        .filter(node => node.target.length === 1 && node.any.every(check => check.data?.messageKey === 'elmPartiallyObscuring'));
      const measured = await page.evaluate((targets) => {
        const channels = (color) => color.match(/[\d.]+/g).map(Number);
        const opaque = (color) => { const c = channels(color); return c.length === 3 || c[3] === 1; };
        const luminance = (color) => channels(color).slice(0, 3).map(v => v / 255)
          .map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4)
          .reduce((sum, v, i) => sum + v * [.2126, .7152, .0722][i], 0);
        const ratio = (a, b) => (Math.max(luminance(a), luminance(b)) + .05) / (Math.min(luminance(a), luminance(b)) + .05);
        const view = document.querySelector('.chat-messages').getBoundingClientRect();
        return targets.map(target => {
          const element = document.querySelector(target);
          let solid = element, painted = false;
          while (solid && !opaque(getComputedStyle(solid).backgroundColor)) {
            painted ||= getComputedStyle(solid).backgroundImage !== 'none';
            solid = solid.parentElement;
          }
          const text = document.createRange();
          text.selectNodeContents(element);
          const visible = [...text.getClientRects()].every(r => r.top >= view.top && r.bottom <= view.bottom && r.left >= view.left && r.right <= view.right
            && element.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)));
          const color = getComputedStyle(element).color;
          const contrast = solid && !painted && opaque(color) ? ratio(color, getComputedStyle(solid).backgroundColor) : 0;
          return { target, contrast: Number(contrast.toFixed(2)), visible };
        });
      }, overlapped.map(node => node.target[0]));
      const proven = new Set(measured.filter(item => item.visible && item.contrast >= 4.5).map(item => item.target));
      const unreviewedChat = chat.incomplete.filter(finding => !(finding.id === 'color-contrast' && finding.nodes.every(node => proven.has(node.target[0]))));
      if (chat.violations.length || unreviewedChat.length) {
        failures += 1;
        console.error('FAIL chat open', label, JSON.stringify([...chat.violations, ...unreviewedChat].map(v => ({ id: v.id, nodes: v.nodes.map(n => ({ target: n.target, summary: n.failureSummary })) }))), JSON.stringify(measured));
      } else console.log(`PASS chat open ${label} — 0 violations${measured.length ? '; measured ' + measured.map(item => `${item.target} ${item.contrast}:1`).join(', ') : ''}`);
      await page.click('#chat-close');
      const releaseSelector = isHome ? '#philosophy' : isRoadmap ? '#quarter-0' : isComparison ? '#options-heading' : isSales ? '#products' : 'main h1';
      // Avoid the global smooth-scroll transition in the screenshot.
      await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
      await page.evaluate(selector => document.querySelector(selector).scrollIntoView({ behavior: 'instant' }), releaseSelector);
      await page.screenshot({ path: join(artifacts, `${prefix}${viewport.name}-releases.png`) });
      for (const section of (isHome ? ['#home-services', '#released', '#why', '#how-it-works', '#about', '#start', 'footer'] : isRoadmap ? ['.roadmap-filters', '#quarter-2', '.signup', 'footer'] : isComparison ? ['#quote-heading', '.next-step', 'footer'] : isSales ? ['#products', '#packages', 'footer'] : ['footer'])) {
        await page.evaluate(selector => document.querySelector(selector).scrollIntoView({ behavior: 'instant' }), section);
        await page.screenshot({ path: join(artifacts, `${prefix}${viewport.name}-${section.replace(/[.#]/g, '')}.png`) });
      }
      evidence.push({ route, viewport, axeVersion: await page.evaluate(() => window.axe.version),
        violations: results.violations, incomplete: results.incomplete, reviewedIncomplete: reviewedIncomplete.map(v => v.id), silentVideoReview, overflow,
        skipVisible, skipWorks, focusVisible, reducedMotion, emailLinksWork,
        consoleErrors, failedRequests, chatViolations: chat.violations, chatIncomplete: chat.incomplete, chatMeasured: measured });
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
  await checkMenus(browser, origin);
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
