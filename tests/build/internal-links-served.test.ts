import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

// Cloudflare Pages answers /<route> with a 308 to /<route>/ (see
// served-url-canonical.test.ts). An internal link to the no-slash form costs
// every visitor an extra round trip per click (about 100 ms measured live on
// 2026-11-30, more on mobile), and structured-data URLs that redirect are not
// the canonical URL. Every link to a built page must use the served form.
const dist = fileURLToPath(new URL('../../dist/', import.meta.url));

function pages(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const abs = join(dir, name);
    if (statSync(abs).isDirectory()) return pages(abs);
    return name.endsWith('.html') ? [abs] : [];
  });
}

/** True when the path names a directory route that dist serves at path + '/'. */
function redirectsToSlash(path: string): boolean {
  if (path === '' || path.endsWith('/')) return false;
  return existsSync(join(dist, path, 'index.html'));
}

function pathOf(url: string): string | null {
  if (url.startsWith('https://m3mm.net/')) url = url.slice('https://m3mm.net'.length);
  if (!url.startsWith('/') || url.startsWith('//')) return null;
  return url.split(/[?#]/)[0];
}

describe('internal links use the served (trailing-slash) URL', () => {
  const files = pages(dist);
  it('finds the built pages', () => expect(files.length).toBeGreaterThan(40));

  const offenders: string[] = [];
  for (const file of files) {
    const html = readFileSync(file, 'utf8');
    const urls = [
      ...[...html.matchAll(/\shref="([^"]+)"/g)].map((m) => m[1]),
      ...[...html.matchAll(/\saction="([^"]+)"/g)].map((m) => m[1]),
      ...[...html.matchAll(/"(?:url|item|target|@id)":"(https:\/\/m3mm\.net\/[^"]*)"/g)].map((m) => m[1]),
    ];
    for (const url of urls) {
      const path = pathOf(url);
      if (path !== null && redirectsToSlash(path)) {
        offenders.push(`${relative(dist, file)}: ${url}`);
      }
    }
  }

  it('no link points at a URL that answers 308', () => {
    expect([...new Set(offenders.map((o) => o.split(': ')[1]))].sort()).toEqual([]);
  });
});
