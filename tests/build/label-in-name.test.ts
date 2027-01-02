import { describe, expect, it } from 'vitest';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// WCAG 2.5.3: a speech-control user says the words they see, so a link's aria-label must contain its
// visible text. CI's axe gate visits key routes only; this covers the shared logo and every case study.
const DIST = join(process.cwd(), 'dist');
const projects = join(DIST, 'projects');
const norm = (s: string) => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/[^\p{L}\p{N}]+/gu, ' ').trim().toLowerCase();

describe.skipIf(!existsSync(projects))('links: accessible name contains the visible text', () => {
  const pages = ['index.html', ...readdirSync(projects, { withFileTypes: true })
    .filter((d) => d.isDirectory()).map((d) => join('projects', d.name, 'index.html'))]
    .filter((p) => existsSync(join(DIST, p)));

  it.each(pages)('%s', (path) => {
    const html = readFileSync(join(DIST, path), 'utf8');
    const links = [...html.matchAll(/<a\s[^>]*?aria-label="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g)]
      .filter(([tag]) => /class="m3-brand|data-cta="(?:project-open|home-language)"/.test(tag));
    if (!html.includes('http-equiv="refresh"')) expect(links.length).toBeGreaterThan(0);
    for (const [, label, text] of links) expect(norm(label)).toContain(norm(text));
  });
});
