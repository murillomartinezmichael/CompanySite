import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';

const policies = readFileSync(new URL('../../dist/policies/full/index.html', import.meta.url), 'utf8');

it('defers the below-fold footer logo', () => {
  const footer = policies.match(/<footer\b[^>]*>([\s\S]*?)<\/footer>/)?.[1];
  const logo = footer?.match(/<img\b[^>]*>/)?.[0];
  expect(logo).toMatch(/\bloading="lazy"/);
});
it('treats the logo beside the brand name as decorative', () => {
  const brand = policies.match(/<a\b[^>]*class="m3-brand[^"]*"[^>]*>([\s\S]*?)<\/a>/)?.[1];
  expect(brand).toContain('M3MM');
  expect(brand?.match(/<img\b[^>]*>/)?.[0]).toMatch(/\balt(?:=""|(?=[\s>]))/);
});
