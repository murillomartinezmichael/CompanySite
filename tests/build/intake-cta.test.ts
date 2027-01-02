import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url));
const read = (p: string) => readFileSync(root + p, 'utf8');

// CONVERSION_STANDARDS.md § 1 — no dead-end CTAs.
// The homepage links to the contact page; `/audit` and the landing pages render <Intake>. If Header or Footer emit a bare
// `#intake` href on any other page, the click scrolls to the top and the
// promise ("Free review") silently breaks. Header + Footer now accept a
// `path` prop and cross-navigate to `/audit#intake` on pages without the
// section. This test pins the wiring so a future page (about, pricing,
// etc.) cannot silently regress into a dead-end by forgetting the prop.

describe('Header + Footer thread `path` so intake CTAs never dead-end', () => {
  it('contains the intake glow so it cannot create horizontal mobile scroll', () => {
    const src = read('src/components/Intake.astro');
    expect(src).toMatch(/<section id="intake" class="[^"]*\boverflow-hidden\b/);
  });

  it('Header uses a real Contact destination rather than a missing intake fragment',()=>{const nav=read('dist/thanks/index.html').match(/<nav[^>]*id="company-navigation"[\s\S]*?<\/nav>/)?.[0];expect(nav).toContain('href="/contact/"');expect(nav).not.toMatch(/href="#/);expect(read('src/pages/contact.astro')).toContain('<Intake');});

  it('Footer derives an intakeHref from the current path', () => {
    for (const [page, href] of [['compare/website-options', '#intake'], ['thanks', '/audit/#intake']]) {
      const html = read(`dist/${page}/index.html`);
      const anchor = html.match(/<a\b[^>]*\sdata-cta="footer-intake"[^>]*>/)?.[0];
      expect(anchor, page).toContain(` href="${href}"`);
    }
  });

  it('every page that mounts Header or Footer passes its own path', () => {
    // Any .astro page that renders Header or Footer must forward its path.
    // Otherwise the components fall back to `/` and re-introduce the
    // dead-end on pages like /thanks and /accessibility.
    const pages: Array<{ file: string; expected: string }> = [
      { file: 'src/pages/index.astro', expected: '/' },
      { file: 'src/pages/compare/website-options.astro', expected: '/compare/website-options' },
      { file: 'src/pages/audit.astro', expected: '/audit' },
      { file: 'src/pages/start.astro', expected: '/start' },
      { file: 'src/pages/thanks.astro', expected: '/thanks' },
      { file: 'src/pages/accessibility.astro', expected: '/accessibility' },
      { file: 'src/pages/policies.astro', expected: '/policies' },
      // Trade landing pages (2026-07-19) — each mounts <Intake>, and
      // Header/Footer/Layout's hasIntakeOnPage now includes `/for/*` so
      // their CTAs stay same-page anchors instead of bouncing the visitor
      // to /audit mid-funnel.
      { file: 'src/pages/for/landscaping.astro', expected: '/for/landscaping' },
      { file: 'src/pages/for/hvac.astro', expected: '/for/hvac' },
      { file: 'src/pages/for/outdoor-living.astro', expected: '/for/outdoor-living' },
      { file: 'src/pages/for/roofing.astro', expected: '/for/roofing' },
      { file: 'src/pages/for/construction.astro', expected: '/for/construction' },
      { file: 'src/pages/for/home-services.astro', expected: '/for/home-services' },
    ];
    for (const { file, expected } of pages) {
      const src = read(file);
      const hasHeader = /<Header\b/.test(src);
      const hasFooter = /<Footer\b/.test(src);
      if (hasHeader) {
        expect(src, `${file} <Header> must forward path="${expected}"`)
          .toMatch(new RegExp(`<Header[^>]*\\bpath=(?:"${expected}"|\\{["']${expected}["']\\})`));
      }
      if (hasFooter) {
        expect(src, `${file} <Footer> must forward path="${expected}"`)
          .toMatch(new RegExp(`<Footer[^>]*\\bpath=(?:"${expected}"|\\{["']${expected}["']\\})`));
      }
    }
  });

  it('/thanks and /accessibility route intake CTAs to /audit#intake, never dead-end', () => {
    // Belt-and-suspenders: the Header/Footer logic above is the primary
    // guarantee. This asserts the two pages currently in this bucket
    // don't grow a rogue inline `#intake` link that would still dead-end
    // even if Header/Footer were fixed.
    for (const file of ['src/pages/thanks.astro', 'src/pages/accessibility.astro']) {
      const src = read(file);
      // Any inline anchor to #intake would be a fresh dead-end.
      expect(src, `${file} must not link directly to #intake`).not.toMatch(/href="#intake"/);
    }
  });

  it('Layout sticky-mobile CTA uses the same intakeHref pattern (no bare /audit fallback)', () => {
    // Sticky mobile is the TikTok-thumb primary CTA once the visitor
    // scrolls past the hero. Previously `href={path === '/audit' ? '#intake' : '/audit'}`
    // — the else branch dropped visitors at the top of /audit and forced
    // an extra scroll to reach the form. Now mirrors Header/Footer's
    // hasIntakeOnPage / intakeHref shape so the fallback lands the
    // visitor directly in the form.
    const src = read('src/layouts/Layout.astro');
    const pages = src.match(/const\s+hasIntakeOnPage\s*=([^;]+);/)?.[1] ?? '';
    for (const p of ['/contact', '/compare/website-options', '/audit', '/start']) {
      expect(pages, p).toMatch(new RegExp(`path\\s*===\\s*['"]${p.replace('/', '\\/')}['"]`));
    }
    expect(pages).toMatch(/path\.startsWith\(['"]\/for\/['"]\)/);
    // The homepage has no form, so its floating button must leave for one.
    expect(pages).not.toMatch(/path\s*===\s*['"]\/['"]/);
    expect(src).toMatch(/const\s+stickyIntakeHref\s*=\s*hasIntakeOnPage\s*\?\s*['"]#intake['"]\s*:\s*['"]\/audit\/#intake['"]/);
    // The sticky anchor now uses the derived href — the literal bare
    // `/audit` fallback shape must be gone.
    expect(src).not.toMatch(/href=\{path\s*===\s*['"]\/audit['"]\s*\?\s*['"]#intake['"]\s*:\s*['"]\/audit['"]\}/);
    // And the sticky <a> is wired to the new variable name.
    expect(src).toMatch(/id=["']sticky-cta["'][\s\S]{0,200}href=\{stickyIntakeHref\}/);
  });
});

describe('sticky mobile CTA label', () => {
  const layout = readFileSync(root + 'src/layouts/Layout.astro', 'utf8');
  const sticky = layout.match(/<a\s+id="sticky-cta"[\s\S]*?<\/a>/)?.[0] ?? '';

  it('names the action with a word site audits recognise as a contact CTA', () => {
    // Teardown/SiteAudit count a floating CTA only if its text has call|quote|estimate|book|schedule|contact.
    // "Free review" alone read as "no always-visible contact button" (m3mm.net, 2026-11-30).
    expect(sticky).toContain('<span>Book a free review</span>');
    expect(sticky).toMatch(/\b(call|quote|estimate|book|schedule|contact)\b/i);
  });

  it('keeps the visible label as its accessible name (WCAG 2.5.3)', () => {
    expect(sticky).not.toMatch(/aria-label=/);
  });
});

it('sticky mobile CTA is at least 48px tall (Google tap size)', () => {
  const css = readFileSync(root + 'src/styles/global.css', 'utf8');
  const rule = css.match(/\.sticky-cta \{[^}]*\}/)?.[0] ?? '';
  expect(rule).toMatch(/min-height:\s*48px/);
});

describe('Studio routes visitors to one inquiry form per language', () => {
  for (const [prefix,contact,audit] of [['','contact','audit'],['es/','contacto','revision']]) {
    const home=read('dist/'+prefix+'index.html')
    const dest='/'+prefix+contact+'/'
    const review='/'+prefix+audit+'/'
    if (!prefix) {
      it('keeps the form off the English home and sends each start link to the contact page', () => {
        expect(home).not.toContain('action="/api/lead"')
        for (const [cta, href] of [['home-start',dest],['home-contact',dest],['home-footer-contact',dest],['sticky-mobile','/audit/#intake']]) {
          const anchor = home.match(new RegExp('<a[^>]*data-cta="'+cta+'"[^>]*>'))?.[0]
          expect(anchor, cta).toContain('href="'+href+'"')
        }
      })
    } else it('keeps forms and prices off '+prefix+'home and links directly to contact',()=>{
      expect(home).not.toContain('action="/api/lead"')
      expect(home.split('<main')[1].split('</main>')[0]).not.toContain('$500')
      for(const cta of ['home-start','home-contact']){
        expect(home.match(new RegExp('<a[^>]*data-cta="'+cta+'"[^>]*>'))?.[0]).toContain('href="'+dest+'"')
      }
    })
    for(const route of [dest,review]){
      const page=read('dist'+route+'index.html')
      it(route+' provides one attributed intake with a working jump link',()=>{
        expect(page.match(/<form id="intake-form"/g)).toHaveLength(1)
        expect(page).toContain('id="intake"')
        expect(page).toContain('name="source" value="contact-page"')
        expect(page.match(/<a[^>]*id="sticky-cta"[^>]*>/)?.[0]).toContain('href="#intake"')
      })
      it(route+' supports all inquiry modes and referral fields',()=>{
        const form=page.match(/<form id="intake-form"[\s\S]*?<\/form>/)?.[0]||''
        for(const name of ['name','email','businessType','currentUrl','frustration','referredBy','service'])expect(form).toContain('name="'+name+'"')
        for(const value of ['book:project','book:free-review','general'])expect(form).toContain('value="'+value+'"')
        expect(form).toMatch(/<textarea[^>]*name="frustration"[^>]*required/)
        expect(form).toContain('action="/api/lead"')
      })
    }
  }
})
describe('chat widget review link follows the page', () => {
  const link = (page: string) => read(page).match(/<a[^>]*data-cta="chat-widget-review-link"[^>]*>/)?.[0] ?? '';
  it('jumps to the on-page form where there is one', () => {
    for (const page of ['dist/audit/index.html', 'dist/start/index.html', 'dist/for/roofing/index.html'])
      expect(link(page), page).toContain('href="#intake"');
  });
  it('goes to /audit#intake elsewhere', () => {
    for (const page of ['dist/index.html', 'dist/contact/index.html','dist/services/index.html', 'dist/about/index.html'])
      expect(link(page), page).toContain('href="/audit/#intake"');
  });
});

