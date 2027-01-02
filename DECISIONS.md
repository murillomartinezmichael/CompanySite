# CompanySite — Decisions

## 2026-09-19 — direct delivery endpoints only

The three delivery senders use `redirect: 'manual'`; their existing non-2xx
handling rejects redirects and retains safe status diagnostics. A loopback
negative control reproduced false intake success through login-page redirects,
307/308 inquiry-body replay and n8n custom-secret forwarding. The actual local
workerd repeated those findings; this installed version stripped cross-origin
Authorization, so no broader observed credential-leak claim is made. Direct
2xx, partial fallback, acknowledgment failure and deliberate retry remain valid.
Final endpoint configuration is an operator responsibility; this adds no retry
queue or delivery guarantee. Reference checked 2026-09-19:
[Cloudflare Request redirect behavior](https://developers.cloudflare.com/workers/runtime-apis/request/#properties).


Cross-cutting choices that took real thought. Cross-refs to the repo-wide ledger at `../docs/DECISIONS.md § D-*` where applicable.

Format per entry: **D-CS-###** · date · one-line rule · why · reversibility.

## 2026-09-09 — Structure and navigation

The explicit structure brief authorizes direct Websites links in shared chrome.
Keep the homepage's headquarters argument and Released primary action; the full
sales funnel remains at `/websites`. Link its three existing trade variants
after proof, preserving comparison as a separate purchase-decision page.
Keep both noindex receipt routes; the roadmap/free-review receipt mismatch needs
confirmed content and a bounded flow change, not an invented subscription promise.

Use a shared section-navigation component for the trade directory and roadmap
jumps. Extract only the repeated quarter timeline renderer; leave quarter
grouping and signup ownership in the page. Keep unique headquarters sections
inline. Shared section spacing, controls and panels adopt the existing tokens.

Remove the broad class-selector axe overlap waiver. Fix the actual layouts and
scope footer email hydration to its own link; a rendered browser assertion now
protects the urgent link's original label and email context. Exact reviewed
silent-video and independently measured chat checks remain visible in evidence.
No price, claim, release status or server endpoint changed. These local edits
can be reverted through an ordinary Git change; publication remains separate.

## 2026-09-09 — Astro 7 and the actionable TODO sweep

Use Astro 7.3.2 with Node 22.23.1 and Tailwind 3 through Vite/PostCSS; remove the
Astro-5-only Tailwind integration rather than forcing unsupported peers. Migrate
case studies to the glob loader and stable `entry.id`; built-output attribution
tests prevent the prior spike's silent undefined-identifier regression. Keep
`compressHTML: true` to preserve this site's existing whitespace behavior.
Sources: [Astro 7 migration](https://docs.astro.build/en/guides/upgrade-to/v7/),
[Astro 6 migration](https://docs.astro.build/en/guides/upgrade-to/v6/),
[PostCSS support](https://docs.astro.build/en/guides/styling/).

The third API route now meets the old middleware trigger. Add a shared security
boundary while retaining per-handler wrappers and route-specific error behavior;
stream responses are not buffered. Platform-generated errors remain outside it.
Local runtime smoke uses an isolated temporary worker with empty bindings and
`nodejs_compat`; the installed workerd supports compatibility date 2026-08-27.

The comparison page discloses M3MM authorship and compares fit, ownership and
scope instead of inventing rankings or competitor prices. Existing confirmed
prices/refund policy remain unchanged. Source links are embedded in the article.

Patch updating separately failed three times with npm's `edgesOut` exception.
Vitest >=4.1.11 and SVGO >=4.0.3 remain a release follow-up in PENDING_MANUAL;
do not call the audit clean or run a forced downgrade. The migration can be
reverted as a normal Git change; no deployment has occurred.

---

## D-CS-00X · 2026-07-05 · Vitest pinned to `^2.1.9` (not 4.x)

- **Why:** Vitest 4.x requires Node 20.19+ or 22.12+; the dev Node here is 21.0.0 (unsupported in that matrix) and boot fails with `SyntaxError: 'node:util' does not provide styleText`. Vitest 2.1.9 supports Node 18/20/21/22 and gives us the full test API we need (parametrized `it.each`, `vi.useFakeTimers`, coverage-v8-compatible).
- **Reversibility:** Bump when the dev Node is on the LTS track (20.19+) — one-line `package.json` change.

## D-CS-001 · 2026-07-05 · Stack pivoted from single-file nginx to Astro 4 + Tailwind + Cloudflare Pages

- **Why:** New brief calls for a TikTok-conversion site with editorial polish, mobile-first, Lighthouse 95+, per-CTA analytics, and a serverless intake email. Static-HTML + nginx cannot ship the last two without bolting on a separate service; Astro static + Pages Functions is a single-repo answer.
- **Consistent with:** MASTER-CLAUDE.md LAW 5 (boring tech: Astro/Tailwind is named directly).
- **Reversibility:** Trivial — Dockerfile still ships (multi-stage, builds Astro then serves via nginx), so Railway is a fallback deploy path if Cloudflare Pages ever goes wrong. Previous single-file site preserved at `legacy/2026-cyberpunk-index.html`.

## D-CS-002 · 2026-07-05 · From-pricing reintroduced on Services (overrides prior CompanySite quote-only stance)

- **Why:** New brief explicitly calls for from-pricing "to filter tire-kickers". The 2026-07-03 quote-only rework was intentional at the time but the new positioning wants clear price anchors.
- **Reversibility:** One file (`src/components/Services.astro`) — drop the `from` field, ship.

## D-CS-003 · 2026-07-05 · Resend as the intake-email provider (with graceful stub when key missing)

- **Why:** Cheapest, cleanest, no lock-in. `functions/api/lead.ts` short-circuits when `RESEND_API_KEY` is unset — returns 200 and logs the lead so MVP works pre-key (LAW 6: no faked functions; it's an explicit documented fallback, not a lie).
- **Alternatives considered:** SendGrid (heavier), Cloudflare Email Workers (only inbound), Formspree (previous CompanySite used it — deprecated here because we control the endpoint now).
- **Reversibility:** Swap `sendEmail()` internals in `functions/api/lead.ts`; single file.

## D-CS-004 · 2026-07-05 · Case-study content collection over hardcoded cards

- **Why:** Adding a case study = drop a `.md` file + optional MP4. Zero code change. Scales with client volume.
- **Reversibility:** Trivial. Content is 2 markdown files today.

## D-CS-005 · 2026-07-05 · No JS framework beyond Astro islands; global tracker + reveal helper only

- **Why:** LAW 5 boring tech. Lighthouse 95+ target. Every ounce of client JS is a Lighthouse tax. Current wire weight: zero shipped JS bundles.
- **Reversibility:** Adding React or Vue is an integration setting flip in Astro config, but should require a concrete need.

## D-CS-006 · 2026-07-05 · Analytics is a POST-to-`/api/track` beacon, not a third-party pixel

- **Why:** Zero third-party JS, zero cookies, zero GDPR surface, Cloudflare tail logs are enough for MVP. Swap to Plausible or D1 persistence later when volume warrants.
- **Reversibility:** One function (`functions/api/track.ts`) — swap the log line for a write to D1 / Plausible / whatever.

## D-CS-007 · 2026-07-06 · `data-intent` + prefill catalog on Services CTAs (CONVERSION_STANDARDS § 2, § 3)

- **Why:** Services rows scrolled to `#intake` but landed the visitor on a blank textarea, forcing them to re-explain what they clicked — an anti-pattern named in `docs/CONVERSION_STANDARDS.md § 8` ("CTA scrolls to a form that's blank"). Fix: each service carries `data-intent` in the reserved `tier:` namespace (`tier:website:site-that-books`, `tier:automation:hours-saved`, `tier:widget:ai-assistant`), and `src/lib/prefill.ts` writes a structured brief into the `frustration` textarea on click. Separator-marker (`\n---\nAdd anything else below:\n`) lets a second click replace an earlier prefill without clobbering user-typed text.
- **Reversibility:** Two-line delete on Services.astro (`data-intent`) plus removing `wirePrefill()` from Layout — no schema, no persistence.

## D-CS-008 · 2026-07-06 · UTM tagging on outbound case-study `liveUrl`

- **Why:** Referral traffic from m3mm.net to Aries / Big 7 was arriving anonymous — the client couldn't tell from analytics that leads originated at the portfolio. Now every `liveUrl` gets `utm_source=m3mm.net · utm_medium=case-study · utm_campaign=proof · utm_content=<slug>`. Applied server-side (at Astro build time) via `URL.searchParams.set` so the tags survive rel="noopener" and can be overridden safely if a client asks for a different taxonomy.
- **Reversibility:** Trivial — delete the `outboundLiveUrl` block in `src/components/CaseStudy.astro` and revert `href={d.liveUrl}`.

## D-CS-009 · 2026-07-06 · Canonical URL audit closed clean; regression test locks the invariant

- **Audit finding:** Every rendered page emits `<link rel="canonical">` from `src/layouts/Layout.astro`, derived from `Astro.site = 'https://m3mm.net'` (astro.config.mjs). Built `dist/index.html` canonical = `https://m3mm.net/`; `dist/audit/index.html` canonical = `https://m3mm.net/audit`. `og:url` tracks canonical on both pages. Schema.org `url` in the JSON-LD block = `https://m3mm.net/`. Zero `companysite-production.up.railway.app` leakage in rendered source (`src/**/*.astro`, `public/{_headers,_redirects,robots.txt}`). Only `Railway` string in `dist/*.html` is inside the Big 7 case-study copy ("Deployed on Railway (nginx:alpine)") — accurate description of the client's actual hosting stack, not a domain leak.
- **Why the test:** SEO canonicalization is data-transforming logic clients see (STANDARDS.md § 3 → "if it computes something a client sees, test it"). A silent regression — someone hardcodes a URL, someone edits astro.config.mjs to a staging origin — would only surface weeks later in Google Search Console. `tests/build/canonical.test.ts` (4 tests) asserts the site-config pin, the Layout canonical wiring, `og:url ↔ canonical` sync, and the no-leakage invariant on the top-level rendered surfaces.
- **Reversibility:** Trivial — delete `tests/build/canonical.test.ts`. It's a source-level test, no coupling to build state.

## D-CS-010 · 2026-07-21 · Design system replaced: "Cyberpunk Edgerunners" → "Confident Studio"

- **Why:** Mike asked directly for a redesign ("I don't like the design... make it legit"). Investigated before touching anything: `tailwind.config.mjs`'s own header comment named the theme "CYBERPUNK 2055 · Edgerunners design system v3," built per the Hero.astro comment for "TikTok-scroll-stopping character" (glitch bars, halftone dot swarms, a violet triangle, RGB channel-split headline text, a photosensitivity disclaimer + a user-facing DIM-mode toggle to soften it all). But `BRD.md`'s own positioning section calls the actual audience "small businesses... that want a credible custom website... not a DIY template" — the whole point of the site is "are these people real, what do they sell." A gamer/anime aesthetic answers a different question (stop a scroll) than the one a contractor deciding whether to trust someone with their company's public face needs answered (look like a safe, competent hire). Confirmed the direction with Mike before executing (kept dark mode — still reads modern/premium — dropped the neon-HUD decoration, one restrained accent instead of three).
- **What changed:** `tailwind.config.mjs` (color tokens: `clay` desaturated/deepened to a single accent, `cyber`/`neon` removed; dead `fade-up`/`shimmer`/`pulse-soft`/`glitch` animation entries removed — confirmed unused via grep before deleting); `global.css` (scanline overlay, grid lattice, DIM-mode CSS, `.glitch-em`, `.highlight-yellow`'s skew-box treatment, `.halftone-dots`(-cyan), `.triangle-violet`, `.glitch-bar`, `.lucy-hair-band` all removed; `.btn-primary`/`.sticky-cta` simplified to solid single-accent fills); every component/page referencing the old `cyber`/`neon` classes swept to the single `clay` accent (Hero, Services, Intake, Header, Faq, TradeLanding, TwoDoor, audit, thanks, start — see the commit for the full file list); `Layout.astro`'s DIM toggle button + photosensitivity `<aside>` + associated script removed entirely (nothing left to soften once the aggressive effects are gone). Copy/content/IA untouched — the complaint was visual, not positioning, and BRD's positioning already targets the right audience.
- **Verification:** `npm run build` clean (9 pages), `npm test` **245/246** (identical to pre-redesign baseline — the one failure is the unrelated, pre-existing Stripe payment-link placeholder gate), `npx astro check` **0 errors** (1 pre-existing hint, unrelated). Grepped `dist/` post-build to confirm zero `cyber`/`neon`/`glitch`/`halftone`/`triangle-violet`/`lucy-hair`/`dim-toggle` remnants. Chrome browser automation was unavailable all session (tab-group errors) — this was verified at the code/build/test level, not with a screenshot; flagged to Mike to preview locally before it goes live rather than claiming a visual check that didn't happen.
- **Reversibility:** Moderate — it's a real design-system swap across ~12 files, but every change is additive-to-the-same-token-names (`clay`/`ink`/`bone` all still resolve, just to different values) or a scoped deletion of dead decorative code; `git revert` on the redesign commit fully restores v3 if needed.

## D-CS-011 · 2026-08-03 · Referral program ships in capture-only mode; the payout number is owner-gated in code

- **Rule:** The referral feature ships complete except for the cash figure. `functions/_lib/referral.ts` is the single source of truth for both the amount and the copy that states it; `bountyUsd: null` renders a variant that makes no payment promise, and `tests/build/referral-program.test.ts` fails if any payout figure reaches a public surface while it is null.
- **Why:** The research item said "Get $X" and the pattern source used $100 — but no referral price exists anywhere in the fleet, and this is a live money-path site. Publishing an invented cash commitment is fabrication (LAW 6), and the precedent is fresh: the 2026-07-19 refund badge shipped the researcher's draft wording and Mike had to revise it the next day (D-CS-010 window). Better to ship the capture mechanic — which has no policy content at all — and let one config line flip the offer on.
- **Also decided:** `?ref=<name>` joins `PARAM_TO_FIELD` even though that whitelist deliberately rejects `source`/`intent`/`company_website`. Rationale: `referredBy` is self-declared free text that only ever reaches a human triage email, so a forged `?ref=` costs one wrong name — whereas a forged `source` would corrupt attribution analytics. Without the URL lane the program needs the prospect to know and type the referrer's name, which is where referral programs die.
- **Reversibility:** One line for the amount. Removing the program entirely is one field + one config file + two test files.

## D-CS-011 — Owner-requested performance palette and immutable logo (2026-09-09)

Michael asked to amplify all pages with animation and change the colors to neon
green, blue and black, referencing his 2021 Polaris Scrambler XP 1000 S. This
supersedes the earlier restrained single-accent direction, including D-CS-010's
visual restrictions, while retaining release truth, pricing, mobile usability
and accessibility. Implementation stays in the existing Astro/Tailwind stack.
Use the exact official-logo.png original; no logo modification is authorized.
New animation is separate decorative artwork with reduced-motion and pause
controls. No deployment or new push is part of this local redesign.

## D-CS-012 — Professional orbital motion and an interactive roadmap (2026-09-09)

Michael refined the performance direction: clean, professional, futuristic
structure and fluid animation, using Astra's galaxy as a craft reference. He
then requested a more animated, better displayed roadmap. Keep the approved
black/blue/lime tokens; replace mechanical decorative plates with a deterministic
canvas field and SVG fallback. Widen the shared container, soften grouped
surfaces and simplify the department directory. Put the next launch first on
roadmap, followed by release-group navigation, animated status filtering and
native expandable build details. Preserve every build's source data, prices,
claims, forms, route and the original logo. Motion stays optional and bounded.
Verification is recorded in `docs/ORBIT_VERIFICATION_2026-09-09.md`; local only.

## D-CS-013 — Apply the cinematic tutorial to proof and release exploration (2026-09-10)

Michael asked to apply useful techniques from his supplied Paul J Lipsky MP4.
Local on-screen sampling identified structure-first iteration, a large focal
visual and an inspectable gallery. Full narration review was unavailable because
Gemini upload required sign-in. Implement large, uncropped proof media with native
playback and larger-still dialogs; replace the fixed roadmap spotlight with a
source-backed selected-build stage and synchronized details. Keep the existing
page funnel, original logo, claims, prices and full no-JS build list. A still at
00:03 of our existing Aries walkthrough supplies its preview; the tutorial's
cabin assets and third-party providers are not used. No long pinned scroll intro
or new rendering dependency. See the cinematic application and verification docs.

## D-CS-014 — Downscaled logo copy for small marks and icons (2026-11-21)

Michael: "shrink the logo, keep the current one." The 1024 px original
(`public/official-logo.png`, 804 KB) was downloaded on every page for a 44–52 px
header/footer mark plus favicon. Header, footer, intake, policies, workspace marks,
favicon and apple-touch-icon now use `public/official-logo-192.png` (21 KB), a pure
Lanczos downscale from `scripts/make-logo-icon.mjs`: same artwork and white
background, no crop, recolour, filter or redraw. The original stays byte-for-byte
and remains the og:image, twitter:image and JSON-LD logo. Amends D-CS-011 for
these sizes only. Pinned by `tests/build/official-logo.test.ts`.

## D-CS-015 — Trade landing pages target Metro Atlanta (2026-11-22)

Michael confirmed Metro Atlanta as the target metro for the local-SEO trade pages
(fleet `docs/plans/SEO_TRADE_PAGES_PLAN_2026-10-16.md` step 3, previously "assumed").
Roofing, landscaping and HVAC pages were added at `/for/<trade>`. They are a first,
fact-safe pass: no statistics, prices or testimonials. Keyword volume (plan step 2)
is still unmeasured. A deeper pass must add Atlanta-specific, verifiable content
before these are promoted. Pinned by `tests/build/trade-pages.test.ts`.

2026-11-22 follow-up: construction, home-services and outdoor-living now also target
Metro Atlanta (same fact-safe pattern; existing real-client proofs kept). All six
pages declare `areaServed: Atlanta, Georgia` in their Service JSON-LD.

## D-CS-016 — One inquiry form, and AI as a service (2027-01-02)

From the site feedback: the homepage no longer has its own inquiry form. Its start
buttons open `/contact/`, which has every option, so there is one form to maintain.
AI Solutions is a section of the services page instead of a separate page, and its
old addresses redirect there. Menu and footer links live in
`src/config/navigation.ts`; every footer page must also be in the menu. Pinned by
`tests/build/site-navigation.test.ts`.

## D-CS-017 — One look for every public page (2027-01-02)

The homepage design applies to every public page. Colors come from
`tailwind.config.mjs`; frames, cards, buttons, step circles, header and footer are in
`src/styles/house.css`, which both builds (`src/` and `studio/`) load and which imports
the older sheets so they always come first. Pages start dark, and one saved choice
(`m3mm-theme`) covers both builds. `/` and `/es/` render the same component. Private
workspace, investor and sample pages keep their own styles. Pinned by
`tests/build/shared-look.test.ts`.
