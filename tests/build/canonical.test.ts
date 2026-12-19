import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url));
const read = (p: string) => readFileSync(root + p, 'utf8');

function walkAstro(dir: string): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir)) {
    const abs = join(dir, name);
    if (statSync(abs).isDirectory()) {
      out.push(...walkAstro(abs));
    } else if (name.endsWith('.astro')) {
      out.push(abs);
    }
  }
  return out;
}

const PROD_ORIGIN = 'https://m3mm.net';

// Every page renders <Layout path=…>. Layout derives canonical + og:url
// from that prop; if a page omits it, Layout's default (`'/'`) silently
// stamps the homepage URL onto every non-root page and duplicates the
// canonical across the site. Pin the wiring at both the Layout-source
// level and the per-page-invocation level.
//
// `noindex` marks pages whose <Layout> mounts with `noindex={true}` —
// they must ALSO be absent from sitemap.xml. A conversion dead-end like
// /thanks that leaks into sitemap.xml eats crawl budget on a page Google
// is asked not to index; a public page missing from the sitemap loses
// discovery. Pin both directions from one source of truth.
const PAGE_EXPECTATIONS: ReadonlyArray<{
  file: string;
  path: string;
  noindex?: boolean;
}> = [
  { file: 'src/pages/about.astro', path: '/about' },
  { file: 'src/pages/process.astro', path: '/process' },
  { file: 'src/pages/contact.astro', path: '/contact' },
  { file: 'src/pages/ai-solutions.astro', path: '/ai-solutions' },
  { file: 'src/pages/es/soluciones-ia.astro', path: '/es/soluciones-ia' },
  { file: 'src/pages/services.astro', path: '/services' },
  { file: 'src/pages/projects/index.astro', path: '/projects' },
  { file: 'src/pages/roadmaps/index.astro', path: '/roadmaps' },
  { file: 'src/pages/roadmaps/infrastructure.astro', path: '/roadmaps/infrastructure' },
  { file: 'src/pages/index.astro', path: '/' },
  { file: 'src/pages/audit.astro', path: '/audit' },
  { file: 'src/pages/start.astro', path: '/start' },
  { file: 'src/pages/thanks.astro', path: '/thanks', noindex: true },
  // Real not-found page (dist/404.html -> Pages serves it with status 404). Never in the sitemap.
  { file: 'src/pages/404.astro', path: '/404', noindex: true },
  { file: 'src/pages/accessibility.astro', path: '/accessibility' },
  { file: 'src/pages/policies.astro', path: '/policies' },
  { file: 'src/pages/roadmap.astro', path: '/roadmap' },
  { file: 'src/pages/websites.astro', path: '/websites' },
  { file: 'src/pages/compare/website-options.astro', path: '/compare/website-options' },
  { file: 'src/pages/for/construction.astro', path: '/for/construction' },
  { file: 'src/pages/for/hvac.astro', path: '/for/hvac' },
  { file: 'src/pages/for/home-services.astro', path: '/for/home-services' },
  { file: 'src/pages/for/landscaping.astro', path: '/for/landscaping' },
  { file: 'src/pages/for/outdoor-living.astro', path: '/for/outdoor-living' },
  { file: 'src/pages/for/roofing.astro', path: '/for/roofing' },
  { file: 'src/pages/start/thanks.astro', path: '/start/thanks', noindex: true },
  // A roadmap subscriber gets its own receipt: /thanks promises a recorded
  // video teardown, which is false for a follow request. noindex for the same
  // reason as every other receipt -- it eats crawl budget on a dead-end page.
  { file: 'src/pages/roadmap/thanks.astro', path: '/roadmap/thanks', noindex: true },
  // ADR 0001 — the résumé moved onto the hub from its own Worker property.
  { file: 'src/pages/resume.astro', path: '/resume' },
];

describe('canonical URL wiring', () => {
  it('dynamic project routes use their own canonical while private routes stay noindexed',()=>{expect(read('src/pages/projects/[slug].astro')).toContain('path={pagePath}');expect(read('src/pages/projects/[slug].astro')).toContain("pagePath='/projects/'+project.slug");expect(read('src/layouts/WorkspaceLayout.astro')).toContain('noindex,nofollow,noarchive');expect(read('public/sitemap.xml')).not.toMatch(/\/(workspace|investors)/);});
  it('astro.config.mjs pins site to the production origin', () => {
    const cfg = read('astro.config.mjs');
    expect(cfg).toMatch(new RegExp(`site:\\s*['"\`]${PROD_ORIGIN}['"\`]`));
  });

  it('Layout.astro emits <link rel="canonical"> from Astro.site', () => {
    const layout = read('src/layouts/Layout.astro');
    expect(layout).toMatch(/<link\s+rel="canonical"\s+href=\{canonical\}\s*\/>/);
    expect(layout).toMatch(/const canonical = new URL\(servedPath\(path\), Astro\.site\s*\?\?\s*['"]https:\/\/m3mm\.net['"]\)/);
  });

  it('Layout.astro keeps og:url in sync with canonical', () => {
    const layout = read('src/layouts/Layout.astro');
    expect(layout).toMatch(/property="og:url"\s+content=\{canonical\}/);
  });

  it('rendered source has no companysite-production.up.railway.app leakage', () => {
    // Pages, layout, and static config assets — anywhere the Railway
    // preview subdomain could sneak back into the shipped HTML.
    for (const path of [
      'src/layouts/Layout.astro',
      'src/pages/index.astro',
      'src/pages/websites.astro',
      'src/pages/audit.astro',
      'src/pages/thanks.astro',
      'src/pages/accessibility.astro',
      'src/pages/policies.astro',
      'public/_headers',
      'public/_redirects',
      'public/robots.txt',
      'public/sitemap.xml',
    ]) {
      expect(read(path)).not.toMatch(/companysite-production\.up\.railway\.app/i);
    }
  });

  it('sitemap.xml every <loc> uses the production origin', () => {
    // Canonical points to m3mm.net; if sitemap ever advertised a Railway
    // (or Cloudflare Pages preview) origin, Google would be told two
    // different absolute URLs for the same page and pick whichever won
    // its own de-dupe heuristic. Pin the origin at the sitemap level so
    // canonical + sitemap can't drift.
    const sitemap = read('public/sitemap.xml');
    const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
    expect(locs.length, 'sitemap.xml must list at least one URL').toBeGreaterThan(0);
    for (const loc of locs) {
      expect(loc, `sitemap.xml <loc> must use ${PROD_ORIGIN}: ${loc}`).toMatch(
        new RegExp(`^${PROD_ORIGIN.replace(/[.]/g, '\\.')}(/|$)`),
      );
    }
  });

  it('robots.txt Sitemap: directive points at the production sitemap URL', () => {
    // A stale Sitemap: line (Railway preview, wrong path, missing scheme)
    // silently costs crawl budget on the correct sitemap. Match the exact
    // production shape so a well-meaning edit can't lower-case the origin
    // or drop the scheme without failing here.
    const robots = read('public/robots.txt');
    expect(robots).toMatch(new RegExp(`^Sitemap:\\s+${PROD_ORIGIN.replace(/[.]/g, '\\.')}/sitemap\\.xml\\s*$`, 'm'));
  });

  it('every src/pages/*.astro file is covered by an expectation', () => {
    // If someone adds a new page and forgets to pin it here, the audit
    // silently rots. Enumerate the directory and diff against the list
    // — any *.astro file missing from PAGE_EXPECTATIONS fails.
    const disk = walkAstro(root + 'src/pages')
      .map((f) => relative(root, f).replace(/\\/g, '/'))
      .sort();
    const covered = [...PAGE_EXPECTATIONS.map((p) => p.file),'src/pages/projects/[slug].astro','src/pages/workspace/[...view].astro','src/pages/investors/[...legacy].astro','src/pages/roadmaps/infrastructure/[area].astro'].sort();
    expect(disk).toEqual(covered);
  });

  it('every page passes its own path= to <Layout> so canonical is per-page-correct', () => {
    // Layout.astro defaults `path='/'`. A page that omits `path=` will
    // render the homepage canonical, deduping SEO signal across the
    // site. Match the exact literal so a stray `path={someVar}` also
    // fails the pin (paths must be static + reviewable in source).
    for (const { file, path } of PAGE_EXPECTATIONS) {
      const src = read(file);
      expect(src, `${file} must mount <Layout path="${path}">`).toMatch(
        new RegExp(`<Layout\\b[^>]*\\bpath="${path}"`),
      );
    }
  });

  it('every noindex page declares noindex={true} on <Layout>', () => {
    // Layout defaults `noindex=false` (index,follow). If a page marked
    // noindex in PAGE_EXPECTATIONS drops the `noindex={true}` prop,
    // the meta robots tag flips silently and the page starts competing
    // with the real conversion surface (/audit) in TikTok-driven SERPs.
    for (const { file, noindex } of PAGE_EXPECTATIONS) {
      if (!noindex) continue;
      const src = read(file);
      expect(src, `${file} must mount <Layout noindex={true}>`).toMatch(
        /<Layout\b[^>]*\bnoindex=\{true\}/,
      );
    }
  });

  it('Layout.astro is the sole emitter of <link rel="canonical">', () => {
    // Two competing <link rel="canonical"> tags on a page make Google pick
    // one, silently. The audit above pins canonical wiring inside Layout —
    // but if a page or component ever renders its own canonical link, the
    // per-page pin still passes while the shipped HTML carries two. Walk
    // every .astro file under src/ and pin the emitter to Layout alone.
    const files = walkAstro(root + 'src');
    const emitters: string[] = [];
    for (const file of files) {
      const src = readFileSync(file, 'utf8');
      if (/<link\s+[^>]*rel=["']canonical["']/i.test(src)) {
        emitters.push(relative(root, file).replace(/\\/g, '/'));
      }
    }
    expect(emitters).toEqual(['src/layouts/Layout.astro']);
  });

  it('Layout.astro absolute URLs all pin to the production origin', () => {
    // JSON-LD schema.org emits `url` fields (organization, contactPoint,
    // OfferCatalog items) and the breadcrumb builder resolves relative
    // URLs against a hardcoded base. These `url`s compete with
    // <link rel="canonical"> as an origin signal to Google — if schema
    // says https://m3mm.net/audit and canonical resolves to a preview
    // origin, Google gets to pick. Pin every non-namespace absolute URL
    // in the Layout source to PROD_ORIGIN so an origin rename can't drift
    // the schema payload silently.
    const layout = read('src/layouts/Layout.astro');
    const urls = [...layout.matchAll(/https?:\/\/[^\s'"<>)]+/g)].map((m) => m[0]);
    // Semantic namespace identifiers (not content URLs) — allowlisted.
    const isNamespace = (u: string) =>
      u.startsWith('https://schema.org') || u.startsWith('http://www.w3.org');
    // The SiteGuide widget `<script src>` this used to exempt was removed
    // 2026-08-20 (replaced by the same-origin ChatWidget); no cross-origin
    // asset URL ships from Layout.astro anymore.
    const content = urls.filter((u) => !isNamespace(u));
    expect(content.length, 'Layout must contain at least one content URL').toBeGreaterThan(0);
    const originRe = new RegExp(`^${PROD_ORIGIN.replace(/[.]/g, '\\.')}(/|#|$)`);
    for (const url of content) {
      expect(url, `Layout absolute URL must be on ${PROD_ORIGIN}: ${url}`).toMatch(originRe);
    }
  });

  it('sitemap.xml membership matches per-page noindex', () => {
    // Google's guidance: never list a noindexed URL in sitemap.xml.
    // Inverse: any indexable public page missing from sitemap loses
    // discovery. Derive both from PAGE_EXPECTATIONS so a new page can't
    // land in one without the other.
    const sitemap = read('public/sitemap.xml');
    const locs = new Set(
      [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim()),
    );
    for (const { path, noindex } of PAGE_EXPECTATIONS) {
      // Sitemap always lists the fully-qualified URL. `/` becomes
      // `${PROD_ORIGIN}/`; anything else is the served slash form
      // (`/about` -> `/about/`, see tests/build/sitemap-served-urls.test.ts).
      const expected = path === '/' ? `${PROD_ORIGIN}/` : `${PROD_ORIGIN}${path}/`;
      if (noindex) {
        expect(locs, `${expected} is noindex — must NOT appear in sitemap.xml`).not.toContain(expected);
      } else {
        expect(locs, `${expected} is indexable — must appear in sitemap.xml`).toContain(expected);
      }
    }
  });
});
