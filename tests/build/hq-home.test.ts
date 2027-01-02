import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { DROPS, LAUNCH_STATS } from '../../src/config/roadmap';
import { EXPERIENCE } from '../../src/config/experience';

const root = fileURLToPath(new URL('../../', import.meta.url));
const read = (path: string) => readFileSync(root + path, 'utf8');

describe('m3mm.net is the umbrella hub', () => {
  const home = read('src/pages/index.astro');
  const websites = read('src/pages/compare/website-options.astro');

  it('keeps featured work, service information and roadmap destinations reachable', () => {
    const page = read('dist/index.html');
    for (const id of ['philosophy','home-services','released','why','how-it-works','about','start'])
      expect(page).toContain('id="' + id + '"');
    for (const url of ['/projects/', '/roadmaps/', '/process/', '/contact/'])
      expect(page).toContain('href="' + url + '"');
    expect(read('dist/roadmaps/index.html')).toContain('href="/roadmaps/infrastructure/"');
    expect(home).not.toContain('<RoadmapStage');
  });
  it('links every service and project card to its own section', () => {
    const page = read('dist/index.html');
    const hrefs = (prefix: string) => [...page.matchAll(new RegExp('<a[^>]*href="([^"]+)"[^>]*data-cta="' + prefix + '[^"]*"', 'g'))].map(m => m[1]);
    for (const [prefix, target, count] of [['home-service-', 'services', 4], ['home-project-', 'projects', 6]] as const) {
      const links = hrefs(prefix);
      expect(new Set(links).size, prefix).toBe(count);
      const destination = read('dist/' + target + '/index.html');
      for (const href of links) {
        expect(href).toMatch(new RegExp('^/' + target + '/#'));
        expect(destination, href).toContain(' id="' + href.split('#')[1] + '"');
      }
    }
    expect(page).toContain('href="https://ariesoutdoorliving.com/"');
  });

  it('gives each featured project plain words first and technical details after', () => {
    const cards = read('dist/index.html').split('id="released"')[1].split('</section>')[0].split('<article').slice(1);
    expect(cards).toHaveLength(6);
    for (const card of cards) expect(card.indexOf('class="question"')).toBeLessThan(card.indexOf('<details'));
    for (const card of cards) expect(card).toContain('Technical details');
    // Tool names belong in the technical part only.
    for (const item of EXPERIENCE) for (const text of [...item.question, ...item.plain])
      expect(text, item.id).not.toMatch(/C#|\.NET|SQL|Python|Jenkins|API|Linux|Docker|SVN|MCP/);
  });

  it('uses the same four step names on the homepage and Our Approach', () => {
    const section = (html: string, id: string) => html.split(`id="${id}"`)[1].split('</section>')[0];
    const names = (html: string) => [...html.matchAll(/<h3\b[^>]*>([^<]+)<\/h3>/g)].map(m => m[1].trim());
    const steps = ['Discover', 'Plan', 'Develop', 'Deliver'];
    expect(names(section(read('dist/index.html'), 'how-it-works'))).toEqual(steps);
    expect(names(section(read('dist/process/index.html'), 'phases-title'))).toEqual(steps);
  });

  it('keeps one authoritative public release registry for the directory and roadmap',()=>{expect(read('src/config/public-projects.ts')).toContain('PUBLIC_PROJECTS=DROPS.map');expect(read('src/pages/projects/index.astro')).toContain('PUBLIC_PROJECTS.map');expect(DROPS).toHaveLength(19);expect(LAUNCH_STATS.released).toBe(3);expect(LAUNCH_STATS.next).toBe(1);expect(LAUNCH_STATS.testing).toBe(2);});

  it('pins the public launch truth Michael chose', () => {
    // 2026-12-10: Michael declared AriesOutdoorLiving out; V2 is the release, not a separate drop.
    expect(DROPS.filter((drop) => drop.status === 'released').map((drop) => drop.name)).toEqual(['M3MM Hub', 'AriesOutdoorLiving', "Michael's Resume + Career Site"]);
    // 2026-12-11: Michael chose Teardown (formerly listed as SiteAudit) as the next official release.
    expect(DROPS.filter((drop) => drop.status === 'next').map((drop) => drop.name)).toEqual(['Teardown']);
    expect(DROPS.find((drop) => drop.name === 'SiteAudit')).toBeUndefined();
    const teardown = DROPS.find((drop) => drop.name === 'Teardown')!;
    expect(teardown.blurb).not.toMatch(/claude|tiktok|ai-drafted|ai-powered/i);  // the product has no AI and no TikTok script
    expect(teardown.year).not.toMatch(/^\d{4}$/);  // no release date is promised
    expect(DROPS.filter((drop) => /aries/i.test(drop.name))).toHaveLength(1);
    expect(DROPS.filter((drop) => drop.status === 'testing').map((drop) => drop.name)).toEqual([
      'SiteGuide',
      'AIMA — AI Manual Assistant',
    ]);

    const big7 = DROPS.find((drop) => drop.name === 'Big7 Construction');
    expect(big7?.status).toBe('upcoming');
    expect(big7?.quarter).toMatch(/Long-term.*jobsite photography/i);
    expect(big7?.url).toBeUndefined();
  });

  it('does not relabel test deployments as live or released on other public surfaces', () => {
    const publicTruth = [
      'src/components/Hero.astro',
      'src/components/CaseStudy.astro',
      'src/content/caseStudies/aries.md',
      'src/content/caseStudies/big7.md',
      'src/data/resume.json',
      'functions/api/lead.ts',
      'src/pages/audit.astro',
      'src/pages/resume.astro',
      'src/pages/thanks.astro',
      'src/pages/for/construction.astro',
      'src/pages/for/home-services.astro',
      'src/pages/for/landscaping.astro',
      'src/pages/for/hvac.astro',
      'src/pages/for/outdoor-living.astro',
      'src/pages/for/roofing.astro',
    ].map(read).join('\n');

    for (const staleClaim of [
      'Build + Repair lanes live',
      'Live client website',
      'Live SaaS storefront',
      'Live RAG SaaS',
      'Selected Live Work',
      'Visit the live site',
      'first quote request 3 days after launch',
      'hard launch is next',
      'next official launch',
    ]) {
      expect(publicTruth, `stale release claim: ${staleClaim}`).not.toContain(staleClaim);
    }
  });

  it('keeps the complete website-sales floor intact at /compare/website-options', () => {
    for (const component of ['TwoDoor', 'Proof', 'Services', 'Faq', 'Intake']) {
      expect(websites).toContain(`<${component} />`);
    }
    expect(websites).toContain('<h1 id="comparison-heading">');
    expect(read('public/_redirects')).toContain('/websites/ /services/web/ 301');
    expect(DROPS.some(d=>d.name==='M3MM Websites')).toBe(false);
    expect(websites).toMatch(/<Layout[\s\S]*?path="\/compare\/website-options"/);
  });

  it('redirects the retired /hub route to the new homepage', () => {
    expect(read('public/_redirects')).toMatch(/^\/hub\s+\/\s+301$/m);
    expect(read('public/sitemap.xml')).not.toContain('https://m3mm.net/hub');
    expect(read('public/sitemap.xml')).toContain('https://m3mm.net/compare/website-options');
  });
});

describe('AriesOutdoorLiving release (2026-12-10)', () => {
  it('sends the retired V2 project page to the one Aries entry and keeps it out of the sitemap', () => {
    const redirects = read('public/_redirects');
    expect(redirects).toMatch(/^\/projects\/ariesoutdoorliving-v2\/ \/projects\/ariesoutdoorliving\/ 301$/m);
    expect(redirects).toMatch(/^\/projects\/ariesoutdoorliving-v2 \/projects\/ariesoutdoorliving\/ 301$/m);
    expect(read('public/sitemap.xml')).not.toContain('ariesoutdoorliving-v2');
    // SiteAudit was renamed Teardown (2026-12-11): the old project page keeps working.
    expect(redirects).toMatch(/^\/projects\/siteaudit\/ \/projects\/teardown\/ 301$/m);
    expect(redirects).toMatch(/^\/projects\/siteaudit \/projects\/teardown\/ 301$/m);
    expect(read('public/sitemap.xml')).not.toContain('/projects/siteaudit/');
    expect(read('public/sitemap.xml')).toContain('/projects/teardown/');
  });
  it('shows what the V2 release added where the case study is rendered', () => {
    for (const page of ['dist/compare/website-options/index.html', 'dist/projects/ariesoutdoorliving/index.html']) {
      const html = read(page);
      if (!html.includes('Aries Outdoor Living')) continue;
      expect(html, page).toMatch(/officially released in\s+December 2026[^<]*design studio/);
    }
    expect(read('dist/compare/website-options/index.html')).toContain('Aries Outdoor Living');
  });
});
