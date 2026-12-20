import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url));
const read = (path: string) => readFileSync(root + path, 'utf8');

describe('website-department objection-handling FAQ', () => {
  const faq = read('src/components/Faq.astro');
  const websites = read('src/pages/compare/website-options.astro');

  it('renders between Services and Intake in the website department', () => {
    expect(websites).toMatch(/import Faq from ['"]@\/components\/Faq\.astro['"]/);
    expect(websites).toContain('<Services />');
    expect(websites.indexOf('<Services />')).toBeLessThan(websites.indexOf('<Faq />'));
    expect(websites.indexOf('<Faq />')).toBeLessThan(websites.indexOf('<Intake />'));
  });

  it('uses native disclosure controls with an accessible section label and no custom script', () => {
    expect(faq).toMatch(/<section[^>]*id="faq"[^>]*aria-labelledby="faq-heading"/);
    expect(faq).toContain('<details');
    expect(faq).toContain('<summary');
    expect(faq).toMatch(/id="faq-heading"/);
    expect(faq).not.toMatch(/<script\b/);
  });

  it('answers all six confirmed-scope objections', () => {
    expect(faq.match(/^\s{4}question:/gm)).toHaveLength(6);
    for (const fact of ['$500', '$1,000-$2,000', 'over $2,000', 'You own the code', 'under $500', 'within 24 hours']) {
      expect(read('dist/compare/website-options/index.html').match(/<section id="faq"[\s\S]*?<\/section>/)?.[0], `FAQ must keep confirmed fact: ${fact}`).toContain(fact);
    }
  });

  it('routes the free-review CTA to the mounted intake with funnel metadata', () => {
    expect(faq).toMatch(/href="#intake"[\s\S]{0,240}data-cta="faq-review"[\s\S]{0,120}data-section="faq"[\s\S]{0,120}data-intent="book:free-review"/);
  });

  it('attributes the under-$500 SiteGuide downshift and uses a reserved intent', () => {
    const html = read('dist/compare/website-options/index.html');
    const anchor = html.match(/<a\b[^>]*\sdata-cta="faq-siteguide"[^>]*>/)?.[0];
    const href = anchor?.match(/\shref="([^"]+)"/)?.[1].replaceAll('&amp;', '&');
    expect(href).toBe(
      'https://siteguide-production.up.railway.app/demos?utm_source=m3mm&utm_medium=faq&utm_campaign=downshift&utm_content=faq-under-500',
    );
    expect(anchor).toContain('data-section="faq"');
    expect(anchor).toContain('data-intent="product:siteguide"');
  });

  it('keeps visible keyboard focus styling on each disclosure summary', () => {
    expect(faq).toMatch(/<summary[^>]*focus-visible:ring-2[^>]*focus-visible:ring-clay/);
    expect(faq).toMatch(/<div class="max-w-2xl pb-7 pt-2 pr-10 text-bone-dim">/);
  });
});
