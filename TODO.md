<!-- ACTIVATION-WORK-CURRENT -->
## Approved CompanySite activation work

- [x] Preserve PR38 infrastructure areas, phases, milestones and legacy paths under the latest six-item public navigation.
- [x] Implement constrained Access source and independently authorized private media adapters with synthetic/local-R2 tests.
- [x] Implement portable encrypted recovery envelopes and a local, hidden-input operator command; no production key generated.
- [x] Check existing financial source coverage without replacing newer user evidence or storing real records in source.
- [ ] Verify actual owner Access session/revocation evidence and configured private app.
- [ ] Verify independent recovery/key custody; enable private R2 only after the actual account enrollment/terms are resolved.
- [ ] Identify and test the approved read-only feed and existing valuation scheduler.
- [ ] Release only after exact-source checks and actual-environment private-boundary and rollback acceptance.
<!-- /ACTIVATION-WORK-CURRENT -->

## 2027-01-02 — homepage and site feedback (local branch `feat/homepage-feedback-2027-01-02`)

Source: the "Feedback" page in Michael's Confluence (SD space) and the two page drawings.

- [x] One menu with a dropdown per page, and one footer, on every public page in both languages (`src/config/navigation.ts`).
- [x] Homepage follows the drawings; theme colors unchanged. The form moved off the homepage: both start buttons open `/contact/`.
- [x] AI Solutions is part of Services (`/services/#ai`); the old addresses redirect.
- [x] Featured projects: plain words first, technical details after (`src/config/experience.ts`). Full list on `/projects/`.
- [x] `/process/` uses the homepage's step names: Discover, Plan, Develop, Deliver.
- [x] FAQs on the contact page; Privacy Policy and Terms on `/policies/`. Footer links never open a mail app.
- [x] The homepage look is on every public page, both languages (`src/styles/house.css`). Private workspace and sample pages are unchanged.
- [x] The Spanish homepage uses the same sections as the English one (`src/components/HomeSections.astro`).
- [x] `npm run test:a11y` measures wrapped chat text at 320px itself; axe could not, because of the page behind the panel.
- [ ] Michael decides on the PR for this branch. Merging to main deploys m3mm.net.

## 2027-01-02 — homepage CI repair (PR #108)

- [x] Browser checks follow the current homepage, routes and tracked links.
- [x] Chat panel keeps its own dark colors: in light mode, hovered and open questions were below AA contrast. Unit test added.
- [x] The homepage ES link's accessible name now contains its visible text.
- [ ] Merge PR #108 once CI is green. Merging to main deploys m3mm.net, so Michael decides.

<!-- PRIVATE-CONTINUATION-20261020 -->
## 2026-10-20 — private workspace continuation (isolated candidate)

- [x] Signed owner verification, encrypted local persistence, audit/CAS, idempotency/restart and encrypted recovery tests.
- [x] Reconciled complete brokerage snapshots, explicit ledger corrections, contributor/account separation and source-aware history.
- [x] Approval-gated private catalog/workstream imports preserving existing project ownership and status.
- [x] Fresh build, application/service type checks and regression suite; exact browser/runtime receipts in the continuation report.
- [ ] Actual owner identity/session sources, approved private database/key custody, real imports, protected media, approved read-only source and existing scheduler activation.
- [ ] Conflict-aware source integration and release only after separate owner approval.

This section is about the isolated candidate only; original project owners and earlier tasks below remain unchanged.
<!-- /PRIVATE-CONTINUATION-20261020 -->

## 2026-10-02 — current inquiry candidate qualified for local integration

- [x] Full existing source reviewed;15 independently reviewed lifecycle hashes match. Native956pass/2skip,15-page build/output fence,46-file Astro check0diagnostics,12 compiled-worker fixture cases.
- [x] Fresh actual Cockpit3.12/JWT/SQLite contract:2 inquiries/2 receipts/4 recoverable jobs and8 compiled receipt checks;10 controls/0violations. Source16092e6 locally integrated; no provider send.
- [x] RUNBOOK corrected to current sessionStorage/native-confirmation/CORS behavior; old incomplete-build statement superseded with dated evidence.
- [x] Reviewed inquiry commit ebceca0 merged with origin/main ae8362d as b18aa2c; exact merged dependencies qualified with 956 passes/2 skips, build/types and compiled/linked contract. Local-main integration is recorded in the final Git receipt.
- [ ] M02-M06, A30/A33 operational custody/credentials/destinations/retention/send/cutover remain. Prior browser proof is historical source-bound evidence; no deployment or exhaustion claim. Preserve unread dirty PENDING_MANUAL and primary marketing/UI.
- Evidence: docs/deep-completion-2026-10-02/integration/TASK_RETURN.json and later merge receipt.

# CompanySite — TODO

## Local unified-inbox candidate — 2026-09-26

- [x] Isolated CompanySite producer, lossless context and same-page retry keys.
- [x] Review corrections: actual receiver UUID.hex identifiers; Unicode-safe display truncation.
- [x] Current producer verification:358 selected tests; strict inline form/test
  TypeScript0 diagnostics. Guarded runs used existing dependencies and synthetic data.
- [x] Receiver reconciliation checkpoint:286 backend tests/two Windows skips;
  actual two-/three-role replay contracts pass through the current TS adapter.
- [x] Durable per-destination jobs requested; no inline sends in inbox mode.
  Replays preserve original jobs; failed/uncertain states remain visible.
- [x] Synthetic backup/restore/resume and audited held-job reconciliation accepted
  locally; no real restore, worker activation or delivery performed.
- [x] Intake restores required/type/length constraints and shares endpoint validation.
  Invalid input does not allocate a retry key or send; editing clears stale errors
  while pending-send feedback stays visible. Independent source review closes P2.
- [x] Actual-source component fixture:34 native Chrome scenarios at1366/390 pass,
  including correction/retry/thanks and no-JS native field constraints. Baseline
  and intermediate stale-error bugs reproduced. Full-site rendering remains unproved.
- [ ] Full build/runtime and compiled-site browser acceptance. September26 scratch
  resume phase passed; Astro failed under25 process/two outside-read denials.
  Two harness corrections exhausted; no further full-build retry in this scope.
  Resolver/guard interaction is a hypothesis, not an established product defect.
 24 local-server redirect cases remain excluded under deny-listen, not passing here.
- [ ] Receiver schema/hash migration and backup/restore/legacy ownership proof where needed.
- [ ] Owner-approved credential lifecycle, destinations, retention/deletion, one external
  test send, integration and deployment. New mode remains unconfigured.
- [ ] Later local board import: prove mapping/conflicts/rollback before copying any data.

Root Codex owns this integration candidate; existing CompanySite release owner and
frozen release worktree remain preserved. See RUNBOOK unified-inbox section and root
chatgpt-handoffs/15-whole-fleet-delivery-2026-09-24.md. No commit/push/release performed.

Next: review a separately
bounded resolver-only diagnostic with sanitized denial metadata and unchanged
permissions. Component checks do not replace compiled-site acceptance. Preserve
the source candidate and existing release owner; keep activation/send gates held.

## 2026-09-19 — reject provider redirects before release

- Bounded audit from PR #27 head `3cfcb2c`: operator delivery requests followed
  redirects into 200 login pages and falsely issued receipts. Cross-origin
  307/308 replayed inquiry bodies; the synthetic n8n webhook secret also reached
  the redirected endpoint. All three senders now use `redirect: 'manual'` and
  their existing non-2xx handling. Final endpoint URLs must be configured directly.
- Reproduction: **21 failed / 3 passed before; all 24 pass after** using real
  Node fetch and two owned loopback origins. Tests cover all five redirect
  statuses, same-origin login redirects, no false acknowledgment, complete direct
  delivery, partial fallback, acknowledgment failure and deliberate retry.
- Actual local workerd: **15 negative-control and 15 fixed scenarios pass** with
  every outbound request intercepted. It reproduced false receipts, body replay
  and n8n custom-secret forwarding; this installed version stripped cross-origin
  Authorization. No real provider request or credential was used.
- Verification: **772 passed / 2 existing skips, 56 files** after the required
  15-page build; output fence, Astro check (45 files, zero diagnostics), Functions
  compilation and strict deploy preflight pass. Existing SDK node:fs/node:path
  warnings remain. The initial full-suite run lacked generated dist; building
  and rerunning resolved those artifact checks. No dependencies or UI changed.
- Release scope: three delivery senders, the new redirect regression test,
  CHANGELOG, DECISIONS, RUNBOOK and these TODO notes. The existing PR #27
  candidate includes this fix; require its updated exact-head CI and preview
  verification before production. An independent agent implemented/reproduced
  the fix; the integrating agent reviewed the diff and reran the regressions.
- Remaining operational acceptance: the existing authorized synthetic inquiry
  must reach and remain recoverable in an intended operator channel, with its
  acknowledgment/roadmap triage checked. Provider 2xx still does not establish
  eventual delivery, retention or a durable retry guarantee. All verification
  used synthetic local fixtures; no production inquiry or provider send occurred.

## 2026-09-18 — provider response cleanup before release

- Quality follow-up to PR #27: email, Cockpit and n8n senders left provider
  bodies unread after recording response status. They now cancel these streams
  without buffering or waiting on cleanup. Delivery/receipt decisions are unchanged.
- Regression proof: **12 failed / 3 passed before; all 15 pass after**.
  Covers successful/failed delivery, rejected/stalled cancellation and bodyless
  responses. Full suite: **748 passed / 2 existing skips, 55 files**.
  Twelve isolated workerd delivery scenarios still pass; 15-page build/output
  fence, Astro check (45 files, zero diagnostics), Functions compilation and
  strict deploy preflight pass. Existing SDK Node-import warnings remain.
- Next: push this focused follow-up to PR #27, require checks on its new head
  and recheck the associated preview. Previous head `6ef6cba` had all six checks
  green and browser evidence reviewed; those results do not certify a later head.
  Production and real-provider acceptance remain owner gates in PENDING_MANUAL.

## 2026-09-18 — inquiry reliability release candidate

- Prepared `codex/companysite-release-2026-09-18` from current main
  `978a2c6ac28df2e972d574783097a34e85898fec`. Preserved the original dirty
  checkout, unrelated notes and media backups. No production release yet.
- Intake now requires acceptance by operator email, Cockpit or n8n before
  issuing a receipt; total delivery failure returns 503. Roadmap requests keep
  their topics and get an acknowledgment without sales promises. Native text
  forms, streamed byte caps and chat cancellation have regression coverage.
- Fresh locked install and build: 15 pages, clean shipped-output fence.
  `npm test -- --silent`: **733 passed, 2 existing skips, 54 files**.
  `npm run astro -- check`: **45 files, zero errors/warnings/hints**.
  Strict deploy preflight passes. Functions compile passes with existing SDK
  Node-import warnings; this is not proof of hosted runtime compatibility.
- The current candidate also passes twelve isolated workerd delivery scenarios:
  all channel-acceptance combinations, both native failure encodings, fallback
  receipt despite failed acknowledgment, and empty configuration. All outgoing
  provider fetches were intercepted locally; no live inquiry was sent.
- Updated the lockfile to Vitest 4.1.11, SVGO 4.1.0 and devalue 5.9.2;
  `npm audit` reports **zero advisories**. npm 10's update resolver crashed;
  npm 11 in an isolated temporary cache resolved the update. A subsequent
  fresh `npm ci` with the existing npm 10 succeeds. No global tooling changed.
- Added CI browser coverage for both forms at 375/1440px: failed delivery
  retains input, shows the manual email fallback, and permits a deliberate
  successful retry. Local Chrome could not start after three attempts; browser
  execution must pass in the existing Linux CI job before release.
- Next: publish the draft PR, require green checks on its exact commit, inspect
  browser artifacts and smoke the Pages preview's static assets/API OPTIONS.
  Then obtain the concrete production decision and verify real operator
  delivery with Michael's approved test. See `PENDING_MANUAL.md`.
- Parked: new features, downstream automation changes, live payments/model
  calls, other dependency PRs and other products. No second-agent review is
  claimed; Michael requested direct Codex work.

## 2026-09-12 - repair www canonical-host routing (PR #18)

- Integrated main `534cd07` into the original PR branch, preserving current
  files and replacing the obsolete owner-only www note with observed facts.
  Pages accepted the missing www association; a subsequent GET confirms both
  apex and www status/validation/verification active.
  Public apex and www now both return 200; canonical redirect is not yet deployed.
  The DNS record read was denied (`10000`); no DNS/rules write was performed.
- Added a root Pages middleware: only `www.m3mm.net` redirects to the fixed
  `https://m3mm.net` origin with the same path/query. GET/HEAD use 301; other
  methods use 308 without consuming the body. Other hosts pass through unchanged.
- Sanitized isolated verification: 21 new regressions and 7 existing API
  middleware tests pass; full suite **622 passed, 2 existing skips**. Build:
  **15 pages**, clean shipped-output fence. Astro check: **45 files, zero
  errors/warnings/hints**. Pages Functions compile succeeds; existing Anthropic
  SDK dynamic node:fs/node:path warnings. Production metadata has date `2026-07-07`
  and no compatibility flags. Local workerd fails at startup identically for
  current main and this branch, so local runtime verification is inconclusive.
- Independent review is clean. Next: push PR #18, require green CI and a Pages
  preview smoke (static HTML/asset and API OPTIONS) before merging; then verify
  public www redirect/apex 200. Root middleware also runs before static assets.
  No real form submission, email, payment or application deployment in this pass.
## 2026-10-10 — expanded investor demos and Confluence tracker

- Added real narrated Big7 navigation, CodeReviewHub fictional unsubmitted intake, Cockpit disposable sample-board workflow, and HandoffKit freshly generated fictional-bakery owner-guide walkthrough. Source repos remain read-only. Durable MP4/poster/VTT files in investor-preview/media/demos.
- Added actual PhotoPicker output from 40 procedural test images: 10 keepers, 27 duplicates, 3 blurry rejects. No private photos or provider calls. Page includes result JSON and selected synthetic image.
- All43 entries now have a coverage status/next action. Current split: 9 app workflows +2 output walkthroughs +1 existing Aries recording +1 verified output example +6 environment gates +17 pending examples +7 parked/historical. Pending examples are not presented as completed demos.
- Build/output scan and713tests pass (2skips); investor verification passes12page states,8presenter states and11recordings with4responsive accessibility states. Source/claim review clear after text encoding fix. Confluence child page created and read back: https://m3mm.atlassian.net/wiki/spaces/SD/pages/4096001 . Exact sources: demo-coverage.mjs, demo-manifest.json, output-examples; browser receipts in evidence/actual-demos.
- Next autonomous example priorities: SiteAudit local synthetic audit and Flowforge product-native offline connector. Six licensed/authenticated environment gates remain in PENDING_MANUAL;7parked entries stay held. Local /investors/ candidate only; no deployment, commit or push.

## 2026-10-10 — investor navigation and shared themes

- Added visible Home, Websites, Roadmap, Investors and Resume navigation plus a light/dark toggle to both integrated investor pages. Investor section links remain a separate row. Theme uses the same `m3mm-theme` preference and palette as CompanySite, with OS fallback and pre-paint initialization.
- Build passed. Browser verified 375/1440px in both themes with zero axe WCAG violations on the investor page; checked theme carries Investors → Home → Investors and no horizontal overflow. Screenshots: `investor-preview/evidence/artwork/theme-*.png`. Local candidate only; refresh `/investors/` to view.

## 2026-10-10 — investor page integrated (local candidate)

- `/investors/` and `/investors/accessibility/` are included by `npm run build`; header/footer link to Investors. Showcase retains 43 entries, six app recordings plus a sample-report walkthrough, narration and USD0 / USD2000 progress. No investment terms added; search noindex remains pending publication review.
- Files: `scripts/build-investors.mjs`, package build script, Header/Footer, investor-preview build/style/README and versionable `media/` inputs. Required narration, overview and demo inputs checked independently of ignored preview output. Existing CompanySite CSP is compatible with self-hosted media.
- Verification: build/output scan passed; 713 tests passed, 2 skipped. `investor-preview/evidence/integration.json` records homepage navigation, both viewports, narration, seven real video playbacks and captions. Font requests resolved after review caught root-relative URLs. Existing broader accessibility findings above remain a separate release issue.
- Open locally: `npm run preview -- --host 127.0.0.1 --port 4390`, then `/investors/`. Next release action is review/approval followed by normal deployment workflow; no commit/push/deploy in this change. Include `investor-preview/media/` in any eventual commit; generated dist alone is insufficient.

## 2026-10-10 — AI preview covers (local candidate)

- Michael confirmed m3mm.net previews only. Added optimized Aries and Big7 AI concept covers in `src/assets/previews/`, used by case studies and roadmap stage; visible concept disclosures and descriptive alt text. Client repositories, original photographs, and actual video sources remain unchanged.
- Provenance/prompts: `investor-preview/artwork-prompts.json`. Screenshots: `investor-preview/evidence/artwork/` at 375px and 1440px. Build/output scan passed; 713 tests passed, 2 skipped; read-only review found no actionable issues. Targeted browser checks passed for both covers, both sizes, image decoding and roadmap disclosures.
- Broader accessibility run flags existing contrast selectors on `/websites`, `/audit`, `/thanks` and a video-caption review item; this is not an all-green release. Inspect `output/design-qa` report before any release.
- Demo recommendation: prioritize actual narrated workflows for runnable customer-facing products; use output examples for CLI/infrastructure and preserve parked status. Current coverage remains six application recordings plus one sample-report walkthrough. Additional Big7 public-lane walkthrough is a suitable next recording; no new demo was recorded in this artwork change.
- Next: review the local CompanySite candidate, resolve pre-existing accessibility findings in an authorized follow-up, then apply the normal release gate. No deployment, commit or push performed.

## 2026-09-18 — quality follow-up: release provider response streams

- PR #27 now points to `3cfcb2cabd37a8eed08586f158390cfce3c610ad`.
  Email, Cockpit and n8n cancel unused response bodies after reading status,
  without buffering or awaiting cleanup. Cleanup cannot change acceptance.
- Fifteen regressions: 12 failed / 3 passed before, all 15 pass after. Full
  suite: 748 passed / 2 existing skips, 55 files. Twelve isolated workerd
  scenarios, build/output fence, zero Astro diagnostics, Functions compilation
  and strict preflight pass. Existing SDK compile warnings remain.
- New preview `https://a5cf78a2.m3-companysite.pages.dev` passes all nine
  GET/OPTIONS smoke checks. All six checks pass on the updated head; Linux CI
  has 741 passes / 9 skips (seven Windows-only), 60 page/viewport checks,
  15 no-JavaScript checks and four delivery/retry cases. Evidence reviewed:
  both desktop screenshots match the reviewed prior artifacts; new mobile
  screenshots inspected. Zero accessibility violations.
- Changes are committed/pushed in the release worktree; this original checkout
  is preserved and no longer contains the newest fix. Next: the tracked
  production decision and approved live delivery check.
  No production merge or measured capacity claim.

## 2026-09-18 — verified release candidate published

- [Draft PR #27](https://github.com/murillomartinezmichael/CompanySite/pull/27), commit `6ef6cba32c6eb79d43722c1d3e409c64b596cd96`,
  on `codex/companysite-release-2026-09-18` in the isolated
  `.worktrees/companysite-release-2026-09-18` checkout. All six GitHub/Pages
  checks pass; 24 explicit files, clean worktree, pushed once. No production merge.
- Includes the pending inquiry-delivery, native-form, byte-cap, roadmap-triage
  and chat-cancellation fixes, preserving current main's newer changes.
  Lockfile fixes Vitest/SVGO/devalue advisories; fresh install, build, preflight,
  Astro check and **zero npm audit findings** verified.
- Local: **733 tests passed / 2 existing skips**, twelve isolated workerd
  scenarios. [Linux CI](https://github.com/murillomartinezmichael/CompanySite/actions/runs/35352132031): **726 passed / 9 skipped**; seven Windows-only
  cases are exercised locally. All **60 page/viewport checks**, 15 no-JavaScript
  navigation checks and four delivery failure/retry browser cases pass.
  Reviewed the evidence JSON and all four delivery screenshots; no accessibility
  violations. This clears the previously blocked local browser release check.
- [Hosted preview](https://23b370d0.m3-companysite.pages.dev): five HTML routes and a compiled asset return 200;
  lead/chat/track OPTIONS return 204 with security headers. Existing SDK compile
  warnings remain, but preview startup is verified. No real provider submission
  or production disconnect/billing behavior is claimed.
- Next: Michael's exact production decision and approved real-channel delivery
  check in `PENDING_MANUAL.md`. Preserve this original dirty checkout and its
  media backups; continue release work in the candidate worktree or PR.
  Fleet inventory/evidence: `../docs/research/release-2026-09-18/`.
  New features and other dependency PRs remain parked.

## 2026-09-17 - fail visibly when inquiry delivery fails

- `/api/lead` now requires a 2xx response from operator email, Cockpit or n8n
  before reporting success. If all channels skip/fail, JSON and both native form
  encodings return hardened `503 delivery_unavailable`, without a receipt redirect.
  Logs use `lead_delivery_failed`; no contact/message recovery data was added.
- Acknowledgments only follow operator acceptance. A failed operator email can
  fall back to Cockpit/n8n before sending the acknowledgment; an acknowledgment
  failure alone does not reject an accepted inquiry. Honeypot, validation,
  rate/CORS/security rules and successful JSON/redirect contracts remain intact.
- Twenty-one new regressions: **11 failed / 10 passed before; all 21 pass after**.
  All eight operator-success combinations, absent/malformed config, network and
  timeout failures, acknowledgment failures and native forms are covered.
  Redirect/rate tests now use synthetic successful delivery, and rate tests
  require actual 200 responses instead of merely accepting any non-429 status.
- **92 focused tests**, **712 full-suite passes / 2 existing skips**, 53 files;
  twelve isolated workerd scenarios; sanitized 275-file / 15-page build and
  output fence; 45-file Astro check with zero diagnostics. Providers were fully
  intercepted; dependencies reused, env files excluded and child home/env isolated.
- Browser check is **unverified**: three isolated headless Chrome launches failed
  before page interaction, reported by Puppeteer as a profile-already-running
  error. No existing browser was modified. The unchanged JS error/retain-input
  path was reviewed in source; manual browser release check is recorded.
- Evidence and probe sources:
  `%TEMP%/companysite-delivery-kO91yT/verification-{runtime,build,check,browser}.log`.
  Files: `functions/api/lead.ts`, comments in `functions/_lib/{cockpit,n8n}-sink.ts`,
  `tests/functions/lead-delivery.test.ts`, `lead-form-redirect.test.ts`,
  `rate-isolation.test.ts`, `RUNBOOK.md`, this TODO, `COCKPIT_QUEUE.md`, local/root
  `PENDING_MANUAL.md`, and root `SESSION_GOAL.md`/`TODO.md`. Prior changes preserved.
  Codex implemented, tested and self-reviewed directly, without delegation.
- Limits: provider acceptance is not proof of eventual delivery/persistence;
  ambiguous timeouts can still require reconciliation. No durable queue or
  automatic retry was added. Native error pages remain JSON. No live messages,
  account/config changes, commit, push or deployment. Existing release gates apply.

## 2026-09-17 - truthful roadmap and sales follow-up instructions

- Cockpit and n8n now identify the exact validated roadmap intent as an update
  request, without sales urgency, a review deadline or an update-cadence promise.
  Its sales score is 0 / `hot: false`, even with a URL, long topics, referral and
  social attribution. All captured contact/topic/attribution data and existing
  payload fields remain present. Similar-looking intents keep existing handling.
- n8n's ordinary sales reply draft now says the site will be reviewed before
  suggesting changes; it no longer invents a completed inspection or 2–3 findings.
  Missing-URL requests and checkout payment/scope/build-week instructions remain.
- Twelve new regressions: **6 failed / 6 passed before; all 12 pass after**.
  **74 focused tests** and **691 full-suite passes / 2 existing skips**, 52 files.
  Eleven isolated workerd scenarios verify the transmitted payloads through JSON,
  URL-encoded and multipart routes plus ordinary sales/checkout and prior intake
  regressions. Every outbound request was intercepted locally.
- Sanitized 274-file copy: 15-page build/output fence and 45-file Astro check
  pass, zero diagnostics. Installed dependencies reused, env files excluded,
  child home/env isolated. Evidence and probe source:
  `%TEMP%/companysite-triage-ZJua2H/verification-{runtime,build,check}.log`.
- Files: `functions/_lib/n8n-sink.ts`, `functions/_lib/cockpit-sink.ts`,
  `tests/functions/lead-triage.test.ts`, this TODO, `COCKPIT_QUEUE.md`, local/root
  `PENDING_MANUAL.md`, and root `SESSION_GOAL.md`/`TODO.md`. Prior changes preserved.
  Codex implemented, tested and self-reviewed directly; no delegation.
- Local payload behavior is verified. Actual downstream workflows were not
  inspected or changed; release checks must confirm score-0 roadmap requests are
  retained and no separate automation reintroduces review/deadline emails.
  No subscription service activated, live messages, commit, push or deployment.

## 2026-09-17 - cancel abandoned chat generation

- Request abort or response-stream cancellation now aborts the upstream SDK
  signal immediately. Already-aborted requests never start generation; late
  provider tokens/errors are ignored and request listeners are removed. Normal
  completion, refusal and redacted error responses retain their NDJSON format.
- Ten new lifecycle regressions failed before the fix and pass afterward;
  **56 focused tests** and **679 full-suite passes / 2 existing skips**, 51 files.
  Five offline scenarios using the actual installed Anthropic SDK (0.120.0)
  verify cancellation before/after tokens, request abort, normal completion and
  already-aborted requests. Fetch was replaced entirely with synthetic SSE;
  no model/network requests were permitted by the probe.
- Sanitized 273-file copy: 15-page build/output fence and 45-file Astro check
  pass, zero diagnostics. Existing dependencies reused; env files excluded and
  child environment/home isolated. Evidence and SDK probe source:
  `%TEMP%/companysite-chat-cancel-nm2GGg/verification-{runtime,build,check}.log`.
- Files: `functions/api/chat.ts`, `tests/functions/chat-cancellation.test.ts`,
  this TODO, `COCKPIT_QUEUE.md`, local/root `PENDING_MANUAL.md`, and root
  `SESSION_GOAL.md`/`TODO.md`. Prior intake/request-limit work remains intact.
  Self-review complete; Codex handled all work directly without delegation.
- Limits: closing the widget still only hides it. Actual Pages disconnection
  propagation and provider billing effects need release-environment evidence;
  no production behavior or cost savings are claimed. Existing SDK compatibility
  check remains in PENDING_MANUAL. No live provider, commit, push or deployment.

## 2026-09-17 - preserve roadmap topics without JavaScript

- Native URL-encoded and multipart roadmap forms now fold the selected `topics`
  into the same note used by the JS flow. Email, Cockpit and n8n retain the choice.
  Exact trimmed intent controls this mapping; unrelated intake notes are unchanged,
  and the existing 4,000-character note limit still applies. Blank selections use
  a neutral request note on both paths instead of the hidden "every drop" request.
- Eight added regressions reproduced four failures before the fix; all now pass.
  Final combined verification: **63 focused tests**, **669 full-suite passes / 2
  existing skips**, 15-page sanitized build/output fence, 45-file Astro check
  with zero diagnostics, and eight isolated workerd scenarios. The runtime probe
  also inspects fresh built HTML/JS and confirms topic delivery through all three
  operator channels. All outgoing requests were intercepted locally.
- Evidence: `%TEMP%/companysite-receipt-6xpGYb/verification-{build,check,runtime}.log`.
  Existing installed dependencies were reused; env files excluded, child home/env
  isolated. No production runtime claim, live email, commit, push or deployment.
  Codex handled implementation, tests and self-review directly, without delegation.
- Combined roadmap files: `functions/api/lead.ts`, `src/pages/roadmap.astro`,
  `tests/functions/lead-confirmation.test.ts`, `tests/build/roadmap-signup.test.ts`;
  notes in this TODO, `PENDING_MANUAL.md`, `COCKPIT_QUEUE.md`, and root
  `SESSION_GOAL.md`/`TODO.md`. Prior request-limit/multipart edits remain intact.
- Next: review the combined local intake changes and existing release checks.
  The actual roadmap update cadence remains Michael's decision; downstream
  automation configuration was not inspected or changed by these local fixes.

## 2026-09-17 - truthful roadmap confirmation email

- Roadmap requests now receive a short acknowledgment and a fixed public-roadmap
  link instead of the website-review teardown/deadline email. Exact validated
  intent selects the template; ordinary review and project-intake copy stays intact.
  No update cadence, payment, subscription activation or response deadline is promised.
- Thirteen new mocked-delivery regressions: **5 failed / 8 passed before, all 13
  pass after**. All 47 focused intake tests pass; full suite **661 passed / 2
  existing skips**. Sanitized 15-page build/output fence and six local workerd
  scenarios pass, including the actual generated roadmap email. Outbound requests
  were intercepted locally. Codex performed implementation, tests and self-review.
- Evidence: `%TEMP%/companysite-receipt-6xpGYb/verification-{build,runtime}.log`.
  Files: `functions/api/lead.ts`, `tests/functions/lead-confirmation.test.ts`, this
  TODO and root `SESSION_GOAL.md`; closeout notes follow the combined roadmap work.
- The native `topics` loss found during this review is corrected and verified
  in the follow-up above. Production/cadence decisions remain in PENDING_MANUAL.

## 2026-09-17 - repair multipart lead submissions

- `/api/lead` advertised multipart support but sent its boundary-delimited body
  through URLSearchParams, rejecting valid native FormData. Multipart now uses
  the platform parser after the existing 16 KiB streamed-byte check, with the
  original case-sensitive boundary intact. Both form encodings use the existing
  field mapping and first-value semantics. Malformed forms and file parts return
  a hardened `400 invalid_form` before delivery; text-only intake remains the scope.
- Added 15 synthetic route regressions: **12 failed / 3 passed before, all 15
  pass after**. The 34 focused intake tests pass. Full `npm test -- --silent`:
  **648 passed / 2 existing skips**, 49 files. Existing JSON/URL-encoded behavior,
  receipts, attribution, honeypot, CORS and security headers remain covered.
- Sanitized 271-file source copy: 15-page build/output fence passed; Astro check
  found zero diagnostics across 45 files. Five local workerd scenarios also pass
  at compatibility date `2024-11-01`: Unicode delivery, malformed boundary,
  file rejection, byte cap and honeypot. Every outgoing fetch was intercepted by
  a local stub. This proves the isolated lead handler, not production settings or
  the entire Pages application. Existing SDK compatibility release check remains.
- Evidence: `%TEMP%/companysite-multipart-zvHMRV/verification-{build,check,runtime}.log`;
  runtime probe source is beside those logs. Installed dependencies were reused;
  env files were excluded and child environment/home isolated. No live provider,
  commit, push or deployment. Codex implemented, tested and reviewed this directly
  per Michael's no-delegation instruction; no independent-agent review is claimed.
- Files this pass: `functions/api/lead.ts`, `tests/functions/lead-multipart.test.ts`,
  this TODO and `COCKPIT_QUEUE.md`; root `SESSION_GOAL.md` and `TODO.md` hold the
  fleet handoff. Existing edits and untracked assets remain intact.
- Next: review the combined local request-limit/multipart change for release and
  confirm the account/configuration checks already in `PENDING_MANUAL.md`.

## 2026-09-17 - share streamed byte limits across lead, chat and analytics

- Extended the verified intake reader to `/api/chat` (16 KiB) and `/api/track`
  (4 KiB). All three routes share `functions/_lib/read-body.ts`; overflow stops
  reads before parsing, delivery, paid SDK construction or analytics logging.
  Route-specific responses, headers, rate checks and normal parsing stay intact.
- New chat/track regressions: **17 failed / 4 passed before, 21 passed after**.
  All 65 focused route tests pass; full `npm test`: **633 passed / 2 existing
  skips** across 48 files. Synthetic provider mocks forbid real network calls.
  Independent money-path review found no actionable issue.
- Sanitized source copy: **15-page build + output fence pass**, Astro check:
  **45 files, zero diagnostics**. Wrangler 4.125.0 bundles the actual Functions.
  It warns about the Anthropic SDK's `node:fs`/`node:path` imports; the same
  warnings reproduce with HEAD's original handlers. Verify actual Pages Node
  compatibility before release; see `PENDING_MANUAL.md`. No runtime claim.
- Build evidence: `%TEMP%/companysite-api-limits-XozpCT/verification-*.log`.
  Installed dependencies were reused, env files excluded, child environment and
  user home isolated. Application buffering is bounded; upstream chunk allocation,
  upload-duration limits and live Cloudflare transport remain outside this fix.
- Files this follow-up: `functions/_lib/read-body.ts`, `functions/api/{lead,chat,track}.ts`,
  `tests/functions/chat-track-body-limit.test.ts`, this TODO, `PENDING_MANUAL.md`
  and `COCKPIT_QUEUE.md`; root `SESSION_GOAL.md`, `TODO.md`, `PENDING_MANUAL.md`
  track the fleet handoff. Prior lead regression tests remain green and retained.
- Next: review the combined local diff and confirm release configuration. No
  commit, push, deployment, live lead/chat call or unrelated asset change.

## 2026-09-17 - enforce the intake limit on streamed bytes

- Fixed `/api/lead` accepting oversized UTF-8 bodies when Content-Length was
  absent or understated. It now counts each byte chunk before copying into a
  fixed 16 KiB buffer, rejects overflow with the existing hardened 413, cancels
  without waiting on an unresponsive source and releases the reader. Valid JSON,
  UTF-8 fields, native forms and redirects retain their behavior.
- Eleven synthetic regression tests cover size boundaries, lying headers,
  split UTF-8, cancellation rejection/noncompletion, read failures and no delivery
  on rejection. Before the fix, 9 of 11 failed; afterward all 19 focused tests
  (including existing redirects) pass. Full `npm test`: **612 passed, 2 existing
  skips**. Independent money-path review found no actionable issue.
- A temporary copy of tracked source plus the new test, excluding env files and
  using sanitized build variables, passed `npm run build` (15 pages plus output
  fence) and `npm run astro -- check` (45 files, zero diagnostics). Existing
  installed dependencies were reused; no fresh dependency install was claimed.
- Files: `functions/api/lead.ts`, `tests/functions/lead-body-limit.test.ts`, this
  TODO. Existing untracked images/loop sources remain untouched. No live lead,
  commit, push or deployment. Cloudflare transport behavior and upload-duration
  limits were not tested or changed; existing multipart parsing is outside scope.
- Follow-up above supersedes this entry's original three-file release scope.
  Keep unrelated assets out of any commit/release. Stripe activation/account facts
  remain in `PENDING_MANUAL.md` and do not alter this verified local result.

## 2026-09-12 - restore the required Make aliases

- Restored `lint` (Astro diagnostics) and `clean` (only generated `dist` and `.astro`).
  Cleanup resolves its own repository, validates all targets before deletion,
  and refuses linked paths. Source and dependencies remain intact.
- Nine isolated CLI/Make tests pass, including junction refusal and failure
  propagation. All five targets required by verify.yml are present; diff check
  passes. Full `npm test` in the isolated source: **601 passed, 2 existing skips**.
  Actual `npm exec -- astro check`: **45 files, zero errors, warnings or hints**.
  Verification used a sanitized environment; cleanup never ran on real repo output.
- Next: review this CI-contract correction with the pending branch changes.

## 2026-09-12 - shared payment policy and bounded scanner

- [x] Shared parsed URL policy supports query parameters and explicit trusted
  hosts; rejects encoded key material without printing it. Removed the arbitrary
  slug-length promise. Scanner covers more text formats/encodings and refuses
  links and traversal/size overruns. No actual Stripe configuration changed.
- [x] Isolated 15-page builds with checkout enabled and disabled each pass the
  fence and 592 tests/2 conditional skips. Independent final review is clean.
  Fleet Pages build-skip bypass is fixed, with 87 offline deployment tests.
- **Exact next action:** Michael's actual payment/release checks in
  `PENDING_MANUAL.md`. Detection boundaries and complete evidence are in
  `docs/PAYMENT_FENCE_RECOVERY_2026-09-12.md`; no production readiness inferred.

## 2026-09-12 - repository build/deploy entrypoints fixed

- Bash and Windows setup now run npm ci, the actual Astro build/fence and tests;
  they stop on any failed command, including negative Windows exit codes.
  Make targets use real npm commands. Direct uploads require an explicit branch
  and run build, tests and an immediate output rescan before local Wrangler.
- 37 isolated command regressions pass, covering native Bash/cmd/GNU Make,
  failure ordering, unrelated caller directories and branch injection rejection.
  A tracked-source temporary copy built 15 pages and passed the output fence;
  its full suite passed 567 tests with 2 existing live-checkout skips. Installed
  dependencies were reused; a fresh npm ci install was not independently run.
  No local env files copied, actual upload attempted or dashboard settings changed.
  Independent final review is clean; README/RUNBOOK/CONTRIBUTING now match.
- Fleet build-skip follow-up and shared-policy verification completed above.
  Raw Wrangler uploads remain unsupported release paths; live checks stay manual.

## 2026-09-12 - scanner diagnostic redaction fixed

- Central redaction protects overlapping rule samples, filenames, directory
  messages and caught filesystem errors. Detection coverage stays unchanged;
  clean exits remain 0 and findings/errors remain 1. Files are read by their
  original paths; only diagnostic representations are masked.
- Ten synthetic regressions failed against the old scanner and now pass,
  including real CLI checks of stdout/stderr, partial key fragments and
  filesystem-error output. Full suite: 530 passed, 2 existing skips. All 52
  scanner tests pass; `npm run verify:dist` passes on existing dist/functions.
  Independent review is clean. No fresh Astro build or production deployment.
- Repository entrypoint and shared-policy follow-ups completed above; documented
  detection limitations and real Stripe checks remain explicit.

## 2026-09-12 - recovered security reviews

- API security-header review `20260812-221943-codex-b0bea9` is integrated:
  route-specific rate buckets, JSON object guards, header-case handling and
  exception middleware address its material findings. Current gate: 520 tests
  passed, 2 existing live-checkout skips. No production deployment.
- Vitest now uses `envDir: false` so unit tests do not load the operator's
  local environment files; fixtures remain test-owned.
- Diagnostic redaction finding: fixed in the follow-up above, including
  overlapping matches and path/error messages. Synthetic CLI regressions pass.
- The older placeholder review `20260812-214326-codex-4a959c` remains open:
  code findings are repaired and verified above; inherent scanner limits and
  Stripe activation/ownership/amount checks remain release boundaries.
- Both August 5 checkout reviews are historically adjudicated, but their old
  fleet records have no registered verification command. Original receipts are
  preserved; none establishes live-payment readiness.

## 2026-09-10 — cinematic reference application

- [x] Review sampled on-screen tutorial examples; record observations and review limits.
- [x] Make the roadmap a source-driven, keyboard-operable 21-build stage with short coordinated transitions.
- [x] Enlarge existing case-study media, add native still viewers and manual video playback.
- [x] Suppress the floating review shortcut over interactive proof and roadmap areas.
- [x] Verify build, 520 passing tests (2 existing skips), 60 axe combinations, 15 canonicals,
  Astro diagnostics, and four-width interaction checks. Exact evidence and scoped modal
  contrast review: `docs/CINEMATIC_VERIFICATION_2026-09-10.md`.
- [x] Persist applied techniques and limits in shared product guidance and learning log.
- [ ] Michael: review existing proof-media content before publication; see PENDING_MANUAL.md.
- [ ] Optional full narrated tutorial review requires an available approved native-video seat.
- [ ] Broader rollout remains parked: Aries V2, Resume-specific interaction and other products.
  This pass adds shared proof improvements to home and Websites; no deployment or push.

## 2026-09-09 — orbital motion and roadmap refinement

- [x] Replace mechanical artwork with a bounded galaxy-like particle field and SVG fallback.
- [x] Simplify shared type/surfaces and the homepage department directory.
- [x] Spotlight the next roadmap launch; add an animated release path, desktop directory,
  native expandable builds and short status-filter transitions.
- [x] Verify build, 518 tests (2 existing skips), all 60 axe combinations, 15 canonicals,
  Astro diagnostics and interaction checks at 320/375/768/1440.
- [x] Inspect home/roadmap/sales at 375/1440; preserve logo, claims, prices and all routes.
  Evidence: `docs/ORBIT_VERIFICATION_2026-09-09.md`.
- [ ] Michael: publication remains separate; no new push or deployment in this pass.
- [ ] Parked broader rollout: apply `../docs/PRODUCT_DESIGN_STANDARD.md` per product,
  starting with a fresh Aries V2 inspection. No Aries V1 work is authorized here.

## 2026-09-09 — performance redesign

- [x] Implement Michael's requested lime/blue/black direction across the shared
  shell and page families; record D-CS-011 and design system v2.
- [x] Use the exact original logo, including its background; guard its public
  and built bytes with the owner's SHA-256.
- [x] Add custom decorative motion, persistent pause/OS override/offscreen stop,
  consistent navigation/breadcrumbs, sales jumps and mobile package labels,
  homepage release strip and useful department routing, roadmap status filters.
- [x] Keep all 15 routes, pricing, release data and form behavior. No content
  invented to clear proof or owner gates.
- [x] Final local verification and commit closeout: see
  `docs/PERFORMANCE_VERIFICATION_2026-09-09.md`. No deployment or new push.


## 2026-09-09 — publication closeout

Michael authorized committing and pushing current work. Preserved the existing
`docs/proposals/harness-positioning-2026-09.md` as a dated proposal, not approved
public copy. Build/placeholder gate and 512 tests passed (2 tests skipped).
No prices, claims, logo files, live account settings or routes changed in this
closeout. Local backup rasters and source frames are excluded. Existing payment,
intake and publication-status decisions remain separate from pushing this branch.

**Cold-start rule:** a fresh session should read this file and be productive in 60 seconds.

## Current TODO sweep — 2026-09-09

### Structure follow-through

- [x] Audit all 14 routes and re-check the August audit against current source.
  See `docs/STRUCTURE_AUDIT_2026-09-09.md` and its token inventory.
- [x] Restore visible primary navigation on secondary/mobile pages, direct
  Website services links, a trade directory and roadmap quarter/signup jumps.
- [x] Extract the repeated roadmap timeline; align shared section, heading,
  panel and field treatments with the current tokens. Preserve the headquarters
  argument, sales ladder, release data and both receipt URLs.
- [x] Fix footer email hydration selecting another page's contact link. Browser
  coverage now verifies each email destination and the urgent link's label.
- [x] Add built-site reachability/fragment/tracking checks and expand browser
  coverage to all 14 routes at four widths. Exact final output is recorded in
  `docs/STRUCTURE_VERIFICATION_2026-09-09.md`.
- [x] Confirm a roadmap-specific receipt message/flow. **Fixed 2026-09-09:**
  `/roadmap/thanks` now receives roadmap subscribers on both paths — the JS
  handler via `data-success-path`, and the no-JS POST via a server-side
  `INTENT_SUCCESS_PATHS` allowlist keyed on the lead's own intent (the
  destination is still never read from the request, and four hostile-intent
  cases are pinned in `tests/functions/lead-form-redirect.test.ts`). The new
  receipt states only what is verifiable — the request was received and went to
  M3MM — and makes **no** commitment about cadence, format or timing. That
  commitment is still Michael's to write; narrowed entry in `PENDING_MANUAL.md`.
  517 tests pass (2 skips), 15-page build clean, canonicals OK, receipt noindex
  and absent from the sitemap.

### Earlier actionable sweep (included in this branch)

Branch: `codex/companysite-todo-2026-09-09`, based on design commit `0cc205e`.
This checklist supersedes older next-action and parked notes below; those remain
as history, not a second backlog. Changes are local, not published.

- [x] Upgrade Astro 5 to 7.3.2 with Node 22, supported Tailwind 3 PostCSS wiring,
  the glob content loader, and built-output case-study attribution regressions.
- [x] Add shared API security middleware now that `/api/chat` is the third route.
  Preserve streams, redirects, CORS and existing endpoint wrappers; sanitize
  unexpected failures. Seven boundary tests added.
- [x] Prepare the sourced, explicitly self-authored website-options comparison
  at `/compare/website-options`, linked from `/websites` and in the sitemap.
  Compare fit, cost and ownership without inventing independent rankings.
- [x] Fix Services number contrast and decorative layers obscuring contrast
  checks; adopt the solid page ground and verify mobile/desktop sales layouts.
- [x] Add CI browser coverage for the hub, roadmap, sales and comparison pages
  at 320/375/768/1440px, with evidence uploads and a pinned Node runtime.
- [x] Reconcile older requests: fonts are self-hosted; sitemap + robots exist;
  proof/results, founder signature, confirmed refund badge and `/start`
  intake are already implemented. Aries has its MP4/poster; Big7 does not.
- [ ] Repair npm patch updates: three attempts fail with `edgesOut`; Vitest and
  SVGO advisories remain. Exact versions and recovery in `PENDING_MANUAL.md`.
- [ ] Owner-approved release and post-deploy smoke, including API compatibility
  settings. No push, merge, external submission or deployment in this sweep.
- [ ] Owner/data gates: Stripe live write access/link; referral payout amount;
  approved testimonials/ratings; Aries before/after permission and capture;
  Big7 media; headshot/TikTok/IG and chosen reel/upload; live delivery/analytics evidence.
  See `PENDING_MANUAL.md` for concrete steps.
- [ ] Product decisions: a new public tier above $2,000, expanded guarantee or
  client board, and an instant AI mockup generator require confirmed scope,
  terms/provider/spend. Preserve the approved ladder and human review meanwhile.
- [ ] Cross-repository follow-up: SiteGuide demo prefill, per-template OG and
  Product schema belong to SiteGuide, not CompanySite. Audit its current source
  and TODO before implementing; old tick notes here are not proof of missing work.
- [ ] Cockpit work-log transcription remains local-browser state work; preserve
  `COCKPIT_QUEUE.md`, including tick 23, until the actual log write is verified.

**Next action:** resolve the dependency-patch environment gate in a clean
checkout, rerun build/tests/audit, then obtain approval for the combined release.
Do not unlock checkout, publish client claims, or mark the remaining gates done
without their evidence. Older deployment questions and Astro spike versions
below are historical; this section is the current handoff.

## SESSION CLOSED — combined homepage + roadmap design

The complete design change is saved in a local commit on
`design/m3-system-2026-09-08`. This supersedes the uncommitted status in the
work notes below. The reviewed commit includes the homepage, roadmap, shared
tokens/navigation, browser runner and dependencies, tests, and design documentation.
Release data and lead/payment APIs are unchanged. Unrelated proposals, image
backups and social source assets are excluded.

Final gates: 493 tests passed / 2 existing skips; 13-page build and placeholder
fence clean; Astro 0 errors/warnings/hints; axe 0 violations and no overflow on
home + roadmap at 320/375/768/1440px. Evidence: `output/design-qa/axe-home.json`
and reviewed screenshots. No code changed after those checks.

Exact next action: owner-approved merge and production release of this branch,
then verify `/` and `/roadmap` on m3mm.net. Recorded in `PENDING_MANUAL.md`.
No push, merge or deployment performed. Broader page restyling, the Astro major
upgrade, and the existing Stripe/content gates remain parked.

## COMPLETE LOCALLY — roadmap matches the homepage (2026-09-08)

Michael authorized continuing from the prior agent's uncommitted homepage design.
`/roadmap` now uses that same palette, type scale, solid ground and control styles.
Removed the page-local hex palette, low-contrast testing labels, pulse/glow styling,
tiny uppercase metadata and fixed fortnightly shipping promise. Planned dates are
explicitly targets; signup describes an update request rather than promising an
automated mailing/unsubscribe system. Release data, destinations and submission
logic are preserved. All 21 builds remain in the existing release order.

Verified: `npm test` 493 passed / 2 existing skips; `npm run build` 13 pages and
clean placeholder fence; `npx astro check` 0 errors/warnings/hints; expanded
`npm run test:a11y` checks `/` and `/roadmap/` at 320/375/768/1440px with zero
violations and zero overflow. Keyboard skip/focus and reduced motion pass on both;
homepage no-JS navigation still passes. Existing chat incomplete contrast finding
is retained and independently measured by the runner. Reviewed roadmap screenshots
include mobile hero, desktop testing list and narrow signup in `output/design-qa/`.

Files touched this continuation: `src/pages/roadmap.astro`, `scripts/axe-home.mjs`,
`tests/build/muted-text-contrast.test.ts`, `tests/README.md`,
`docs/M3_DESIGN_SYSTEM.md`, `TODO.md`; root `SESSION_GOAL.md` records the scope change.

Next action: review the combined homepage/roadmap branch and release through the
owner-approved deployment flow. The roadmap depends on the existing uncommitted
homepage tokens and browser tooling, so this continuation remains together with
that work for review. Nothing pushed/deployed; pre-existing backups and proposals
remain untouched. Broader page adoption and Astro migration remain parked.

Cockpit draft: M3MM roadmap brought into the homepage design system; 493 tests,
13-page build, Astro clean, axe zero violations across eight route/width pairs.

## COMPLETE LOCALLY — M3MM homepage design system (2026-09-08)

Branch: `design/m3-system-2026-09-08`. Changes are uncommitted for review; nothing
pushed or deployed. The older review/merge entries below are historical; root
TODO records their 2026-09-07 deployment.

- Researched and documented `docs/M3_DESIGN_SYSTEM.md`, with a fleet entrypoint
  at `../docs/M3_DESIGN_SYSTEM.md`: tokens, type scale, component rules, complete
  approved contrast matrix, source references and Big7/ResumeSite boundaries.
- Applied it to the headquarters homepage: sentence-case readable type,
  centralized colors, visible mobile navigation, clearer release/preview sections,
  and footer clearance for floating controls. Preserved release data, the supplied
  logo, CTA destinations/intents and the `/websites` funnel.
- Fixed the preview section's semantics and the shared floating CTA landmark and
  hidden-focus behavior. Corrected stale AGENTS/README/test instructions.
- Gates: `npm test` **493 passed / 2 existing skips**; `npm run build` **13 pages**
  with a clean placeholder fence; `npx astro check` **0 errors/warnings/hints**;
  `npm run test:a11y` **0 violations at 320/375/768/1440px**, no overflow, keyboard
  skip/focus, reduced motion, and no-JavaScript mobile navigation pass.
- Raw browser evidence and reviewed screenshots: `output/design-qa/`. Open chat's
  one incomplete greeting contrast check remains recorded and is independently
  verified (8.38:1 text, 6.90:1 link, unclipped); no violations are suppressed.
- Existing npm audit debt: Astro and its Tailwind integration still produce one
  high and one low package finding. Keep the already-scoped Astro major migration
  separate; the added browser audit dependencies introduce no reported findings.

**Exact next action:** review this branch's homepage and design document, then
commit the explicit changed files and use the normal owner-approved merge/deploy
flow. Re-run the four commands above if code changes. Do not stage the pre-existing
`docs/proposals/`, backup OG files, or `public/social/_loop-src/`.

**Parked:** other homepage-like surfaces adopting this type scale; Astro migration;
Big7 and ResumeSite implementation (another session owns those repositories).

**Cockpit Work Log draft:** M3MM homepage design system prepared locally; researched
tokens and AA pairs, responsive navigation and release layout, 493 passing tests,
13-page clean build, zero axe violations at four widths. Pending review/deploy.

## REVIEWED, AWAITING MIKE'S MERGE + PUSH (2026-09-01 — Codex HOLD blockers verified closed; markdown now deny-by-default in the fence)

Status: local commits only on branch `security/fence-scan-md-2026-09-01` (off `main`). Codex re-review 2026-09-01 returned **SHIP-WITH-FIXES**; all four fixes are applied in a follow-up commit. Nothing pushed, merged, or deployed — awaiting Mike.

- Verified both blockers from the 2026-08-16 Codex HOLD on `fix/checkout-placeholder-fence` against the repo: **both were already fixed** by commit `2845413` (2026-08-16, in `main`) — `public/brand-ownership.md` moved to `docs/`, and `resolvePaymentLink()` redacts secret-shaped env values via the fence's own `redactSecret` + `stripe-key-material` rule (tests at `tests/build/start-checkout.test.ts` assert the redaction). The HOLD doc was stale; repo wins.
- Hardened the fence (`scripts/check-shipped-placeholders.mjs`): `.md` added to the scan set, and — per the Codex re-review, since the historical `brand-ownership.md` carried no markers or keys and content rules alone would have missed it — **any `.md` present in shipped output is now a finding by itself** (`shipped-markdown`, deny-by-default, "markdown must not ship — internal docs belong in docs/"). This would have caught the original leak and moots code-fence false positives in shipped markdown.
- Automated the proof in `tests/build/shipped-placeholders.test.ts`: fixture-level tests run `scanDir` and the real CLI against temp dirs — a placeholder-free `.md` blocks (exit 1) on presence alone, and a `.md` carrying a REPLACE marker + `sk_live_`-shaped key blocks with the key redacted from the log.
- Gates: **490 passed / 2 skipped** (was 485/2 at the `main` baseline; +5 fixture tests); 13 pages built; fence clean; `dist/` contains zero `.md` files.

## SHIPPED (2026-08-19 — exact owner-supplied résumé PDF restored)

- Replaced the generated substitute at `/resume.pdf` with Michael's supplied one-page résumé, byte-for-byte.
- Restored the vendored-document build contract: `assets/resume/source.pdf` is the authoritative PDF, and each build copies it unchanged to `public/`, `dist/`, and `output/pdf/`.
- Removed the unnecessary `pdfkit` dependency from the normal Hub build. The exact document now matches the standalone ResumeSite copy: **121,174 bytes**, SHA-256 `f71d89ceaea7e488a2d4ad700a2d402067c284f6cfd79fdb1214af53ec6ab1ee`.
- Verified the rendered one-page layout visually. Release gates: 13 pages built; placeholder fence clean; **461 passed / 2 skipped**; Astro **0/0/0**.

## SHIPPED (2026-08-19 — official releases separated from test deployments)

- Corrected the public launch model: M3MM Hub is the only official release and AriesOutdoorLiving is the next hard launch.
- Added a distinct Testing state and preview lab for M3MM Websites, the career site, SiteGuide, and AIMA. Their reachable deployments no longer inflate the official release count.
- Moved Big7 Construction to the long-term end of the roadmap and made the dependency explicit: real jobsite photography is required before official launch.
- The homepage Released ledger, preview lab, roadmap queue, `/roadmap`, counters, public sales/proof pages, lead auto-reply, HTML résumé, and `RELEASES.yaml` now use the same definition of release. The downloadable résumé remains the exact owner-supplied job-application document.
- Release gates: 13 pages built; placeholder fence clean; **461 passed / 2 skipped**; Astro **0/0/0**.
- Production deployment: Cloudflare Pages activated Git source `d0df34c`; the independently verified immutable build is `35fe90a3.m3-companysite.pages.dev`, and the same code serves through `https://m3mm.net`. Both hosts returned HTTP 200 across the Hub, roadmap, résumé, website-sales pages, trade proof, and PDF download. Production contains one official release, four test previews, Aries next, and Big7 long-term without a launch link.

## NEXT ACTION

1. **Mike:** merge `security/fence-scan-md-2026-09-01` to `main` and make the session push (Codex verdict 2026-09-01: SHIP-WITH-FIXES; fixes applied and green). Merging also formally clears the stale 2026-08-16 HOLD, whose two blockers are already fixed in `main` (`2845413`).
2. Then: prepare the AriesOutdoorLiving hard launch as the first client release after the Hub; keep Big7 parked until jobsite photography arrives and keep all test deployments labeled Preview/Testing until Michael explicitly promotes them.

## PREVIOUSLY SHIPPED (2026-08-18 — m3mm.net umbrella hub live)

- Replaced the single-department root with M3MM headquarters: company routing, a complete Released ledger, and a separate prominent Roadmap preview all live at `https://m3mm.net`.
- Preserved the former website-sales homepage without reducing it: the complete Hero → TwoDoor → Proof → Services → FAQ → Intake funnel now lives at `https://m3mm.net/websites`.
- Historical classification: this rollout counted seven reachable deployments as live releases. The 2026-08-19 correction above supersedes that classification; only the M3MM Hub is an official release.
- Retired the duplicate `/hub` page with a permanent redirect to `/`; moved sales-floor anchor fallbacks, schema URLs, navigation, sitemap membership, and deployment preflight to `/websites`.
- Release gates: 12 pages built; placeholder fence clean; **451 passed / 2 skipped**; Astro **0/0/0**; strict preflight READY locally and against production.
- Production deployment: Cloudflare Pages `1cc09881.m3-companysite.pages.dev`, serving through `https://m3mm.net`. Historical verification confirmed the then-rendered seven rows; the release classification was superseded on 2026-08-19. The complete `/websites` funnel, M3MM-only branding, and `/hub` 301 were also confirmed.

## PREVIOUSLY SHIPPED (2026-08-18 — M3MM brand, hub/roadmap, and company policies live)

- Standardized the public and operational brand on `M3MM`, the supplied three-fold logo, and `Modernize. Mobilize. Multiply.` across pages, docs, lead email copy, n8n assets, and service materials.
- Expanded `/hub` and `/roadmap`, added the indexed `/policies` library with voluntary COVID-19 vaccination and accessibility policies, and linked the new surface through navigation and sitemap coverage.
- Replaced the retired Docker-era deploy checker with an Astro + Cloudflare Pages preflight that verifies built routes, Pages Functions, security headers, placeholder fences, retired URLs, M3MM-only public branding, and live release signatures.
- Release gates: 12 pages built, placeholder fence clean, **447 passed / 2 skipped**, Astro **0/0/0**, preflight READY. Live checks passed for `/`, `/hub`, `/roadmap`, `/policies`, `/accessibility`, sitemap, and the `/api/lead` function boundary.
- Production deployment: Cloudflare Pages deployment `39e1993a.m3-companysite.pages.dev`, serving through `https://m3mm.net`.

## Completed locally 2026-09-09 — deferred API-security review

The third route now exists. Shared middleware and its regression tests are added;
the rationale below is historical. Platform-generated failures remain outside
the middleware boundary.

**Move the API security headers into `functions/api/_middleware.ts`.** Codex's
"what I would do differently": one middleware boundary would harden all current
AND future `/api/*` responses, and convert thrown exceptions into hardened 500s,
instead of each handler applying `withSecurityHeaders` itself.

Not done under the review, deliberately: it is a refactor of working, tested
code on the live lead path, and it does NOT achieve the stated motive — a
middleware still cannot touch Cloudflare's platform-generated 1101/1102/1027
responses, which are produced outside the Worker. The per-handler wrap committed
in `2015ba2` already closes the ordinary throw funnel. Do this when a THIRD
`/api/*` route appears; two handlers do not justify the churn.

*Also known, not a defect:* `scripts/verify-security-headers.py` stays RED on
CompanySite until a Pages deploy. The header fix is committed locally only and
production still ships bare. Do not suppress or ACK that finding to make the
board green — it is correctly reporting reality.


---

## PRIOR NEXT ACTION (superseded 2026-08-19)

**NEXT ACTION (2026-08-18):** choose the final M3MM career route or subdomain, map the already-live ResumeSite Worker there, then replace its single external URL in `src/config/roadmap.ts`. The umbrella migration and `/websites` department move are complete; do not move the working career URL until DNS and the replacement route can be smoke-tested together.

**SHIPPED (2026-08-17 — accessibility retrofit + `/roadmap` signup dead-end):** Three fixes off the 2026-08-16 design audit, full method and measured pairs appended to `docs/DESIGN_AUDIT_2026-08-16.md § Remediation pass`.
1. **Contrast (the complete WCAG AA debt on the site).** `--ink-mute` `#55555f` → `#8a8a99` on `/roadmap` + `/hub`: `.fine`/`.tile-date` **2.37:1 → 5.13:1** on `--card #191922`, `.foot-note` **2.62:1 → 5.67:1** on ground `#0D0E14`. Intake step numbers `text-clay/60` → `text-clay`: **3.52:1 → 7.47:1** on `#161A24`, which touches `/`, `/start`, `/audit`, `/for/*`. `#8a8a99` is the palette's floor, not a preference — `#808090` measures 4.49:1 and fails. Re-measured in real Chrome after the change: **0 failures on all 7 pages scanned**.
2. **`hub.astro:40` shipped a literal `it\'s`** to production HTML. Unescaped. (The identical `\'` inside `<script>` blocks is correct JS and was left alone.)
3. **`/roadmap`'s only CTA dead-ended on raw JSON** — and underneath that, it could not have succeeded at all: the endpoint requires `frustration` ≥ 10 chars and the form's only free-text box was optional. The page now has a submit handler mirroring `Intake.astro` (JSON POST → `/thanks`, live-region error state), a hidden note default so the no-JS POST is a valid lead, and `functions/api/lead.ts` answers **303 → /thanks** on any successful urlencoded submit — which hardens the documented no-JS path for every form on the site. Redirect target is a hard-coded constant, never read from the request.

**Verified (local only, no push of `dist`, no deploy, no form submission):** `npm test` → **`Test Files 35 passed (35) · Tests 447 passed | 2 skipped (449)`** (baseline was 431/2/433; +16 in `tests/functions/lead-form-redirect.test.ts`, `tests/build/roadmap-signup.test.ts`, `tests/build/muted-text-contrast.test.ts`). `npm run build` → 11 pages + `check-shipped-placeholders: clean`. The lead endpoint was exercised in-process by vitest with an empty `env` (Resend/n8n/Cockpit all no-op) and the browser path driven in real Chrome with `/api/lead` intercepted at the network layer — **no production lead row was created.**

**NEXT ACTION (2026-08-12):** Mike creates the live Stripe Payment Link and sets `PUBLIC_STRIPE_PAYMENT_LINK` in Cloudflare Pages, then redeploys — exact 6-step procedure in `PENDING_MANUAL.md § Stripe Payment Link`. Nothing else on the checkout path is agent-actionable. This commit is money-path code and **has not had its Codex second opinion yet** (root `CLAUDE.md § MULTI-AI ROOM` hard trigger) — run that before it ships. Not pushed, not deployed.

**SHIPPED (2026-08-12 — placeholder-shipped-to-production fence + env-var payment link):** Audit follow-up on `MONEY_LADDER.md`'s 2026-08-03 finding ("m3mm.net/start/ serves `buy.stripe.com/REPLACE_AFTER_SIGN_IN`"). **That finding is stale — the dead checkout was already fixed by `9173c32` (2026-08-05) and live m3mm.net/start/ was re-verified today: HTTP 200, zero `buy.stripe.com`, zero `REPLACE_AFTER_SIGN_IN`, ships `Checkout opening soon` + `data-cta="start-free-review"` + the working `/api/lead` intake.** Two real gaps remained, both closed here:
1. **The link had no env-var source.** `src/config/offers.ts` now exports `resolvePaymentLink(envValue, fallback)` and `BASIC_SITE.paymentLink` resolves from `import.meta.env.PUBLIC_STRIPE_PAYMENT_LINK`. Validated with the existing fail-closed `isLiveStripePaymentLink()`: missing, blank, whitespace, `test_`-mode, truncated, wrong-host, dashboard-URL, and pasted-secret-key values all fall back to the placeholder, which keeps /start on the free-review path — it can never render a dead checkout. Mike's manual gate is now a dashboard paste + redeploy instead of a commit on the money path.
2. **Cloudflare Pages never runs `npm test`,** so the (good) checkout-gate tests could not actually have stopped the bad deploy. New `scripts/check-shipped-placeholders.mjs` scans `dist/` for the whole placeholder class — dead/test-mode Stripe links, `REPLACE_*`/`CHANGEME`/`YOUR_*` markers, placeholder GA4/GTM/UA ids, Stripe key material, `example.com` contact targets, 555-01xx phones — and `npm run build` now ends in it, so a placeholder fails the Pages build itself. Rules match placeholder *shapes*, not suspicious words: form `placeholder="you@business.com"`, the Tailwind `::placeholder` rule, `schema.org`/`w3.org`, and prose containing "replace" are all proven quiet (a false positive here would block a production deploy).

**Class sweep result (the point of the exercise, not just the one bug):** grepped `dist/`, `public/`, `functions/`, `src/`, `n8n/` for payment links, form endpoints, phone numbers, emails, and tracking ids. **The only placeholder in shipped output is zero** — `dist/` contains exactly one email (`murillomartinezmichael@gmail.com`, real), one form action (`/api/lead`, real), no `tel:` links, no analytics ids, and no `example.com`. The single `REPLACE_AFTER_SIGN_IN` string in the repo lives in `src/config/offers.ts` as the deliberate gated fallback and never reaches `dist/`. Every n8n/Resend/Cockpit integration is env-gated with a documented no-op when unset.

**Verified (local only, no push, no deploy):** `npm test` → **`Test Files 30 passed (30) · Tests 378 passed | 2 skipped (380)`** (+40 over the 338/340 baseline; the 2 skips are still the dormant live-link branches). Note the ladder's "211/211" is ~5 months of tests out of date. `npm run build` → 9 pages + `check-shipped-placeholders: clean`. Guard proven both ways, not assumed: pointed at a crafted dir containing the exact original bug it exits **1** with a named finding; built with `PUBLIC_STRIPE_PAYMENT_LINK=https://buy.stripe.com/bIYdRbc5C6pk0mA144` the real paid CTA ships and the gated fallback disappears; built with the `test_` variant of that same link the CTA vanishes and the free-review fallback returns. Docs synced: `PENDING_MANUAL.md` (dashboard procedure), `RUNBOOK.md § 3.4` (test counts 337→380, build fence), `CLAUDE.md` (env var + fence), `.env.example`.

---

**REVIEW BRANCH (2026-08-05 — professionalization pass):** Michael authorized committing and pushing the combined reviewed tree to an `agent/*` branch for a draft PR; production remains unchanged until merge/deploy. The branch combines the checkout, case-study proof, documentation, CI, and mobile-overflow changes described below. Three audit findings closed:

1. **/start dead buy button gated.** `src/config/offers.ts` exports `isLiveStripePaymentLink()` — semantic validation that fails CLOSED: only a well-formed LIVE Payment Link (`https://buy.stripe.com/` + 10–64 alphanumeric slug, no query/extra path) passes; the REPLACE placeholder, Stripe `test_`-mode links, http://, wrong hosts, and malformed values are all rejected — and `checkoutReady` derives from it. `src/pages/start.astro` renders the "Pay $100 securely" CTA, Stripe footnote, and "Already paid?" link **only** when `checkoutReady`. Gated state instead ships an honest "Checkout opening soon" note (no fake urgency), a primary "Start with the free review" CTA (`data-cta="start-free-review"`, `data-intent="book:free-review"`, `data-section="start-payment"`) anchored to a free-review `<Intake source="start" />` that now mounts on /start itself, plus a gated lede paragraph and noscript. `tests/build/start-checkout.test.ts` reworked in three layers: (a) the validator is table-tested over 3 live-shaped + 15 invalid links (placeholder, test-mode, malformed, empty, lookalike hosts, pasted secret key); (b) source structure — `href={BASIC_SITE.paymentLink}` appears exactly once and only inside the `{checkoutReady ? (` branch, and the `checkoutReady` derivation is pinned so it can't be hand-flipped; (c) the BUILT `dist/start/index.html` is asserted directly (gated: no placeholder/`buy.stripe.com`/paid CTA, fallback ships; live branch dormant until a real link lands). `ci.yml` now builds before testing so the dist assertions always run in CI. **Static-site reality check: pasting the real link into offers.ts flips the SOURCE gate only — production changes only after `npm run build` + redeploy. The paste procedure in PENDING_MANUAL.md and the /start post-deploy smoke in RUNBOOK § 3.3 now say exactly that.**
2. **Big7 case study: real screenshot replaces abstract SVG art.** Captured the live https://big7construction.com hero (read-only GET, system Chrome + puppeteer-core, 1280x800@2x), compressed via sharp to `src/assets/big7-live-site.jpg` (1280x800, 77 KB; astro:assets emits 24–55 KB webp variants at build). Wiring: content schema gains optional `image` (astro `image()`) + `imageAlt`, with a zod refine making `imageAlt` mandatory whenever `image` is set (LAW 11 fence); `CaseStudy.astro` renders `<Image>` with precedence video ▸ image ▸ SVG art; `big7.md` carries the image + honest alt text describing exactly what's in frame. The visitor-facing card uses a 16:9 bottom crop so the source site's known placeholder header phone is not presented as portfolio proof. The commented ClipForge video lines stay — a future reel outranks the still.
3. **README truth pass** (+ RUNBOOK spillover). Cyberpunk aesthetic line replaced with the real "Confident Studio" design note (D-CS-010); Astro 4→5; fonts corrected to self-hosted Space Grotesk + Inter variable WOFF2 (JetBrains Mono was dropped tick-16d — README still claimed Google Fonts async); structure section now lists all 9 pages, `functions/_lib/`, and `src/assets/`; test count 68→337 (335 passed + 2 dormant-live-link skips, per the re-review round below); case-study instructions cover the screenshot path. RUNBOOK § 3.4 stale gates fixed ("58/58 green" and "2 page(s)" were both years-old wrong; now build-first + current expectations).

**CODEX RE-REVIEW ROUND (same day, later window):** Codex BLOCKed the first diff with four findings; all fixed in this same uncommitted tree. (1) `checkoutReady` was a substring blacklist (`!includes('REPLACE')`) — a `test_` or malformed link would have enabled checkout; replaced with the fail-closed `isLiveStripePaymentLink()` validator described above. (2) The guard test never exercised rendered output and its live branch had never run — now table-tested over 18 link values plus direct assertions on the built `dist/start/index.html`, with `ci.yml` reordered (build → test) so CI runs them. (3) Static-output truth: the old handoff claimed pasting the link "flips everything automatically" — WRONG for a static site; corrected here, in PENDING_MANUAL.md's paste procedure (rebuild + redeploy required, live-mode link only), and RUNBOOK § 3.3 now smokes /start post-deploy (including a hard "REPLACE count must be 0" check). (4) Counts reconciled: see changed-set list above; README/RUNBOOK test expectations updated; PENDING_MANUAL's stale "guard test deliberately fails / 246 tests" wording rewritten.

**Verified after the Codex round (all local, no production writes):** `npm run build` → `9 page(s) built` (3 optimized big7 webp variants). `npm test` → `Test Files  28 passed (28) · Tests  335 passed | 2 skipped (337)` — the 2 skips are the dormant live-link branch (source + built HTML); baseline was 311/312 where the 1 failure was the old always-fails placeholder guard. `npx astro check` → `0 errors, 0 warnings, 1 hint` (pre-existing SiteGuide `<script src>` hint). `wrangler pages dev dist` smoke: GET /start → 200 (via 308), body carries "Checkout opening soon" + `data-cta="start-free-review"` + on-page `id="intake"`, zero `REPLACE_AFTER_SIGN_IN` / `buy.stripe.com` / `start-pay-deposit`; homepage serves the big7 webp 200 (57 KB) with the honest alt. `npm run dev` boots and serves `/` + `/start` 200 (binds IPv6 — curl `localhost`, not `127.0.0.1`).

**Parked:** the referral bounty (needs Michael's number), the Astro 5→7 major, a real Stripe Payment Link, and the real Big7 phone number remain manual/product gates. Commit `751b3e6` is already on `origin/main`; the older push instruction below is superseded.

**Concurrency note (14:07, same day):** a concurrent session edited `src/components/Intake.astro` (added `overflow-hidden` to the `#intake` section so the ambient glow can't cause horizontal mobile scroll) and added a pinning test in `tests/build/intake-cta.test.ts`. Michael authorized publishing the combined reviewed tree, and all verification below runs over that combined tree.

---

**STATUS CORRECTION (2026-08-05):** `751b3e6` is already on `origin/main`; the previous push instruction was stale. After review/merge of this branch, the owner-decision queue is unchanged: set the referral bounty, provide the live Stripe Payment Link, replace Big7's placeholder phone at its source, then schedule the Astro 5→7 major.

**KNOWN-EXPECTED FAILURE — do not re-diagnose:** `scripts/verify-cors-preflight.py` will keep reporting **FAIL for CompanySite** even now that the preflight is fixed. Reason (Codex, 2026-08-03): `GET https://m3mm.net/` returns `Access-Control-Allow-Origin: *`, and that header comes from **Cloudflare Pages' static-asset default, not from `public/_headers`** (which sets no CORS header at all — checked). Harmless for public marketing HTML: the content is public and `*` can never be combined with credentials. The checker probes the site root instead of `/api/*`, so it is measuring Cloudflare's default rather than our policy. The fix belongs in the checker (scope the probe to `/api/*`), which lives in root `scripts/` — another agent's lane, not a CompanySite change. Until that lands, treat the CompanySite line in that report as expected noise.

**SHIPPED (2026-08-04 — `/api/lead` preflight stops reflecting arbitrary Origins):** Applied `.claims/proposals/CompanySite-security-2026-08-03.md` plus the four gaps a Codex second-opinion review found in it. The OPTIONS branch of `onRequest` echoed whatever `Origin` the caller sent into `Access-Control-Allow-Origin` with no allowlist check, while `onRequestPost` did call `originAllowed()` — the preflight advertised a policy the POST refused to honour, and `Access-Control-Max-Age: 86400` meant a browser cached that lie for 24h per origin. Severity stays **LOW / arguably informational** (no `Allow-Credentials`, no session to ride, the POST still 403s before any lead row or Gmail send): a defence-in-depth defect on the money path, not an incident.
- **Origin allowlist + preflight policy extracted to `functions/_lib/cors.ts`** so the decision is unit-testable without a Cloudflare runtime — same split as `validate.ts`/`rate.ts` at Rung 2. `originAllowed`'s semantics are preserved exactly, including "a null Origin is allowed" and "an explicitly blank `ALLOWED_ORIGINS` means deny-all, not use-defaults" (`??`, not `||` — a test pins it so nobody 'simplifies' it back).
- **Codex #1 — `onRequest` now destructures `{ request, env }`.** The proposal's patch as written would not have compiled; the handler had no `env` to reach `ALLOWED_ORIGINS` with. Proven end-to-end rather than only in a unit test: a second `wrangler pages dev` run with `--binding ALLOWED_ORIGINS=https://client.example.com` granted that origin and **denied `https://m3mm.net`**.
- **Codex #2 — `Vary` on EVERY OPTIONS response**, denials included, so no shared cache can cross-serve one origin's grant. Value is `Origin, Access-Control-Request-Method, Access-Control-Request-Headers`, because the answer genuinely varies on all three.
- **Codex #3 — POST responses now carry CORS too.** Decided cross-origin browser use IS intended: the allowlist deliberately ships `http://localhost:4321` (astro dev) alongside `http://localhost:8788` (`wrangler pages dev`) — exactly the dev-server → functions-server cross-origin case — and the same holds for `www` vs apex. Without ACAO on the POST, an allowlisted caller could trigger the side effect and never read the result. Every POST response (403 included) now carries `Vary`; allowlisted origins also get a matching ACAO. Still **no `Access-Control-Allow-Credentials`** anywhere — deliberate, documented in the file header, since adding it would turn a public intake form into a CSRF target for every allowlisted origin.
- **Codex #4 — the preflight is validated, not rubber-stamped.** Four gates: a concrete Origin is present → the origin is allowlisted → `Access-Control-Request-Method` is POST (a *missing* ACRM fails too) → every header named in `Access-Control-Request-Headers` is one we actually read (`content-type` plus the CORS-safelisted three, 32-entry cap). Any gate failing returns a bare 204 with **zero** `Access-Control-*` headers.
- **Verified.** `npm test` **311/312** (+35 new in `tests/functions/cors.test.ts`, all green; the single failure is the unchanged pre-existing Stripe payment-link placeholder guard in `start-checkout.test.ts`). `npm run build` clean (**9 pages**). `npx astro check` **0 errors / 0 warnings / 1 pre-existing hint** (the SiteGuide widget `<script src>`). Live `wrangler pages dev` smoke: `Origin: https://m3mm.net` → `204` + `Access-Control-Allow-Origin: https://m3mm.net` + `Max-Age: 86400`; `Origin: https://evil.example.com` → `204` carrying **only** `Allow` and `Vary`; same bare 204 for no-Origin, `ACRM: DELETE`, and `ACRH: authorization`; a POST 415 from an allowed origin carried ACAO; a POST from the evil origin returned `403 origin_not_allowed` with no ACAO; `GET` still `405`. **No POST was sent against production** — a real 200 creates a lead row and fires two Gmail sends.

**NEXT ACTION (2026-08-03 — superseded by the line above, kept for the astro/referral detail):** Nothing is half-done — pick one of these three, in this order.
1. **Push.** Exactly three commits are unpushed — `a28e64d` referral, `27e670c` deps, `59c51d6` docs. (Repo check 2026-08-03: `origin/main` is at `c0f3415`, so the design-system redesign `77c57e8` and the `/start` flow `a81a7c1` **were already pushed** — the 2026-07-21 note below claiming they're held back is stale. They are live on m3mm.net now, which makes Mike's visual eyeball a review of production, not a pre-push gate.)
2. **Set the referral bounty** — one line in `functions/_lib/referral.ts` (`bountyUsd: null` → a real number), which flips the intake hint, `/thanks`, `/start/thanks`, and the auto-reply email from capture-only to "get $X". Needs Mike's number (`PENDING_MANUAL.md § Referral program gate`), then update the one guard expectation in `tests/build/referral-program.test.ts`.
3. **The astro 5→7 major** — no longer speculative: a full spike ran this session and the entire change set is five files, enumerated with real error output in `## PARKED — astro 5→7` below. Budget one session.

**SHIPPED (2026-08-03 — cash referral program, capture path live, `a28e64d`):** Top item off the 2026-07-23 competitor-research list (zero-CAC lead source: every past client becomes a sales rep). `referredBy` is now an optional intake field prefilled from `?ref=<name>`, so a past client's share link credits them without the prospect typing anything. Threaded end-to-end: `Lead` type + `validateLead()` (120-char cap, trimmed, escaped), the no-JS urlencoded branch of `/api/lead`, the **top row** of the admin email's attribution block (a named referrer outranks every UTM), the structured log line, the CockpitCloud triage card, and the n8n payload — where a referred lead now scores **+15**. Referral CTA added to `/thanks`, `/start/thanks`, and the auto-reply email, which also carries a personal `?ref=` share link built from the lead's own name. All copy renders from one config (`functions/_lib/referral.ts`) so the site and the inbox can't drift apart. **The cash amount is deliberately unset** — `bountyUsd: null` publishes the capture-only wording and a test fails if any payout figure reaches a public surface before Mike confirms one (LAW 6; gate in `PENDING_MANUAL.md`). Verified: `npm test` **276/277** (+31 new tests, all green; the one failure is the pre-existing Stripe placeholder guard), `npm run build` clean (**9 pages**), `npx astro check` **0 errors**, `dist/` grepped (field renders on `/`, `/audit`, all three `/for/*`; referral copy on both thank-you pages; zero invented payout figures anywhere), and a live **`wrangler pages dev` money-path smoke**: JSON POST **200** and no-JS urlencoded POST **200** with the referrer intact in the `lead_received` log line, a 1000-char referrer truncated to 120, no real emails fired (RESEND unset → documented graceful degrade).

**SHIPPED (2026-08-03 — non-breaking dependency patch, `27e670c`):** `npm audit fix` (no `--force`) cleared **fast-uri GHSA-7p8r-x3mc-p8w7 (high)** and **postcss GHSA-fxqj-rqcc-2cmp (moderate)**. 9 vulnerabilities → 7. Note fast-uri regressed since the 2026-07-23 patch and now reaches the repo only via `@astrojs/check` → yaml-language-server → ajv (type-check tooling, never the Worker). Everything left needs a major — see the astro plan below.

**NEXT ACTION (2026-07-21 — PARTIALLY STALE, see 2026-08-03 note above: both items below were pushed and are live):** Two things unpushed, both need Mike before going live: (1) the $500-tier Stripe checkout flow (`/start` — code complete, 245/246 tests, blocked only on a real Stripe Payment Link replacing the `REPLACE_AFTER_SIGN_IN` placeholder — see `PENDING_MANUAL.md`), and (2) the full design-system redesign (see SHIPPED below) — verified at build/test level but NOT screenshot-checked (Chrome automation was down all session), so Mike should preview locally (`npm run dev` or `npm run preview`) before either lands on m3mm.net. Once both are eyeballed, push in one go.

**SHIPPED (2026-07-21 — design system replaced, "Cyberpunk Edgerunners" → "Confident Studio"):** Mike said he didn't like the design and asked for it to look "legit." Investigation (not guessing): the old theme was explicitly built per its own code comments for "TikTok-scroll-stopping character" (glitch bars, halftone swarms, RGB-split headline text, a violet triangle, plus a photosensitivity disclaimer and a DIM-mode toggle to soften it all) — but `BRD.md`'s own positioning section names the actual audience as wanting "a credible custom website... not a DIY template." Confirmed the new direction with Mike (kept dark mode, dropped the neon/anime decoration, one restrained accent) before executing. Swept `tailwind.config.mjs`, `global.css`, and every component/page referencing the old multi-hue accent system (Hero, Services, Intake, Header, Faq, TradeLanding, TwoDoor, audit.astro, thanks.astro, start.astro) down to a single accent; removed the DIM toggle + photosensitivity note from `Layout.astro` entirely (nothing left to soften). Copy/IA untouched — this was a visual-only pass. See `DECISIONS.md § D-CS-010` for the full before/after and rationale. Verified: `npm run build` clean (9 pages), `npm test` **245/246** (same single pre-existing failure as baseline, zero regressions from the redesign), `npx astro check` **0 errors**, grepped `dist/` post-build for zero leftover cyber/neon/glitch/halftone/dim-toggle references. **Not pushed** — holding for Mike's visual sign-off since I couldn't screenshot-verify it myself (browser tooling down all session).

**SHIPPED (2026-07-21 — $500 Basic-tier Stripe checkout, continuing prior in-flight session's work):** Found real uncommitted work in the working tree (a Stripe down-payment checkout flow — `/start`, `/start/thanks`, `src/config/offers.ts`, lead-capture wiring) left by a prior session that ended without committing. Verified before committing rather than assuming it was done: full test suite (245/246 — the one failure is the placeholder Stripe link, a deliberate guard test) and `npm run build` both clean. Committed as `a81a7c1`. This is the "make the $500 tier directly buyable" arc — code-complete, blocked only on Mike generating a real Stripe Payment Link (pricing policy already confirmed 2026-07-20, gate logged in `PENDING_MANUAL.md`).

**SHIPPED (2026-07-20 — SiteGuide widget dogfood embed, opportunity #11, `93d0e7c`):** Embedded SiteGuide's own AI guide widget on m3mm.net — `<script src="https://siteguide-production.up.railway.app/widget.js" data-site="companysite" data-title="Ask M³" defer>` added at the end of `Layout.astro`'s `<body>` (pure addition, doesn't touch the in-flight uncommitted `/start` Stripe diff in the same file). `public/_headers` CSP now allows `script-src`/`connect-src` for the SiteGuide origin — without it the widget would be silently CSP-blocked. `sites/companysite.json` already existed in SiteGuide with `m3mm.net` in `allowed_origins`, so no SiteGuide-side change was needed (1000/1000 SiteGuide tests green, unchanged). Two CompanySite test files got narrow commented exemptions for the new `<script src>` (it's a resource load, not an outbound click-through or SEO content URL): `tests/build/canonical.test.ts`'s origin-pin check and `tests/build/outbound-utm.test.ts`'s downshift-attribution scan. Verified live: `widget.js` 200s, `/v1/sites/companysite` returns real M3 config + theme, `/v1/chat` CORS preflight clears the `m3mm.net` origin. Build renders the tag on all 5 static pages. **245/246 tests** (the one failure is the pre-existing Stripe payment-link placeholder, untouched). Pushed to `origin/main`.

**SHIPPED (2026-07-20 — owner-confirmed down-payment/refund policy):** Replaced “Full refund any time before launch” with “20% down to start. The down payment is non-refundable; all other payments are refundable before launch.” on exactly the two M3 build-lane cards. Renamed the offer field from `guarantee` to `paymentPolicy`, updated the regression test to reject the superseded promise, and cleared the manual policy gate. Verified: targeted policy test **3/3**, full suite **239/239**, Astro check **0/0/0**, production build clean (**7 pages**), and policy badge wraps cleanly at **375x812** and **1440x900**.

**SHIPPED (2026-07-19 — competitor-research implementation, 4 upgrades):** free review repositioned as a 5-minute recorded video teardown on all six promise surfaces incl. the lead auto-reply (`ee00fbf`); 'Full refund any time before launch' badge on the two build-lane pricing cards (`7c4f5bd`); /for/outdoor-living + /for/construction + /for/home-services trade landing pages with real per-trade proof, unique intake sources, sitemap + hasIntakeOnPage contract extension (`533ca72`); two-door chooser under the Hero routing sub-$500 traffic to SiteGuide on its own UTM lane (`245ef70`). Tests 211 → **239/239 green**, `npm run build` clean (**7 pages**), `astro check` clean. Blocked items (Stripe $500 buy lane, reel embed, founder photo/socials, Aries before/after slider, n8n teardown tracking) → `PENDING_MANUAL.md § Competitor-research implementation gates`.

**FAQ objection handler shipped to `origin/main` and production (2026-07-16, `efa2278`).** Added a native `<details>`/`<summary>` FAQ between Services and Intake with six fact-only answers covering the $500, $1k-$2k, and quote-only lanes; ownership/no-required-retainer; SiteGuide under-$500 downshift; and the 24-hour free-review promise. The intake CTA carries `book:free-review`; the SiteGuide CTA carries `product:siteguide` plus a unique `utm_medium=faq` / `utm_content=faq-under-500` lane. Regression coverage pins placement, native semantics, confirmed claims, CTA attribution, and keyboard focus styling. Current-head validation: `npx astro check` **0/0/0**; `npm test` **211/211**; `npm run build` clean (**4 pages**); canonical audit **4/4**. Browser smoke at **375x812** and **1440x900** confirmed six disclosures, pointer open/close, visible focus rings, an 8px answer clearance, and zero FAQ-local overflow. Production fetch returned **200** with `#faq`, both FAQ CTA markers, and all six disclosures present.

**Rung-1 gates are CLOSED (2026-07-16, Fable).** The push had already happened (origin/main == main — the old "20 queued commits" note here was stale). Verified live on **m3mm.net** at 375px via Playwright: 15/15 — $500/$1k–$2k/quote-only ladder renders, SiteGuide cross-sell present (home + audit "BUDGET UNDER $500?"), `/audit?tier=…&name=David` URL-param prefill fires, `/thanks` + `/accessibility` "Free review →" links cross-navigate to `/audit#intake` (no dead anchors), skip link + `<main>` + `lang` + labeled inputs + single h1 + keyboard focus all pass. `npm test` **195/195** · `npm run build` clean (4 pages). Web vitals live: **CLS 0** on `/` and `/audit`; LCP 248/264 ms unthrottled lab proxy (PSI anonymous quota exhausted today — re-run PSI mobile when quota resets if you want the official score).

**Manual/data follow-ups:**

1. **Real testimonials wall** — BLOCKED on real quotes from David Serrano (Aries) + Big 7 owner. No fabrication (LAW #6).
2. **Case-study MP4s** — the two `<video>` slots stub to poster-only until ClipForge clips exist.
3. Check SiteGuide analytics for the five `utm_source=m3mm` variants (`utm_medium` = `audit`/`faq`/`footer`/`services`/`thanks`) once real traffic flows.
4. `/api/lead` real-write smoke skipped deliberately (fires a real Resend email at Mike) — last verified in prod 2026-07-06 per `MONEY_LADDER.md`.

---

**Rung VI EXPAND — one money-impacting capability from the brief not yet
built.** Candidates (ordered by money impact, not interest):

1. **Real testimonials wall** — swap the placeholder quotes for real
   client words (David Serrano / Aries + Big 7 owner). Conversion lift
   on the section directly above `/intake`. **BLOCKED on Mike:** need
   real quotes; refuses to fabricate (LAW VI).
2. **ClipForge-driven case-study MP4 landing** — the two `<video>` slots
   in Aries + Big 7 case studies stub to poster-only. Slotting real
   MP4s is 2 files + a `<video>` flip, not a build change.
3. ~~Namespace extension for generic "Free review" CTAs~~ **DONE tick-5
   2026-07-07** — commit `64dc3c3`. Used existing reserved `book:`
   namespace (§ 2 already covers "consult" = free review), so no
   shared-doc edit needed. `data-intent="book:free-review"` now on
   Header / Hero / Footer generic CTAs + footer mailto. Hidden `intent`
   input on intake form captures the value on click (any CTA, not just
   tier-mapped ones) so `intake_submit` carries attribution for the
   generic-CTA funnel too.

`/api/lead` → CockpitCloud sink SHIPPED session-10 (sibling agent, commit
`a286781`). Rung VI EXPAND candidate #1 done.

Ladder Rung IV SPEED is CLOSED for this cycle. Next Rung IV strike
opens when a new feature ships that could regress perf (measured, not
speculative).

---

## SHIPPED (2026-07-11 — tick 24: non-reserved intent namespaces retired + pin invariant)

- **CONVERSION_STANDARDS.md § 2 gap closed.** CTA sweep across `src/` found 6 CTAs using intent namespaces not in the reserved set (`tier:` / `product:` / `feature:` / `plan:` / `book:` / `checkout:`) — `browse:`, `downshift:`, and `urgent:` were silently invented and violated the § 2 "don't invent new namespaces silently" rule.
- **Remapped to reserved namespaces** (tick constraint bans shared-doc edits, so extending the reserved list at `../docs/CONVERSION_STANDARDS.md` was off-table):
  - `downshift:siteguide-templates` → `product:siteguide` (4× — Services / Footer / audit / thanks). SiteGuide is an M3MM product.
  - `browse:case-studies` → `product:case-studies` (thanks). Aggregate portfolio browse.
  - `urgent:direct-email` → `book:urgent-review` (thanks). Booking action, direct-email variant.
- **Regression pinned by `tests/build/reserved-intent-namespaces.test.ts` (9 tests).** Walks every `.astro/.ts/.tsx/.html` in `src/`, extracts literal `data-intent` values, asserts each starts with a reserved namespace. Pins the two files allowed to use template-literal intents (`CaseStudy.astro` `product:${slug}` and `Services.astro` `{s.intent}`) so a future silent drift into interpolated intents fails CI. Also asserts `Services.astro`'s tier CATALOG intents remain reserved.
- **Verified.** `npm test` **127/127 green** in 410 ms (+9). `npm run build` clean, 4 pages in 1.34 s. `dist/` contains zero `downshift:` / `browse:` / `urgent:` references; new reserved intents render across all 4 pages.
- **Files:** `src/components/{Services,Footer}.astro` · `src/pages/{audit,thanks}.astro` · `tests/build/reserved-intent-namespaces.test.ts` (new).

---

## SHIPPED (2026-07-11 — tick 20: intake-CTA dead-end fix, path threaded end-to-end)

- **CONVERSION_STANDARDS § 1 gap closed on `/thanks` + `/accessibility`.** Only `/` and `/audit` render `<Intake>`, so Header/Footer's bare `href="#intake"` on the other two pages silently scrolled to the top instead of landing the visitor in the form. TikTok visitors who submit and land on `/thanks` clicked "Free review →" and nothing changed — silent broken promise.
- **`Header.astro` + `Footer.astro`** now accept `path?: string`; when the current path lacks `<Intake>`, the emitted href becomes `/audit#intake` — a cross-navigation to the page that actually mounts the form.
- **All four pages forward path explicitly** (index=`/`, audit=`/audit`, thanks=`/thanks`, accessibility=`/accessibility`). No more silent fall-through to the `/` default — a future page (about, pricing, etc.) that omits the prop fails the build test before it can regress.
- **Regression pinned by 4 build tests in `tests/build/intake-cta.test.ts`:** Header interface + `hasIntakeOnPage` fork, Footer same, per-page path forwarding, and no-rogue-inline-`#intake` on the two intake-less pages.
- **Verified.** `npm test` **109/109 green** in 428 ms (+4 build tests over 105 baseline). `npm run build` clean, 4 pages in 1.24 s. Local only per tick constraint.
- **Files:** `src/components/{Header,Footer}.astro` · `src/pages/{index,audit,thanks,accessibility}.astro` · `tests/build/intake-cta.test.ts` (new). Commit **`d2a8a4d`**.
- **Push queue now at 20 commits** (from `c61aa82` sticky-CTA baseline through `d2a8a4d`).

---

## SHIPPED (2026-07-11 — tick 19: UTM capture on every analytics event)

- **Real conversion gap closed.** Bio-link UTM params (`utm_source` / `utm_medium` / `utm_campaign` / `utm_content` / `utm_term`) were being silently dropped by the client tracker. Every `cta_click`, `intake_start`, `intake_submit`, `intake_error`, and `intake_prefill` event was firing with no traffic-source context — so a TikTok bio link like `/audit?utm_source=tiktok&utm_medium=bio&utm_campaign=aries-video` produced leads that couldn't be attributed back to a specific video.
- **`src/lib/track.ts::readUtms(search)`** — pure helper (testable outside a browser) reads the 5 standard UTM keys off any search string, trims + caps each value at 240 chars, drops empties, ignores non-UTM shorthand (`src=`, `medium=`, `campaign=`) so hostile bio links can't fabricate attribution shape.
- **Module-level cache** — `utmsForPayload()` reads once per page-load; every `track()` call spreads the cached UTMs into `meta`, so every analytics stage (CTA loop § 4) carries the same traffic source without touching call sites. Zero regression risk on existing meta keys — new keys are namespaced with `utm_` prefix.
- **Coverage: 9 new tests.** `tests/lib/track.test.ts` pins: (1) empty-in / empty-out invariant, (2) all 5 UTM keys captured intact, (3) leading `?` optional, (4) non-UTM keys ignored, (5) 240-char cap, (6) whitespace trim, (7) empty values dropped, (8) malformed search doesn't throw, (9) shorthand aliases (`src=`) rejected.
- **Verified.** `npm test` **105/105 green** in 385 ms (+9). `npm run build` clean, 4 pages in 1.26 s. `dist/_astro/hoisted.*.js` emits all 5 UTM keys — bundle-verified.
- **Files:** `src/lib/track.ts` (+31/−1) · `tests/lib/track.test.ts` (+68, new). Local-only per tick constraint.

---

## SHIPPED (2026-07-11 — tick 18: close Services SiteGuide downshift UTM + pin invariant)

- **Closed the parked fourth outbound.** Tick 17 (`8f86748`) UTM'd 3 of 4 SiteGuide downshifts (Footer / `/audit` / `/thanks`); the queue entry explicitly parked the fourth on `Services.astro:186` for a future tick. Closed this tick.
- **`Services.astro:186`** now links to `?utm_source=m3mm&utm_medium=services&utm_campaign=downshift` — matches the pattern (`utm_medium` mirrors `data-section` for beacon parity between CompanySite `cta_click` and SiteGuide's landing beacon).
- **Regression pinned.** New `tests/build/outbound-utm.test.ts` (5 tests) scans all four source files, asserts each SiteGuide URL carries the correct `utm_medium=<section>`, and pins zero untagged `siteguide-production` references remain. A future downshift added without UTMs fails CI before it ships.
- **Verified.** `npm test` **96/96 green** in 383 ms (91 → 96, +5 new). `npm run build` clean, 4 pages in 1.26 s. `dist/index.html` emits both `utm_medium=footer` + `utm_medium=services` — zero plain `/demos` leakage.
- **Files:** `src/components/Services.astro` (1 line) · `tests/build/outbound-utm.test.ts` (+50, new). Commit **`565cb12`**, local only per tick constraint.
- **Push queue now at 13 tick-16/17/18 commits** (from `c61aa82` sticky-CTA baseline through `565cb12`).

---

## SHIPPED (2026-07-11 — tick 17: repair stale prefill tests + pin URL-param bio-link contract)

- **Session-guard goal was "URL-param prefill on CompanySite Intake."** Prior tick shipped feature (`e2e92e0`) but CATALOG refresh inside that commit left **5 tests red** referencing dead 2026-07 intent keys. `npm test` was 79/84 green — push-blocked without noticing.
- **Repaired.** Test file now references current CATALOG shape (`tier:website:starter`, `tier:website:business`, `tier:siteguide:setup`, `tier:custom:scoped-project`); loosened price-hint regex from `/^\$\d/` to `/\$\d/` so `Quote-only over $2,000` isn't false-flagged; added a "no stale keys" test so a future rename can't leave the tests behind.
- **New contract coverage (5 tests):**
  - `TIER_ALIASES` — every short-name resolves to a real CATALOG intent; each of the four tiers has at least one alias reachable (so `?tier=starter` etc. can't silently no-op after a rename).
  - `PARAM_TO_FIELD` — whitelist rejects `source` / `intent` / `honeypot` (hostile bio link can't lie about attribution); covers every visitor-typed intake field.
  - `MAX_PARAM_LEN` — bounded 0 < cap ≤ 2048 (DoS guardrail).
- **Small API surface change:** `TIER_ALIASES`, `PARAM_TO_FIELD`, `MAX_PARAM_LEN` promoted from module-private to `Readonly<Record<…>>` exports so tests pin their shape. Runtime unchanged.
- **Verified.** `npm test` **91/91 green** in 367 ms · `npm run build` **4 pages in 1.24 s**, clean · zero deps · `dist/_astro/hoisted.*.js` still contains `intake_prefill` bundle path.
- **Files:** `src/lib/prefill.ts` (+9/−5) · `tests/lib/prefill.test.ts` (+89/−16). One commit local-only per tick constraint: **`9d03f84`**.
- **Push queue now at 12 tick-16/17 commits** (from `c61aa82` sticky-CTA baseline through `9d03f84`).

---

## SHIPPED (2026-07-11 — push-readiness verification)

- **Conversion pass verified push-ready.** `npm run dev` boots astro v4.16.19 in 535 ms with no errors. All four target routes curl 200 locally against `http://localhost:4321`:
  - `/` (162 KiB): `lang="en"` + skip link + `<main>` + 11 `data-cta` + sticky-mobile CTA + "from $500" + "from $1,000" price chips all rendered.
  - `/audit` (93 KiB): `lang="en"` + `<main>` + sticky-CTA + 7 `data-cta` + proof block (Aries + Big 7) — the new cold-TikTok proof strip from `8211871`.
  - `/thanks` (81 KiB): `<meta name="robots" content="noindex,nofollow">` + OfferCatalog JSON-LD + BreadcrumbList JSON-LD + proof strip.
  - `/sitemap.xml` (710 B): lists `/`, `/audit`, `/accessibility`; `/thanks` intentionally omitted with inline XML comment.
- **10 queued commits verified push-ready** (from `c61aa82` sticky-CTA baseline → `48eb3dd` robots directives).
- **SiteGuide checkout 503/400/200 matrix green.** `pytest tests/test_checkout.py -v` = **11/11 passed in 0.46 s** inside `.venv/Scripts/python.exe`. Named tests covering `test_checkout_503_when_key_unset`, `test_checkout_400_when_tenant_has_no_price`, `test_checkout_200_returns_url` — plus bonus 404, 403, 502.
- Files: **none** (verification only). Queued Cockpit entry in `COCKPIT_QUEUE.md`.

---

## SHIPPED (2026-07-07, tick 16b — CTA § 4 alignment: `intake_start` event)

- **Funnel gap closed: `intake_start` now fires on first field focus.**
  CONVERSION_STANDARDS § 4 table lists four required events for the CTA
  loop (`cta_click` → `intake_start` → `intake_submit` → `checkout_complete`).
  Session-10 aligned `intake_submit`/`intake_error` payloads; `intake_start`
  was still missing, so we couldn't measure the abandonment gap between
  "clicks CTA" (huge, tracked) and "submits form" (tiny, tracked). Added a
  single `focusin`/`{ once: true }` listener on `#intake-form` — bubbles from
  any field, fires once per page-load, sends `{intent, source}` via the same
  `sendBeacon`-preferred `track()` path used for `intake_submit`.
- **Verified.** `dist/_astro/hoisted.*.js` now contains all three tokens
  (`intake_start`, `intake_submit`, `intake_error`). Tests **84/84 green** in
  571ms; build 2 pages in 1.17s. Zero deps.
- **CTA sweep result: no other gaps found.** Walked all 10 `[data-cta]`
  elements across Header/Hero/Footer/Services/CaseStudy/Intake. All have real
  `href` destinations (no `#`), all promise CTAs carry `data-intent`
  (`book:free-review`, `tier:*`, `product:*`), case-study outbound `liveUrl`
  visits carry the full UTM quartet (`m3mm.net · case-study · proof · <slug>`).
  Canonical audit is already closed clean with a regression test (session 7).
- Files this tick-b: `src/components/Intake.astro` (+14 net) + this TODO bullet.
- **Push:** deferred per tick constraint. 4 prior tick-16 commits still queued
  (`34b93f5`, `41a1b4a`, `f3edf28`, `d19734d`, `246146f`); this makes 5.

---

## SHIPPED (2026-07-07, tick 16 — Rung IV Strike #6: strip .reveal from above-fold blocks + accounting close)

- **`perf(hero)` commit `41a1b4a`: LCP 1792 → 1536 ms (−256 ms) local A/B.**
  Untouched `.reveal` on above-fold Hero/Header blocks was delaying the
  h1 paint behind an IntersectionObserver frame. Stripped `.reveal` from
  the LCP element chain; kept it for below-fold sections. Preview A/B:
  `perf/lh-mobile-preview-prefix-tick16-2026-07-07_215811.json`
  (LCP 1792 ms) → `perf/lh-mobile-preview-postfix-tick16-2026-07-07_215910.json`
  (LCP 1536 ms). Clears the ≥100 ms LCP guard.
- **Live baseline `perf/lh-mobile-baseline-tick16-2026-07-07_215425.json`:**
  m3mm.net Perf 99 / LCP 1750 ms — session-9 improvements deployed and
  holding at ceiling. Fresh strike #6 lands on the already-shipped
  work; site is at Perf 99 pre-strike.
- **Tick-10 late accounting close: 4 dangling `perf/lh-mobile-after-*` JSONs
  committed.** Prior tick-10 exit dropped these before the accounting
  commit (`ec4b73a`) captured them. Now tracked:
  `cf-email-decode-strike-final`, `cf-email-decode-strike-run2`,
  `jetbrains-preload-drop`, `jetbrains-preload-drop-run2`. All live
  m3mm.net mobile Lighthouse runs from the tick-10 window (12:24-12:30).
- **Push status:** 4 commits ahead of origin/main (`34b93f5`, `41a1b4a`,
  `f3edf28`, `d19734d`). Deferred to Mike per universal tick constraint
  ("never push"). `scripts/auto-improve/GUARDS_ACTIVE` sentinel is no
  longer on disk, but the tick-brief constraint still applies.
- Files this tick: `TODO.md` (+ this bullet) + 4 `perf/*.json` (add-only).

### Tick-16 re-fire verify (session-guard held goal open)

- **Session-guard PASS** locked goal `CompanySite → m3mm.net PageSpeed
  baseline captured, top bottleneck identified and shipped as a commit
  + pushed`. Verified on-disk this re-fire tick:
  - baseline PSI/LH JSON in `CompanySite/perf/` — YES
    (`lh-mobile-baseline-tick16-2026-07-07_215425.json`, Perf 99 / LCP 1750 ms live)
  - perf commit landed — YES (`41a1b4a`, on `main`, in `git log`)
  - second run with ≥100 ms LCP delta — YES
    (`preview-prefix` 1792 ms → `preview-postfix` 1536 ms = **−256 ms**,
    2.5× the ≥100 ms threshold)
  - pushed — NO (blocked; 4 commits queued as above)
- **Ceiling reached.** Baseline audits show only **24 ms** of remaining
  opportunity (`server-response-time`, Cloudflare-side, not code-fixable).
  No fresh strike is available without regression risk. Next Rung IV
  strike opens only after a new feature ships that could regress perf.
- **Next-tick guidance:** do not re-run baseline/A/B; state is captured.
  If push clears, run one live PSI/LH mobile against m3mm.net to confirm
  the −256 ms LCP delta holds post-deploy, then close Strike #6 with a
  live-delta line in `docs/lighthouse-baseline.md` § Strike #6.

---

## SHIPPED (2026-07-07, tick 11 — CTA sweep #4 + tick-10 accounting close)

- **CTA gap closed: case-study visit links now carry `product:` intent
  (`2f77d9a`).** Walked every `[data-cta]` in `src/components/*`. Prior
  ticks (5-10) closed the tier / book / navigation surfaces. One
  remaining gap: `CaseStudy.astro` "Visit the live site" outbound anchor
  had `data-cta` + UTM but no `data-intent`, so `cta_click` fired with
  `intent: undefined`. Per CONVERSION_STANDARDS § 2 the reserved
  `product:` namespace covers case studies. Now:
  `data-intent={`product:${entry.slug}`}` renders as `product:aries` /
  `product:big7`. Server-side `INTENT_MAX=64` in `functions/api/track.ts`
  (added tick-8) accepts arbitrary namespaces, no server change needed.
- **Tick-10 dangling accounting committed (`ec4b73a`).** Prior tick
  exited `no_log` before docs / measurement JSONs got in. Committed
  Strike #5 ledger entry in `docs/lighthouse-baseline.md`, TODO tick-10
  SHIPPED section, COCKPIT_QUEUE entry, and both tick-10 JSONs
  (`lh-local-after-tick10-*.json`, `lh-mobile-after-cf-email-decode-strike-*.json`).
- **Fresh PSI mobile against live m3mm.net: HTTP 429.** PSI daily quota
  still exhausted (rolled over from tick-10). Retry next tick after
  quota reset.
- Verified: `npm test` **84/84 green**, `npm run build` clean, `dist/`
  HTML contains 7 distinct `data-intent` values across 4 tiers + book
  + 2 product namespaces.
- Files changed this tick: `src/components/CaseStudy.astro` (+1/-0).
  Docs / metadata commit added `docs/lighthouse-baseline.md`, `TODO.md`,
  `COCKPIT_QUEUE.md`, 2 perf JSONs.

---

## SHIPPED (2026-07-07, tick 10 — Rung IV strike #5: bypass CF Email Obfuscation)

- **Fix landed in sibling-agent commit `9167f81`** (`perf(footer): kill CF
  email-decode.min.js render-block …`). Two agents converged on the same
  bottleneck in parallel this tick; sibling committed first. Footer.astro
  now splits the address into `data-em-u` / `data-em-h` attrs behind an
  `/audit#intake` fallback, hydrates a real `mailto:` on load — CF's edge
  scanner sees no email pattern in HTML source, so
  `/cdn-cgi/scripts/…/email-decode.min.js` (206 ms wasted, LCP critical
  chain per tick-10 baseline) stops being injected on deploy.
- This tick's companion: baseline JSON `perf/lh-mobile-baseline-tick10-…json`
  (live m3mm.net, Perf 94 / LCP 2531 ms) + local companion
  `perf/lh-local-after-tick10-…json` (astro preview, Perf 96 / LCP 2255
  ms — statistical parity with tick-7 local, expected since the fix is a
  CF-edge behavior invisible to local preview). Ledger `docs/lighthouse-baseline.md`
  § "Strike #5" documents the fix + verification path.
- Deploy-verified PSI delta unmeasured — PSI daily quota exhausted mid-tick;
  push/deploy disallowed by tick constraints.

---

## SHIPPED (2026-07-07, tick 5 — CTA § 2/§ 3/§ 4 gap-close)

- **Three CONVERSION_STANDARDS gaps closed in one commit `64dc3c3`
  (5 files, +20/-21, local only per session brief).**
- **§ 2 intent metadata** — Header, Hero, Footer generic "Free review"
  CTAs now carry `data-intent="book:free-review"` (existing reserved
  namespace, no shared-doc edit needed). Previously fired
  `cta_click` with intent `undefined`.
- **§ 4 attribution loop** — added `<input type="hidden" name="intent">`
  to the intake form; `wirePrefill()` in `src/lib/prefill.ts` now
  writes any clicked `[data-intent]` value into it (not just
  CATALOG-mapped tiers). Intake submit handler reads intent directly
  from the hidden field — removed the fragile `inferIntent()` regex
  that could only recover intent when a message-textarea prefill was
  present. `intake_submit` now carries a real intent for
  book:free-review visitors too.
- **§ 3 intake surface prefill** — footer `mailto:` now opens with a
  populated `?subject=` line and a 3-field body scaffold so
  direct-email visitors arrive in inbox with the same context the
  form intake would have captured. Also flagged with
  `data-intent="book:free-review"` for consistency.
- Verified: `npm test` **84/84 green**, `npm run build` clean, `dist/`
  HTML contains all 5 `data-intent` values (4 tiers + `book:free-review`),
  hidden intent field renders on both `/` and `/audit`, mailto carries
  full subject+body.
- Files changed: `src/components/{Header,Hero,Footer,Intake}.astro` +
  `src/lib/prefill.ts`. Zero deps.

---

## SHIPPED (2026-07-07, tick 7 — Rung IV audit: headroom exhausted + schema hygiene)

- **Fresh mobile Lighthouse baselines confirm Rung IV is at ceiling.** Two runs:
  - `perf/lh-mobile-baseline-tick7-2026-07-07_085505.json` — LIVE m3mm.net:
    Perf **96** · FCP **1791 ms** · LCP **2555 ms** · SI **2868 ms** · TBT 0 · CLS 0.
    All 20 diagnostics score 1.0. `overallSavingsMs > 0` opportunities: none.
  - `perf/lh-local-before-tick7-2026-07-07_090114.json` + `…after…_090315.json`
    against `serve dist` on `localhost:4200` (same throttled 4G simulation):
    Perf 98 / LCP 2262-2268 ms — delta noise (±20 ms) on both metrics.
- **Investigated font-weight subsetting; confirmed no-op.** Google Fonts CSS
  API serves identical latin-subset WOFF2 URLs for Space Grotesk and Inter
  regardless of requested weight combos (variable font behavior). Trimming
  `wght@300;400;500;600;700` → `wght@500;600;700` returned the exact same
  `V8mDoQDjQSkFtoMM3T6r8E7mPbF4C_k3HqU.woff2`. Same for JetBrains Mono:
  `wght@400;500;700` vs `wght@400;500` both resolve to
  `tDbv2o-flEEny…knk-4.woff2`. Session 8's PARKED "self-host fonts" note is
  now the only remaining lever, but it's a re-architecture, not a strike.
- **Schema.org hygiene, tick-7 only code change: JSON-LD `email` →
  `contactPoint`.** `Layout.astro` was emitting a raw email string in the
  `ProfessionalService` JSON-LD, which contributes to Cloudflare's Email
  Address Obfuscation trigger (also fired by the footer `mailto:` — so this
  alone doesn't kill the `cdn-cgi/scripts/…/email-decode.min.js` inject).
  Replaced with a `schema.org/ContactPoint` pointing to `/audit`. Cleaner
  contact discoverability, no perf claim.
- Tests **84/84 green**, build 2 pages in 1.21 s. One file changed
  (`src/layouts/Layout.astro`, +11/-1). Zero deps.

**Rung IV re-strike outcome:** unchanged from session 9 (Perf 97 · LCP 2448
ms production, session 9's saved run). Guard `≥3 score OR ≥100 ms LCP` NOT
cleared this tick — headroom is honestly gone at this rung until either
(a) fonts self-host or (b) a section reshuffle moves LCP off Space Grotesk.

---

## SHIPPED (2026-07-07, session 10 — CTA audit re-close + `intake_submit` §4 alignment)

- **Fresh full CTA/canonical sweep against `docs/CONVERSION_STANDARDS.md`.**
  10 interactive elements walked. All carry `data-cta`; all have real
  destinations (no `href="#"`); Services rows carry `data-intent` (session-6);
  outbound case-study `liveUrl` carries UTM (session-6); canonical + og:url
  wired from `Astro.site` (session-7 regression test still green). Sibling
  agent (parallel lane) shipped 3 additional gap fixes in commit `657e650`:
  Custom-build tier CATALOG entry, `wireCTAs()` intent forward, `/api/track`
  intent read+log.
- **`intake_submit` event fields aligned to § 4 spec.** `Intake.astro` was
  firing `intake-success` with only `{source}`; the spec table requires
  event name `intake_submit` with `intent`, `has_prefill (bool)`,
  `message_length`. Fix:
  - Imported `isPriorPrefill`, `CATALOG` from `src/lib/prefill.ts` (public
    API stable — no sibling-lane collision).
  - Added `inferIntent(message)` — walks CATALOG, matches by prefill title
    prefix. Returns the intent the visitor clicked (when known).
  - Fires `intake_submit` (success) and `intake_error` (failure) with
    `{intent, has_prefill, message_length}` in `meta`.
- **Verified in built bundle:** `dist/_astro/hoisted.*.js` contains all four
  new tokens (`intake_submit`, `intake_error`, `has_prefill`, `message_length`).
  Zero old-name references remain in either source or `dist/`.
- Tests **84/84 green** (grew from 68 → 84 via sibling's cockpit-sink suite),
  build 2 pages in 1.25 s. One file changed (Intake.astro, +30/-2). Zero deps.
- **Parked (unchanged from session 9):** namespace extension for the generic
  "Free review" CTAs in Hero/Header/Footer — requires shared-doc edit
  outside per-tick lane. See NEXT ACTION #3.

---

## SHIPPED (2026-07-07, session 9 — Rung IV MOBILE re-strike)

- **Fresh mobile PSI baseline exposed headroom prior desktop strike missed.**
  - `perf/psi-mobile-baseline-2026-07-07_083104.json` (against LIVE m3mm.net,
    Lighthouse 11.7.1 mobile emulation, 4x CPU slowdown):
    Perf **87** · FCP **3051 ms** (score 0.48) · LCP **3051 ms** (0.76) · TBT 0 · CLS 0.
  - Fonts were 100 KB of 125 KB total wire weight (Google Fonts, 3 woff2 from
    gstatic). Root cause: even with the session-8 preload+onload swap of the
    stylesheet, the actual font URLs couldn't be discovered until the CSS
    parsed — sequential dependency, not parallel.
- **Two-strike fix, one commit each:**
  1. `d620884` — `astro.config.mjs` `inlineStylesheets: 'auto' → 'always'`
     (inlines the last 8.4 KB external CSS) + `Layout.astro` preload the
     Space Grotesk latin woff2 (H1 hero = LCP element). First after-run
     showed **+80 ms LCP, +1 score** — real but under the 100 ms guard.
  2. `90c95b4` — widened preload to all 3 latin woff2 subsets (Inter body,
     JetBrains Mono kicker). The parallel-download win compounded across
     fonts because a single preconnect already had the gstatic connection
     open when the extra preloads fired.
- **Final measure `perf/psi-mobile-after-3fonts-2026-07-07_084044.json`:**
  Perf **87 → 97 (+10)** · FCP **3051 → 1741 ms (-1310)** · LCP **3051 → 2448 ms (-603)**
  · Speed Index **3731 → 1741 ms (-1990)** · TTI **3051 → 1741 ms (-1310)**.
  Threshold guard cleared with room (needed ≥ 3 score OR ≥ 100 ms LCP).
- Tests 68/68 green after both commits. Build 2 pages in 1.21 s. Zero deps.

---

## SHIPPED (2026-07-07, session 8 — Rung IV QUICKEN + Rung V INSCRIBE close)

- **Rung IV QUICKEN strike closed.** Baseline captured via `npx lighthouse@11.7.1`
  against LIVE m3mm.net (desktop preset, headless Chrome).
  - Baseline: Perf 98 · A11y 96 · BP 93 · SEO 91 · PWA 28.
  - Top opportunity by measured savings: `render-blocking-resources` @ 437 ms.
  - Struck the biggest single blocker (Google Fonts stylesheet, 247 ms) via
    preload+onload swap in `Layout.astro` — no new deps, no runtime shift,
    `<noscript>` fallback for no-JS, `display=swap` in URL already avoids FOIT.
  - Post-strike measure: **render-blocking savings 343 ms → 96 ms** (−247 ms
    exactly as predicted). Only Astro's above-the-fold `audit.*.css` remains
    blocking; parked (can't defer without CLS risk).
  - Ledger: `docs/lighthouse-baseline.md` + raw JSONs `docs/lighthouse-2026-07-07{,-post}.json`.
  - Score didn't budge (already at ceiling for the categorical rounding) —
    resource cost drop is the real signal.
  - Commit `7040dcf`, deployed `8afab351.m3-companysite.pages.dev`, live at m3mm.net.

- **Rung V INSCRIBE — README refreshed so a stranger runs this in 5 min.**
  - Added LIVE status badge (m3mm.net · Cloudflare Pages · 2026-07-06).
  - Stack section now names the real fonts (Space Grotesk + Inter + JetBrains
    Mono, with the async-load note) — was still saying "Fraunces + Inter"
    from the pre-cyberpunk state.
  - Deploy section rewritten: first-time uses wrangler direct upload (matches
    what actually shipped 2026-07-06), subsequent gets either direct upload
    or GitHub-connect. Post-deploy smoke curl block included.
  - New "Test" section: `npm test` = 68 tests across 6 files, hits every
    money-path pure helper without a CF runtime.
  - New "Perf" section: cross-links `docs/lighthouse-baseline.md`, records
    current 98/96/93/91 + latest strike delta.

## SHIPPED (2026-07-06, session 7 — canonical URL audit + regression test)

- **Canonical audit closed clean (D-CS-009).** Full sweep of rendered source
  and built `dist/`. Every page emits `<link rel="canonical">` from
  `src/layouts/Layout.astro`, derived from `Astro.site = 'https://m3mm.net'`
  (astro.config.mjs). Built canonicals: `/` → `https://m3mm.net/`, `/audit` →
  `https://m3mm.net/audit`. `og:url` matches canonical on both. JSON-LD
  schema.org `url` = `https://m3mm.net/`. Zero
  `companysite-production.up.railway.app` leakage anywhere in rendered source.
- **Regression test: `tests/build/canonical.test.ts` (4 tests).** Asserts the
  astro.config.mjs prod-origin pin, the Layout canonical wiring, `og:url ↔
  canonical` sync, and no-leakage on the top-level rendered surfaces. Suite =
  **68/68 green in 360ms**. Any future edit that breaks the canonical
  invariant fails CI before it ships.

## SHIPPED (2026-07-06, session 6 — CONVERSION_STANDARDS pass)

- **CTA audit complete against `docs/CONVERSION_STANDARDS.md`.** Full sweep in
  session log — 3 real gaps found, 3 fixed, 0 new dead links. Gaps 1 + 2 addressed
  the Services rows (`data-intent` + prefill); gap 3 addressed outbound
  attribution on case-study `liveUrl` visits.
- **`data-intent` on Services rows (§ 2).** Each of the 3 Services `<a href="#intake">`
  rows now carries a namespaced intent — `tier:website:site-that-books`,
  `tier:automation:hours-saved`, `tier:widget:ai-assistant`. Reserved namespaces
  per CONVERSION_STANDARDS § 2 table.
- **Intake prefill wired (§ 3).** New `src/lib/prefill.ts` holds the CATALOG +
  `buildBrief` + `isPriorPrefill` + `wirePrefill`. Layout bootstrap calls
  `wirePrefill()` alongside `wireCTAs()` and `wireReveals()`. Click a Services
  row → `frustration` textarea populates with the tier title + starting price +
  a one-line detail + a separator inviting the visitor to add their own text.
  Never clobbers user-typed content (separator check).
- **UTM attribution on outbound case-study links.** `src/components/CaseStudy.astro`
  now appends `utm_source=m3mm.net · utm_medium=case-study · utm_campaign=proof ·
  utm_content=<slug>` to every rendered `liveUrl`. Verified in built HTML for both
  `aries` and `big7`.
- **Test coverage + green build.** New `tests/lib/prefill.test.ts` covers the
  three pure helpers (6 tests). Suite = **64/64 green in 370ms**; `npm run build`
  = 2 pages / 1.28s. Zero new deps.

## SHIPPED (2026-07-06, session 5 — deploy-readiness handoff)

- **`track-parse.ts` extracted + 14 new tests.** Pure helper split out of
  `functions/api/track.ts` (parse + validate CTA beacon payloads). Suite grew
  44 → **58 passed / 58 total** in 347ms. Zero code changes to `/api/track` —
  extraction is behavior-preserving. Files: `functions/_lib/track-parse.ts` +
  `tests/functions/track-parse.test.ts`.
- **`RUNBOOK.md § 3` rewritten with paste-ready deploy.** Split into 3.1
  first-time (wrangler login + project create + first upload + dashboard env +
  DNS), 3.2 subsequent (auto-deploy Path A or direct-upload Path B), 3.3
  post-deploy smoke, 3.4 pre-deploy readiness. Mike now pastes a 5-line block
  instead of clicking through Cloudflare Pages onboarding cold.
- **Fresh build + test verified 2026-07-06 20:56 EDT.** `npm test` 58/58 in
  347ms · `npm run build` 2 pages in 1.27s · `dist/` = 22.5 KB gzipped total
  (index 42 KB raw, audit 14 KB raw, single 29 KB CSS bundle). Well under the
  60 KB gzipped target.

## SHIPPED (2026-07-05, session 4 — canon ignition, Rungs 2 + 3)

- **Rung 2 TEST closed.** vitest 2.1.9 (Node-21 compat, pinned per new D-CS entry), `vitest.config.ts` at 85/85/80/85 thresholds, `scripts/test.sh` behind `make test`, CI `test → build → upload dist` job. 44/44 green: `validate.test.ts` 18 · `rate.test.ts` 7 · `validate.supplemental.test.ts` 19. Commit `3e28a0f`, pushed.
- **Rung 3 CLEAN began (Furnace one-more-rep).** `astro check` → 0 errors / 0 warnings / 0 hints across 16 files (`is:inline` on the JSON-LD script closed the last hint, commit `b6eefec`, pushed). `functions/_lib/rate.ts` self-GC every 200 calls to keep bucket Map bounded. `functions/api/lead.ts` accepts `application/x-www-form-urlencoded` in addition to JSON so no-JS clients can still submit — wrangler smoke: JSON 200, form-urlencoded 200, text/plain 415.

## SHIPPED (2026-07-05, session 3 — Rung 2 TEST close)

- **Ladder Rung 2 (TEST) complete.** Vitest 2.1.9 wired (Node 21 compat), `vitest.config.ts` scoped to `tests/**/*.test.ts` with coverage thresholds 85/85/80/85. Suite = 44/44 green across 3 files: `tests/functions/validate.test.ts` (18 — primary happy/edge), `tests/functions/rate.test.ts` (7 — sliding-window + fake timers + retry-after math), `tests/functions/validate.supplemental.test.ts` (19 — `esc` HTML-escape, `clean` non-string defense, honeypot silent-swallow contract, multi-field error capture, over-cap truncation).

## SHIPPED (2026-07-05, session 2 continuation)

- **Ladder Rung 1 (HARDEN) complete.** Rewrote `functions/api/lead.ts` with body cap, Content-Type gate, Origin allowlist, per-IP rate limit with `Retry-After`, Resend fetch timeout, structured `errors[]`, URL protocol allowlist. Same treatment on `/api/track` (4 KB cap, 60/min rate, silent 204 on junk). Extracted pure helpers to `functions/_lib/validate.ts` + `functions/_lib/rate.ts` so Rung 2 (TEST) can unit-test without a CF runtime. Verified via 9-check wrangler smoke matrix. Commit `4293feb`.
- Committed the whole 2026-07-05 rebuild in 4 clean chunks: `7b2704a` build scaffold · `328f1f1` Astro source · `4afe796` functions · `0f41776` docs + Dockerfile + legacy move + per-project meta files.

## SHIPPED (2026-07-05)

- Full Astro 4 + Tailwind 3 + Cloudflare Pages rebuild landed. Previous single-file cyberpunk site preserved at `legacy/2026-cyberpunk-index.html`.
- Homepage: editorial-scale hero with drawn neon underline + client marquee + authority stat block; Proof section with per-client SVG art (Aries deck geometry, Big 7 BUILD/FIX split); Services as editorial numbered rows with per-service accent (clay / neon / cyber); Intake with corner brackets, numbered fields, animated submit.
- `/audit` landing page for TikTok bio, tagged `source=audit-page`.
- Cloudflare Pages Functions: `/api/lead` (Resend + validation + honeypot + rate-limit) and `/api/track` (CTA beacon).
- 14+ CTAs wired to `[data-cta]` global tracker; IntersectionObserver scroll reveals; `prefers-reduced-motion` respected.
- Wire weight: **~10 KB HTML + ~6 KB CSS gzipped, zero JS bundles.**
- Verified end-to-end via `wrangler pages dev`: valid POST → 200, invalid → 400 with field list, honeypot → 200 silent, GET → 405, rate limit trips at 6th hit inside 60s, `/review` `/free-review` `/site-review` → 301 `/audit`.

## PARKED

- Case-study MP4s: drop `public/videos/{aries,big7}-scroll.mp4` + posters, uncomment `video`/`poster` fields in `src/content/caseStudies/*.md`. Michael's ClipForge output goes here.
- Add a real testimonial from David Serrano (Aries client) once approved.
- Metrics / results ribbon under hero (parked from quality pass — is a section addition, not craft).
- About/founder block (parked; section addition).
- Sitemap generation (`@astrojs/sitemap` integration + reintroduce `Sitemap:` line in `robots.txt`).
- Self-host fonts to shave the last font-download from Google (Lighthouse `preload-webfonts` win).

## QUESTIONS FOR MIKE

1. Deploy CompanySite to Cloudflare Pages tonight? (y/n)
2. Resend sender = verified `hello@m3mm.net` or sandbox for week 1? (verified/sandbox)
3. Retire the old Railway CompanySite URL, or keep it as a 302 to m3mm.net? (retire/redirect)


<!-- AI-HUB-SYNC:START -->
## AI Hub Sync - 2026-07-09

Source of product truth: ..\AI_HUB.md.

**Lane:** M3 custom business website sales floor

**UI/design verdict:** Correct direction. Keep the cyberpunk M3 identity, but make the buying ladder easier to scan than the visual effects. Mobile-first TikTok traffic means the first screen needs offer, proof, CTA, and no pricing confusion.

**Product improvement:** Add case-study proof for Aries/Big7-style work, keep SiteGuide as the starter cross-sell, measure CTAs, and protect the $500/$1k-$2k/quote-only ladder from drifting back into a generic automation menu.

**Next action:**
- [ ] Verify the Services ladder UI at desktop and 375px, run npm test and npm run build, then deploy only if green.

**Combine/separate call:** Keep separate from SiteGuide; cross-sell only.

**Verification gate:** npm test; npm run build; mobile visual smoke; lead and analytics endpoints.
<!-- AI-HUB-SYNC:END -->
- [ ] Canonical loop is closed after 20+ ticks; rotate focus off CTA/canonical audits next tick
- [ ] Drain `COCKPIT_QUEUE.md` entry for tick 23
- [ ] Extend URL-param prefill coverage from Intake to remaining SiteGuide demo landing paths (session goal calls for TikTok-bio links to land on pre-filled forms ΓÇö verify non-Intake entry points)
- [ ] Per-template OG raster generation for SiteGuide demo pages (session goal, not touched this tick)
- [ ] Product schema JSON-LD on SiteGuide demo pages for rich share cards (session goal, not touched this tick)
- [x] 2026-07-17: cleared stale 07-11 crash-RESUME + push-queue entries — repo verified clean and fully pushed (origin/main current).

---

## Competitor research — vetted upgrades (2026-07-19)

38-agent adversarial research pass (independent researcher + critic per product, claims spot-verified against live competitor sites). Full fleet report: `../docs/research/COMPETITOR_RESEARCH_2026-07-19.md`.

**Top competitors studied:** Hook Agency, Footbridge Media, GoLive HQ, Designjoy

### Upgrades (impact-ranked)

- [x] **[high/S] (features)** Reposition the free review on the form page as a deliverable: 'A 5-minute recorded video teardown of your current site within 24 hours — no sales call.' Record with OBS/Loom; add a 'teardown delivered' step to the existing n8n lead OS for tracking. Copy change only — same workload, dramatically stronger offer. **DONE 2026-07-19 `ee00fbf`** — all six promise surfaces (Intake, /audit, FAQ, /thanks, metas, lead auto-reply email) + pin test; OBS/Loom readiness + n8n teardown-delivered step → PENDING_MANUAL.
  - *Pattern source:* Footbridge's audit CTA promises a concrete deliverable ('we review your site as if you already hired us'); Designjoy anchors trust in a named person doing visible work. m3mm.net's primary CTA is 'Free site review' with a 24h turnaround but no stated artifact — the visitor doesn't know what they'll receive.
- [x] **[high/S] (trust)** Add a payment-policy badge to the $500 and $1k-2k pricing cards. **DONE 2026-07-19 `7c4f5bd`; OWNER-REVISED 2026-07-20** — the research draft said “Full refund any time before launch”; Mike confirmed the actual policy is 20% down before work, non-refundable, with other payments refundable before launch. Badge remains limited to the two build lanes and regression coverage pins the revised terms.
  - *Pattern source:* Footbridge leads with a verified 90-day money-back guarantee; Designjoy offers verified '75% back after week one, no questions asked.' m3mm.net has zero guarantee or refund language anywhere (confirmed on the live site).
- [ ] **[high/S] (design-patterns)** Add a pure CSS/JS before/after slider (no library) to each case study: Wayback Machine screenshot of Aries' old site vs the shipped site. One Astro component + two screenshots per case study; each slider also doubles as a TikTok/IG post. **BLOCKED 2026-07-19** — needs David's OK to show the old Aries site publicly + a chosen Wayback capture (client conversation + editorial pick → PENDING_MANUAL); component build is a half-day once assets land.
  - *Pattern source:* GoLive's 'Recent Client Launches' (verified) and the highest-performing social-designer content both center on before/after transformations. m3mm.net's case studies show the client's 3D-renders-vs-photos, but never the old site next to the shipped site — the one comparison that sells a redesign.
- [x] **[high/M] (positioning)** Ship 2-3 trade landing pages (/for/outdoor-living, /for/construction, /for/home-services): matching case study, trade-specific headline ('Websites that get outdoor living contractors booked'), same review form. Use them as the deep-link targets for trade-specific TikTok/IG videos so message match holds end-to-end — this is the multiplier for the site's only traffic channel. **DONE 2026-07-19 `533ca72`** — all three pages via shared TradeLanding component, per-trade intake sources, sitemap + hasIntakeOnPage contract extended (test updated deliberately same commit); Mike films the deep-link videos → PENDING_MANUAL.
  - *Pattern source:* Footbridge names 15 trade verticals with trade-specific messaging (verified: roofing, HVAC, plumbing, landscaping…); Hook targets roofing/HVAC explicitly. m3mm.net's proof is already contractors (outdoor living, construction) but the copy sells to a generic 'business'.
- [ ] **[high/M] (flow)** Make the $500 Basic tier directly buyable: Stripe Payment Link for its $100 non-refundable down payment (20%), build-week slot picker, intake form shown after payment. New /start page in Astro + Payment Link + n8n webhook into the lead OS. Keep quote flow for Business/Premium. **PARTIALLY UNBLOCKED 2026-07-20** — policy is decided; the authenticated Stripe dashboard step remains in PENDING_MANUAL. `/start` becomes agent-actionable once the Payment Link URL exists.
  - *Pattern source:* Designjoy sends buyers straight to Stripe from the pricing card — payment before intake (verified live). GoLive sells a bookable $1,200 one-day build with fixed 9am start slots (verified). m3mm.net's $500 tier still ends in a quote form — friction on the tier least needing negotiation.
- [ ] **[high/M] (visuals)** Ship the reel: embed the best-performing 60-90s vertical TikTok clip above the pricing section — muted autoplay, poster frame, prefers-reduced-motion respected. Note Cloudflare Pages' 25MB per-file limit: serve the video from R2 or Cloudflare Stream, not the Pages bundle. Landing page then continues the exact video that sent the visitor. **BLOCKED 2026-07-19** — needs Mike's clip pick + R2/Stream upload (his content, his Cloudflare dashboard) → PENDING_MANUAL; embed is a one-session build once the asset URL exists.
  - *Pattern source:* Hook embeds video on its pricing page (verified); winning TikTok/IG designer content is screen-recorded build/teardown video. m3mm.net is text-and-screenshot only — the site itself says 'Scroll reel · dropping soon', so the gap is acknowledged but unshipped.
- [ ] **[medium/S] (trust)** Add a photo and TikTok/IG links to the existing founder line by the review form. Visitors arrive from his face on video; the site should close that loop with the same face. Copy + one image — the name is already there. **BLOCKED 2026-07-19** — no headshot in repo and the TikTok/IG profile URLs are documented nowhere in the fleet; guessing = fabrication (LAW 6) → PENDING_MANUAL.
  - *Pattern source:* Designjoy's page repeats that you hire Brett specifically ('run entirely by Brett… you'll work directly with me'). m3mm.net already names Michael Murillo-Martinez ('One engineer · reviewing personally') but shows no photo and no link back to the TikTok/IG accounts that sent the visitor.
- [x] **[medium/M] (flow)** Add a two-door chooser near the hero — 'Fast and cheap → SiteGuide setup' / 'Built for you → free site review' — pointing to a dedicated /siteguide page with template previews and its own CTA. Defer full self-serve checkout to a later phase; the routing alone catches sub-$500 traffic that currently leaves. **DONE (routing) 2026-07-19 `245ef70`** — TwoDoor section between Hero and Proof, template door routes to the live SiteGuide storefront on utm_medium=two-door; the dedicated on-domain /siteguide page deferred until real template-preview assets exist (SiteGuide lane owns screenshot capture — see its demo-screenshots task).
  - *Pattern source:* GoLive splits traffic at the top: 'Shop Templates' (self-serve) vs 'Hire Our Team' (custom) — verified — so no one bounces for being the wrong budget. On m3mm.net, 'SiteGuide setup + customization — From $500' is card 3 of 4 in a flat list (verified), with only a footer link to templates.

### Quick wins (<1 day each)

- [x] Rewrite the free-review offer on the form page as a concrete artifact — 'a 5-minute recorded video teardown of your site within 24 hours, no sales call' — copying Footbridge's audit-with-deliverable framing; copy-only, ~1 hour. **DONE 2026-07-19 `ee00fbf`** (same commit as the upgrade item above).
- [x] Add a payment-policy badge to the $500 and $1k-2k cards. **DONE 2026-07-19 `7c4f5bd`; COPY REVISED 2026-07-20** to the owner-confirmed 20% non-refundable down-payment policy (same item as above).
- [ ] Build the Aries before/after slider: pull the old site from the Wayback Machine, one pure CSS/JS Astro component, ~half a day — and the same asset becomes a TikTok post. **BLOCKED 2026-07-19** — client OK + Wayback capture pick → PENDING_MANUAL.

## Competitor research — vetted upgrades (2026-07-23)

Adversarial research pass (researcher + verifier per competitor, claims checked
against live sites). Full fleet report:
`../docs/research/COMPETITOR_RESEARCH_2026-07-23.md`.

- [x] **[high — zero-CAC lead source, plugs.../low — one new field end-to-end, no...] ()** **DONE 2026-08-03 `a28e64d`** — capture path shipped end-to-end (field + `?ref=` prefill + admin attribution + /thanks + /start/thanks + auto-reply CTA + personal share link + n8n/Cockpit threading, 31 tests). The only unshipped half is the dollar amount, which is Mike's call → `PENDING_MANUAL.md § Referral program gate`. Original item: Add a cash referral program: past clients (Aries, Big7) get paid per successful referral. Concretely: add a `referredBy` free-text field to the intake form, thread it through `Lead` type and `validateLead()`, surface it in the admin email's attribution block, and add a 'Know someone who needs a site? Get $X' line to the /thanks page and the Resend reply email's closing CTA (where the SiteGuide downshift link currently sits). Every past client (2 case studies today, growing) becomes an unpaid sales rep with zero ad spend.
  - *Pattern source:* WebsiteDesignFor99 — cash referral program ($100/referral) turning past clients into unpaid sales reps
  - *Anchor:* src/components/Intake.astro (form fields + honeypot block, lines ~122-207); functions/_lib/validate.ts (Lead type + UTM_FIELDS, lines 25-46); functions/api/lead.ts (replyHtml closing CTA, lines 231-253); src/pages/thanks.astro
- [ ] **[medium-high — reduces the anxiety.../low — one new array entry + FAQ line...] ()** Close the quote-only cliff between the $1k-$2k bounded package and 'quote-only above $2k' with one more public flat-fee tier (e.g. $2,500-$3,500 'corporate site' band covering 2-3 extra service lines or a light integration) before the manual-quote gate kicks in, mirroring how Duck.Design keeps three transparent tiers ($1,199/$1,899/$1,999) and only gates 'Book a call' right at the ceiling.
  - *Pattern source:* Duck.Design — close the quote-only gap above $2k with a public flat-fee tier instead of forcing a manual quote
  - *Anchor:* src/config/offers.ts (currently only exports BASIC_SITE); src/components/Services.astro (`services` array, entries 'business-website' and 'custom-builds', lines 25-83)
- [ ] **[medium — cheap trust signal for a.../low — copy + one new badge, no...] ()** Turn the existing refund language into a named, badge-worthy guarantee, and add a shared project-tracking link (Trello board or similar) as a visible trust element alongside it — right now `paymentPolicy` on Services.astro only states 'all other payments are refundable before launch' as plain text, with no branded guarantee window and no mention of how the client tracks progress mid-build.
  - *Pattern source:* Duck.Design — risk-reversal trust stack: money-back guarantee window, cancel-anytime language, shared project board
  - *Anchor:* src/components/Services.astro (paymentPolicy badge render, lines 159-169); src/config/offers.ts (paymentPolicy strings currently defined inline per-service in Services.astro, lines 20-23, 42, 62, 82)
- [ ] **[medium — this is already Mike's own.../medium — needs 2-3 real reviews...] ()** Ship the 'real testimonials wall' already flagged as the Rung 6 UPGRADE candidate in STATUS.md, but specifically as a third-party review-platform aggregate (Google Business Profile or Clutch rating + review count), not just self-authored case-study copy — Proof.astro today only renders `src/content/caseStudies/*.md` entries (aries.md, big7.md), which are M3's own written narratives, not portable star ratings from an independent platform.
  - *Pattern source:* Duck.Design — actively collect and display third-party review-platform ratings with review counts
  - *Anchor:* src/components/Proof.astro (getCollection('caseStudies') render loop, lines 1-31); src/content/caseStudies/aries.md, big7.md
- [ ] **[medium — SEO compounds slowly but.../medium — one well-researched page,...] ()** Publish one self-authored 'best website options for small businesses in 2026' style comparison page that ranks M3 alongside Wix/Fiverr/agencies (with M3 positioned honestly, e.g. #1 for 'a real engineer who ships and owns nothing offshore'), targeting the same long-tail buyer-intent search terms the /for/construction, /for/home-services, /for/outdoor-living trade pages already chase.
  - *Pattern source:* Duck.Design — self-authored 'Top 10 Best [X] agency/service' comparison-keyword blog posts that include your own offer in the list; reinforced by Fiverr's long-tail buyer-intent keyword targeting
  - *Anchor:* src/pages/for/construction.astro, src/pages/for/home-services.astro, src/pages/for/outdoor-living.astro (existing pattern for new landing pages); no comparison/blog page exists yet — new file would land at src/pages/compare/ or src/pages/blog/
- [ ] **[high if built well — biggest.../high — needs an actual generation...] ()** Longer-term, replace the 24h-turnaround free review on /audit with an instant AI-generated homepage mockup (enter business name/type/colors, get a live preview immediately), collapsing the DIY-vs-hire decision the way Wix's ADI/Aria and WebsiteDesignFor99's digitu.app do — this is a bigger build than the others, so flag it as a Rung 6/7 candidate rather than a quick win.
  - *Pattern source:* Wix — AI-generated first draft (ADI/Aria) collapsing the DIY-vs-hire decision; WebsiteDesignFor99 — free interactive lead-magnet tool (digitu.app) capturing intent before the sales call
  - *Anchor:* src/pages/audit.astro (current 24h-teardown promise, lines 33-42); src/components/Intake.astro (`mode='review'` intake flow this would sit in front of)

## PARKED — astro 5→7 major upgrade (RE-TRIAGED 2026-08-03 against Node 22.23.1)

**Still parked, but no longer unknown.** A full throwaway spike ran this
session (clean `git archive` copy in a temp dir, real installs, real builds —
the repo itself was never touched). Everything below is measured output, not
estimation.

### What the spike proved

- **The Node blocker is gone.** `astro@7.1.6` declares `engines.node >=22.12.0`;
  this machine is on **22.23.1 LTS**. Nothing else in the tree objects.
- **Astro 7 builds this site: 9 pages, clean**, after the five changes listed
  below. `npx astro check` ends at **0 errors / 0 warnings / 18 hints**
  (the hints are new-in-7 advisory noise, not failures).
- **Tailwind keeps working — for now.** `@astrojs/tailwind@6.0.2` peers at
  `astro ^3 || ^4 || ^5`, so npm emits an ERESOLVE peer warning under 7, but
  the CSS still compiles correctly (`.container-page` and every responsive
  utility present in the built HTML; 86.9 KB index vs 91.0 KB under astro 5).
  We are running an unsupported peer combination, not a broken one. The
  supported path is `@tailwindcss/vite` + Tailwind 4, which rewrites the
  config model — **that migration is NOT required to land astro 7 and should
  be its own separate session** (design tokens live in `tailwind.config.mjs`
  per `CLAUDE.md`; Tailwind 4 moves them into CSS `@theme`).
- **The dangerous part is a silent one.** A naive bump builds green *and
  emits broken markup*: the content-loader API renames `entry.slug` → `entry.id`,
  so `CaseStudy.astro` rendered `product:undefined`, `casestudy-undefined-visit`,
  and `utm_content=undefined` — with `npm test` still reporting 276/277.
  Verified by grepping the spike's `dist/`. Do not trust a green build alone.

### The exact change set (5 files, all verified sufficient)

1. `src/content/config.ts` → **`src/content.config.ts`**, rewritten to the
   loader API (`loader: glob({ base: './src/content/caseStudies', pattern: '**/*.md' })`,
   drop `type: 'content'`). Without it the build dies immediately:
   `[LegacyContentConfigError] Found legacy content config file`.
2. `src/components/CaseStudyArt.astro` — remove the two HTML comments that sit
   as the first node inside `{slug === '…' && ( … )}` (lines ~18 and ~63). The
   new compiler rejects them: `[CompilerError] Unexpected token` at 18:5.
3. `src/components/CaseStudy.astro` — `entry.slug` → `entry.id`, **4
   occurrences** (lines 23, 47, 91, 93). This is the silent-breakage fix.
4. `tests/build/casestudy-outbound-utm.test.ts` — two source-text assertions
   pin `entry.slug`; update them in the same commit or the suite goes 274/277.
5. `package.json` — `astro ^5.18.2` → `^7.1.6`. Expect the `@astrojs/tailwind`
   peer warning; do not "fix" it by forcing Tailwind 4 in the same session.

### Security payoff, measured

`npm audit` in the spike after the bump: **7 → 5 high**, with every astro and
esbuild advisory cleared (8 astro CVEs incl. the two new 2026-08 ones —
`GHSA-f48w-9m4c-m7f5` spread-attribute XSS and `GHSA-7pw4-f3q4-r2p2`
`transition:*` XSS — plus `GHSA-g7r4-m6w7-qqqr`, the Windows dev-server
arbitrary-file-read, which *does* apply to Mike's machine while `astro dev`
runs). What remains after the bump is sharp + undici/miniflare/wrangler only.

**Reachability re-check (why this is still not an emergency):** grepped `src/`
for every advisory's trigger — `define:vars` **0 uses**, spread props `{...}`
in markup **0**, `transition:*` directives **0** (only CSS `transition:`),
`ViewTransitions`/`ClientRouter` **0**, `server:defer` islands **0**, `client:*`
islands **0**, and the only `<slot>`s carry literal names (`header`, `footer`),
never visitor input. `output: 'static'` with no adapter, so the SSR error-page
SSRF has no server to hit. None of the eight astro CVEs is reachable in
production today.

**Do NOT run `npm audit fix --force`.** Dry-run says it would install
`astro@7.1.6` *and* **downgrade `wrangler@4.113.0` → `4.35.0`** to dodge the
undici advisory — a downgrade of a dev-only tool. No fixed wrangler exists
yet; wait for miniflare to ship the undici bump.

### Scoped plan for the dedicated session (~1 focused session)

1. Branch. Apply the 5 changes above in one commit.
2. Gates in order: `npm run build` (expect 9 pages) → `npx astro check`
   (expect 0 errors) → `npm test` (expect 276/277, same single Stripe
   placeholder failure).
3. **Add the regression the spike exposed:** a `dist/`-level test asserting
   `product:aries` / `product:big7` / `utm_content=aries` / `utm_content=big7`
   are present and that `undefined` appears in no `data-intent`, `data-cta`,
   or `utm_content` value. This is the only gate that would have caught the
   silent breakage; nothing in the current 277 does.
4. `wrangler pages dev dist` smoke on `/api/lead` (JSON + urlencoded, expect
   200s) — functions are untouched by the bump, so this is a confirmation.
5. Deploy, then fetch m3mm.net and re-grep the case-study markers live.
6. Log the outcome in `DECISIONS.md`.

Resurrection: next dedicated session, or immediately if any of `define:vars`,
spread props, `transition:*`, view transitions, or server islands ever gets
used in `src/`.

## 2026-09-27 — Adobe Aries showcase and TikTok draft

- Created editable After Effects project, two 18-second renders and original procedural instrumental under `marketing/aries-ad-2026-09-27/`. Adobe render logs retained. No Firefly use or Content Credentials certification claimed.
- Local Aries video/poster references now use the wide Adobe export; original media retained. Existing unrelated PENDING_MANUAL changes preserved.
- Verified sampled rendered frames, H.264/AAC streams, vertical 1080x1920 at 30fps, audio peak -12.5 dBFS and destination HTTP 200. Final build status is in the creative README.
- Next: review the supplied draft, verify paid-ad rights and source claims, then check actual TikTok placement/disclosure. Submission, spending and website production release remain owner gates; no commit/push/deploy.

## INVESTOR-2026-10-10 — investor showcase review candidate

- Prepared `investor-preview/dist/index.html`: $2,000 funding target, 43 portfolio entries, 43 original 18-second captioned explainer videos, six featured entries, searchable full catalog, existing-device context, proposed use of funds and milestone gates.
- Sources: 45 GitHub repository metadata records; m3mm.net roadmap/sitemap (HTTP 200); fleet manifest; shared Linux roster; direct ThinkPad hardware and Cull/Teardown/AI-console README reads. m3-server and both Pis were offline; their facts remain dated October 8–9. The alternate Linux desktop is not counted as another server.
- Existing CompanySite Astro routes, release ownership and product implementations preserved. New static candidate is outside the production build; no commit, push or deployment.
- Validation: ffprobe confirms all 43 videos at 18s/1280x720. Browser verification covers 320/375/768/1440 layouts, accessibility, filtering, empty/reset, repeated disclosure jumps, dialog playback/Escape/focus return, reduced motion, no-JS and direct-file opening. Independent Codex review found one repeated-hash bug, fixed with regression coverage. Evidence: `investor-preview/evidence/`.
- Exact next action: Michael reviews `investor-preview/dist/index.html`, confirms funding structure and permitted investor audience, then approves publication of this candidate. Get a specific compatible quote and refresh offline-machine facts before presenting them as current. Recorded software demonstrations can supplement the clearly labeled explainers using approved sample data.
- Parked: production publication, investment terms, hardware purchase, source-repository changes, private/employer data, and existing held media work. Manual gates: `PENDING_MANUAL.md` INVESTOR-2026-10-10.

### INVESTOR-2026-10-10 follow-up — narrated interactive presenter

- Michael explicitly requested AI audio and a presentation-like demo. Added a 12-chapter investor pitch (~448 seconds at 1x), 49-chapter full tour, 147 prerecorded synthetic narration segments, clickable talking points and synchronized highlights, chapter navigation, auto/manual progression, pause/replay, speed/volume, desktop fullscreen and persistent mobile pause.
- Every product can open a narrated walkthrough. The existing Aries 20-second website recording is labeled as an actual recorded demo; other clips remain captioned explainers. Product links pause narration and open separately; no live forms or transactions are automated.
- Verified eight presenter accessibility states (320/375/768/1440), natural audio-ended progression, pause/hold, chapter and point selection, rate, no-JS, offline audio, and all 147 encoded audio files. Existing twelve page/state checks still pass. Independent review found main CTA inheriting full-tour mode; fixed and HTTP browser regression passed. Non-silent sample volume verified; subjective voice quality is not listener-rated.
- Files: investor-preview/{presentation.mjs,presenter.js,presenter.css,render-narration.ps1,verify-presenter.mjs}, plus build/package/server/README integration. dist, ZIP and evidence rebuilt. Voice is installed Microsoft Zira Desktop; no paid service or cloned voice. AI-audio authorization is site-specific, not a global policy edit.
- Next: refresh the open local page and choose Play narrated presentation; review voice and presenter pacing. Actual product workflow recordings beyond Aries, hardware quote/terms and publication remain separate. No deployment, commit or push.

### INVESTOR-2026-10-10 follow-up — recorded application workflows

- Added six actual local app recordings: CampaignForge sample/edit/review/PNG export; company roadmap filtering; website-service proof/packages; SiteGuide storefront-to-template; SouthernVN written baseline/feedback; Aries V2 interactive 3D concept camera. Added a seventh recording of Teardown's existing fictional sample report, explicitly not CLI execution or a fresh audit.
- Embedded synthetic narration, visible clicks, caption tracks, step seeking, a software-demo-only playlist and optional details that pause playback. Matching presenter/catalog entries use recordings; others retain labeled overviews. No product source, provider responses, licenses, auth or production state changed.
- Verification: real UI actions and CampaignForge export asserted during capture; seven recording players tested for audio/video, step seek, detail pause/resume, speed, natural end, replay, focus return, captions and missing-media fallback. Four demo viewport/accessibility states plus existing 12 catalog and 8 presenter states pass automated checks. Source/output hashes, per-step screenshots and export evidence saved. Independent review findings corrected and verified.
- Files: investor-preview/demo-{runtime.mjs,scripts.json,manifest.json}, record-demos.mjs, render-demo-audio.ps1, verify-demos.mjs; build/presenter/styles/narration/server/package/verifiers/README integrated. Dist and portable ZIP rebuilt. Checkpoint: local candidate only, no deployment/commit/push.
- Exact next action: refresh the local preview, choose Watch software demos, then use Software demos in the presentation selector. Review voice/pacing; obtain the remaining dedicated demo environments listed in PENDING_MANUAL.md before claiming a full workflow for each backend/licensed product. Parked media stays parked. Teardown CLI execution, investor terms/hardware quote and publication remain open.

### Investor funding progress — October 10
- Added funding.json/funding.mjs and build/style integration: accessible status bars in hero and funding section, USD2000 target, unknown raised amount explicitly unconfirmed. Confirmed amount calculates percent and remaining balance; caps visual progress at100%.
- Verified unknown/zero/partial/met/exceeded/invalid states, 375/1440 layouts and automated accessibility; read-only second opinion clean. Updated dist and ZIP, no release. Next: set funding.json raisedUsd to Michael-confirmed funds received, then node build.mjs and refresh package.

- Funding follow-up: Michael confirmed $0 raised; updated funding.json, rebuilt both bars and ZIP. Verified 0% funded, aria-valuenow=0 and $2,000 remaining.
## 2026-10-02 · Light mode shipped (Claude)

- **Shipped:** light mode on all 15 pages. Tokens became RGB-channel CSS variables (`tailwind.config.mjs` `palettes.dark` / `palettes.light`), the OS setting is followed by default, and the header sun/moon toggle saves the choice (`m3mm-theme`). Dark mode is unchanged. `tests/build/muted-text-contrast.test.ts` checks both palettes.
- **Production secrets set 2026-10-02:** `ANTHROPIC_API_KEY` (chat) and `RESEND_API_KEY` (lead email).
- **Next action:** verify `m3mm.net` as a Resend sending domain, then set `LEAD_FROM` (e.g. `M3MM <hello@m3mm.net>`). Until then, customer auto-replies from `onboarding@resend.dev` are rejected by Resend; owner notifications still arrive.
- **Parked:** `PUBLIC_STRIPE_PAYMENT_LINK` is unset, so `/start` gates to the free review with no $100 deposit checkout.
