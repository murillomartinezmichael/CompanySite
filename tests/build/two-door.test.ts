import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url));
const read = (path: string) => readFileSync(root + path, 'utf8');

// Competitor research 2026-07-19 (TODO.md § vetted upgrades, medium/M flow):
// GoLive forks traffic at the top — 'Shop Templates' vs 'Hire Our Team' —
// so wrong-budget visitors route instead of bouncing. Our only above-fold
// path was the custom lane; SiteGuide first appeared as Services card 3.
// This pins the two-door chooser directly under the Hero: door placement,
// both funnel wirings, and the price framing (established copy — 'from
// $500' custom, 'under $500' templates — so the fork can't drift into a
// pricing claim the Services ladder doesn't back).

describe('two-door chooser under the Hero', () => {
  const websites = read('src/pages/compare/website-options.astro');
  const twoDoor = read('src/components/TwoDoor.astro');

  it('renders between Hero and Proof in the website department', () => {
    expect(websites).toMatch(/import TwoDoor from ['"]@\/components\/TwoDoor\.astro['"]/);
    expect(websites).toContain('<h1 id="comparison-heading">');
    expect(websites.indexOf('<h1 id="comparison-heading">')).toBeLessThan(websites.indexOf('<TwoDoor />'));
    expect(websites.indexOf('<TwoDoor />')).toBeLessThan(websites.indexOf('<Proof />'));
  });

  it('custom door lands in the on-page intake with funnel metadata', () => {
    expect(twoDoor).toMatch(/href="#intake"[\s\S]{0,300}data-cta="door-custom"[\s\S]{0,120}data-section="two-door"[\s\S]{0,120}data-intent="book:free-review"/);
  });

  it('template door routes to SiteGuide on its own UTM lane, in a new tab', () => {
    const html = read('dist/compare/website-options/index.html');
    const anchor = html.match(/<a\b[^>]*\sdata-cta="door-siteguide"[^>]*>/)?.[0];
    const href = anchor?.match(/\shref="([^"]+)"/)?.[1].replaceAll('&amp;', '&');
    expect(href).toBe(
      'https://siteguide-production.up.railway.app/demos?utm_source=m3mm&utm_medium=two-door&utm_campaign=downshift&utm_content=hero-two-door',
    );
    expect(anchor).toContain('data-section="two-door"');
    expect(anchor).toContain('data-intent="product:siteguide"');
    expect(anchor).toContain('target="_blank"');
    expect(anchor).toContain('rel="noopener"');
  });

  it('price framing matches the Services ladder (no invented numbers)', () => {
    const html = read('dist/compare/website-options/index.html');
    expect(html).toContain('Custom site, one engineer, from $500');
    expect(html).toContain('Off-the-shelf template, under $500');
    // Established storefront fact (mirrors /thanks): twelve templates in a
    // working test storefront. If SiteGuide's catalog changes, update both.
    expect(twoDoor).toContain('Twelve one-page SiteGuide templates');
  });
});
