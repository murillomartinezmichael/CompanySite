import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { servedPath } from '../../src/lib/servedUrl';

// Cloudflare Pages serves dist/<route>/index.html at /<route>/ and answers
// /<route> with a 308 to the slash form (verified live 2026-11-27:
// `curl -I https://m3mm.net/about` -> 308 Location https://m3mm.net/about/).
// A canonical / og:url that points at the redirecting form tells crawlers the
// preferred URL is one that never returns 200.
const dist = fileURLToPath(new URL('../../dist/', import.meta.url));

function pages(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const abs = join(dir, name);
    if (statSync(abs).isDirectory()) return pages(abs);
    return name === 'index.html' ? [abs] : [];
  });
}

describe('servedPath', () => {
  it('maps directory routes to the URL Pages serves with 200', () => {
    expect(servedPath('/')).toBe('/');
    expect(servedPath('/about')).toBe('/about/');
    expect(servedPath('/for/hvac')).toBe('/for/hvac/');
    expect(servedPath('/about/')).toBe('/about/');
    expect(servedPath('/404')).toBe('/404');
    expect(servedPath('/sitemap.xml')).toBe('/sitemap.xml');
  });
});

describe('built canonical + og:url', () => {
  // Match URL segments on Windows too. Private shells must never advertise
  // a public canonical, while every public directory retains both assertions.
  const routeFor = (file: string) => '/' + relative(dist, file).replace(/\\/g, '/').replace(/index\.html$/, '');
  const all = pages(dist);
  const files = all.filter((file) => !/^\/(workspace|investors|samples)\//.test(routeFor(file)));
  for (const file of all.filter((f) => /^\/(workspace|investors)\//.test(routeFor(f)))) {
    it(`${routeFor(file)} stays outside the public canonical set`, () => {
      expect(readFileSync(file, 'utf8')).not.toMatch(/<link[^>]+rel="canonical"/i);
    });
  }

  it('finds the public pages', () => expect(files.length).toBeGreaterThan(40));

  for (const file of files) {
    const route = routeFor(file);
    it(`${route} canonical is the served (trailing-slash) URL`, () => {
      const html = readFileSync(file, 'utf8');
      const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
      const ogUrl = html.match(/<meta property="og:url" content="([^"]+)"/)?.[1];
      expect(canonical).toBe(`https://m3mm.net${route}`);
      expect(ogUrl).toBe(canonical);
    });
  }
});
