# Operations release — November 4, 2026

Owner: Codex session `01a1784c-40f1-7c72-b77e-627846dbdf01`.
Scope: approved three routes beneath https://m3mm.net/workspace/operations/fleet and restricted fleet projection. RELEASED. No further setup approval or credential paste required.

## Verified live

- Michael saved `CLOUDFLARE_ACCESS_READ_TOKEN` as an encrypted provider secret. Name-only listing confirmed it; remote provider fetched two signing keys and rejected an unknown synthetic session. Value never read.
- Exact-email Cloudflare Access policy plus application verifier accepted Michael's actual owner session, including authoritative active-session checks, before any fleet data upload.
- Pages production `4f536bfa` serves Mission Control, Fleet Progress and Cockpit guidance. Owner navigation and project filtering passed. Mission Control defaults to 14 client/environment projects; Progress covers all 37. Saved job count 172 at upload.
- Fresh unauthenticated and forged-header Playwright contexts: all three custom-domain paths show Access login; all three direct deployment paths return401/private,no-store. No private content in any denial response.
- Public `/`, `/websites`, `/accessibility` return200 with expected titles.
- Private KV `M3MM_OPERATIONS_FLEET` (`e3f54f12b3aa4113a91620778b20b36f`), binding `FLEET_SNAPSHOT`, key `current`; approved restricted projection uploaded only after owner boundary passed. Snapshot is not a public asset.
- Actual desktop UI reviewed. Local signed-owner Playwright previously passed at1440/390px. Live IAB viewport override did not reach390px (reported822px); do not claim live phone verification.

## Deployed authentication

Provider `m3mm-access-provider-candidate`: `0675588d-fd43-4f26-b49c-a1a0e6fde30b`.
Verifier `m3mm-owner-verifier-candidate`: `e7fc0555-a2c3-452f-9b5b-a9fec5d0fcc8`.
Both are private service-only Workers (no workers.dev/preview routes). Pages retains Fail closed and compatibility date2026-07-07, no added flags. Finance remains unconfigured.

Runtime corrections: Workers supports redirect manual, not error; all callers now reject redirect responses without following them. JWT JOSE typ is optional per RFC7519; absent accepted, present non-JWT rejected. RS256, key restrictions, signature, application type, issuer, audience, immutable owner, expiry and session checks remain mandatory. Independent auth reviews passed. Latest65access+73phase2 tests passed;53provider/activation tests passed. Slow nested-session regression passed.

Sources accessed November4: https://developers.cloudflare.com/workers/runtime-apis/request/ and https://www.rfc-editor.org/rfc/rfc7519.html#section-5.1 .

## Candidate evidence and limitations

Clean63-page Astro output: `C:/Users/Michael/AppData/Local/Temp/m3-ops-site-c814211e-4f91-46ab-ba92-208756e0aa26`; primary dist remains stale. Full isolated run1298passed/8fixture failures/2skipped; corrected fixture scanner suites49/49passed. Every non-skipped test passed across full+targeted runs, not one single green full run. Supported wrangler pages dev proved compiled runtime startup both with and without nodejs_compat; earlier standalone Miniflare failure was probe-specific. SDK node:fs/path warnings persist outside the exercised Operations paths.

No destructive live session revocation drill performed. Revocation/expired/nonowner behavior has synthetic test coverage; real active owner and live anonymous/forged denial verified. Session-list pagination remains fail-closed availability limitation. Registry evidence retains its original dates; upload time is not refreshed project verification. Hourly snapshot refresh is scheduled through the local Codex app; it is not an always-on server daemon.

## Maintenance / rollback

- Token expires February2,2027. Rotate securely before expiry; no automatic credential renewal is claimed.
- Update canonical project evidence first; generate restricted projection with `python ../scripts/operations_snapshot.py`, review coverage/redaction, then replace private KV key current under authorized maintenance scope. Never put it in public assets.
- For a bad release restore prior Pages deployment (prework b64107b9, commit c290183dcf0ea6150f3489f0fb6fdb13af664b39) and withdraw FLEET_SNAPSHOT binding. To deny access disable OWNER_AUTH_APPROVED or remove OWNER_AUTH while preserving Fail closed. No data deletion or credential revocation needed for rollback.
- No Git commit/push performed. Source integration remains local; do not deploy stale dist or overwrite other owners' work.

Cockpit work-log draft: Released owner-only M3MM Operations at /workspace/operations/fleet;37 projects, private snapshot, real owner pass and anonymous/forged denials verified. Local Cockpit board/history preserved. No browser-storage log write claimed.

## Automatic refresh — November4

Michael explicitly authorized automatic dashboard updates. Active hourly chat automation: `refresh-private-m3mm-operations`. Regenerates local Mission Control/Fleet Progress and validates/publishes only the approved private KV projection; daily evidence-upkeep remains separate. Initial manual execution passed coverage/redaction checks and exact remote JSON readback. Routine success stays quiet; failures preserve last good snapshot and notify. Requires this PC awake, network/auth available and Codex app running. Open pages show newer data on reload/navigation. Source evidence dates/holds remain unchanged; no claim of automatic real-world project verification. Pause via Scheduled to stop publication. No new credentials or website deployment.
