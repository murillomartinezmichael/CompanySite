import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';

const read = (route: string) => readFileSync(new URL('../../dist/' + route + 'index.html', import.meta.url), 'utf8');
const anchor = (html: string, cta: string) => html.match(new RegExp('<a\\b[^>]*data-cta="' + cta + '"[^>]*>'))?.[0];

describe('M3MM feedback: default-open navigation and footer directory', () => {
  for (const [route, policy, spanish] of [['', '/policies/', false], ['es/', '/es/politicas/', true], ['policies/full/', '/policies/', false]] as const) {
    it(route + 'renders the default-open menu and dedicated footer policy links', () => {
      const html = read(route);
      const toggle = html.match(/<button\b[^>]*aria-controls="(?:menu|company-navigation)"[^>]*>/)?.[0];
      expect(toggle).toContain('aria-expanded="true"');
      expect(toggle).toMatch(/\shidden(?=[\s=>])/);
      const footer = html.match(/<footer\b[^>]*>[\s\S]*?<\/footer>/)?.[0] ?? '';
      expect(footer).toContain('Modernize. Mobilize. Multiply.');
      expect(footer).toContain(spanish ? 'Creamos soluciones digitales que impulsan a las empresas.' : 'We build digital solutions that move businesses forward.');
      expect(footer).toContain(spanish ? 'Todos los derechos reservados.' : 'All rights reserved.');
      for (const cta of ['home','services','projects','roadmaps','about','contact','privacy','terms','email','website','social']) {
        expect(anchor(footer, 'footer-' + cta), cta).toBeDefined();
      }
      expect(anchor(footer,'footer-privacy')).toContain('href="' + policy + '#privacy-policy"');
      expect(anchor(footer,'footer-terms')).toContain('href="' + policy + '#terms-of-service"');
    });
  }

  for (const [route, headings] of [
    ['policies/', ['Privacy Policy', 'Terms of Service']],
    ['es/politicas/', ['Política de privacidad', 'Términos del servicio']],
  ] as const) {
    it(route + 'has distinct localized policy sections and preserves workplace policy', () => {
      const html = read(route);
      for (const id of ['privacy-policy','terms-of-service','covid-vaccination','accessibility']) expect(html).toContain('id="' + id + '"');
      for (const heading of headings) expect(html).toContain(heading);
      expect(html).toContain('href="/policies/full/"');
    });
  }
});
