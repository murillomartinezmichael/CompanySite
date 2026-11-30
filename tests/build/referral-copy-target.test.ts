import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { referralOffer, REFERRAL_FIELD_LABEL } from '../../functions/_lib/referral';

// The referral copy (thanks pages + auto-reply email) tells a past client
// where to send people and which field to fill in. #81 made the homepage form
// compact, which turns "Referred by" into a hidden input, while the copy still
// said "Send them to m3mm.net": the named page had no such field
// (found 2026-11-30, round 9). The page the copy names must show the field.
const dist = fileURLToPath(new URL('../../dist/', import.meta.url));

describe.skipIf(!existsSync(dist))('referral copy points at a form that shows the field (needs `npm run build`)', () => {
  const { body } = referralOffer();
  const m = body.match(/m3mm\.net(\/[a-z0-9/-]*)?/i);

  it('names a page on m3mm.net', () => expect(m).not.toBeNull());
  it(`that page renders a visible "${REFERRAL_FIELD_LABEL}" field`, () => {
    const path = ((m?.[1] || '/').replace(/\/?$/, '/'));
    const html = readFileSync(`${dist}${path.slice(1)}index.html`, 'utf8');
    const inputs = [...html.matchAll(/<input\b[^>]*name="referredBy"[^>]*>/g)].map((x) => x[0]);
    expect(inputs.some((i) => !/type="hidden"/.test(i)), `${path}: ${inputs.join(' ') || 'no referredBy input'}`).toBe(true);
    expect(html).toContain(`>${REFERRAL_FIELD_LABEL}`);
  });
});
