# Changelog

All notable changes to this project.

Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).
Adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Changed — homepage and site feedback (2027-01-02)
- Every public page shares one menu, with a dropdown for each item, and one footer.
  The footer is links plus the legal line; contact links open the contact page.
  Resources lists the roadmaps: all, projects and infrastructure.
- The homepage follows the new page drawings: framed section titles, pictures in
  "Why Choose M³MM?", How It Works, and a link under every service and project card.
- Every public page, in English and Spanish, has the homepage look: framed section
  titles, blue and green bordered cards, rounded buttons and the same closing panel.
- Every page opens in dark mode until the visitor picks light. One choice now covers
  the whole site; before, two groups of pages each kept their own.
- The Spanish homepage has the same sections as the English one.
- Our Approach uses the same four step names as the homepage: Discover, Plan,
  Develop, Deliver.
- AI Solutions moved into the services page. `/ai-solutions/` and
  `/es/soluciones-ia/` redirect to its AI section.
- Projects are described in everyday words, with technical details underneath, and
  each has its own address on `/projects/`.
- FAQs, Privacy Policy and Terms of Service have their own places on the contact
  and policies pages.

### Removed
- The homepage inquiry form. Start buttons open the contact page.

### Fixed — delivery redirect boundary (2026-09-19)
- Reject email/Cockpit/n8n redirects without forwarding inquiry data or credentials
  to the redirect destination. A redirect ending at a 200 login page no longer
  counts as acceptance or triggers a false receipt; direct-success fallbacks work.

### Fixed — inquiry reliability candidate (2026-09-18)
- Release unused email/Cockpit/n8n response bodies after reading status, without
  letting slow or rejected cleanup delay or change the delivery result.
- Return a retryable intake failure when no operator delivery channel accepts
  the inquiry, and send visitor acknowledgments only after acceptance.
- Preserve roadmap topics in native forms and separate roadmap acknowledgment
  and triage from sales review promises.
- Bound lead/chat/analytics request bodies by streamed bytes, support multipart
  text intake, and abort chat generation when the request or response is canceled.
- Add regression tests and intercepted browser failure/retry coverage for the
  website and roadmap forms at mobile and desktop widths.
- Update locked Vitest, SVGO and devalue dependencies to clear reported
  advisories; the verified locked install reports no npm audit findings.

### Added
- test: `functions/_lib/track-parse.ts` extracted from `functions/api/track.ts` as a pure helper with 14 unit tests (`tests/functions/track-parse.test.ts`). Suite grew 44 → **58 passed / 58 total** in 347ms. Behavior-preserving — no runtime change to `/api/track`.

### Changed
- Replaced the full-refund pricing-card promise with the owner-confirmed policy: 20% down before work starts; the down payment is non-refundable, while all other payments remain refundable before launch. The badge remains limited to the $500 and $1k-$2k M3 build lanes and is regression-tested.
- docs: `RUNBOOK.md § 3 Deploy` rewritten as paste-ready — split into 3.1 first-time (`wrangler login` → project create → first upload → dashboard env + custom domain), 3.2 subsequent (auto Path A / direct Path B), 3.3 post-deploy smoke, 3.4 pre-deploy readiness. Deploy is now a 5-line block Mike pastes, not a dashboard walkthrough from scratch.
- docs: `STATUS.md` — new **Deploy-ready** marker for 2026-07-06 with the pre-deploy verification snapshot (58/58 tests, `dist/` 22.5 KB gz, RUNBOOK § 3 paste-ready).

### Changed
- **Full rebuild: Astro 4 + Tailwind 3 on Cloudflare Pages** (was single-file nginx:alpine on Railway). Previous site preserved verbatim at `legacy/2026-cyberpunk-index.html`. New brief: convert TikTok/Instagram traffic — dark premium aesthetic, mobile-first, Lighthouse-95+ target. Every CTA carries `data-cta` and fires a tracked event on click (`src/lib/track.ts` → `functions/api/track.ts` beacon). Dockerfile updated to multi-stage build so Railway remains a fallback deploy target.
- refactor(nginx): extract nginx server block from the inline `echo` in `Dockerfile` into a proper `nginx.conf` file, matching the Big7Construction pattern. Adds `${PORT:-8080}` substitution via `sed` at container start, replacing the previous hardcoded `listen 80` + `EXPOSE 80`. Rebuild required after merge.

### Added
- **`src/pages/index.astro`** — home with Hero → Proof → Services → Intake, all rendered from atomic components.
- **`src/pages/audit.astro`** — dedicated `/audit` landing page for the TikTok bio link; shorter, no nav clutter, `source=audit-page` on the intake so click-throughs are traceable.
- **Case-study content collection** at `src/content/caseStudies/*.md` with Zod schema in `src/content/config.ts`. Aries Outdoor Living and Big 7 Construction seeded; adding a new case study = one `.md` file + one MP4 + one poster JPG in `public/videos/`.
- **`functions/api/lead.ts`** — Cloudflare Pages function: validates the intake, sends admin notification + auto-reply via Resend (env `RESEND_API_KEY`), falls back to logging if the key is missing so MVP works pre-key. Per-IP rate limit 5/60s + honeypot.
- **`functions/api/track.ts`** — CTA analytics beacon. Logs to Cloudflare tail (later swap for Plausible/D1). Client uses `navigator.sendBeacon` when available.
- **`public/_headers`** — CSP, HSTS, X-Frame-Options DENY, immutable long-cache for `_astro/*`.
- **`public/_redirects`** — `/review`, `/free-review`, `/site-review` → `/audit` (301) for TikTok bio-link variants.

### Added
- feat(security): 5 defense-in-depth response headers on every response — `Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`. Closes SECURITY_AUDIT.md § M3-M6 for CompanySite (out of original audit scope, surfaced by `verify-security-headers.py` live sweep). Headers duplicated in `location = /index.html` because nginx `add_header` inheritance resets when a nested location declares its own directives. Docker build + curl smoke pending next Railway redeploy.

## [0.1.0] - 2026-07-03

Initial documented release. Prior work committed since 2026-04-22 is being
captured retroactively; see `git log` for the full history.

### Added
- README: replace hardcoded 'C:\Users\Michael\Documents\GitHub\' path with relative reference
- feat: first-visit brightness health warning + dim-mode toggle
- feat: consolidate pricing into tabbed Build-Your-Own section
- price: correct Basic tier scope + real Aries V1 receipt + entry-level rates
- feat: custom hours care option in quote builder
- price: Basic website tier starting price 800 to 1000
- work: remove mock products, show only live work with inline pricing
- Replace 'jane@company.com' placeholder with generic 'you@example.com'
- work: universal intent-CTA prefill — every tier CTA feeds intake with context
- work: bot playbook — niche picker + pipeline flow + real bot pricing
