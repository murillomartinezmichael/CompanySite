import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import {
  BASIC_SITE,
  HOSTING_PLAN,
  InvalidPaymentLinkError,
  PLACEHOLDER_PAYMENT_LINK,
  checkoutReady,
  hostingCheckoutReady,
  isLiveStripePaymentLink,
  resolvePaymentLink,
} from '../../src/config/offers';

const root = fileURLToPath(new URL('../../', import.meta.url));
const read = (path: string) => readFileSync(root + path, 'utf8');

// The Stripe Payment Link starts life as a REPLACE_AFTER_SIGN_IN placeholder
// (Mike-only manual gate, PENDING_MANUAL.md). Until a well-formed LIVE link
// lands, /start must NOT render it as a clickable payment CTA — it gates to
// the free-review intake instead, with the paid offer still visible and
// honestly marked "checkout opening soon". Three layers of fence:
//
//   1. isLiveStripePaymentLink() is validated over a table of good AND bad
//      links — placeholder, test-mode, and malformed values all fail closed.
//   2. Source structure: the payment href may only ever render inside the
//      checkoutReady branch of start.astro.
//   3. Built HTML: dist/start/index.html is asserted directly, so what
//      actually ships is proven, not inferred (run `npm run build` first;
//      CI builds before testing).

describe('isLiveStripePaymentLink — fails closed on everything but a live link', () => {
  it.each([
    'https://buy.stripe.com/bIYdRbc5C6pk0mA144',
    'https://buy.stripe.com/4gwcN2eXW9uv12aabb00',
    'https://buy.stripe.com/aEU5kEcDe0nq7ZS5kk',
  ])('accepts live-shaped link %s', (link) => {
    expect(isLiveStripePaymentLink(link)).toBe(true);
  });

  it.each([
    ['the shipped placeholder', 'https://buy.stripe.com/REPLACE_AFTER_SIGN_IN'],
    ['any REPLACE marker', 'https://buy.stripe.com/REPLACEbIYdRbc5C6pk0mA144'],
    ['a Stripe TEST-mode link', 'https://buy.stripe.com/test_bIYdRbc5C6pk0mA144'],
    ['test_ anywhere in the slug', 'https://buy.stripe.com/abctest_dRbc5C6pk0mA1'],
    ['plain http', 'http://buy.stripe.com/bIYdRbc5C6pk0mA144'],
    ['the wrong host', 'https://buy.stripe.evil.com/bIYdRbc5C6pk0mA144'],
    ['a lookalike path on another host', 'https://evil.example.com/buy.stripe.com/bIYdRbc5C6pk0mA144'],
    ['an empty slug', 'https://buy.stripe.com/'],
    ['an underscore slug', 'https://buy.stripe.com/bIY_dRbc5C6pk0mA144'],
    ['an extra path segment', 'https://buy.stripe.com/bIYdRbc5C6pk0mA144/extra'],
    ['a trailing newline', 'https://buy.stripe.com/bIYdRbc5C6pk0mA144\n'],
    ['an empty string', ''],
    ['a secret key pasted by mistake', 'sk_live_abcdefghijklmnop'],
  ])('rejects %s', (_label, link) => {
    expect(isLiveStripePaymentLink(link)).toBe(false);
  });
});

describe('resolvePaymentLink — env var is the source, and it fails closed', () => {
  const live = 'https://buy.stripe.com/bIYdRbc5C6pk0mA144';

  it('uses PUBLIC_STRIPE_PAYMENT_LINK when it is a well-formed live link', () => {
    expect(resolvePaymentLink(live)).toBe(live);
  });

  it('tolerates surrounding whitespace from a dashboard paste', () => {
    expect(resolvePaymentLink(`  ${live}\n`)).toBe(live);
  });

  // UNSET is the supported "not selling yet" state and must stay silent — every
  // build that has never touched the variable keeps working.
  it.each([
    ['undefined (env var never set)', undefined],
    ['empty string', ''],
    ['whitespace only', '   '],
  ])('falls back to the placeholder, silently, for %s', (_label, value) => {
    expect(resolvePaymentLink(value as string | undefined)).toBe(PLACEHOLDER_PAYMENT_LINK);
    expect(isLiveStripePaymentLink(resolvePaymentLink(value as string | undefined))).toBe(false);
  });

  // SET-but-invalid is a different failure and must be LOUD. Mike pastes this
  // once from the Stripe dashboard; a silent fallback means he sets it,
  // redeploys, sees no pay button, and has nothing to diagnose from. Safe to
  // throw: astro.config.mjs is `output: 'static'` with no adapter, so this
  // module only ever runs during `astro build`.
  it.each([
    ['the placeholder itself', 'https://buy.stripe.com/REPLACE_AFTER_SIGN_IN'],
    ['a Stripe test-mode link', 'https://buy.stripe.com/test_bIYdRbc5C6pk0mA144'],
    ['a dashboard URL pasted by mistake', 'https://dashboard.stripe.com/payment-links/plink_123456789'],
    ['a lookalike host', 'https://buy.stripe.evil.com/bIYdRbc5C6pk0mA144'],
    ['a secret key pasted by mistake', 'sk_live_abcdefghijklmnop'],
    ['a trailing slash', 'https://buy.stripe.com/bIYdRbc5C6pk0mA144/'],
    ['an extra path segment', 'https://buy.stripe.com/bIYdRbc5C6pk0mA144/extra'],
    ['an http:// link', 'http://buy.stripe.com/bIYdRbc5C6pk0mA144'],
  ])('throws a build-stopping error for %s', (_label, value) => {
    expect(() => resolvePaymentLink(value)).toThrow(InvalidPaymentLinkError);
  });

  it('names the offending value, the reason, and the fix in the error', () => {
    let message = '';
    try {
      resolvePaymentLink('https://buy.stripe.com/test_bIYdRbc5C6pk0mA144');
    } catch (error) {
      message = (error as Error).message;
    }
    expect(message).toContain('PUBLIC_STRIPE_PAYMENT_LINK');
    expect(message).toContain('https://buy.stripe.com/test_bIYdRbc5C6pk0mA144'); // the value he pasted
    expect(message).toContain('TEST-mode'); // why it was rejected
    expect(message).toContain('Cloudflare Pages'); // where to fix it
    expect(message).toContain('unset the variable'); // how to get back to the gated state
  });

  // The value above is echoed verbatim on purpose — for a typo'd URL the paste
  // IS the diagnosis. But this env var is filled by hand from the same Stripe
  // dashboard that issues secret keys, so the plausible slip is pasting one in.
  // Build logs (Cloudflare Pages, GitHub Actions) are retained and widely
  // readable; echoing a live key there would copy it into a second place, and
  // the dist/ fence would never catch it because this throws before any HTML is
  // written. Same policy as the fence's own `redact: true` on this rule.
  // Assembled at runtime rather than written as literals: spelled out in full
  // these match GitHub's Stripe secret-key pattern, and push protection blocks
  // the branch on sight -- correctly, since a scanner cannot tell a fake
  // fixture from a real key. Concatenation keeps the runtime value identical
  // and the assertions unchanged.
  const fixtureKey = (prefix: string) => `${prefix}_` + 'abcdefghijklmnopqrstuvwx';
  it.each([
    ['a live secret key', fixtureKey('sk_live')],
    ['a restricted live key', fixtureKey('rk_live')],
    ['a test secret key', fixtureKey('sk_test')],
  ])('redacts %s instead of echoing it into the build log', (_label, secret) => {
    let message = '';
    try {
      resolvePaymentLink(secret);
    } catch (error) {
      message = (error as Error).message;
    }
    expect(message).not.toContain(secret); // the whole point
    expect(message).toContain('[redacted,'); // and it says so, rather than going quiet
    expect(message).toContain(secret.slice(0, 8)); // prefix kept: which key, and how bad
  });

  it('still echoes a non-secret value verbatim, so a typo stays diagnosable', () => {
    const typo = 'https://buy.stripe.com/b!Y';
    let message = '';
    try {
      resolvePaymentLink(typo);
    } catch (error) {
      message = (error as Error).message;
    }
    expect(message).toContain(typo);
    expect(message).not.toContain('[redacted,');
  });

  it('explains a trailing slash specifically, rather than generically', () => {
    expect(() => resolvePaymentLink('https://buy.stripe.com/bIYdRbc5C6pk0mA144/')).toThrow(
      /trailing slash/,
    );
  });

  it('never returns a link that would render as a live CTA unless it is live', () => {
    // The gate reads only this function's output, so this is the whole contract.
    const inputs = [undefined, '', live];
    for (const input of inputs) {
      const resolved = resolvePaymentLink(input);
      expect(isLiveStripePaymentLink(resolved)).toBe(input === live);
    }
  });
});

describe('$500 basic-site checkout', () => {
  const start = read('src/pages/start.astro');
  const offers = read('src/config/offers.ts');
  const services = read('src/components/Services.astro');

  it('publishes the exact deposit amount and refund terms', () => {
    expect(BASIC_SITE.priceUsd).toBe(500);
    expect(offers).toMatch(/depositPercent:\s*20/);
    expect(offers).toMatch(/depositUsd:\s*100/);
    expect(read('dist/start/index.html')).toContain('The $100 down payment is non-refundable. All other payments are refundable before launch.');
    expect(start).not.toMatch(/full refund/i);
  });

  it('keeps secret material out of the public offer config', () => {
    expect(offers).not.toMatch(/sk_live_|sk_test_/);
    expect(BASIC_SITE.paymentLink).toMatch(/^https:\/\/buy\.stripe\.com\//);
  });

  it('derives checkoutReady from the validator — the gate cannot be hand-flipped', () => {
    // The gate's source of truth is semantic validation of the link itself.
    // If someone hardcodes `checkoutReady = true` while the placeholder (or a
    // test-mode link) is live, this fails.
    expect(offers).toMatch(/export const checkoutReady = isLiveStripePaymentLink\(BASIC_SITE\.paymentLink\)/);
    expect(checkoutReady).toBe(isLiveStripePaymentLink(BASIC_SITE.paymentLink));
  });

  it('sources the link from the env var, validated — not a hardcoded literal', () => {
    // Mike sets PUBLIC_STRIPE_PAYMENT_LINK in Cloudflare Pages and redeploys;
    // no code edit. A bad value there resolves to the placeholder, so the page
    // stays gated rather than shipping a dead checkout.
    expect(offers).toMatch(/paymentLink: resolvePaymentLink\(import\.meta\.env\.PUBLIC_STRIPE_PAYMENT_LINK\)/);
  });

  it('renders the payment link as an href ONLY inside the checkoutReady branch', () => {
    // Exactly one href usage, and it must sit between the aside's
    // `{checkoutReady ? (` and its `) : (` fallback. A second usage, or a
    // move outside the gate, fails here.
    const hrefUses = start.match(/href=\{BASIC_SITE\.paymentLink\}/g) ?? [];
    expect(hrefUses, 'payment link must render as an href in exactly one place').toHaveLength(1);

    const gateOpen = start.indexOf('{checkoutReady ? (');
    const gateElse = start.indexOf(') : (', gateOpen);
    const hrefAt = start.indexOf('href={BASIC_SITE.paymentLink}');
    expect(gateOpen, 'aside must gate on checkoutReady').toBeGreaterThan(-1);
    expect(gateElse, 'checkoutReady gate must have a fallback branch').toBeGreaterThan(gateOpen);
    expect(hrefAt, 'payment href must be inside the checkoutReady branch').toBeGreaterThan(gateOpen);
    expect(hrefAt, 'payment href must come before the fallback branch').toBeLessThan(gateElse);
  });

  it.runIf(!checkoutReady)('gated source: /start falls back to the free-review intake with honest copy', () => {
    const fallbackCta = start.match(/<a\s+href="#intake"\s+class="btn-primary[\s\S]{0,900}?<\/a>/)?.[0] ?? '';
    expect(fallbackCta, 'gated state must ship a primary #intake CTA').not.toBe('');
    expect(fallbackCta).toContain('data-cta="start-free-review"');
    expect(fallbackCta).toContain('data-intent="book:free-review"');
    expect(start).toContain('Checkout opening soon');
    // The free-review intake actually mounts on the page in the gated state,
    // so the #intake anchor resolves on /start itself.
    expect(start).toMatch(/<Intake source="start" \/>/);
  });

  it.runIf(checkoutReady)('live source: the configured link is a well-formed live Payment Link', () => {
    expect(isLiveStripePaymentLink(BASIC_SITE.paymentLink)).toBe(true);
    expect(BASIC_SITE.paymentLink).not.toContain('REPLACE');
    expect(new URL(BASIC_SITE.paymentLink).pathname).not.toContain('test_');
  });

  it('wires the basic tier to /start while quote lanes keep the intake', () => {
    expect(services).toMatch(/key:\s*'site-that-books'[\s\S]{0,800}href:\s*'\/start\/'/);
    expect(services).toMatch(/key:\s*'business-website'[\s\S]{0,800}href:\s*'#intake'/);
    expect(services).toMatch(/href=\{s\.href\}/);
  });

  it('reveals the project intake after Stripe redirects back', () => {
    expect(start).toMatch(/id="project-intake"\s+hidden/);
    expect(start).toContain("query.get('checkout') === 'complete'");
    expect(start).toMatch(/source="basic-deposit"/);
    expect(start).toMatch(/defaultIntent="checkout:basic-deposit"/);
    expect(start).toMatch(/showStartWindow=\{true\}/);
    expect(start).toMatch(/successPath="\/start\/thanks\/"/);
  });

  it('lists the public start route in the sitemap', () => {
    expect(read('public/sitemap.xml')).toContain('<loc>https://m3mm.net/start/</loc>');
  });
});

// What actually ships. Requires a build (CI builds before testing; locally run
// `npm run build` first — RUNBOOK § 3.4). Skipped, loudly, when dist/ absent.
const distStartPath = root + 'dist/start/index.html';

describe.skipIf(!existsSync(distStartPath))('built /start HTML (needs `npm run build` first)', () => {
  const html = () => readFileSync(distStartPath, 'utf8');

  it.runIf(!checkoutReady)('gated build: no placeholder, no paid CTA, free-review fallback ships', () => {
    const h = html();
    expect(h).not.toContain('REPLACE_AFTER_SIGN_IN');
    expect(h).not.toContain('buy.stripe.com');
    expect(h).not.toContain('data-cta="start-pay-deposit"');
    expect(h).toContain('Checkout opening soon');
    expect(h).toContain('data-cta="start-free-review"');
    expect(h).toContain('id="intake"');
  });

  it.runIf(checkoutReady)('live build: the payment CTA ships and the gated fallback does not', () => {
    const h = html();
    expect(h).toContain(`href="${BASIC_SITE.paymentLink}"`);
    expect(h).toContain('data-cta="start-pay-deposit"');
    expect(h).not.toContain('Checkout opening soon');
    expect(h).not.toContain('data-cta="start-free-review"');
  });
});

describe('optional $100/month hosting + help plan', () => {
  const start = read('src/pages/start.astro');
  const offers = read('src/config/offers.ts');
  const faq = read('src/components/Faq.astro');

  it('sources the hosting link from its own env var, validated', () => {
    expect(offers).toMatch(/import\.meta\.env\.PUBLIC_STRIPE_HOSTING_LINK/);
    expect(offers).toMatch(/export const hostingCheckoutReady = isLiveStripePaymentLink\(HOSTING_PLAN\.paymentLink\)/);
    expect(hostingCheckoutReady).toBe(isLiveStripePaymentLink(HOSTING_PLAN.paymentLink));
    expect(HOSTING_PLAN.monthlyUsd).toBe(100);
  });

  it('names the hosting env var when its value is rejected', () => {
    expect(() =>
      resolvePaymentLink('https://buy.stripe.com/test_abc123', PLACEHOLDER_PAYMENT_LINK, 'PUBLIC_STRIPE_HOSTING_LINK'),
    ).toThrow(/PUBLIC_STRIPE_HOSTING_LINK is set but/);
    expect(resolvePaymentLink(undefined, PLACEHOLDER_PAYMENT_LINK, 'PUBLIC_STRIPE_HOSTING_LINK')).toBe(PLACEHOLDER_PAYMENT_LINK);
  });

  it('renders the hosting link as an href ONLY inside the hostingCheckoutReady branch', () => {
    const hrefUses = start.match(/href=\{HOSTING_PLAN\.paymentLink\}/g) ?? [];
    expect(hrefUses).toHaveLength(1);
    const gateOpen = start.indexOf('{hostingCheckoutReady ? (');
    const gateElse = start.indexOf(') : (', gateOpen);
    const hrefAt = start.indexOf('href={HOSTING_PLAN.paymentLink}');
    expect(gateOpen).toBeGreaterThan(-1);
    expect(hrefAt).toBeGreaterThan(gateOpen);
    expect(hrefAt).toBeLessThan(gateElse);
  });

  it('keeps the plan optional and ownership intact in public copy', () => {
    expect(start).toContain('you still own the code');
    expect(faq).toContain('no monthly retainer is required');
    expect(read('dist/compare/website-options/index.html')).toContain('optional $100/month hosting + help plan');
  });
});
