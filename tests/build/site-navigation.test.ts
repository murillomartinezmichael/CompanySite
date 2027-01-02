import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { activeSection, footerColumns, legalLinks, primaryNav } from '../../src/config/navigation';

const page = (route: string) => readFileSync(new URL('../../dist' + route + 'index.html', import.meta.url), 'utf8');
const header = (html: string) => html.match(/<nav\b[^>]*aria-label="Primary"[^>]*>[\s\S]*?<\/nav>/)?.[0] ?? '';
const footer = (html: string) => html.match(/<footer\b[\s\S]*?<\/footer>/)?.[0] ?? '';
const links = (html: string) => [...html.matchAll(/<a\b[^>]*>/g)].map(m => m[0]);

// One page from each place a header and footer are rendered, in both languages.
const PAGES: Array<[string, boolean]> = [
  ['/', false], ['/process/', false], ['/thanks/', false], ['/resume/', false], ['/for/roofing/', false],
  ['/services/', false], ['/services/web/', false], ['/projects/', false], ['/contact/', false], ['/policies/', false], ['/roadmaps/', false],
  ['/es/', true], ['/es/servicios/', true], ['/es/contacto/', true],
];

describe.each(PAGES)('menu and footer on %s', (route, es) => {
  const html = page(route);

  it('gives every menu item its own dropdown', () => {
    const nav = header(html);
    for (const item of primaryNav(es)) {
      expect(nav).toContain(`href="${item.href}"`);
      expect(nav).toMatch(new RegExp(`<button[^>]*aria-expanded="false"[^>]*aria-controls="nav-menu-${item.key}"`));
      const menu = nav.split(`id="nav-menu-${item.key}"`)[1]?.split('</ul>')[0] ?? '';
      for (const child of item.children) expect(menu, child.label).toContain(`href="${child.href}"`);
    }
  });

  it('keeps the footer to links, with the legal line last', () => {
    const foot = footer(html);
    for (const link of footerColumns(es).flatMap(column => column.links)) expect(foot, link.label).toContain(`href="${link.href}"`);
    expect(foot).not.toMatch(/mailto:|data-em-u|<details/);
    const legal = foot.split('footer-legal')[1];
    expect(legal).toMatch(/©\s*\d{4} M³MM\./);
    const order = legalLinks(es).map(link => legal.indexOf(`href="${link.href}"`));
    expect(order.every((at, i) => at > 0 && (i === 0 || at > order[i - 1]))).toBe(true);
  });

  it('tracks every menu and footer link', () => {
    for (const tag of [...links(header(html)), ...links(footer(html))]) {
      expect(tag).toMatch(/\sdata-cta="[^"]+"/);
      expect(tag).toMatch(/\sdata-section="[^"]+"/);
    }
  });
});

describe('navigation list', () => {
  it.each([false, true])('reaches every footer page from the menu too (es: %s)', es => {
    const path = (href: string) => href.split('#')[0];
    const menu = new Set(primaryNav(es).flatMap(item => [item, ...item.children]).map(link => path(link.href)));
    for (const link of [...footerColumns(es).flatMap(column => column.links), ...legalLinks(es)])
      expect(menu.has(path(link.href)), link.href).toBe(true);
  });

  it('lists the roadmaps under Resources, without the website review', () => {
    const resources = (es: boolean) => footerColumns(es)[2].links.map(link => link.href);
    expect(resources(false)).toEqual(['/roadmaps/', '/roadmap/', '/roadmaps/infrastructure/']);
    expect(resources(true)).toEqual(['/es/planes/', '/es/proyectos/plan/', '/es/planes/infraestructura/']);
  });

  it('puts FAQs on the contact page and nowhere else in the menu', () => {
    for (const es of [false, true]) {
      const contact = primaryNav(es).find(item => item.key === 'contact')!;
      expect(contact.children.find(link => link.key === 'faq')?.href).toBe(contact.href + '#faq');
      expect(page(contact.href)).toContain('id="faq"');
    }
  });

  it('marks the section a page belongs to', () => {
    for (const [path, section] of [['/', 'home'], ['/es/', 'home'], ['/services/web/', 'services'], ['/es/servicios/ia/', 'services'], ['/for/hvac', 'services'],
      ['/roadmap/teardown/', 'projects'], ['/es/proyectos/', 'projects'], ['/process', 'about'], ['/policies/', 'about'], ['/audit', 'contact'], ['/es/revision/', 'contact'],
      ['/estimate', ''], ['/thanks', '']])
      expect(activeSection(path), path).toBe(section);
  });
});
