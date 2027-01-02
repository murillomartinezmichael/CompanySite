import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { palettes } from '../../tailwind.config.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const read = (p: string) => readFileSync(root + p, 'utf8');

// WCAG 1.4.3 AA — body copy needs 4.5:1. Three surfaces shipped below it:
// the muted greys on /roadmap and the M3MM homepage (2.37:1 on the card, 2.62:1 on
// the page ground) and the intake step numbers, which were dimmed to 60%
// alpha (3.51:1). This pins the measured pairs so the ratios cannot be
// walked back by a later "that looks too bright" edit.

const srgb = (v: number) => {
  const c = v / 255;
  return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
};
const luminance = (hex: string) => {
  const h = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  return 0.2126 * srgb(r) + 0.7152 * srgb(g) + 0.0722 * srgb(b);
};
const contrast = (fg: string, bg: string) => {
  const [hi, lo] = [luminance(fg), luminance(bg)].sort((a, b) => b - a);
  return (hi + 0.05) / (lo + 0.05);
};

const AA_BODY = 4.5;

// Every background `--ink-mute` text renders against: the card fill and the
// page ground.
// Light mode (2026-10-01) re-colors the same tokens, so every pairing is
// checked in both palettes.
const THEMES = Object.entries(palettes);
const BACKGROUNDS = THEMES.flatMap(([, p]) => [p.ink.DEFAULT, p.ink.soft, p.ink.panel]);

const mutedOf = (file: string, variable: string) => {
  if (file === 'src/pages/index.astro' || file === 'src/pages/roadmap.astro') {
    expect(read('src/styles/redesign.css')).toContain('rgb(var(--bone-muted))');
    expect(read('src/layouts/Layout.astro')).toContain("import '@/styles/redesign.css'");
    return null; // token-backed: covered per theme by the pairing test
  }
  const m = read(file).match(new RegExp(`--${variable}:\\s*(#[0-9a-fA-F]{6})`));
  expect(m, `${file} no longer declares --${variable}`).toBeTruthy();
  return m![1];
};

// The chat panel stays dark in both themes, but studio.css colors its questions with the page's
// --blue (hover) and --lime (open). Inherited from light mode those were 3:1 on the panel.
describe('chat panel keeps its own dark colors in light mode', () => {
  const css = read('studio/studio.css');
  const tokens = (selector: string) => {
    const start = css.indexOf(selector + '{');
    expect(start, `${selector} is missing from studio.css`).toBeGreaterThanOrEqual(0);
    const body = css.slice(start + selector.length + 1, css.indexOf('}', start));
    return Object.fromEntries([...body.matchAll(/--([\w-]+):([^;]+)/g)].map(([, name, value]) => [name, value.trim()]));
  };
  const chat = tokens('#chat-widget');
  const light = tokens(':root[data-theme=light]');

  it.each(['blue', 'lime', 'fg', 'dim'])('--%s is readable on the chat panel', (name) => {
    expect(chat[name], `#chat-widget must set --${name}, not inherit it`).toMatch(/^#[0-9a-f]{6}$/i);
    expect(contrast(chat[name], chat.panel)).toBeGreaterThanOrEqual(AA_BODY);
  });
  it('the inherited light-mode colors are what fails', () => {
    for (const name of ['blue', 'lime']) expect(contrast(light[name], chat.panel)).toBeLessThan(AA_BODY);
  });
});

describe('muted greys clear the AA body-copy floor', () => {
  it.each(THEMES)('every %s-mode text and control pairing meets its contrast threshold', (_name, { ink, bone, clay, electric }) => {
    for (const bg of [ink.DEFAULT, ink.soft, ink.panel]) {
      for (const fg of [bone.DEFAULT, bone.dim, bone.muted, clay.DEFAULT, clay.glow, electric.DEFAULT, electric.glow]) {
        expect(contrast(fg, bg), `${fg} on ${bg}`).toBeGreaterThanOrEqual(4.5);
      }
      expect(contrast(ink.outline, bg), `control boundary on ${bg}`).toBeGreaterThanOrEqual(3);
    }
    for (const bg of [clay.DEFAULT, clay.glow, electric.DEFAULT, electric.glow]) {
      expect(contrast(ink.DEFAULT, bg), `button text on ${bg}`).toBeGreaterThanOrEqual(4.5);
    }
  });
  it('the contrast maths agrees with the rendered measurement', () => {
    // Sanity check on the helper itself, against pairs measured in Chrome.
    expect(contrast('#55555f', '#191922')).toBeCloseTo(2.37, 2);
    expect(contrast('#8a8a99', '#0D0E14')).toBeCloseTo(5.67, 2);
    expect(contrast('#4FB8C7', '#161A24')).toBeCloseTo(7.47, 2);
  });

  for (const { file, variable } of [
    { file: 'src/pages/roadmap.astro', variable: 'ink-mute' },
    { file: 'src/pages/index.astro', variable: 'hq-muted' },
  ]) {
    it(`${file} --${variable} clears 4.5:1 on every background it renders on`, () => {
      const fg = mutedOf(file, variable);
      if (!fg) return;
      for (const bg of BACKGROUNDS) {
        expect(contrast(fg, bg), `${fg} on ${bg}`).toBeGreaterThanOrEqual(AA_BODY);
      }
    });
  }

  it('the intake step numbers are not dimmed below the floor', () => {
    // `text-clay/60` composites to #387986 on #161A24 = 3.51:1. Full-strength
    // clay is 7.47:1.
    expect(read('src/components/Intake.astro')).not.toMatch(/text-clay\/\d+ mono/);
  });
});
