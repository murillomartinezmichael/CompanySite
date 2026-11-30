import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Every built form that posts to /api/lead must carry the five utm_* hidden
// inputs, or a visitor who landed from a tagged bio link sends no source.
// The /roadmap "Follow a build" form had none (found 2026-11-30, round 8);
// fillUtmFields fills them from the tab's landing tags.
const dist = fileURLToPath(new URL('../../dist/', import.meta.url));
const UTM = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];

function pages(dir: string): string[] {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? pages(p) : n.endsWith('.html') ? [p] : [];
  });
}

describe.skipIf(!existsSync(dist))('built lead forms carry UTM fields (needs `npm run build` first)', () => {
  const forms = pages(dist).flatMap((file) =>
    [...readFileSync(file, 'utf8').matchAll(/<form\b[^>]*action="\/api\/lead"[^>]*>([\s\S]*?)<\/form>/g)]
      .map((m) => ({ file: file.slice(dist.length), body: m[1] })));

  it('finds the lead forms', () => expect(forms.length).toBeGreaterThanOrEqual(3));
  it('every one has all five utm_* inputs', () => {
    const missing = forms.flatMap(({ file, body }) =>
      UTM.filter((k) => !new RegExp(`<input[^>]*name="${k}"`).test(body)).map((k) => `${file}: ${k}`));
    expect(missing).toEqual([]);
  });
});
