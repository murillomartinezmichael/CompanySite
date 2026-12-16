import { describe, expect, it } from 'vitest';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { Script } from 'node:vm';

// An `import` pasted into an is:inline script is a syntax error: the browser drops the whole script. On
// 2026-12-15 that left every .reveal section on the live homepage invisible.
const DIST = join(process.cwd(), 'dist');

describe.skipIf(!existsSync(join(DIST, 'index.html')))('inline classic scripts parse', () => {
  const pages = readdirSync(DIST, { recursive: true }).map(String).filter((p) => p.endsWith('.html'));

  it.each(pages)('%s', (page) => {
    const html = readFileSync(join(DIST, page), 'utf8');
    for (const [, attrs, code] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
      const type = /\btype="([^"]*)"/.exec(attrs)?.[1];
      if (/\bsrc=/.test(attrs) || (type && type !== 'text/javascript')) continue;
      expect(() => new Script(code)).not.toThrow();
    }
  });
});
