# M3MM control-center feature comparison

The feature table records the November 4, 2026 comparison. Its source files are `functions/workspace/operations/fleet/[[view]].ts`, `scripts/mission_control.template.html`, `scripts/fleet_progress.py` and `COCKPIT.html`.

### Hosted acceptance on November 7

One attended click in Mission Control submitted request `2a1a3d9e-1c84-4ea5-ad30-e6bcf5f3d981`. Windows recorded one publisher start for job `20261106-221927-script-fb45bf`. The verifier matched 37 projects and 172 saved jobs. The runner owner confirmed STOP restored and the timer disabled.

After the Windows listener closed, the signed-in browser reloaded the same run and displayed **Private snapshot published and verified**. Fresh signed-out desktop and emulated Pixel 7 browser sessions reached Cloudflare Access sign-in for both the receipt and Automations. [Hosted run receipt](https://m3mm.net/workspace/operations/fleet/refresh?run=2a1a3d9e-1c84-4ea5-ad30-e6bcf5f3d981)

The tested publication used Pages deployment `bda9230e` and receipt Worker `e86434d5`. The rollback targets are Pages `21233dc8` and Worker `07d674d5-bcf9-43e1-879c-2455ae6ffaa8`. That older Worker rejects the successful publication status, so a rollback restores the prior receipt-display limitation.

Michael approved hourly schedule metadata publication on November 7. The private KV readback matched the schedule-inclusive snapshot, and the hosted Automations page displayed four schedules, including the November 8 publisher handoff review. Schedule changes remain with their owning scheduler. Failure handling has fixture coverage. The attended production run verified the successful path only.

| Original section | Existing capabilities | Hosted coverage | Disposition |
|---|---|---|---|
| agents | Work queue & AI | Saved jobs only | Restore task lifecycle, owner, holds, receipts and capability-aware actions. |
| overview | Priorities, money ladder, TODO, ship log, dirty trees, blockers, incidents, work log, hot/cold projects | Project next actions only | Restore approved operational summaries; keep browser-owned incidents/work log local until migration reviewed. |
| stream | Commit activity stream | Missing | Restore dated recent changes; commits are activity, not completion. |
| launch | Project launchers and schedule-aware choices | Missing | Restore safe links; local executable launch requires authenticated runner capability. |
| patrol | Service checks and alerts | Missing | Restore measured health and observation age; no-cors fetch cannot establish healthy HTTP status. |
| autoimprove | Prior worker snapshots, timeline, briefs | Missing | Combine into Automations; preserve disabled/legacy status and do not restart retired workers. |
| spend | Device-local purchase ledger, renewals, budget brief, import/export | Missing | Keep local storage; add clear local entry, no financial data upload or migration. |
| scripts | Script catalog and commands | Missing | Restore catalog; run only registered bounded approved workflows through existing execution authority. |
| sitemap | Fleet relationship map | Missing | Restore project navigation and relationships without implying release readiness. |
| about | Operating guidance and shortcuts | Missing | Combine into Help and contextual capability explanations. |
| reel | Change slideshow | Missing | Combine into Recent changes with optional slideshow; retain legacy view until parity. |
| glossary | Project and technical reference search | Missing | Restore searchable approved reference metadata. |
| Fleet Progress | Distribution, search/scope, expandable evidence, source fingerprint and freshness | Project evidence retained; distribution/fingerprint missing | Restore distribution and source freshness without invented percentages. |
| Cockpit | Kanban, quick add, drawer, priorities, notes, metrics, work log, activity, undo/redo, backup/import/export, keyboard palette | Local instructions only | Preserve all local features; integrate navigation first. Separate storage migration gate. |

## Cross-cutting features

Restore search/command navigation, pinned projects, safe idle refresh, keyboard help and accessible dialogs. Session log, incidents, spending and Cockpit state remain device-local until separately reviewed. Session roulette is retained in legacy tools but is not the default prioritization workflow. No legacy feature is deleted by this inventory.

## Execution evidence and first vertical slice

- `scripts/fleet_task_queue.py` uses the existing host-bound claim authority; supports snapshot/install/import/triage/approve/claim/advance/reconcile-release. It is not a web scheduler. Import is BACKLOG-only. Never copy its database or treat backlog as approved.
- `scripts/m3_worker.py` supports tick/submit/status/isolation-check/work/cancel/recover with bounded registered scripts. Cancel/recover are not equivalent to generic pause/resume/retry; preserve their contracts.
- Codex hourly refresh exists, but no verified application API currently connects the hosted Pages UI to that scheduler. App connector access in this chat is not a production endpoint.
- First workflow: owner requests the already-approved snapshot refresh, sees an acknowledged job, duplicate suppression, actual runner completion/failure and retry result. Schedule controls must change the owning scheduler, not a decorative local flag. Qualify existing host/controller connectivity before choosing transport.
- Next: inspect existing fleet authority/runner deployment and Hub action boundaries read-only; select one supported adapter. Build the action route and receipts only after authoritative routing is known. Parallel progress: restore missing approved overview/reference/changes summaries.

## Exhaustive source-function index

Functions are listed to prevent small interactions disappearing during migration. Grouped product decisions above remain provisional until browser parity checks.

### Mission Control

`mdInline`, `esc`, `fmtTime`, `toast`, `sparkSvg`, `copy`, `tickClock`, `updateTabContext`, `showTab`, `restoreTab`, `findProjectByAny`, `renderStartHere`, `renderMoneyLadder`, `renderYesterdayCard`, `parseBudgetMinutes`, `parseStartedEpoch`, `renderTimer`, `renderWeekCard`, `renderKeys`, `renderDirty`, `renderFreshness`, `readWorklog`, `renderWorklog`, `renderRightNow`, `renderShipLog`, `renderOverview`, `loadPins`, `savePins`, `togglePin`, `renderPinStrip`, `loadSLog`, `saveSLog`, `logAction`, `renderSLogCount`, `renderSLog`, `toggleSessionLog`, `clearSessionLog`, `copySessionLog`, `loadRfr`, `saveRfr`, `reloadSafe`, `applyRfr`, `renderAbout`, `renderStream`, `saveGlosCollapsed`, `toggleGlosSection`, `glosHighlight`, `projectNameOf`, `renderGlossary`, `openHelp`, `closeHelp`, `loadIncidents`, `saveIncidents`, `projectPath`, `fileGuessFromModule`, `classifyIncident`, `openIncident`, `closeIncident`, `reclassifyIncident`, `saveIncident`, `toggleIncident`, `deleteIncident`, `copyIncident`, `renderIncidents`, `renderTodayRow`, `filterLaunchToday`, `saveBoloDismissed`, `computeAlerts`, `renderBolo`, `sitrep`, `buildPaletteItems`, `scoreMatch`, `renderPalette`, `openPalette`, `closePalette`, `runPalette`, `rouletteCandidates`, `updateRouletteMeta`, `spinRoulette`, `step`, `renderHeatCal`, `openDetail`, `closeDetail`, `addToCockpit`, `heatFor`, `renderSitmap`, `readCockpit`, `cockpitCards`, `writeCockpit`, `renderCockpitStrip`, `loadRadio`, `saveRadio`, `updateRadioChip`, `beep`, `pollOne`, `pollAll`, `renderPatrol`, `schedulePatrol`, `reelSlideHtml`, `renderReel`, `reelNext`, `reelPrev`, `reelTick`, `launchCardHtml`, `renderLaunch`, `aiStatusGlyph`, `renderScripts`, `paint`, `renderAutoImprove`, `renderTickDetail`, `_lucyStatusClass`, `_lucyStatusPill`, `_fmtUtc`, `renderFleetRecovery`, `drawProjects`, `draw`, `renderAgents`, `_usd`, `_cents`, `_localDate`, `_validDate`, `_expenseId`, `normalizeTechLedger`, `readTechLedger`, `writeTechLedger`, `currentMonthEntries`, `_weekStart`, `_weekKey`, `checkinStreak`, `spendSnapshot`, `renderLocalSpend`, `buildSafeBudgetBrief`, `exportTechLedger`, `importTechLedger`, `wireSpendControls`, `renderSpend`, `renderOverallProgress`, `renderReferenceFreshness`

### Cockpit

`flashSave`, `persistValue`, `backupTextRecord`, `backupArray`, `validCardArray`, `validWorklogArray`, `loadStateArray`, `epicKeyPrefix`, `nextIssueKey`, `normalizeCard`, `addActivity`, `loadBoard`, `saveBoard`, `loadWorklog`, `saveWorklog`, `bumpBackupCounter`, `backupCounterWarning`, `dismissBackupToast`, `backupFromToast`, `exportJSON`, `importJSON`, `handleImportFile`, `pushUndo`, `applySnapshot`, `undo`, `redo`, `showUndoToast`, `undoFromToast`, `agentImportedIds`, `pendingAgentEntries`, `importAgentLog`, `render`, `renderCard`, `epicLabel`, `escapeHtml`, `escapeAttr`, `safeHref`, `setFilter`, `parseSearch`, `cardMatchesSearch`, `applyFilter`, `onDragStart`, `onDragEnd`, `onDragOver`, `onDragLeave`, `onDrop`, `moveCardTo`, `columnLabel`, `dialogFocusables`, `openDialog`, `closeDialog`, `setModalOrigin`, `openEditCard`, `openNewCard`, `closeModal`, `saveCard`, `deleteCard`, `slug`, `stripHtml`, `openDrawer`, `closeDrawer`, `drawerRename`, `drawerChangeCol`, `formatDate`, `openLogModal`, `closeLogModal`, `saveLog`, `renderWorklog`, `deleteWorklog`, `resetBoard`, `savePriorities`, `loadPriorities`, `toggleDone`, `handlePriorityKey`, `addPriority`, `saveNotes`, `loadNotes`, `saveMetrics`, `loadMetrics`, `fuzzyScore`, `resolveCol`, `buildPaletteItems`, `renderPaletteList`, `paletteHover`, `paletteFilter`, `runPaletteItem`, `paletteKey`, `openPalette`, `closePalette`, `localISO`, `parseNaturalDate`, `parseQuickAdd`, `formatDueShort`, `dueOverdue`, `quickAddPreview`, `quickAddKey`, `openQuickAdd`, `closeQuickAdd`, `isTypingContext`, `showShortcuts`, `closeHelp`

## November4 implementation checkpoint

Restored locally: overview counts for registered/held/stale/unknown evidence, links to held and old-evidence filters, and separate preparation/release distributions. Existing project cards, job age and local Cockpit behavior preserved. Two edge-case tests pass (future/missing/stale dates and empty inventory). Real signed-owner local browser suite passes at1440px/390px, including updated summary assertions and anonymous/forged denial. Screenshot reviewed at390px; no overflow. Not deployed.

Execution discovery: Hub/main.py accepts local same-origin writes only; project/open and task/done are not general automation execution. fleet.ps1 offers dispatch/execute/work/cancel/recover/status/collect/verify/resume and uses FLEET_CLAIM_* binding configuration. Existing unattended setup records point to LaunchPad for authority profiles and contain historical live-enrollment gates; current host state still needs verification. n8n workflow search returned an internal connector error (one attempt), not proof of no workflows.

Next exact step: read LaunchPad rules/profile and latest deployment receipt; query only non-secret binding presence/current authority metadata. Select the existing supported runner adapter; do not expose Hub or create a replica claim database. Continue restoration of recent changes/health from safe, dated projections after source policy review.

## November4 schedule inventory and execution-boundary checkpoint

Local Automations view now reads an opt-in schedule metadata projection (id/name/status/cadence only; no prompts/credentials). Last/next execution times remain explicitly unobserved; controls disabled until connected. Default production snapshot shape is unchanged; --control-center is used only by local preview. Two metadata-boundary tests pass and the1440/390px signed-owner browser suite now covers Automations navigation/disabled controls and guest denial. This is a partial UI foundation, NOT the required functioning action workflow.

LaunchPad ownership remains with01a15655 under .claims/fleet-unattended-01a15655.lock; expiry does not transfer it. Exact reconciliation request recorded in .claims/proposals/LaunchPad-2026-11-04.md. Current Windows task reports Running/267009, last run2026-11-02T20:52:51-05:00, no next trigger; expected listener not observed. No token, process arguments, private queue contents or service settings read/changed. No runner start or production deployment.

Next: reconcile existing runner owner and choose a qualified submission adapter, while continuing independently owned overview/health/change projections. Do not treat disabled controls as action completion. Browser suite output text still summarizes original three surfaces; assertions include new Automations route.

## November4 recent changes / health checkpoint

Local overview now includes dated Git revisions from visible nonrestricted repositories and saved service observations. It reuses mission-control.run_git; restricted repos are skipped before traversal. No Hub/live-status-cache.json exists here, so current local UI shows Not observed, never fabricated healthy status. Metadata includes no commit messages/authors, automation prompts or credentials. Default hosted export remains unchanged; additions are --control-center preview-only.

Two projection tests pass (restricted repository exclusion; missing/future service evidence) and signed-owner desktop1440/mobile390 browser suite passes with both sections. No new service polling, deployments, runner changes or auth expansion.

Runner owner chat01a15655 readback: latest turn failed on usage limit October22, status notLoaded; no handoff/release found in latest evidence. Asked Michael once for explicit permission to message that chat with prepared integration proposal, or reconcile ownership here. Required by chat-messaging tool and .claims/README.md; pending. Independent restoration continued. Next dependency: owner reconciliation and existing authority profile identification, not another global approval. Full execution/retry/pause/live-release requirements remain incomplete.

## November4 tools/reference restoration

Local Tools & reference combines project glossary/launch links and existing scripts/SCRIPTS.yaml catalog, with search and expandable command details. No command is executed by viewing/copying; existing gates remain. Restricted project metadata is excluded; credential-bearing/query-bearing/fragment URLs are omitted. The projection stays behind --control-center and is not in default hourly production upload.

Three overview projection tests passed (including restricted/unsafe launch URL exclusion). Browser suite1440/390passed including tools search, Automations controls-unavailable state, all five route widths and signed-out denial. No new backend credentials or release. Exact source comparisons remain against local candidate.

Next independent pieces: priority source/freshness, legacy local-feature entry/help, stronger UI grouping and actual health-source activation only if its existing authorization is verified. Main dependency remains runner owner reconciliation; permission request is pending, not assumed from time elapsed.

## Requirement audit — November4, local candidate

| Requirement | Current evidence | State |
|---|---|---|
| Legacy feature accounting | Section matrix and function inventory; browser-local features explicitly retained | Accounted; remaining interaction parity not claimed |
| Priorities/blockers/change/health/freshness | Recorded ladder/date, holds/next actions, Git revisions, saved HTTP observations and age; no saved health cache currently | Implemented locally; actual service health unobserved |
| Projects and distinct release evidence |37project coverage, filters, separate distributions/cards | Local browser verified |
| Automation schedules/results/logs | Saved cadence/status only; last/next runs unobserved; saved fleet jobs separate | Partial |
| Real Run/Pause/Resume/Retry | All unsupported controls explicitly disabled; preserved runner owner not yet reconciled | NOT implemented |
| Duplicate prevention and failure/retry proof | Existing controller located, no end-to-end adapter | Missing |
| No repeated routine approval | Existing refresh authorization preserved; only ownership/message decision pending | Preserved |
| Cockpit history | No browser storage writes/migration; original tools retained with instructions | Preserved; hosted board migration excluded |
| Desktop/mobile and denials |1440/390five-route suite;67TypeScript+5Python tests;71command catalog validation | Local pass; actual automation run missing |
| Live release/rollback | Existing three-route production remains unchanged; expanded candidate not released | Pending exact release gate |

Independent restoration pass is qualified locally; do not add decorative controls or duplicate runner infrastructure to conceal the unresolved execution requirement. Next required decision remains prepared ownership reconciliation. Once resolved, qualify real submission/receipts/idempotency/retry before release. Full goal remains active and unachieved.

## Current authority readback — November4

The existing AppData authority profile matches recorded SHA256 c0623e5fff34476f0016308e2b9bef547a81a5dfaea111f0c00f3627da031e7e and passes fleet_claim_ssh.profile validation. One bounded read-only check action returned TransportError during transport/authority validation. No token-bearing command, fallback, profile replacement, initialization, claim or scheduler action performed. This is not proof the authority is deleted or permanently offline; it establishes this checkout cannot currently verify access. Preserve the failed check rather than repeating it without changed evidence.

## November 5 runner and results

Michael approved coordination and the runner owner returned the [integration findings](../.claims/proposals/LaunchPad-2026-11-04-OWNER-RETURN.md). Ownership is reconciled. A loopback HTTP drill on a temporary adapter accepted two identical authorized submissions and the worker executed the generated snapshot once. Anonymous submission was denied. The installed runner and hosted Pages do not yet share a verified submission connection.

The local Automations view shows the latest recorded hourly refresh result and UTC timestamp. A reload at 1440 and 390 pixels retained the verified readback result. Known failure stages are translated to fixed messages; raw log details stay local. Unknown latest receipts show no observed result. The default hourly projection and live controls retain their existing scope.

Next release evidence: submit the approved refresh through the actual owner-authenticated Mission Control route, reconcile its request identity to a durable runner result, and verify the result after a reload on the released site.

### Proposed private runner connection (November 5, pending access decision)

Use the existing Pages owner check before a same-origin refresh POST. Give only the Operations action Worker a service binding to one registered HTTP VPC Service, targeting a dedicated loopback listener for the existing runner adapter. The listener must accept only submit-refresh and receipt lookup. A host/port restriction alone does not restrict paths. Do not bind the general LaunchPad command service. Keep the adapter's machine authentication separate from the browser session. Use the runner's durable request identity for lost acknowledgements and duplicate clicks.

Cloudflare documents a single-host/port binding and an outbound tunnel. The connector was absent from PATH and the Windows service list on the inspected workstation; this does not inventory other hosts. Confirm the actual worker host, identity provisioning, account availability and cost before activation. Roll back by disabling the Operations action binding, then stopping the dedicated connector. Retain the existing hourly scheduler and run receipts. First test an isolated nonpublishing job, including signed-out denial and duplicate submission, then seek the specific production release gate for the reviewed revision. Source: https://developers.cloudflare.com/workers-vpc/configuration/vpc-services/ (accessed November 5, 2026).

### November 6 verification and remaining release gates

The Windows cloudflared service reports Running. The account dashboard exposes Create VPC Service and lists zero services. The enrolled Windows publisher credential passed a private KV read. The last hourly success recorded at 22:32 UTC predates enrollment, so it does not verify a write with that credential.

The local private bridge reached the native Windows validation worker. Two POSTs with the same request ID created one job. Two receipt lookups across a listener restart returned VERIFIED. The controller evidence is in .claims/proposals/LaunchPad-2026-11-04-OWNER-RETURN.md in the fleet checkout. The browser suite separately exercised one click, reload, lost acknowledgement, persisted failure and guest denial. Production publication from Mission Control remains pending.

For release, verify the dedicated listener address, port and startup identity, provision its private binding, and register the publisher with a verifier for the published_verified receipt. Verify one owner click, one native job, exact private KV readback and the same receipt after reload. Roll back manual dispatch by disabling the Operations action binding first. Leave the hourly publisher and existing run evidence in place.

Hosted receipt acceptance 2026-11-07T00:01:20.7792627Z. One GET through the deployed private Worker and VPC binding returned HTTP 200, request 9dece9d2-c716-4570-9d7a-6ef433e93410, state VERIFIED. Lookup only. Production Run now and reload remain pending.

### One-click release checklist after hosted receipt acceptance

1. Keep production STOP in place while qualifying the Windows controller. The double-loss drill admitted a competing job when only the guard enforced the window. A restriction written to SQLite before opening the window refused the competitor in the isolated drill.
2. Qualify that restriction together with the one-run publisher grant and verifier in the controller. Interrupt the supervisor and guard together, restart the controller, and check that the interrupted claim is retained, STOP is restored, and a competing claim is refused throughout recovery.
3. Obtain the specific production release and one-run window approval for the qualified revision. Record the approved request ID and the initial execution count. Verify that Pages and the private Worker both use that UUID for `OPERATIONS_REFRESH_REQUEST_ID` before enabling `OPERATIONS_REFRESH_SUBMIT` on Pages. The Worker checks the ID independently.
4. In the signed-in workspace, click Run now once and wait for the published-and-verified receipt. Reload its URL. Match the ID and result before and after reload, the Windows execution-count delta of one, and the verifier's private KV readback. Confirm STOP restoration. If the acknowledgement is lost, look up the existing ID before considering any further submission.

The native Windows worker passed the isolated SSH test for request `abbb47ad-7863-45a1-9a41-92a2759e16b3` and job `20261106-214454-script-b5af11`. The test recorded one simulated write, independently matched its digest and returned `PUBLISHED_VERIFIED`. A second worker pass selected zero jobs. Both Linux claims closed. Production acceptance still requires enrollment of the Windows caller, verification of recovery at startup and a rollback rehearsal before the live window.

Attended refresh rollback references (before opening the window). Cloudflare lists m3mm.net on Pages project m3-companysite. The newest listed main production deployment was 4f536bfa-52a9-43b0-bfba-180d7dc67b90. Confirm the active deployment in Pages immediately before changing it, including whether a later rollback changed which version serves the domain. The refresh Worker served version cb6e001a-7a0c-4c8e-b644-0aad4a8b3c1f at 100 percent with the VPC binding and pilot credential. If rollback is needed, restore STOP first, disable submission, and restore the recorded pre-window Worker version and Pages deployment for any component changed. Verify signed-out denial, owner receipt lookup, and the reserved request's execution count without submitting again.

### November 7 production acceptance

The attended Run now checklist above is complete. The [release record](PENDING_MANUAL.md) links request `2a1a3d9e-1c84-4ea5-ad30-e6bcf5f3d981` to Windows job `20261106-221927-script-fb45bf` and exactly one publisher start. After listener shutdown, reloading Mission Control returned the same request ID and “Private snapshot published and verified” from private receipt storage. STOP was restored and the timer disabled. Use receipt lookup for this request.

Pause and Resume remain disabled in the hosted Automations view. Acceptance requires observing the hourly scheduler pause, reloading the owner page, resuming, and matching the next scheduled execution to its result. The attended manual receipt covers only Run now.

### Hourly scheduler handoff for the runner owner

The CompanySite candidate binds the private service as `HOURLY_SCHEDULER`. The fixed service URL is `https://scheduler.internal/refresh-private-m3mm-operations`. The service needs to be reachable while this job is paused. Ownership of the live schedule stays with its current scheduler until the approved handoff.

| Request | Required runner behavior |
| --- | --- |
| GET | Read the actual scheduler. Return HTTP 200 and JSON such as `{"state":"ACTIVE","revision":"7"}`. Valid states are ACTIVE and PAUSED. The opaque revision is 1–80 letters, digits, underscores or hyphens. Return an error if the scheduler cannot confirm state. |
| PUT | Accept the desired state in JSON and the observed revision in a quoted If-Match header. Compare and apply atomically. A stale revision returns 412. A successful change advances the revision, including when returning to an earlier state. Preserve cadence, prompt, notification settings and job identity. |

On release, record the preceding scheduled occurrence. Pause from the owner page and compare the reloaded state to the scheduler. Resume through that page and confirm the scheduler's next due occurrence. Match that occurrence to one Windows execution, its publication readback and its appearance in Mission Control. Reload the page and check the same result. The desktop/mobile preview uses a simulated scheduler, so this live check is outstanding.

Rollback: remove the hosted schedule binding to close web controls, then verify the desired schedule state directly with its owner. If acceptance was interrupted during Pause, restore the initial active state through that scheduler and verify its next occurrence. Preserve manual run receipts and the existing STOP gate.
Michael selected the existing runner handoff on November 7. The November 8 slot is closed. The [runner owner's return](../.claims/proposals/LaunchPad-2026-11-04-OWNER-RETURN.md) records that the direct publisher receives no stable scheduled-occurrence identifier across late starts and retries. Before reserving another cutover slot, qualify both publication paths with the same occurrence identifier and verify that a delayed retry cannot execute an occurrence already handled by the other path.

CompanySite backend qualification, November 7. The fleet Pages Function sends If-Match to HOURLY_SCHEDULER. The preview injects that binding and the route test supplies the conditional state transition. None of the CompanySite service implementations owns the Codex heartbeat or implements this binding. The production refresh Worker handles run submissions and receipts only. A transaction in a new web store could serialize web requests, but a desktop edit could still land between the store check and the desktop update. CompanySite therefore has no qualified conditional mutation for the current schedule. An alternative would require moving both schedule ownership and all mutation paths to a scheduler that supports the transaction and can be reached while paused. That would be a separate cutover. The isolated inspection made no runtime changes.
