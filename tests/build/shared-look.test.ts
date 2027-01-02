import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';

const source = (path: string) => readFileSync(new URL('../../' + path, import.meta.url), 'utf8');
const page = (route: string) => source('dist' + (route === '/404' ? '/404.html' : route + 'index.html'));

// Every kind of page from both builds (src/ and studio/), in both languages.
const PAGES = [
  '/', '/process/', '/for/roofing/', '/compare/website-options/', '/start/', '/start/thanks/', '/thanks/', '/roadmap/thanks/', '/404',
  '/resume/', '/policies/full/', '/release-directory/', '/projects/ariesoutdoorliving/',
  '/services/', '/services/web/', '/projects/', '/about/', '/contact/', '/policies/', '/accessibility/', '/audit/', '/roadmaps/', '/roadmap/', '/roadmaps/infrastructure/',
  '/es/', '/es/servicios/', '/es/proyectos/', '/es/nosotros/', '/es/contacto/', '/es/politicas/', '/es/planes/', '/es/proyectos/plan/',
];

describe('every public page shares the homepage look', () => {
  it('both page templates load the same style sheet, older sheets first', () => {
    expect(source('src/layouts/Layout.astro')).toContain("import '@/styles/house.css'");
    expect(source('studio/pages/[...route].astro')).toContain("import '../../src/styles/house.css'");
    for (const sheet of ['redesign', 'interior']) expect(source('src/styles/house.css')).toContain(`@import './${sheet}.css'`);
  });

  it.each(PAGES)('%s starts dark, follows the saved choice, and has one page title', route => {
    const html = page(route);
    expect(html).toMatch(/<html\b[^>]*data-theme="dark"/);
    expect(html).toMatch(/<body\b[^>]*class="[^"]*m3-redesign/);
    expect(html).toContain('m3mm-theme');
    expect(html).not.toContain('studio-theme');
    expect(html.match(/<h1\b/g)).toHaveLength(1);
  });

  it('the Spanish homepage has the same sections as the English one', () => {
    const sections = (route: string) => [...page(route).matchAll(/<section\b[^>]*\sid="([^"]+)"/g)].map(match => match[1]);
    expect(sections('/').length).toBeGreaterThan(6);
    expect(sections('/es/')).toEqual(sections('/'));
  });
});
