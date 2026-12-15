# Learning Hub Regression Checklist

## Current Task 3 verification

T3-A, T3-B and T3-C are COMPLETE. T3-D and T3-E are COMPLETE and Founder accepted; T3-E is committed at 6a810f3. T3-F is COMPLETE, Founder accepted and committed at dee726f. T3-G.1 is COMPLETE — PASS WITH KNOWN LIMITATIONS; T3-G.2 and T3-G.3 are COMPLETE; Task 3 is COMPLETE — ACCEPTED WITH KNOWN LIMITATIONS, final checkpoint commit PENDING; I2 is NEXT / NOT STARTED; I2, I3 and J1 remain NOT STARTED. TS07 is accepted with known verification limitations. See IMPLEMENTATION_STATE and TEST_MATRIX. Preserve the T3-E introduction, Dashboard entry and ordinary notification behavior; TS07 evidence and limits are recorded in TEST_MATRIX. J1 must not downgrade its existing reliability requirements.


T3-F regression boundary: preserve the winner-only new-Space introduction in the existing single Learner email, conditional spaceUrl and correct destination, subject, Dashboard CTA and Meet guidance. Existing-Space confirmations retain their existing email behavior. Preserve authorized authenticated and logged-out entry, denial of unauthorized access, null-skill accessibility, email failure isolation and T3-E notification behavior. See TEST_MATRIX for 14/14 focused tests, 10/10 Founder LOCAL UAT and their verification limitations.

T3-D regression boundary: both eligible members can assign or change Primary Skill with the shared expectedVersion and existing authorization. Null-skill access remains non-blocking, archived writes remain restricted, and details editing and T3-C.4 Booking behavior remain available under their existing contracts. See TEST_MATRIX for verification.

### T3-C.4 regression boundary

Preserve open Booking eligibility and count, including the EXERCISE_REVIEW legacy endTime exception, and sort createdAt DESC / ID ASC before five-row pagination. Keep current/next selection independent and the authorized read-only dialog tied to the selected Booking. Preserve null-mode label omission, Vietnam-local scheduled intervals, and the full shared Booking array for Task and Note. Verify independent Booking Objective/DoD, authorized Topic selection and active same-Space Topic validation, draft preservation and success reset, same-Space success navigation, and ordinary Discover/Profile behavior. See TEST_MATRIX for accepted evidence and verification limitations.

## T3-B checkpoint (2026-11-24)

Focused implementation verification and the 45-case disposable PostgreSQL rehearsal are complete at the separate evidence levels in TEST_MATRIX and IMPLEMENTATION_STATE. B07 is Founder/PO manual PASS; its automated diagnostic remains deferred. The 71 focused tests do not establish full application regression; production build and full regression were NOT RUN for T3-B. Booking/GP, Calendar/Meet, cron, fulfillment, Task and artifact business logic was not changed. At the T3-B checkpoint T3-C remained NOT STARTED. Earlier checkpoints below are historical.


## Current G2 stale Task submission guard acceptance (2026-11-23)

**ACCEPTED / CLOSED.** Founder-reported manual browser QA G2-01 through G2-10 passed with 10 PASS / 0 FAIL / 0 BLOCKED. Prior evidence includes 73/73 focused unit/UI, 6/6 in-process G2/G3 route integration, 10/10 real PostgreSQL cases, and passing typecheck, targeted ESLint and diff check. See [TEST_MATRIX](TEST_MATRIX.md#lh-041-g2-founder-manual-browser-qa-2026-11-23). Keep the checks below for future regressions.

- In two sessions, open an assigned Task as the learner and draft text, an HTTPS link and a READY file. Edit its requirements as the creator. Verify the learner receives the Vietnamese conflict and that the rejected POST creates no Submission or activity.
- Block the explicit G2 refresh request, verify the conflict and draft persist, then retry. Verify the updated requirements appear, the draft and original file label remain, and the network shows no upload or POST until the learner manually submits.
- Delay refresh while switching Tasks, then return. Verify the pending result cannot change another Task or clear its conflict or draft. Verify selection, filter and page stay stable during a successful in-place refresh.
- Request a G3 revision with a changed deadline while another learner tab still has older requirements or revision identity. Verify stale submission is rejected, a manual retry updates the same Submission once, and the creator can complete the review. Check status-only START and same-value edits produce no requirements conflict. Check cancel/archive or an unavailable attachment still follows its existing eligibility rules.

## Current G5 reconciliation (2026-11-22)

G5 is ACCEPTED WITH KNOWN LIMITATIONS. Current G5 regression boundary: creator-only OPEN basic/Topic edits; Topic keep/new ACTIVE same-Space/clear, including unchanged unavailable Topic; creator-confirmed OPEN/IN_PROGRESS cancellation; archive read-only; expectedVersion/409; refresh confirmation, five-field draft synchronization, refresh failure and retained unrelated Submission drafts/filters. Founder reports G5-13 4/4 and G5C-10 9/9 manual PASS; G5-08 IN_PROGRESS cancellation is Founder manual QA PASS through the UI using database-prepared state; the START workflow was not verified. GG-LH-G5-F02: newer parent/older refresh-return code inconsistency confirmed; runtime impact NOT VERIFIED and test-only attempt BLOCKED without tests executed, P2 LOGGED / UNRESOLVED in the existing backlog. Preserve G1/G2/G3/I1 and Booking/GP boundaries. G5-D is deferred post-pilot.

## Historical G5 basic Task management checkpoint (2026-11-20)

G5 uses the existing G1 PATCH for creator OPEN edits and confirmed creator OPEN/IN_PROGRESS cancellation. Retest stale-version refresh, concurrent submission, edit draft retention, filters/selection, uploads and G2/G3 continuity, archived behavior and linked Booking/I1 boundaries in browser. No backend state rules changed; unit and integration suites passed with the documented Windows preload.
## Slice 4A/5 owner acceptance checkpoint (2026-11-18)

Slice 4A is **IMPLEMENTED — OWNER AUTOMATED VERIFICATION PASS — SEPARATE MANUAL API ACCEPTANCE NOT CONFIRMED**. Slice 5 is **ACCEPTED / CLOSED**: owner reports S5-M01–M12 12/12 manual PASS and both standard unit/integration suites PASS. The owner also reports both suites PASS for Slice 4A; separate Slice 4A manual API acceptance is not confirmed. These are owner reports, not independent Codex, browser automation or Playwright results. Codex implementation-time suite attempts stopped before discovery with tsx ENOMEM; no root-cause repair is claimed.

Retain as future regression scenarios the owner-passed Slice 5 title input, save/heading, reload, My Spaces, cancel, blank and overlength validation, duplicate title, linked Booking preservation, archived restriction, archive/restore sequence and two-tab 409. The older pending lists below are historical and remain useful for future regression; suite PASS does not prove dedicated automated coverage for all S5-01–S5-26.

Deferred: LH-TOPIC-002 / GG-LH-TD-001 conditional Topic P3; Slice 2 S05; Slice 4A pre-transaction race and Slice 4B restricted-account UI/entry, read consistency/privacy and redirects. Slice 5 F1/F3 are closed; F2 response validation and separate shell details stale-props are not reproduced, with P3 proposed. The possible pre-existing `addMember()` eligibility gap is deferred pending inspection, without proven bypass; see IMPLEMENTATION_STATE. MVP Gap Task 3, I2 and I3 remain separate and unfinished; Git commit status for this work is not verified as complete.

## Slice 5 title editing (2026-11-16)
Pending owner verification: title validation and duplicate names; linked Booking preservation; account, membership, archived and stale-version rejection; one details activity and version increment; heading, cancel, failed draft, conflict and title-save/archive/restore sequencing; Objective/DoD and Task continuity; subsequent My Spaces fetch. Runtime unit/integration execution was blocked before discovery by Windows tsx ENOMEM. Manual acceptance is pending.

## Slice 4A mutation eligibility (2026-11-14)

Verify S4A-01–S4A-15 after the Windows test-runner issue: three mutation routes deny suspended, score 29 and missing accounts with 403; score 30 remains eligible; nonmember/session denials, GET including archived/suspended/low-score reads, restore, validation, conflicts, absence of mutation/activity side effects and `addMember` remain intact. Unit/integration tests did not start because tsx returned `uv_os_get_passwd` ENOMEM; legacy regression scripts passed. The eligibility read is pre-transaction and may race a subsequent account change. Slice 4B remains deferred: S4B-01 restricted-account UI/entry, S4B-02 read consistency and privacy, S4B-03 My Spaces/layout/middleware/`/suspended` redirects.

## Slice 1–3 accepted checkpoint (2026-11-14)

The owner reports unit and integration PASS for each slice. Slice 1 is ACCEPTED WITH KNOWN LIMITATION (all owner-executed manual cases PASS); Slice 2 is ACCEPTED WITH KNOWN ISSUE (S01–S04 and S06–S10 PASS, S05 FAIL/deferred); Slice 3 is ACCEPTED (ARC-01–ARC-16 16/16 PASS). These are owner-reported manual and automation results, not Codex reruns or automated browser results. The dated pending-acceptance checklists below are historical and remain reusable regression scenarios; earlier Codex tsx ENOMEM failures remain recorded.

For future regressions retain Topic create/rename/archive, archived visibility, Task option and draft continuity; Objective/DoD edit/clear, version/conflict, cancel and archived reads; archive confirmation/cancel, failure/409, restore, shared version, open editors, history and rebooking. Under Option A, cancel/failure/409 retains the Task draft; confirmed archive discards it and restore does not recover it.

At this 2026-11-14 checkpoint, Topic parent-props P3 and S05 remained deferred, the account eligibility gap remained open for Slice 4, `findShell` was CLOSED, and Slice 5 was pending; see the current Slice 4A/5 checkpoint above. MVP Gap Task 3, I2 and I3 remain separate and unfinished.

## Space archive/restore UI (2026-11-11)
Before acceptance execute ARC-01–ARC-21: confirm/cancel and draft behavior; archive/restore and sequential versions after details edits; conflict, failed request and duplicate clicks; open details and Topic editors; archived reads, rebooking and My Spaces; and existing Topic and Task flows. Option A discards the Task draft only after confirmed archive success. Manual acceptance and focused runtime execution are pending; the Windows tsx runner failed before discovery.

## Space details UI slice (2026-11-09)
Pending acceptance: verify Objective and DoD edit, clearing, sequential saves, conflict/reload, failed-save draft retention, cancel, archived read-only controls, and Topic/Task draft continuity. The management account eligibility gap remains open.

## Topic management UI slice (2026-11-09)
Retest in browser before acceptance: create Topic and confirm it appears in the list and the already-open Create Task selector without losing title, description, acceptance criteria, due date, or other form fields; rename and confirm the new label in both places; archive and confirm archived history remains visible, the option disappears, and an already-selected archived Topic cannot be submitted. Also check blank/overlong validation, server/network error input retention, duplicate-submit prevention, keyboard/focus and 375px/mobile layout, and Task creation with no Topic. Existing nonmember/archived-Space API authorization and Task/Submission/review flows must remain unchanged. Automated tests are added but were not run due to Windows tsx startup ENOMEM; manual acceptance remains pending. The existing current-account eligibility gap in management endpoints remains a separate follow-up.

## Task 2 final reconciliation (2026-11-08)
Task 2 and G1/G4/G7 fixes are committed; owner-reported manual retests are recorded in TEST_MATRIX, including two blocked cases without a confirmed defect. G2 is expected mentor skill display. Current Codex regression, typecheck and targeted Task UI ESLint passed; standard unit and integration startup hit tsx ENOMEM before discovery. G3-A P3, G3-B P2, G6-A P3 deferred; G5 backlog and G6-B J1 candidate. Preserve existing Task, Submission, review, Booking and I1 behavior; network response-loss retry remains ambiguous.

## Historical Task 2 pre-repair reconciliation (2026-11-08)

Task 2 pre-repair regression: owner reports unit 156/156 and integration 68/68 plus route smoke PASS; 27 manual cases include five failures and three qualified/partial results, detailed in TEST_MATRIX. Retest G1-A card linkage for linked/unlinked Tasks, G1-B creator and G1-C Topic detail, G4 failed network request and retained draft/retry, G7 success-message clearing, and G6-A manual refresh once implemented. Preserve G2 Submission/resubmission, G3 private review/revision, ownership filtering across pages, selection, per-Task drafts, uploads and in-flight requests; verify archived reads/write denial and I1 evidence boundaries. G2 Booking label report remains unconfirmed and must not be treated as a fixed data-integrity defect. No browser tests or repairs were performed in this reconciliation.

## Task 2 UI checkpoint (2026-11-02)

Task 2 regression evidence: typecheck, targeted ESLint, five legacy regression scripts and production build passed. Standard Learning Hub unit/integration commands failed before discovery on the known Windows tsx host ENOMEM. A file-free tsx/cjs workaround passed 156 unit tests including G1/G2/G3/I1 and 67/68 integration tests; legacy and route smoke dynamic imports failed to resolve under that workaround. No browser QA is claimed. Preserve the existing shell whitespace when interpreting git diff --check. No backend state machine or financial code changed.

Historical checkpoint: post-I1 reconciliation (2026-10-26). I1 implementation, disposable PostgreSQL verification, STAGING migration 008, automated gap audit, and owner-reported runtime smoke are complete at distinct evidence levels. I2 is NEXT, NOT STARTED; I3 remains pending.

## Standalone Teaching Calendar A2 regression evidence (2026-10-28)

- Problem: the fixed now-minus-seven-days AvailableSlot cutoff could leave older Teaching Calendar weeks blank while Learning Calendar displayed historical Bookings. Visible-range reads now retrieve surviving mentor slots using `startTime < rangeEnd` and `endTime > rangeStart`; existing one-argument `getAllMentorSlots` callers retain their prior behavior.
- Targeted Calendar tests: 15/15 PASS for historical/future slots, linked Booking display, mentor isolation, week/day ranges, exclusive and overlapping boundaries, timezone/DST instants, out-of-order responses, explicit read errors/retry, current-range refresh after create/move/resize and dialog mutation/deletion callbacks, conflict rejection, existing noneditable Booking/past-slot rules, and Booking dialog payloads. Data access and FullCalendar are mocked; these tests do not verify browser layout or actual pointer interactions.
- Learning Hub unit 148/148 and integration 64/64 PASS; legacy route smoke and all five existing regression scripts PASS. Typecheck, targeted lint, production build, and `git diff --check` PASS, retaining the six pre-existing lint warnings and middleware deprecation warning as non-blocking. These are prior implementation results; tests/build were not rerun for this documentation update.
- OWNER-REPORTED manual SQL-fixture Calendar rendering: TC-A2 and TC-C01 through TC-C04, 5/5 PASS. Cancelled Booking display tests used STAGING SQL fixtures, not end-to-end cancellation workflow execution. Codex did not independently reproduce these manual results; other browser smoke tests have not been confirmed as completed.
- Remaining boundaries: Teaching Calendar stays AvailableSlot-based; Bookings without a surviving linked Slot do not appear as Booking events. The 07:00–22:00 display window remains unchanged. Current-range refresh, stale-response protection, and explicit load errors do not change the existing event mapping, styling, dialogs, or slot management business rules.
- This standalone Calendar bug fix is separate from Learning Hub implementation checkpoint A2. No Booking lifecycle, GivePoint, wallet, escrow, settlement, database schema, or migration change occurred. I1 implementation and I2/I3 dependencies, scope, and sequencing remain intact; I2 is NEXT, NOT STARTED, and I3 remains pending.

## I1 owner-reported localhost/STAGING HTTP smoke (2026-10-26)

- HTTP-01: unauthenticated GET redirected to `/auth/signin`; fetch followed it to HTTP 200 HTML without fulfillment JSON. Access control PASS; expected 401 JSON API contract deviation is LOW priority and awaits a client-compatibility/contract decision.
- HTTP-02: authenticated mentor GET 200 JSON and POST START 200 JSON, `IN_PROGRESS`/version 1, for Booking `8650dab9-5008-42bf-9e1a-55f31f935aff` in LearningSpace `e4f0b7cc-5122-44f0-bfe9-7bfbba2996b1`.
- HTTP-03: authenticated learner DELIVER 403 with “Booking role cannot perform this transition”; subsequent GET stayed `IN_PROGRESS`/version 1 on separate test Booking `demo_booking_req_id`. HTTP-04: authenticated nonmember GET 403 with “Active learning space membership required”.
- This is owner-reported browser evidence, not a Codex rerun or Playwright result. Network cookies and GP/ledger after manual START were not inspected. Existing automated and real disposable PostgreSQL evidence remain separate; I2 settlement concurrency and I3 cron/deadline policy are pending.

## Historical H1/LH 050 regression checkpoint (reconciled 2026-10-16)

H1 implementation COMPLETE. Migration 007 passed disposable TEST forward, legacy/default/index/enum checks, safe rollback, unsafe rollback refusal, and cleanup; STAGING forward, schema, and Prisma Notes query checks passed. No PRODUCTION migration. The initial implementation gate passed 123/123 Learning Hub unit, 58/58 integration, five legacy regressions, typecheck, targeted lint, and build. Latest H1-11 repair gate passed 9/9 focused Notes unit, 2/2 route, five legacy regressions, typecheck, targeted lint, and diff check; no newer full-suite run is claimed.

- OWNER-REPORTED manual browser H1-01 through H1-20: 20/20 PASS. H1-09 stale edit recovery, H1-11 archived/deleted-note recovery, and H1-15 network retry were retested PASS; H1-10 soft delete PASS and H1-19 Booking ownership owner-confirmed PASS. This is not independently reproduced or automated, and no browser automation was run.
- The UI calls the existing soft delete “Xóa ghi chú”; the audited row and ADR 019 policy remain. H1-UX-01 and H1-UX-02 are deferred P2 UX items, not H2 blockers. H2/LH 060 is next and NOT STARTED. Booking fulfillment, GivePoint settlement, and cron risks remain open; I1/I2/I3 and J1 remain pending.

## Historical G3 regression checkpoint (reconciled 2026-10-16)

G3 implementation is COMPLETE; real PostgreSQL concurrency VERIFIED and the limitation CLOSED for the controlled R1-R5 schedules below. Actual independent overlapping Prisma/PostgreSQL transactions were confirmed through the established Linux/disposable Supabase TEST path. Detailed run evidence remains in IMPLEMENTATION_STATE, rather than duplicated here. Historical counts and earlier unverified statements below retain their dated scope.

- R1: two simultaneous REVIEWED requests produced one committed decision and competitor 409. R2: REVIEWED versus REVISION_REQUESTED passed both controlled winner orders. R3: duplicate revision requests committed once with the winner's deadline and no duplicate audit.
- R4: stale revision identity returned 409 after actual G2 resubmission, leaving the current revision unchanged. R5: both reachable SUBMITTED and REVISION_REQUESTED boundaries passed; G2 replacement and G3 review cannot both be eligible in the same committed state.
- Database assertions confirmed matching Task/Submission/review state, exact revision/version changes, transaction atomicity, duplicate/stale rejection, and activity event-key deduplication. No partial loser state or unrelated Booking/GP/TransactionLog/Trust/public Review mutation remained. All seven test-owned fixtures were removed and cleanup verified. These seven cases are controlled evidence, not all theoretically possible schedules.
- OWNER-REPORTED MANUAL BROWSER SMOKE: 13/13 PASS — not independently reproduced or automated. G3-M01 through G3-M13 are accepted as reported; M08 checks that the assignee has no review input/actions, while authorized feedback reads and revision-requested resubmission remain available. No separate review page/URL is required; backend authorization has separate automated evidence. No Playwright/E2E run is claimed.
- Evidence types remain separate: historical implementation unit 118/118, integration 56/56, five legacy regressions and typecheck/lint/build/diff gates; focused mock 18/18 rerun; real PostgreSQL seven controlled cases; owner-reported manual 13/13. None was rerun for this documentation task. REVIEWED completes only the task; Booking fulfillment, GP settlement, notification, and cron changes remain outside G3. I1/I2/I3 and J1 remain pending. At this historical G3 checkpoint, H1 was the next safe task (D1 complete), had NOT STARTED, and was not authorized by that task.

## Historical G3 private review boundary (2026-10-15)

G3 changes only task/submission/private-review state and independent task deadline inside a Serializable transaction, with content-free revision audit. G2 current-row/revisionCount and D0e FILE-reference protection remain unchanged. No public Review, Trust, wallet, TransactionLog, notification, Booking/fulfillment, Calendar/Meet, or cron writes are introduced. G3 service/route tests forbid public/financial/notification delegate calls and assert linked Booking fields stay unchanged. The G3-to-G2 revision loop, stale/duplicate/conditional claims, cancellation/dispute guards, active membership/private visibility, and escaped feedback pass. All five offline legacy scripts passed; current complete unit/integration results are 118/118 and 56/56 plus route smoke. Real database G3 races and browser smoke remain unverified; mocked concurrency is not exhaustive schedule evidence. Build/lint/typecheck results are recorded in IMPLEMENTATION_STATE.

## Historical D0e FILE deletion boundary (reconciled 2026-10-14)

F1 FILE delete rejects a current Submission reference in a Serializable transaction and maps serialization conflict to 409. Uploader-only deletion, archived-space write denial, already-deleted idempotence, postcommit provider removal, and provider-failure cleanup retry remain. All three resource purposes are protected; a replaced historical attachment is released. G2 attachment eligibility and transaction, F2 LINK deletion/UI, upload/finalize/download, orphan cleanup, schema, G3, Booking, GP, and settlement remain unchanged. A legacy FILE already marked DELETED is not restored, and a current Submission already referencing an unavailable/deleted legacy FILE remains unavailable. Focused F1 22/22, Learning Hub unit 105/105, integration 53/53, and four controlled real PostgreSQL scenarios passed; those scenarios do not represent every theoretical schedule. The backend independent audit was `PASS WITH FINDINGS` with LOW-only documentation findings and did not rerun the database suite. D0e-UI-001 corrects the known current-Submission conflict presentation; D0e-UI-002 hides and guards FILE deletion in ARCHIVED spaces. Focused UI 19/19, relevant F1/F2 integration 28/28, typecheck, targeted ESLint, and diff check passed. The owner reports M01-M05 PASS. No independent UI re-audit or production build ran. D0e is uncommitted; G3 remains NOT STARTED.

## Historical D0d-F1 boundary and owner smoke (2026-10-13)

D0d-F1 repaired two client-state races by keeping per-task upload/submit lifecycle in the mounted parent. F1/G1/G2 server contracts, resource deletion, Booking, GP, settlement, and cron behavior did not change. The focused 14/14, Learning Hub unit 105/105, relevant integration 24/24, typecheck, targeted ESLint, and diff check passed; F1 did not rerun the production build, while UX2's earlier build PASS remains recorded. The owner reports all D0d browser smoke PASS: sections, selection/pagination, drafts, direct F1/G2, materials separation, picker, mobile, archived reads, G2 blocked-request failure/retry, and private file download. The owner also reports P1-01 upload success after navigation and failure/retry recovery, and P1-02 pending G2 editing lock, task navigation, failure recovery, and retry PASS. These are owner-reported browser results, not independently reproduced automated results. D0e and G3 remain unstarted.

## D0d-UX2 content and file-control boundary (completed 2026-10-10)

The task list/detail presentation now renders G1 title, description, acceptance criteria, optional dueAt, and status through tested view components. The styled file label retains the native file input and existing F1 upload path. G1/G2 server contracts, task order, eight-row pagination, per-task draft retention, current Submission, archive reads, and deletion semantics remain unchanged. Focused render/UI, full Learning Hub unit, relevant integration, typecheck, targeted lint, build, and diff check passed. UX1 owner visual acceptance was rejected; UX2 browser review remains pending. No private/live task records were inspected, and D0e/G3 remain unstarted.

## D0d-UX1 task UX boundary (completed 2026-10-09)

The master/detail layout, mobile list/detail switch, eight-row local pagination, Vietnamese labels, and submission-form feedback are client-only changes. G1 task ordering/data and G2 authorization, state, validation, concurrency, and current-Submission semantics are unchanged. Direct upload still uses the established F1 lifecycle and the finalized READY ID; removing it from an unsent draft performs no resource deletion. Focused UI, complete Learning Hub unit, relevant resource/storage integration, typecheck, targeted ESLint, diff check, and production build passed. Owner manual smoke is pending; D0e and G3 were not started.

## D0d UI and submission boundary (completed 2026-10-09)

The page and Tài liệu refreshes use D0c materials scope; F2 omitted-view compatibility remains unchanged. Material and direct-submission F1 initiation send their explicit supported purposes. Task selection and per-task in-memory drafts affect only client UI; G1/G2 authorization, states, same-space READY FILE eligibility, transaction/idempotency, and F1 lifecycle remain unchanged. The optional picker and current attachment display read D0c READY files independently of materials. Focused UI tests, complete Learning Hub unit suite, relevant resource/storage integration, typecheck, targeted ESLint, diff check, and production build passed. Manual smoke is owner-pending; offline legacy regression scripts were not rerun because shared domain logic did not change. D0e and G3 were not started.

## D0c scoped resource read boundary (completed 2026-10-09)

The F2 collection GET now passes optional `view` to the member-authorized service. Omission preserves all-purpose resource status/order/shape and the existing LearningSpace page caller. Materials and ready-files filters run in the Prisma resource query; quota remains the independent full-space FILE aggregate. Invalid views return 400, and the response still omits purpose, storage keys, and signed URLs. The current client-side topic grouping and five-row group pagination, F2 link write, F1 lifecycle, G2 eligibility, and archived-space read authorization did not change. Focused F2/D0c tests, relevant F1 storage integration, route smoke, typecheck, targeted ESLint, and diff check passed. Full lint, production build, and offline legacy regressions were not rerun for this bounded read change.

## D0b F1 assignment boundary (completed 2026-10-08)

D0b changes only the F1 initiation request type, purpose validation/reservation write, focused storage tests, and repository memory. Server-session/member authorization still precedes validation/provider behavior; the advisory lock, quota aggregate, row reservation, provider signing, finalize, READY/quarantine, cleanup, download, and soft-delete paths retain their prior ordering and behavior. G2 attachment eligibility has no purpose predicate. The focused storage, complete Learning Hub integration, complete Learning Hub unit, typecheck, targeted ESLint, and `git diff --check` passed. Legacy behavior preservation was established through the bounded source diff and relevant Learning Hub tests; the five offline legacy regression scripts were not rerun during D0b. No schema, migration, shared database, real provider, F2 scoped read, UI redesign, deletion protection, G3, Booking, GP, settlement, notification, or cron change was made. At the 2026-10-08 D0b checkpoint, D0c was the next task.

## D0a schema-only boundary (completed 2026-10-07)

The D0a diff changes only the LearningResource schema foundation, migration 006/rollback, focused verifier/tests, and repository memory. Prisma diff parity, validation, typecheck, 21 focused D0a tests after the verifier repair, targeted ESLint, and diff checks passed. The disposable TEST rehearsal passed clean and representative-legacy forward migration, old-writer defaults, explicit classifications, invalid-enum rejection, relationship preservation, classified-row rollback refusal, safe rollback, injected-failure atomicity, and temporary-schema cleanup. D0a was schema-only and did not change F1/F2/G1/G2 or any legacy runtime path, so their historical regression evidence remains valid. D0b may proceed separately as the next task.

## Use

Run the rows affected by a task, then the full applicable gate before a block checkpoint. Preserve legacy behavior for rows without Learning Hub fields. Do not weaken, delete, skip, or snapshot-update an assertion merely to obtain a pass.

| Legacy flow | Invariant to preserve | Sensitive tasks | Minimum evidence |
| --- | --- | --- | --- |
| Authentication | Google/credentials login, session user ID, suspension policy | A1, A2 | Auth tests and protected-route smoke |
| Discover/matching | Semantic search and profile discovery | C2, D1 | Build and targeted UI regression |
| Mentor profile | Public data and Booking CTA | D1, K2 | Profile render/access regression |
| AvailableSlot | A slot cannot be double-booked | E1, I1 | Concurrent Booking test |
| Booking lifecycle | Existing PENDING/CONFIRMED/COMPLETED/CANCELLED/MISSED/DISPUTED meanings | E1, I1, I3 | Transition matrix and legacy fixture |
| Google Calendar | Event creation/update/cancel stays compatible | E1, I3 | Mock provider integration |
| Google Meet | Link creation remains; meeting end is not universal fulfillment | E1, I1 | LIVE and HYBRID tests |
| Cancellation | Refund, compensation, Trust, slot release, receipt | I1, I2, I3 | Cancellation regression script |
| No-show/dispute | Evidence, funds freeze, penalties, admin resolution | I1, I2, I3 | PA-02 and dispute cases |
| Wallet/ledger | Balance equals immutable TransactionLog; no double credit | I2, I3, K2 | Concurrent settlement and reconciliation |
| Public Review | Private SubmissionReview never changes public Review | G3, K2 | Visibility/count regression |
| Trust Score | Private task feedback has no direct Trust effect | G3, K2 | TrustHistory assertion |
| Chat | Authorized participants can list/read/send/realtime | A1, A2, H2 | Route auth and Pusher tests |
| Notifications | Legacy read state, dedupe, and deep links | A2, J1 | Notification regression |
| Admin | Role guard and support access remain narrow/audited | A1, I2, M1 | Admin authorization tests |
| AI quiz/roadmap | Independent of Learning Hub | D1, L1 | Existing offline tests and build |
| Dashboard/history | Legacy Bookings without space still render | B1, K1 | Representative legacy fixture |
| Cron jobs | Secret, batch, retry, deterministic time, idempotency | A2, I3 | Clock and concurrent-cron tests |
| VNPay/top-up/cash-out | Signature, state, balance, refund behavior | I2, N1 | Payment mock and withdrawal script |

## Task F1 storage regression evidence

- F1 changed only new storage routes/services, the private bucket template, package dependencies, and the new cleanup schedule. It did not edit Booking, AvailableSlot, Calendar/Meet, cancellation/no-show/dispute, GP/ledger, public Review/Trust, chat, notification, dashboard/history, or existing cron logic. Old Booking and resource rows remain valid because there is no migration or backfill.
- `npm run test:regression` passed all five offline scripts. The 41-unit and 35-integration Learning Hub suites passed with mocked provider calls, including archived member access, nonmember/unauthenticated denial, deleted resource denial, and cleanup retry. Production build passed with 35 pages and the existing middleware warning.
- Later lint reconciliation classified the historical 151 errors/34 warnings as 77/32 unrelated legacy debt plus 74/2 B2/C1 Learning Hub debt; F1 had zero findings. The isolated B2/C1 lint repair completed before F2. This does not change the recorded F1 regression evidence or its pending production S3 configuration gate.

## Current executable regressions

- `node scripts/test-cancellation-preview.cjs`
- `node scripts/test-pa02-deadlines.cjs`
- `node scripts/test-quiz-publication.cjs`
- `node scripts/test-skill-approval.cjs`
- `node scripts/test-withdrawal-rejection.cjs`

All five passed during Task 00. They are not a Learning Hub suite and do not replace future integration/database coverage.

## Per-task checklist

- Read the master spec, decisions, current state, and relevant test/risk rows.
- Capture `git status --short --untracked-files=all`; list and preserve unrelated/user-owned changes.
- Identify affected legacy rows above before editing.
- For server code, prove identity comes from `auth()` and object authorization is applied.
- For schema work, use clean and representative legacy databases and document rollback before applying shared state.
- For Booking/settlement work, enumerate transitions, cancellation/no-show/dispute interactions, concurrency, and ledger invariants.
- For providers, use mocks; verify signatures/authorization; keep provider failure outside committed domain invariants.
- For UI, cover empty/loading/error/mobile/keyboard/focus/long Vietnamese states.
- Run targeted tests first, then the required T0-T5 gate.
- Record exact command, exit code, and failure classification.
- Review diff for out-of-scope refactors, secrets, identity fields, private payloads, and migration hazards.
- Update state, context, test matrix, changelog, and any changed ADR/risk.

## Failure classification

1. Reproduce with exact command and fixture.
2. Determine whether it existed in Task 00 baseline.
3. A task-introduced required failure blocks PASS and must be fixed in scope or reported BLOCKED.
4. A pre-existing failure remains visible; do not hide it with skip, weaker assertion, or config exclusion.
5. Re-run targeted coverage after a fix; run the full gate when targeted coverage passes.
6. Security, settlement, and migration blockers cannot be waived as ordinary known limitations for tasks that own those gates.

## Task 00 dirty-state guard

The following pre-existing entries are user-owned: two deleted tracked DOCX files under `docs/` and two untracked reference DOCX files under `docs/learning-hub/`, exactly as recorded in `IMPLEMENTATION_STATE.md`. Task 00 may add only the ten requested Markdown files. No application/schema/migration file should appear in its diff.

## Task 01 harness commands

- `npm run test:learning-hub`
- `npm run test:learning-hub:integration`
- `npm run test:regression`

The baseline smoke command is `npm run test:learning-hub:integration`. It imports the legacy conversations, messages, Pusher auth, and cron route modules without starting a server, touching Prisma, or calling external providers. The separate B1 migration command requires `DISPOSABLE_TEST_DATABASE_URL`; neither command prints environment values or secrets.

## Task A1 regression evidence

- Authentication: server-session 401 and database-backed admin USER/suspended/ADMIN cases pass.
- Chat: spoofed list query, nonparticipant open/read-state, session sender/viewer, legitimate participant list/read/send, and Booking-to-chat association pass.
- Booking lifecycle: actor-like Booking/review parameters are replaced by session identity; cancellation and PA-02 scripts pass unchanged.
- Notifications: reads/read-state use session identity; provider-independent internal writes remain best effort; PA-02 passes.
- Admin: action-level guards cover user/report/skill/withdrawal boundaries; skill and withdrawal authorization regressions pass.
- Full legacy regression command passes all five scripts. No database or external provider was used.

## Task A2 regression evidence

- Authentication: unauthenticated Pusher authorization fails with 401; public/unknown channels and guessed IDs are not signed.
- Chat: authorized participants receive a signed private channel and the existing message payload is emitted on `private-conversation-*`.
- Notifications: booking-cancellation realtime retains its event/payload behavior on participant-owned `private-user-*` channels and contains no note, filename, task, resource, or secret field.
- Cron jobs: missing/invalid production credentials stop before database access; a valid secret preserves the current response; the explicit local header is ineffective in production.
- Settlement/business rules: PA-02 selection, 72-hour cutoff, conditional claim, GivePoint credit, ledger write, and post-commit notifications are unchanged and pass.
- Full legacy regression command passes all five scripts. No database or external provider was used.

## Task B1 regression evidence

- Starting worktree was clean. Only B1 schema, migration/rollback, fixtures/verifier, tests, package command, smoke wording, and repository memory files changed.
- Clean path: migration 004 applied to an empty pre-B1 PostgreSQL schema; all ten tables and eight Booking columns were present.
- Legacy path: representative PENDING, CONFIRMED, COMPLETED, CANCELLED, MISSED, and DISPUTED Bookings migrated without row loss or reinterpretation; legacy select/filter queries returned the original notes, meeting links, participants, times, and status order.
- New Booking fields remained null for every legacy row. No migration backfill ran.
- The same pair and primary Skill inserted into two distinct spaces. Membership carried no permanent role and the database imposed no two-active-member cap.
- Archived space/topic rows remained readable, and a free-form topic with no canonical mapping did not create a Skill.
- Rollback removed only B1 objects and retained the original BookingStatus labels; the production rollback note requires export before any rollback after Learning Hub writes.
- Prisma generation/validation, typecheck, Learning Hub tests, all five legacy regressions, and production build passed. Existing auto-complete/settlement, Review/Trust, providers, and UI were untouched.

## Task B2 regression evidence

- LearningSpace routes/services do not alter existing Booking status, cancellation, no-show, ledger, review, chat, notification, provider, dashboard, or cron flows. Old Bookings with null Learning Hub fields remain unchanged; the full five-script legacy regression suite passed.

## Task C1 regression evidence

- Authentication: invite create, accept, and revoke derive actor identity exclusively from the server session. Public preview is bearer-token scoped and exposes no token hash or raw token.
- Pair safety: valid acceptance, expiry, revocation, self acceptance, cross-user replay, same-user replay, concurrent same-user acceptance, third-member reuse, active-space reuse, and same-pair new-space choice have executable coverage.
- Login continuation: the raw token is encrypted in a ten-minute HttpOnly/SameSite=Lax cookie and is consumed/cleared after authenticated acceptance; it is absent from the preview response and cookie plaintext.
- Legacy flows: no Booking, Discover, matching, social graph, notification, email, provider, schema, or migration code changed. All five offline legacy regression scripts passed.

## Historical Task E1 regression evidence

- AvailableSlot concurrency retains the row-level `FOR UPDATE` lock, post-lock `isBooked` check, one Booking create, and slot update in the existing transaction.
- LearningSpace linkage is optional and null-compatible. Linked creation takes the LearningSpace advisory lock and verifies the session actor plus selected mentor are the two active members before deducting the unchanged one GP.
- Calendar/Meet acceptance remains on `createGoogleMeetForMentor` and persists CONFIRMED plus `meetingUrl`; LIVE/HYBRID contracts require Meet evidence while EXERCISE_REVIEW completion ignores `endTime`.
- Existing cancellation, no-show, DISPUTED, wallet/ledger, and cron code remains reachable and unchanged. Source assertions confirm no `learningMode`-dependent amount or GivePoint branch and no mode-specific cron edit.
- Typecheck, 37 unit tests, 23 integration tests, all five offline legacy regressions, targeted lint, and production build passed.

## E1 narrow AvailableSlot repair evidence

- LearningSpace LIVE/HYBRID expose only future unbooked mentor slots, have no manual-time fallback, and submit the selected slot plus authorized LearningSpace selection through `bookAvailableSlot`.
- `createBooking` rejects linked LIVE/HYBRID before review-gate work, transaction entry, GP debit, Booking/TransactionLog creation, notification, or email; EXERCISE_REVIEW and unlinked legacy creation remain on their prior path.
- The existing row lock, post-lock `isBooked` rejection, locked mentor/start/end authority, one Booking create, one GP debit, `slotId`, and slot update remain intact. Failed slot requests refresh availability.
- The mentor-profile slot component, Calendar/Meet acceptance, cancellation/decline slot handling, no-show/dispute, GP/ledger, cron, chat, dashboard, and history code were unchanged.
- PASS: typecheck; 41 unit tests; route smoke plus 25 integration tests; all five offline legacy regressions; targeted ESLint; and the 34-page production build. The standard `tsx` host limitation reproduced before discovery; suites passed with the documented temporary preload, which was removed.
## I1 checkpoint (2026-10-21)

The Booking transition inventory is `I1_TRANSITION_AUDIT.md`. Legacy null-mode creation, scheduling, cancellation receipt/Trust/slot policy, no-show, dispute, public Review, GP/ledger, and PA-02 deadline notification regressions passed. Linked modes are excluded from the existing manual completion and auto-complete payout entries; the cron otherwise retains its legacy 72-hour logic. Focused fulfillment tests cover mode evidence, null rows, terminal freeze, retries, and conditional claims. I2/I3 must test real database payout races, reconciliation, and new deadline behavior before deployment.

## MVP Gap Repair Task 1 — initial implementation checkpoint (2026-11-01)

The existing invite, shell, archived member and legacy regression suites passed; no Booking, provider, wallet, or lifecycle code was changed. Dashboard adds two local links, and the shell retains its dashboard link while adding My Spaces. Browser interaction and real-database listing tests were not run.

Task 1 follow-up (2026-11-01): focused disposable TEST PostgreSQL listing test passed 9/9 cases (10/10 TAP), including active/archived membership, nonmember/LEFT/REMOVED exclusion, response minimization and session-bound handler behavior. Fixture cleanup asserted zero run-owned rows. No production source changed, so prior invite, shell, POST and five legacy regression results remain the applicable regression evidence. Browser interaction remains untested.

### Task 1 reusable pre-launch manual regression (2026-11-01)

The statements above describe the earlier implementation and PostgreSQL checkpoints. The owner subsequently reports **16/16 manual PASS**, not independently reproduced by Codex or automated with Playwright. Retain these cases for pre-launch regression:

- T1-M01 Learning Hub entry; M02 Bring Your Pair invitation creation; M03 invitation acceptance and Space creation; M04 inviter finds Space; M05 recipient finds Space; M06 nonmember isolation; M07 active/archived Space; M08 Back/Forward navigation; M09 empty state; M10 responsive layout at 375px, 768px and desktop; M11 keyboard navigation; M12 API failure and Retry. Each is owner-reported PASS. M12 used Chrome DevTools Network Request Blocking, not a full-page offline reload.
- T1-M13 suspended user retaining an existing session: HTTP 403; M14 Trust Score 29: HTTP 403; M15 Trust Score 30: HTTP 200; M16 eligible account: HTTP 200 and normal My Spaces behavior. Each is owner-reported PASS.

Initial automated evidence remains 151/151 unit, 66/66 integration and five legacy regression scripts PASS; the later authorization repair has 7/7 focused mocked tests PASS. The real PostgreSQL listing test passed 9/9 before the authorization repair, and its updated account-read dependency was not rerun against PostgreSQL.
