# Learning Hub Test Matrix

## T3-G.1 final acceptance evidence

Founder canonical PowerShell runs: unit 221/221 PASS and integration 75/75 PASS, zero failed/skipped/cancelled, with route import smoke PASS including conversations, messages, Pusher auth, LearningInvite and cron routes. These owner-reported logs supersede incomplete Codex regression outcomes, not the Codex host limitation. Original Codex canonical unit runner failed before discovery with uv_os_get_passwd ENOMEM; in-process tsx/cjs yielded unit 220 PASS / 1 dynamic LearningTaskCreate import failure and integration 74 PASS / 1 conversations route import failure; smoke was blocked by the same resolver. These are execution/import failures, not confirmed product defects. Typecheck and targeted selected T3-C/E/F ESLint passed; diff check passed. Production build NOT RUN; no new real PostgreSQL, migration, live provider or automated browser verification. After separate G-F03 harness repair, cancellation preview and all five canonical legacy scripts passed: cancellation preview, PA-02 deadlines, quiz publication, skill approval and withdrawal rejection. Runs are separate, not combined test counts; not all checks were rerun after repair.

| ID | Requirement | Supporting evidence | Remaining limitation | Verdict |
| --- | --- | --- | --- | --- |
| AC-01 | PENDING creates no Space | T3-C.1 focused tests | No new real DB | PASS WITH KNOWN LIMITATION |
| AC-02 | Eligible confirmation creates one fresh Space | T3-C.2 PostgreSQL | Broader races deferred | PASS WITH KNOWN LIMITATION |
| AC-03 | Exact participant pair | T3-C.2 PostgreSQL | No new real DB | PASS |
| AC-04 | Correct Booking linkage | T3-C.2 PostgreSQL | No new real DB | PASS |
| AC-05 | Repeat creates no duplicate | T3-C.2 sequential and competing claims | Broader lifecycle races deferred | PASS WITH KNOWN LIMITATION |
| AC-06 | Existing Space retained | T3-C.2 | No new real DB | PASS |
| AC-07 | Decline/cancel before confirmation creates no Space | T3-C focused and cancellation regression | Not exhaustive live/concurrent evidence | PASS WITH KNOWN LIMITATION |
| AC-08 | Later cancellation preserves Space | Founder TS06 and legacy regression | Not exhaustive live/concurrent evidence | PASS WITH KNOWN LIMITATION |
| AC-09 | Null Primary Skill allowed | T3-B rehearsal and T3-D UAT | Deployment prerequisites remain | PASS |
| AC-10 | Both eligible members update Space | Founder T3-D UAT 17/17 | Catalog-query and fallback-label findings | PASS WITH KNOWN LIMITATION |
| AC-11 | Confirmation notification links correct Space | Founder T3-E UAT | Best-effort delivery limits | PASS WITH KNOWN LIMITATION |
| AC-12 | Notification opens introduction | Founder T3-E UAT | No new browser run | PASS |
| AC-13 | Popup CTA opens Space | Founder T3-E UAT | No new browser run | PASS |
| AC-14 | Dashboard authorized linked-Space entry | Founder T3-E UAT and mocked authorization | No new live authenticated DB test | PASS WITH KNOWN LIMITATION |
| AC-15 | Confirmation email integrated | Founder LOCAL 10/10; AC-15 PASS LOCAL | Deployed origin and unrestricted delivery unverified | PASS WITH KNOWN LIMITATION |
| AC-16 | Nonmember access denied | Founder T3-E/F UAT | No new live test | PASS |
| AC-17 | Existing Booking and Space compatibility | Historical evidence; Founder 221/221 unit, 75/75 integration and smoke; 5/5 legacy scripts | No full live regression or production build | PASS WITH KNOWN LIMITATION |
| AC-18 | GP, settlement and Calendar/Meet unchanged within scope | Historical verification and approved scope | No new live financial/provider verification; release gates remain | PASS WITH KNOWN LIMITATION |
| AC-19 | A11 not automatically implemented | Scope evidence | No exhaustive independent source re-audit | PASS WITH KNOWN LIMITATION |
| AC-20 | Evidence and documentation before Playbook | T3-G.2 reconciliation and T3-G.3 consolidated handoff | Deployment prerequisites and known limitations remain | PASS |

| ID | Audit-only requirement | Evidence | Limitation | Verdict |
| --- | --- | --- | --- | --- |
| AC-A13-01 | Cancellation popup feasibility | Recovered original T3-A audit | Feasibility only | PASS |
| AC-A13-02 | Origin and unused-Space feasibility | Recovered original T3-A audit | No eligibility implementation | PASS |
| AC-A13-03 | Per-user decision persistence options | Recovered original T3-A audit | No preference model implemented | PASS |
| AC-A13-04 | Cancellation/refund/My Spaces impact | Recovered original T3-A audit | Future changes require approval | PASS |
| AC-A13-05 | Effort, blast radius, schema/API and recommendation | Recovered original audit: CONDITIONAL GO, HIGH | Not implementation approval | PASS |
| AC-A13-06 | Cancellation does not automatically hide | Current scope review and existing cancellation/regression evidence | Not new live or exhaustive independent verification | PASS within verified scope |
| AC-A13-07 | No unapproved popup or hiding | Current scope review and existing regression evidence | Not new live or exhaustive independent verification | PASS within verified scope |

A13: 7/7 accepted within audit-only scope and these evidence limitations; not implemented or production-ready.

## T3-F verification and Founder LOCAL acceptance

AC-15: PASS — implemented and Founder accepted in LOCAL; deployed-origin configuration and unrestricted production-recipient delivery remain unverified. T3-F.2 reported 14/14 focused automated tests across three files: one new template-rendering test plus existing confirmation and T3-E tests. npm run typecheck, targeted ESLint and git diff --check passed. Windows startup hit uv_os_get_passwd ENOMEM before discovery; the existing in-process tsx/cjs workaround passed, with no permanent host fix claimed. The first new rendering test failed with synchronous rendering of a suspending component; the existing asynchronous React Email renderer passed. Template rendering with/without the link was automated; action URL construction and failure boundary were supported by source inspection, not a new end-to-end action test. Existing winner-only evidence was reused. Codex did not access a database or send email during implementation.

FOUNDER-REPORTED LOCAL REAL EMAIL AND BROWSER UAT: 10 PASS, 0 FAIL, 0 BLOCKED, 0 NOT RUN, 0 N/A. Codex did not independently reproduce it; no automated browser, STAGING or PRODUCTION acceptance is claimed.

| Case | Founder-reported result |
| --- | --- |
| F-UAT-01 | PASS — ordinary confirmation, Space creation and Learner email receipt. |
| F-UAT-02 | PASS — subject, session information, Dashboard CTA and Meet guidance. |
| F-UAT-03 | PASS — introduction and Space CTA in delivered email. |
| F-UAT-04 | PASS — LOCAL origin and correct created Space ID. |
| F-UAT-05 | PASS — authenticated authorized entry. |
| F-UAT-06 | PASS — logged-out sign-in and return to correct Space. |
| F-UAT-07 | PASS — unrelated authenticated account denied. |
| F-UAT-08 | PASS — null-skill Space access. |
| F-UAT-09 | PASS — existing-Space confirmation retains prior email without new-Space introduction; separate existing-Space CTA enhancement owner-deferred. |
| F-UAT-10 | PASS — T3-E introductions and recipients remain compatible. |

## T3-E verification and Founder acceptance

Reported implementation checks: 39 focused tests PASS across five files; full-project typecheck PASS; targeted ESLint on nine changed files PASS; git diff --check PASS. The normal tsx --test invocation failed before discovery with uv_os_get_passwd ENOMEM; the existing in-process tsx/cjs bootstrap passed. Evidence includes unit tests, mock service/query tests and static/source assertions; these do not constitute automated browser verification.

Founder-reported manual browser acceptance: 18 PASS, 0 FAIL, 0 BLOCKED, 0 NOT RUN, 0 N/A. E-UAT-01 ordinary confirmation, 02 Learner count, 03 Mentor count, 04 periodic refresh, 05 persisted retrieval, 06 Learner popup, 07 Mentor popup, 08 dismissal, 09 CTA destination, 10 null-skill access, 11 Mentor Dashboard CTA, 12 Learner Dashboard CTA, 13 historical unlinked Booking, 14 existing-Space confirmation, 15 legacy navigation, 16 unauthorized Space access, 17 Booking detail regression and 18 repeated confirmation all PASS. E-UAT-18 was initially BLOCKED; supplementary Founder verification established that the repeat was correctly rejected and no duplicate Space or extra introduction for either participant was observed.

TS07 is ACCEPTED WITH KNOWN VERIFICATION LIMITATIONS: T3-C.2 real PostgreSQL covered sequential repeat and competing claims with one winning Space; T3-E focused tests cover winner-only invocation, both recipient attempts, no redundant Learner notification and no additional introduction for repeated, losing or failed confirmation. The Founder observed the repeat rejected with no duplicate Space or additional participant introductions. Direct persisted Notification row counts and real-DB concurrent notification delivery were not independently inspected; general retry/delivery deduplication was not implemented or verified. No exactly-once delivery claim is made. Original T3-C.3 results below remain historical.

T3-C.4b focused non-database verification passed 24 tests across four files. Subsequent T3-C.4f.2 passed 17 focused tests, typecheck, targeted ESLint and diff check; Windows tsx failed before discovery with uv_os_get_passwd ENOMEM and the in-process workaround passed. Form checks were static and snapshots used service fixtures. No automated browser execution is claimed.

T3-C.4d.2 reported 26 focused tests PASS, typecheck, targeted ESLint and diff check PASS. T3-C.4d.3 reported 13 focused tests PASS, typecheck, targeted ESLint and diff check PASS. These overlapping runs are separate; static tests do not establish interactive browser behavior.

## T3-D verification and Founder acceptance

Six focused files passed 38 tests; a later shell rerun passed 7/7. These are overlapping runs. Typecheck, targeted ESLint and diff check passed. No real PostgreSQL or automated browser testing was performed. Founder manual D-UAT-01–17 passed: 17 PASS, 0 FAIL, 0 BLOCKED, 0 NOT RUN and 0 N/A. This resolves the earlier manual-verification limitations for T3-D. See IMPLEMENTATION_STATE for scope and the open non-blocking fallback-label finding.

## Subsequent T3-C.4 owner acceptance

T3-C.4e reported 28 PASS, 1 FAIL, 1 BLOCKED and 2 NOT RUN. C4-20 is owner-deferred network failure handling. C4-16 lacked an eligible past-endTime PENDING/CONFIRMED EXERCISE_REVIEW fixture; its COMPLETED fixture was correctly excluded. F02-03 cross-midnight and F02-04 cross-year remain manual NOT RUN with reported automated coverage. TS03 subsequently passed by owner report; TS07 was outstanding at that checkpoint; subsequent T3-E acceptance is recorded above.

T3-C.4f.2 owner retest reported BF-01–BF-13 and BF-15–BF-16 PASS, BF-14 N/A because unsuccessful server response preservation was not exercised manually. Total 15 PASS, 0 FAIL, 0 BLOCKED, 0 NOT RUN and 1 N/A. Earlier BF-03 FAIL and BF-06/BF-07 BLOCKED are superseded; the earlier missing Topic selector cause remains unverified. See IMPLEMENTATION_STATE for scope and evidence.

## T3-C verification and owner manual checkpoint (2026-11-28)

T3-C.1 focused non-database tests passed 47/47. T3-C.2 exercised the actual commitBookingConfirmation operation on disposable PostgreSQL: R01 ordinary confirmation, R02 distinct same-pair Space, R03 linked explicit-mode snapshot preservation, R04 repeat, R05 historical unlinked, R06 cancelled, R07 Booking/GP/ledger preservation, R08 real eventKey unique-failure rollback, and R09 two independent contending confirmations all PASS. R08 rolled back status, URL, Space, members, attachment and activities. R09 had one winner, one Space, two active members and two activities. Eleven cleanup residue counts were zero and migration 009 catalog matched preflight. Runner: tests/learning-hub/postgres/learning-booking-confirmation.test.ts. Real cancelBooking, live providers, settlement and cross-operation races were not exercised by that runner.

Founder/PO manual T3-C.3 reports TS01 Discover to Space PASS, TS02 same Mentor outside Space PASS, TS03 rebook within Space BLOCKED, TS04 decline PASS, TS05 pending cancellation PASS, TS06 cancellation after confirmation PASS, TS07 repeated confirmation BLOCKED, TS08 unauthorized access PASS, TS09 null-skill workflows PASS, TS10 Bring Your Pair PASS, TS11 historical data PASS and TS12 Booking/GP/Calendar PASS. Total 10 PASS, 0 FAIL, 2 BLOCKED, 0 NOT RUN. TS03 found the Booking in the Task dropdown but mode, Booking objective and DoD could not be inspected; That was the original checkpoint; TS03 subsequently passed by owner report. TS07 duplicate Space prevention passed R04/R09, while notification duplication remained manually unverified at that checkpoint. Subsequent T3-E acceptance and its limitations are recorded above.

The owner-approved typecheck repair subsequently passed npm run typecheck and an independent Founder/PO rerun, with zero errors and diff check PASS. Migration rehearsal was not rerun; the B07 diagnostic remains deferred. Historical T3-B evidence below retains its original checkpoint.


## T3-B verification checkpoint (2026-11-24)

T3-B.1 passed Prisma validate/generate 5.22.0, typecheck, static SQL and historical migration checks, diff check and 71 focused tests (55 unit, 16 non-database integration across 11 files). Initial Windows tsx startup hit uv_os_get_passwd ENOMEM before discovery; in-process bootstrap passed without establishing a permanent host fix. Build and full application regression NOT RUN.

T3-B.2/R1 passed 45 distinct PostgreSQL cases: 44 automated across initial and continuation runs, and B07 Founder/PO manual SQL PASS. A01–A12, B01–B06, B08–B09, P01–P04, C01–C02, D01–D08, E01–E05 and F01–F05 are automated. B07 returned 23502 for NULL invite skill and left zero test records; the synthetic inviter verifies NOT NULL only. The original automated diagnostic remains unresolved/deferred and its assertion remains intact. R1's T3_B2_RESUME_POST_009=1 skips B07. Seven subsequent diff findings were closed with no confirmed regression. See IMPLEMENTATION_STATE for full evidence. At the T3-B checkpoint T3-C was NOT STARTED.


## LH 041 G2 Founder manual browser QA (2026-11-23)

**ACCEPTED / CLOSED.** Founder reported **G2-01 through G2-10: 10 PASS / 0 FAIL / 0 BLOCKED** in manual browser QA. These results are attributed to the Founder. The November 22 automated evidence is recorded separately below.

| Case | Expected behavior | Founder-reported outcome |
| --- | --- | --- |
| G2-01 | Reject submission after the Task title changes. | PASS. The stale submission was rejected. |
| G2-02 | Retain text, HTTPS link and READY attachment after a requirements conflict. | PASS. Draft and attachment were retained. |
| G2-03 | Refresh requirements and allow a manual resubmission. | PASS. Refresh and manual resubmission succeeded. |
| G2-04 | Reject submission against a stale Topic. | PASS. The stale Topic was rejected. |
| G2-05 | Reject submission against a stale deadline. | PASS. The stale deadline was rejected. |
| G2-06 | Accept unchanged effective requirements. | PASS. Submission succeeded. |
| G2-07 | Prevent duplicate submission on repeated clicks. | PASS. No duplicate submission occurred. |
| G2-08 | Retain the draft if refresh or the network fails. | PASS. The draft was retained. |
| G2-09 | Keep Task-specific state safe during navigation and delayed refresh. | PASS. State stayed with the intended Task. |
| G2-10 | Support a G3 revision with a changed deadline, same-row resubmission and final review. | PASS. The same Submission advanced from revision 1 to 2 and final review succeeded. |

## LH 041 G2 stale Task submission guard automated evidence (2026-11-22)

- **Focused unit/UI 73/73 PASS.** Covers each of the five requirement fields, same-value edit and reversion, START, null and unchanged archived Topic, equivalent deadline offsets, missing or malformed freshness, first and revision identity, existing status and authorization gates, attachment eligibility, and the G3 deadline/review lifecycle. Controlled mocks exercised G1 edit before G2 reads, G1 edit between read and conditional claim, and G2 commit before G1 edit.
- **In-process G2/G3 route integration 6/6 PASS.** Covers 400 and typed/generic 409 envelopes, rejection before writes, simulated serialization rollback, private consistent refresh and unchanged standard GET, valid resubmission and final review.
- **UI helper/render/source coverage** includes the POST snapshot, keeping separate Task baselines, older or canceled refresh responses, a failed refresh followed by a manual retry with the original text, link and READY file, and adjacent G1/G5 UI regressions. Typecheck, targeted ESLint and diff check passed. The file-free Windows workaround used tsx/cjs and local TypeScript module resolution for an existing dynamic import.
- **Real PostgreSQL PASS, 10/10 cases.** The unchanged runner completed on TEST project `yxyipetjooqsysdhruut` in run `g2-pg-7863e86e-1863-4af4-9440-0fbd2f6978c4` at 2026-11-22 13:17:57 UTC. SELECT 1 and live column, enum and uniqueness checks passed. Preflight read-only backends were 7802 and 7801. Earlier P1001/P1017 connectivity failures remain historical and their root cause is unconfirmed. See the [November 23 Founder browser checkpoint](#lh-041-g2-founder-manual-browser-qa-2026-11-23).

| Real G2 scenario | Verification status |
| --- | --- |
| R1 — G1 edit before G2 | PASS. The stale POST returned `TASK_REQUIREMENTS_CHANGED` with the edited Task unchanged at version 2. Refreshed submit created one Submission and one creation event at version 3. |
| R2 — G1 edit commits first | PASS. G2 lost its claim with P2034 mapped to 409. Task stayed OPEN at version 2 with zero Submissions and no Submission activity. |
| R3 — G2 commits first | PASS. G1 claimed zero rows and returned 409. Requirements were preserved and the Task reached SUBMITTED at version 2 with one Submission and one creation event. |
| R4 — Double submission | PASS. Left request committed. Right request returned P2034 mapped to 409. One Submission at revision 1 and one creation event persisted, with Task version 2. |
| R5 — G3 revision window | PASS. Stale deadline and identity returned 409. Activity-key collision P2002 rolled back the Task and Submission updates. Valid resubmission reused the row at revision 2 with one revision activity, then G3 completed the Task at version 5. |
| R6 — Effective equality | PASS, 5/5. Same-value edit, exact revert, START, archived Topic and equivalent timestamp offset each allowed submission with one revision-1 row and one creation event. |

For R2–R4, both services had read OPEN version 1 while backends 7803 and 7804 were simultaneously idle in their transactions. The runner checked final persisted state after each release schedule. Cleanup left zero rows in each of nine checked categories for all ten fixtures. Booking, GivePoint balances and TransactionLog snapshots matched before and after.

The new runner passed Windows typecheck and targeted ESLint. It defaults to read-only preflight. In the existing Linux execution copy, run the synchronized file through Linux Node and local tsx with `G2_POSTGRES_EXECUTE=1` to enable the fixture cases after its target and schema guards pass.

## Current G5 reconciliation (2026-11-22)

G5 is ACCEPTED WITH KNOWN LIMITATIONS. G5 current evidence reconciliation: Founder-reported manual G5-A applicable cases and G5-B OPEN cancellation PASS; G5-08 IN_PROGRESS cancellation Founder manual QA PASS through the UI with database-prepared state; the START workflow was not verified. G5-13 retest 4/4 PASS; the actual historical Topic state was not independently inspected. G5-C initial 12/13 PASS with G5C-10 FAIL; after repair, Founder G5C-10 retest 9/9 PASS. These are owner-reported browser results, not Codex or automated E2E execution.

Separate Codex automation checkpoints: G5 basic unit 173/173 and integration 68/68 plus route smoke; G5-13 focused 7/7; G5-C focused 28/28; G5C-10 focused 22/22. Typecheck, targeted ESLint and diff check passed at their respective checkpoints. Windows tsx ENOMEM required documented temporary/file-free workarounds. No counts are combined and no newer full rerun is claimed. GG-LH-G5-F02 test-only attempt BLOCKED: no suitable existing component/DOM interaction utilities; no tests added or executed. Its code inconsistency is confirmed; runtime impact is not verified, P2 LOGGED / UNRESOLVED in the existing backlog. GG-LH-G5-F01 P3 deferred, no confirmed runtime failure; G5-D P3 post-pilot.

## Historical G5C-10 conflict refresh repair (2026-11-21)

G5C-10: focused Task management and Submission UI tests passed 22/22 with the file-free Windows tsx workaround, including refreshed form field mapping, deadline/Topic baseline and versioned payload checks. Typecheck, targeted ESLint and diff check passed. These are helper/render and existing UI tests; confirmation, failure, two-tab conflict and asynchronous navigation interaction require owner browser retest.

## Historical G5-C Task Topic editing checkpoint (2026-11-20)

G5-C focused G1, Task management and Submission UI tests passed 28/28 using the file-free Windows tsx workaround; selector rendering, changed/unchanged/cleared payloads, inactive choices and existing G1/G2 behavior are covered at helper/render level. Typecheck and targeted ESLint passed. Browser validation of the complete editing and 409 flows remains pending. Founder reports G5-13 retest 4/4 PASS, not independently reproduced.

## Historical G5 basic Task management checkpoint (2026-11-20)

G5: focused tests cover creator/state/archive permissions, field/deadline validation, versioned PATCH and conflict/network responses. Full unit 173/173 and integration 68/68 plus route smoke passed under the temporary Windows tsx preload; typecheck and targeted ESLint passed. Confirmation, interactive 409 recovery, draft retention and mobile focus require manual browser QA; rendered/helper tests do not establish those interactions.
## Slice 4A/5 owner verification reconciliation (2026-11-18)

Current: Slice 4A is **IMPLEMENTED — OWNER AUTOMATED VERIFICATION PASS — SEPARATE MANUAL API ACCEPTANCE NOT CONFIRMED**; Slice 5 is **ACCEPTED / CLOSED**. For each, the owner reports `npm run test:learning-hub` and `npm run test:learning-hub:integration` PASS. Separate Slice 4A manual API acceptance is not confirmed. Codex implementation-time runs stopped before discovery with Windows tsx `uv_os_get_passwd` ENOMEM and were NOT RUN; no root-cause repair or independent Codex rerun is claimed. Slice 5 Codex typecheck, targeted ESLint, legacy regressions and diff check passed, with line-ending warnings.

Owner-reported Slice 5 manual browser results, **12/12 PASS** (not Codex, Playwright or real-database verification):

| Case | Owner-reported result |
| --- | --- |
| S5-M01 | Title input appears — PASS |
| S5-M02 | Rename/save updates heading — PASS |
| S5-M03 | Reload preserves title — PASS |
| S5-M04 | My Spaces shows title — PASS |
| S5-M05 | Cancel preserves old title — PASS |
| S5-M06 | Blank/whitespace rejected — PASS |
| S5-M07 | Over 200 UTF-16 units rejected — PASS |
| S5-M08 | Duplicate title permitted — PASS |
| S5-M09 | Rename with linked Booking; Booking unchanged — PASS |
| S5-M10 | Archived Space cannot edit title — PASS |
| S5-M11 | Rename, Archive, Restore — PASS |
| S5-M12 | Two-tab stale version returns 409 — PASS |

Existing focused automated coverage is partial; suite PASS does not establish dedicated automated coverage for every S5-01–S5-26 case. Dated pending statements below describe their earlier checkpoints. Deferred: LH-TOPIC-002 / GG-LH-TD-001 conditional Topic P3; Slice 2 S05; Slice 4A pre-transaction race; Slice 4B restricted-account experience and read consistency. F1/F3 are closed; F2 incomplete-success response risk and separate shell details stale-props risk are not reproduced, with P3 deferral proposed. The possible `addMember()` eligibility gap remains deferred pending inspection, without proven bypass; see IMPLEMENTATION_STATE. MVP Gap Task 3, I2 and I3 remain separate and unfinished. Git commit status for this work is not verified as complete by this reconciliation.

## Slice 5 title editing (2026-11-16)
Added focused service coverage for trimmed title, combined update, version/activity, invalid input and boundary. The Learning Hub unit/integration commands failed before discovery with Windows tsx `uv_os_get_passwd` ENOMEM; these tests were NOT RUN. Legacy regressions passed. Owner manual acceptance remains pending, including S5-01–S5-26; no browser or database result is claimed.

## Slice 4A mutation eligibility (2026-11-14)

Added in-process service/route coverage for account-based denial on Space PATCH, Topic POST/PATCH, score 29/30, missing account, session and membership, unchanged active/archived GET, restore, validation/conflict, `addMember`, and denial side effects. The actual guard runs with mocked account and repository boundaries. Learning Hub unit and integration commands both failed before discovery with Windows tsx `uv_os_get_passwd` ENOMEM; these tests were NOT RUN. Typecheck, targeted ESLint and legacy regression scripts PASS. Owner runtime verification is pending; no browser, live session, or database claim is made. Account eligibility precedes the write transaction, leaving a concurrent account-change timing window.

## Slice 1–3 verification reconciliation (2026-11-14)

The owner reports both `npm run test:learning-hub` and `npm run test:learning-hub:integration` PASS for each slice. These later owner-reported automation results do not erase the earlier Codex tsx `uv_os_get_passwd` ENOMEM failures before discovery; the root cause is not established as fixed. Codex reported implementation-time typecheck, targeted ESLint and diff check PASS for Slices 1 and 3. Manual browser results below are owner-reported, not Codex reproduction or automated browser/Playwright evidence; suite PASS does not imply automated coverage for every manual case.

| Slice | Owner manual evidence | Current status and source-only findings |
| --- | --- | --- |
| 1 — Topic Management | All owner-executed cases PASS. | ACCEPTED WITH KNOWN LIMITATION. Parent-props synchronization is a conditional P3 risk, medium confidence; no current reachable problematic refresh path confirmed. Revisit if a path is introduced or behavior reproduced. |
| 2 — Objective/DoD | S01–S04 and S06–S10 PASS; S05 FAIL, owner-deferred (9 PASS / 1 FAIL). | ACCEPTED WITH KNOWN ISSUE. S05: whitespace-only input reports “Đã lưu thay đổi” then displays the empty state. Null clearing is supported; a validation defect versus unclear UX is unconfirmed. Source inspection verified `findShell` selects and projects the required integer version and passes it to the editor; finding CLOSED. |
| 3 — Archive/Restore | ARC-01–ARC-16: 16/16 PASS. | ACCEPTED. Option A preserves drafts on cancel/failure/409; confirmed archive discards the unsaved Task draft and restore does not recover it. |

At this 2026-11-14 checkpoint, the current-account eligibility gap remained open for Slice 4 and title editing was pending Slice 5; see the current Slice 4A/5 reconciliation above. MVP Gap Task 3, I2 settlement and I3 cron/deadline work remain separate and unfinished. The dated Slice 1–3 entries below retain their implementation-time scope.

## Space archive/restore UI (2026-11-11)
Added focused tests for archive/restore request payloads, sequential returned versions, conflict and failure handling, active/archived shell controls and rebooking rendering. Focused test execution failed before discovery with Windows tsx `uv_os_get_passwd` ENOMEM; no runtime pass is claimed. Typecheck and targeted ESLint passed. Interactive confirmation, draft retention/discard and full ARC-01–ARC-21 owner acceptance remain pending; static rendering and request mocks do not establish browser behavior.

## Space details UI slice (2026-11-09)
Added static render coverage for details and archived controls. The Windows tsx unit command failed before discovery on uv_os_get_passwd ENOMEM; interactive edit, clear, sequential version, conflict, error, cancel, and task-draft cases remain unverified. No browser acceptance is claimed.

## Topic management UI slice (2026-11-09)
Focused tests added in `tests/learning-hub/unit/learning-topic-management-ui.test.ts` cover the POST/PATCH request contracts, API/network error handling, Topic upsert behavior, active versus archived controls, and shared Topic wiring with the existing Task form. They were NOT RUN: both the standard unit command and standard integration command stopped before discovery with Windows Node/tsx `uv_os_get_passwd` ENOMEM; a focused inline runner retry failed identically. Typecheck, targeted ESLint, and `git diff --check` PASS. No manual browser, database, migration, full build, or broad regression result is claimed. Existing Create Task optional-topic/active-topic filter and stale-selection guard remain in `LearningTaskCreate.tsx`; no Task API test contract changed.

## Task 2 final reconciliation (2026-11-08)
Founder-reported Windows automation: initial unit 156/156 and integration 68/68 including route smoke; after G1, G4 and G7 respectively unit 157/157, 158/158 and 159/159. Founder reports G1 manual retests all PASS, G4 3 PASS/1 BLOCKED (RT-G4-04 could not reach HTTP error because client validation intervened), and G7 6 PASS/1 BLOCKED (RT-G7-05 stale timer overlap not reproduced through normal UI). These are owner reports, not Codex browser execution; neither blocked result establishes a defect. G2 was a mentor teaching skill and the Space title was correct. Original M11 DISPUTED/MISSED remain unverified. The current Codex standard unit and integration commands failed before discovery due to Windows tsx uv_os_get_passwd ENOMEM; regression, typecheck, targeted Task UI ESLint and production build passed. The build reported the existing middleware deprecation warning. Source-level timer checks do not prove interactive timing. G3-A P3, G3-B P2 and G6-A P3 deferred; G5 separate backlog; G6-B future J1 candidate. Response loss after server creation makes manual retry potentially ambiguous.

## Historical Task 2 pre-repair reconciliation (2026-11-08)

Task 2 pre-repair owner evidence (2026-11-08): standard Windows PowerShell `npm run test:learning-hub` 156/156 PASS, 0 failed/skipped; `npm run test:learning-hub:integration` 68/68 PASS, 0 failed/skipped, including prerequisite route-import smoke. Owner-reported, not independently rerun here. Earlier Codex ENOMEM and workaround evidence remains below; no root-cause fix is asserted.

Owner-reported manual cases, 27 total: PASS (19): T2-M03, M04, M05, M10, M12, M13, M14, M15, M16, M18, M19, M20, M21, M22, M23, M24, M25, M26, M27. FAIL (5): T2-M01 and M08 (G1-A linkage), M02 (G1-B creator), M06 (G1-C Topic), M17 (G4 network error). PASS WITH KNOWN BUG/LIMITATION (2): T2-M07, M09. PARTIALLY VERIFIED (1): T2-M11 CANCELLED checked; DISPUTED and MISSED unverified. Codex/Playwright did not execute these browser cases. G7 persistent success message and G6-A approved manual refresh are separate pending repair/retest cases, not additional outcomes among the 27.

## Task 2 UI checkpoint (2026-11-02)

Task 2: added focused unit coverage for counterpart derivation, payload, filter-before-pagination, Booking direction and source-level continuity guards. The standard commands failed before discovery with uv_os_get_passwd ENOMEM. A file-free inline tsx/cjs workaround passed all 156 unit tests including G1/G2/G3/I1 and the new cases; 67/68 integration cases passed, with extensionless dynamic import resolution blocking the legacy smoke and separate route smoke under that workaround. Typecheck, targeted ESLint, five legacy regression scripts and production build passed. Manual browser QA is pending; source-level assertions do not establish interactive behavior.

Historical checkpoint: post-I1 reconciliation (2026-10-26). I1 implementation, disposable PostgreSQL verification, STAGING migration 008, automated gap audit, and owner-reported runtime smoke are complete at separate evidence levels. I2 is NEXT, NOT STARTED; I3 remains pending.

## Owner-reported I1 real HTTP/browser-session smoke (2026-10-26)

The owner reports testing existing STAGING test data through localhost. HTTP-01: unauthenticated GET redirected to `/auth/signin`; browser fetch followed it and received HTTP 200 HTML, with no fulfillment JSON disclosed. Access control PASS; expected 401 JSON contract deviation, LOW priority, pending client-compatibility/contract decision. HTTP-02: authenticated mentor GET 200 JSON, then POST START 200 JSON with `IN_PROGRESS`/version 1 for Booking `8650dab9-5008-42bf-9e1a-55f31f935aff` in LearningSpace `e4f0b7cc-5122-44f0-bfe9-7bfbba2996b1`. HTTP-03: authenticated learner DELIVER 403, “Booking role cannot perform this transition”; subsequent GET retained `IN_PROGRESS`/version 1 on separate test Booking `demo_booking_req_id`. HTTP-04: authenticated nonmember GET 403, “Active learning space membership required”.

These are owner-reported browser results, not independently reproduced by Codex or Playwright. Cookie contents/network handling and GP/ledger after the manual START were not inspected. The real disposable TEST service and concurrency results below are separate and were not rerun for this reconciliation. No settlement concurrency is claimed.

## Historical Codex real HTTP verification attempt (2026-10-26)

**BLOCKED — no runtime evidence recorded.** Inspection found no listener on the standard local application ports (3000–3005 or 8080), no GiveGot browser tab available to the verifier, and no already authenticated TEST provider, learner, or nonmember account. Repository DATABASE_URL and DIRECT_URL resolve to the application project, while DISPOSABLE_TEST_DATABASE_URL resolves separately to TEST; this task did not start a server, redirect a running application, create accounts/sessions, or contact STAGING/production.

Required prerequisite: an already running local application or approved test deployment that includes I1 code and is configured exclusively with disposable TEST project yxyipetjooqsysdhruut, plus existing test-owned provider, learner, and nonmember browser sessions and an eligible test-owned linked Booking. With that prerequisite, run the browser-console procedure recorded in IMPLEMENTATION_STATE and retain the response/status plus a read-only persisted-state check. The existing route/service/DB results below remain separate and do not prove real HTTP or cookie-backed authentication.

## Historical I1 automated API gap audit and closure (2026-10-26)

The existing route test invokes Next.js handlers in process with a substituted service. The existing service unit suite uses an injected actor and in-memory Prisma mocks. The earlier PostgreSQL verifier invokes the real service on disposable TEST, but includes migration DDL and was **not rerun** here. The new post-008 runner is DML-only and invokes the real service with an injected actor on disposable TEST. None of these is a running HTTP server with a real browser session.

| Case | Existing automated evidence | New evidence | Remaining gap |
| --- | --- | --- | --- |
| I1-01 authenticated GET | Route: `fulfillment route forwards only space/booking targets and validated body to the service` (in-process stub); unit: `all normal edges, revision loop, old null fulfillment row, and versioned audit` (mock). | Route asserts exact 200 JSON; post-008 TEST reads the persisted initial state through the real service. | Real HTTP/session authentication. |
| I1-02 unsupported fields | Unit: `input parser rejects malformed version and arbitrary state` (mock/parser). | Route: `fulfillment route returns the exact validation and authorization JSON contracts` asserts exact 400 JSON for extra field, invalid action and invalid version. | Real HTTP/session authentication. |
| I1-03 valid START | Unit normal-edges test; earlier real PostgreSQL `learning-i1-verification.test.ts` independent START claim. | Post-008 TEST starts EXERCISE_REVIEW and HYBRID, then checks persisted version/state/activity. | Real HTTP/session authentication. |
| I1-04 stale START replay | Unit forbidden-edges test; earlier real PostgreSQL verifier rejected stale START without extra activity. | None; existing DB evidence is adequate. | Real HTTP/session authentication. |
| I1-05 learner cannot DELIVER | Unit forbidden-edges test (mock). | Post-008 TEST rejects learner DELIVER with 403 and unchanged persisted version. | Real HTTP/session authentication. |
| I1-06 provider DELIVER by mode | Unit `LIVE, EXERCISE_REVIEW and HYBRID require their own delivery evidence` (mock); earlier real PostgreSQL verifier proved LIVE delivery. | Post-008 TEST rejects EXERCISE_REVIEW before feedback, accepts reviewed feedback; rejects HYBRID after Meet end without prework, accepts after reviewed prework, Meet and recap. Persisted state/version/activity checked. | Real HTTP/session authentication. |
| I1-07 REQUEST_REVISION | Unit normal-edges test (mock). | Post-008 TEST checks learner transition, persisted revision state/version and activity. | Real HTTP/session authentication. |
| I1-08 RESUME | Unit normal-edges test (mock). | Post-008 TEST checks mentor transition, cleared deliveredAt and activity. | Real HTTP/session authentication. |
| I1-09 re-DELIVER | Unit normal-edges test (mock). | Post-008 TEST checks second delivery/version/timestamp, rejects replay, and checks no duplicate activity. | Real HTTP/session authentication. |
| I1-10 ACCEPT | Unit normal-edges test; earlier real PostgreSQL verifier proved competing LIVE ACCEPT claims. | Post-008 TEST accepts after EXERCISE_REVIEW revision loop; persisted ACCEPTED/6, deliveredAt, acceptedAt and six unique audit entries. | Real HTTP/session authentication. |
| I1-11 nonmember | Unit `cancellation, dispute, archived/suspended pair, and legacy null mode freeze writes` (mock). | Route asserts exact GET/POST 403 JSON; post-008 TEST rejects nonmember read/write via real DB membership. | Real HTTP/session authentication. |

New DML-only runner: `tests/learning-hub/postgres/learning-i1-post008-lifecycle.test.ts`. Dotenv TEST identity differed from DATABASE_URL/DIRECT_URL, SELECT 1 and required 004–008 schema passed before fixtures. Synthetic unique users/space/Bookings/tasks/submissions/reviews/notes were used; only their IDs were deleted in `finally` and the remaining-row assertion was zero. BookingStatus remained CONFIRMED, fixture GivePoints and Booking TransactionLog count were unchanged. No wallet/escrow table exists in the current Prisma schema. No settlement behavior is claimed.

Execution: PostgreSQL runner PASS; focused in-process route 3/3; focused service unit 7/7; `npm run typecheck` PASS. The route test and DB runner assert different layers; neither proves actual cookie-backed server-session identity. No full build or unrelated regression suite was rerun because production code did not change. STAGING and production were not contacted.

## I1 real disposable PostgreSQL verification (2026-10-21)

| Check | Result |
| --- | --- |
| TEST target and prerequisites | PASS: dotenv-loaded `DISPOSABLE_TEST_DATABASE_URL` matched project `yxyipetjooqsysdhruut`, differed from application/direct targets, `SELECT 1` passed, two independent backend sessions opened; 004-007 schema present and 008 absent initially. |
| Pre-008 fixtures / injected failure | PASS: old null-mode and linked null-fulfillment Bookings valid; injected abort left 008 enum/column changes absent. |
| Forward 008 | PASS: terminal enum labels and nullable integer version without default; two old Booking rows retained null fulfillment/version/timestamps and BookingStatus; no backfill. |
| Rollback guidance | PASS: prewrite exported fixture digest, version column dropped while labels retained, raw SQL proved old rows intact, 008 reapplied; after versioned writes guarded rollback refused and state preserved. |
| New linked Booking | PASS: explicit `NOT_STARTED` and version 0. |
| Independent serializable claims | PASS: two paused backend transactions per START, DELIVER, ACCEPT; one success and one 409 each; persisted status/version advanced IN_PROGRESS/1, DELIVERED/2, ACCEPTED/3. |
| Stale/replay/audit/isolation | PASS: stale START and repeated DELIVER/ACCEPT rejected; one activity per version, no partial/lost update; fixture GivePoints and Booking TransactionLog count unchanged. |
| Cleanup/final TEST schema | PASS: zero run-owned fixture rows; 008 remains applied only on disposable TEST. |
| Relevant existing tests | PASS: Linux-local focused I1 unit/route 9/9; earlier full unit 148/148, integration 63/63, legacy regressions, typecheck and build are prior static evidence, not rerun here. |

Scope limit: these are controlled fulfillment races. I2 GP settlement concurrency and I3 cron/deadline behavior were not verified. No application database migration was run.

## H2 audit findings repair — tests and status (2026-10-19)

H2 Actor Attribution owner manual confirmation is 6/6 PASS; historical owner-executed automation is 135/135 unit and 61/61 integration PASS. H2 Missing Activity Events owner manual confirmation is 8/8 PASS; later automated-suite and production-build status for that source remains unconfirmed. AUD-01 coverage models the preflight-to-transaction boundary with existing in-memory Prisma mocks. It verifies revoked membership and archived-space LINK deletion are rejected with no source deletion or activity, and verifies note create/update/delete transaction-time denial leaves notes and activity unchanged. Existing note coverage retains valid single-event and private-note suppression assertions. AUD-02 has a direct regression assertion for the Vietnamese LEARNING_SPACE_DETAILS_UPDATED label. AUD-03 is POTENTIAL / DEFERRED with no confirmed UI reproduction.

Executed: focused 20/20; Learning Hub unit 139/139; integration route smoke plus 61/61; typecheck; targeted ESLint; five legacy regressions; and diff check, all PASS. The Windows tsx ENOMEM was a historical startup issue for these successfully completed suites; the temporary preload was removed. Latest production build: NOT RERUN. No database or provider was used.

## GG-LH-ACT-006 Gap A LINK creation transaction-local authorization (2026-10-19)

PASS WITH KNOWN LIMITATION. Focused 4/4 coverage models preflight authorization followed by transaction-time membership invalidation, suspension, or space archive; every denied case leaves no LINK or activity, while authorized creation produces one redacted event. Learning Hub unit 141/141, integration route smoke plus 61/61, typecheck, targeted ESLint, five legacy regressions, and diff check passed. Production build: NOT RERUN. The transaction-local check does not remove the residual race after the check and before commit; it does not fix Gap B. Later real PostgreSQL TEST evidence at READ COMMITTED reproduced B1 LINK creation/archive, B3 shared Note creation/archive, and B6 LINK creation/suspension after the transaction-local check. Gap B is CONFIRMED, UNFIXED, and owner-DEFERRED for the controlled MVP pilot; no production exploit is claimed. Reassess before public launch or if product usage or risk materially changes.

## H2 missing activity events micro-repair (2026-10-18)

Focused coverage adds a successful FILE resource-delete event, repeated-delete deduplication, rejected-delete suppression, successful shared-note update/delete events, private-note suppression, and stale-version suppression. Existing activity tests continue to cover ordering, pagination, redaction, archived history, and nonmember authorization. Typecheck, targeted ESLint, offline legacy regression scripts, and diff check passed. The focused tsx suite could not start on this Windows host because `uv_os_get_passwd` returns `ENOMEM`; no provider, database, or real storage service was used.

## H2 actor attribution micro-repair (2026-10-17)

Coverage adds named actor attribution, distinct actor names, missing/deleted actor fallback, system-event fallback, API pass-through, and preserves the existing H2 nonmember, pagination/order, and redaction assertions. Typecheck, targeted ESLint, five offline legacy regression scripts, and diff check passed. The focused tsx test files and the existing Learning Hub unit suite could not start on this host: Windows Node reports `uv_os_get_passwd` `ENOMEM`, while WSL cannot load the Windows esbuild binary. No provider, database, or activity writer was used.

## H2 / LH 060 verification (2026-10-16)

Focused unit coverage exercises event creation, deterministic eventKey retry and simulated repeated provider webhook, stable timestamp/id ordering, 20-row pagination boundary, metadata redaction, deleted entity references, nonmember denial, archived member history, topic mutation dedupe, and responsive/loading UI markup. Existing resource, submission, and review event coverage remains in its originating suites. Full Learning Hub unit 132/132 passed after the final topic event test. Integration 58/58, five offline legacy regressions, typecheck, targeted ESLint, production build, and diff check passed at the H2 checkpoint. Provider and PostgreSQL were mocked/not used. AUTHOR_ONLY and BOOKING_PARTICIPANTS note existence remains outside the shared timeline. Fulfillment emission belongs to I1 and is not claimed as tested.

## Historical H1/LH 050 verification checkpoint (reconciled 2026-10-16)

H1 implementation COMPLETE. Initial full Learning Hub unit 123/123, integration 58/58, five legacy regressions, typecheck, targeted lint, and build PASS. Migration 007: disposable Supabase TEST forward, legacy/default/index/enum checks, safe rollback, unsafe rollback refusal, and cleanup PASS; STAGING forward, schema, and Prisma Notes queries PASS; no PRODUCTION migration. Latest H1-11 focused Notes unit 9/9, route 2/2, five legacy regressions, typecheck, targeted lint, and diff check PASS. These are separate checkpoints; no newer full suite or browser automation is claimed. OWNER-REPORTED browser H1-01 through H1-20 20/20 PASS, with H1-09, H1-11, and H1-15 retested PASS, H1-10 soft delete PASS, and H1-19 Booking ownership confirmed PASS. The browser results were not independently reproduced or automated. This is historical H1 evidence; H2 is implemented and I1/I2/I3 and J1 remain pending. Dated results below describe their own checkpoint.

## H1-11 archived-note recovery (2026-10-16)

PASS WITH KNOWN LIMITATION. Focused Notes coverage is 9/9 unit tests and 2/2 route tests. The H1-11 regression verifies a 404 update of a note archived in another tab, empty refreshed list, retired edit target, disabled repeat save, retained copyable draft, and no archived-note resurrection or replacement POST. Typecheck, targeted ESLint, `git diff --check`, and all five legacy regression scripts passed. Browser automation was not run.

## H1 Notes recovery UX repair (2026-10-16)

PASS WITH KNOWN LIMITATION. `LearningNotes` recovery coverage is 9/9 focused unit tests and 2/2 focused route tests. It covers a failed GET followed by successful retry, repeated failed retries with Vietnamese copy, refreshed stale edit version while preserving the draft, and GET-only retry with no duplicate note creation. Existing coverage retains member auth, version conflicts, archived reads, soft deletion, Booking ownership, long Vietnamese content, XSS-safe rendering, mobile controls, dashboard/history navigation. `npx tsc --noEmit`, targeted ESLint, `git diff --check`, and five legacy regression scripts passed. Browser click automation was not run; the known Windows `tsx` launcher issue required the removed temporary getEUID preload for the focused tests.

## Historical H1 migration 007 STAGING application (2026-10-16)

PASS WITH KNOWN LIMITATION. The owner-authorized migration ran once against the configured application Supabase project documented as STAGING, after local project-identity guards excluded the disposable TEST project and a read-only prerequisite check found a complete pre-H1 schema with no partial 007 state. Only migration 007 executed. Post-application schema/default/enum/index checks, Prisma LearningNote list/count queries, and Booking/LearningSpace data snapshots passed; STAGING had zero LearningNote rows before application. A second read-only check reported `already-applied` and did not reapply. Focused H1 unit/integration coverage passed 7/7. No rollback, TEST/PRODUCTION connection, browser UI verification, `db push`, reset, unrelated migration, or data deletion occurred.

## Historical initial H1/LH 050 verification (2026-10-16)

Focused H1 service/render/route tests: 7/7 PASS. Full Learning Hub unit: 123/123 PASS. Integration: 58/58 plus route smoke PASS. Five legacy regression scripts, typecheck, Prisma generate/validate, targeted lint, schema diff parity, and diff check PASS. Coverage includes member create/read/update, nonmember denial, stale version, archived read/write, soft deletion, Booking ownership, long Vietnamese content, escaped XSS payload, mobile editor controls, and dashboard/history navigation. Real PostgreSQL migration rehearsal PASS on 2026-10-16 using only the established Linux disposable Supabase TEST environment: preflight/schema prerequisites, synthetic pre-H1 row, forward migration, enum/default/index/legacy checks, soft deletion, unsafe rollback refusal, safe rollback, unrelated Booking/LearningSpace preservation, and verified cleanup all passed; TEST ended at the pre-H1 schema. The authoritative H1 migration/test sources were byte-for-byte equal to the synchronized Linux copy. Manual browser smoke was not run.



## Historical G3 coverage checkpoint (reconciled 2026-10-16)

G3/LH 042 implementation is COMPLETE; real PostgreSQL concurrency VERIFIED and its limitation CLOSED for the seven controlled R1-R5 cases, with verified test-fixture cleanup. OWNER-REPORTED MANUAL BROWSER SMOKE: 13/13 PASS — not independently reproduced or automated. At this historical G3 checkpoint, H1 was the next safe registry task (D1 complete), had NOT STARTED, and was not authorized by that documentation task; I1/I2/I3 and J1 remain pending. IMPLEMENTATION_STATE contains detailed evidence. No suite, build, database, or browser automation was run for this reconciliation.

Evidence remains separate: historical 2026-10-15 automated unit 118/118, integration 56/56 plus smoke, five legacy regressions, typecheck/targeted lint/build/diff PASS, unrelated full-lint 77-error/32-warning baseline; 2026-10-16 focused mock rerun 18/18 PASS; 2026-10-16 real PostgreSQL seven controlled cases PASS; owner-reported manual 13/13 PASS. These counts are not additive or newly executed. Dated checkpoint sections below preserve what was known then, including earlier NOT TESTED statements. No Playwright/E2E execution, independent manual reproduction, or exhaustive concurrency coverage is claimed.

### Owner-reported G3 browser cases (recorded 2026-10-16)

| Case ID | Owner-reported result |
| --- | --- |
| G3-M01 | PASS |
| G3-M02 | PASS |
| G3-M03 | PASS |
| G3-M04 | PASS |
| G3-M05 | PASS |
| G3-M06 | PASS |
| G3-M07 | PASS |
| G3-M08 | PASS — UI-level reviewer permission |
| G3-M09 | PASS |
| G3-M10 | PASS |
| G3-M11 | PASS |
| G3-M12 | PASS |
| G3-M13 | PASS |

G3-M08 verifies that an assignee has no feedback input/review actions on tasks created by the other participant, while retaining authorized feedback visibility and revision-requested resubmission. A separate review page/URL is not required. Backend denial remains separately supported by automated authorization tests. Other individual scenario details, screenshots, logs, and automation are not invented.

## Historical G3 REAL POSTGRESQL verification checkpoint (2026-10-16)

Status PASS; G3 real PostgreSQL concurrency VERIFIED for all required reachable cases, with confirmed cleanup. Added opt-in verifier `tests/learning-hub/postgres/learning-g3-race.test.ts`. Tested the exact authoritative uncommitted G2/G3 source on established WSL `~/givegot-test-linux`, Node 22.23.3/Prisma 5.22, through Linux-local DISPOSABLE_TEST_DATABASE_URL only. URL/project guards exclude both application connections; .env was preserved, 17 source/config/test files were synchronized and checked byte-for-byte before/after, and installed imported dependencies matched the lockfile. The generated-client data model matched (alignment whitespace only). Read-only SELECT 1/two concurrent backend connections/schema/enums/uniqueness/foreign-key preflight passed; no migration/reset occurred.

REAL POSTGRESQL evidence, distinct from mocks: actual G3/G2 service factories with legitimate injected synthetic session actors and real active-membership checks; separate Prisma clients and real Serializable transactions. Middleware pauses only after real Submission reads; pg_stat_activity observed simultaneous backends 1286728/1286729, both idle inside live transactions on revision 1, for all overlapping cases. R1/R3 release both; R2 controls the winning release; R4 verifies the stale lifecycle after resubmit.

| Requirement/case | Executed database result | Status |
| --- | --- | --- |
| LH042-C R1 two REVIEWED | B won; A 409; Task COMPLETED, Submission REVIEWED, revision 1, one review row, two activities including initial G2 submit | PASS |
| LH042-C R2 REVIEWED vs revision | Both winner orders executed; exactly one won per fixture and the other returned 409; Task/Submission/outcome/deadline matched winner only | PASS |
| LH042-C R3 duplicate revision | B won; A 409; both states REVISION_REQUESTED, revision 1, one review row, only B deadline, one review activity | PASS |
| LH042-C R4 stale after G2 | Real revision request and G2 resubmit; stale revision-1 review 409 with DB snapshot unchanged; valid revision-2 review updated same review row, correct four audit keys | PASS |
| LH042-C R5 SUBMITTED boundary | Overlapping G3 revision request won; G2 edit rejected 409, original revision/content preserved | PASS |
| LH042-C R5 REVISION_REQUESTED boundary | Real G2 resubmit won; overlapping G3 review of new revision rejected 409; new revision intact and previous review untouched | PASS |
| LH042-R side effects/atomicity | Per-case SQL/Prisma state assertions, version/revision/event-key/outcome/deadline checks; no loser partial writes; all Booking/ledger/Trust/public-rating digests and fixture/unrelated user GP/Trust unchanged | PASS |
| Fixture cleanup | Seven synthetic fixtures: all eight run-owned entity categories zero; global unrelated baseline, local .env and authoritative source parity unchanged | PASS |

R3 uses concurrent requests by the one eligible creator. R5 cannot have a simultaneously eligible G2 replacement and G3 review in the same committed state: G2 requires dual REVISION_REQUESTED; G3 requires dual SUBMITTED. Both reachable boundary attempts were tested rather than constructing invalid state. Current-review count and previous-revision feedback semantics remained correct. Seven executed cases cover R1-R5 and both R2 outcomes; this is controlled-schedule evidence, not every theoretical schedule. Run `g3-pg-5e7b147c-c91b-4f31-affc-6a8743bd335c` and exact fixture identities, hashes, commands, outcomes, and cleanup are recorded in IMPLEMENTATION_STATE.

STATIC/MOCK evidence rerun separately: 18/18 focused G2/G3 unit/service/route tests PASS; PostgreSQL verifier targeted lint PASS; Windows typecheck PASS. Historical unit 118/integration 56/build/lint evidence below was not rerun or rewritten. Browser smoke remains NOT TESTED; the PostgreSQL concurrency limitation alone is closed. No production source/schema/migration changes or application DB operations occurred.

## Historical G3 implementation verification checkpoint (2026-10-15)

LH 042 service and route tests cover valid task-creator review with reversed Booking roles, session identity, nonreviewer/outsider/self/spoof denial, private member reads and archived reads, suspended/inactive pair denial, revision request/deadline, actual G2 resubmit then review, stale revision identity, duplicate/concurrent requests, conditional-claim failure and rollback, P2002/P2034, and CANCELLED/DISPUTED/MISSED Booking guards. Forbidden public Review/Trust/wallet/ledger/notification delegates prove no such writes; linked Booking fields stay unchanged. Render/request tests cover long Vietnamese feedback, escaped HTML, accessible labelled controls, optional deadline, pending locks, retained failed form values, loading, and request error propagation.

Executed G3 evidence: 11/11 focused service/route tests and 3/3 focused render/request tests passed; complete Learning Hub unit 118/118 and integration 56/56 plus route smoke passed. Typecheck and all five legacy regressions passed. Full lint remains 77 errors/32 warnings in unchanged legacy files. Final targeted lint/build/diff evidence is recorded in IMPLEMENTATION_STATE. The first render test used lowercase `datetime` while React static output uses `dateTime`; correcting that test expectation retained the timestamp assertion and all tests passed. The initial standard tsx invocation failed before discovery with the known Windows uv_os_get_passwd ENOMEM; unchanged test commands passed using a temporary getEUID preload. No shared DB/provider was used. Concurrent review and rollback evidence uses a serialized transactional mock; real PostgreSQL G3 races and browser smoke are NOT TESTED.

## D0e deletion protection verification (reconciled 2026-10-14)

- Mock/service: F1 integration 22/22 covers current references and HTTP 409 across MATERIAL, SUBMISSION_ATTACHMENT, and LEGACY_UNCLASSIFIED; revision replacement/current-only behavior; authentication, membership, uploader, archive, already-deleted behavior; provider removal after commit; `P2034` without provider calls; and existing provider-failure retry. Learning Hub unit 105/105 and integration 53/53 passed.
- Real PostgreSQL: a separate explicit TEST-only suite passed 4/4 controlled scenarios (5/5 TAP tests including parent): submit wins, delete wins, controlled simultaneous overlap, and revision A to B. It uses production F1 repository/service and G2 service logic, two independent Prisma clients, controlled transaction barriers, a mocked provider, project-identity guard, and run-owned fixtures with verified cleanup. The final invariant is that no deleted FILE remains referenced by a committed current Submission. This is evidence for those schedules, not every theoretical interleaving. The independent backend audit reviewed its source/evidence and did not independently rerun the database suite.
- UI repair: D0e-UI-001 has a focused current-Submission conflict message; D0e-UI-002 exposes no actionable FILE deletion in ARCHIVED spaces while retaining permitted reads/downloads. Focused UI tests 19/19 and relevant F1/F2 integration 28/28 passed, followed by typecheck, targeted ESLint, and diff check. Owner-reported manual M01-M05 all passed. No independent UI re-audit or production build ran.
- Typecheck, targeted ESLint, five offline legacy regression scripts, and diff check passed for the backend change. The real TEST suite is outside the default integration glob and must be invoked explicitly from the Linux workspace with `DISPOSABLE_TEST_DATABASE_URL`. The Windows `tsx` host failed before discovery, so automated suites ran in the synchronized Linux copy.

## D0d-F1 verification checkpoint (2026-10-12)

- PASS: 14/14 focused submission UI tests, 105/105 Learning Hub unit tests, 24/24 relevant resource/storage integration tests, typecheck, targeted ESLint, and git diff check. The temporary documented Windows tsx preload was removed after tests. No shared database or real provider was used.
- New deferred-request tests cover upload failure after task navigation and remount, parent busy/error settlement, usable retry, independent task drafts, duplicate upload prevention, original upload READY completion after navigation, pending G2 input/attachment/picker lock, duplicate POST prevention, failure draft retention, and same-READY-ID retry. The existing harness has no mounted browser DOM, so owner manual acceptance of these two event-timing races remains pending. The prior D0d, UX1, and UX2 verification counts below are historical and unchanged. Production build was not rerun for this client-state-only repair.

## D0d-UX2 verification checkpoint (completed 2026-10-10)

- PASS: 33/33 focused LearningSpace shell/resource/submission UI tests, 102/102 Learning Hub unit tests, 24/24 relevant resource/storage integration tests, typecheck, targeted ESLint, git diff check, and production build. Standard Windows tsx failed before discovery with the documented ENOMEM; unchanged suites passed with the temporary preload, removed afterward. No shared database or real provider was touched.
- Added React server-rendered fixtures for two distinct G1-shaped tasks and the submission form. Assertions verify title precedes status, selected state, requirements and line breaks, present/null dueAt, optional-field empty copy, invalid-title fallback, long-text wrapping classes, accessible styled file input, initially closed picker, and READY card. Existing direct-upload, retry, current-submission, G1/G2 gate, pagination, and mounted-draft assertions remain. Static markup does not prove client navigation/hydration, CSS appearance, or the actual owner's runtime task payload. Owner visual acceptance remains pending after UX1 rejection.
- The UX1 source-string title assertion did not prove rendered content. The checked-in G1/client property names agree; the exact cause of the owner screenshot remains unverified. Historical UX1 and D0d counts below are preserved.

## D0d-UX1 verification checkpoint (completed 2026-10-09)

- PASS: 30/30 focused LearningSpace shell, resource UI, and submission UI tests; 99/99 Learning Hub unit tests; 24/24 relevant resource/storage integration tests; typecheck; targeted ESLint; `git diff --check`; and production build. Tests used mocked requests/provider and in-memory boundaries; no shared database or real provider was touched. Manual owner smoke remains pending.
- Coverage includes the desktop 35/65 master/detail structure, authoritative title and localized status rendering, due dates, eight-row local pagination, selection/detail synchronization, mobile list/detail/back and focus behavior, long labels, per-task drafts, text/link/file inputs, automatic READY association, distinct upload/finalize/submit feedback, G2 failure retention and no-reupload retry, fresh optional picker reads, current Submission presentation/download/unavailable states, archive behavior, and unchanged G1/G2 edit gates. The previous render/loading attachment assertion remains removed because automatic download is no longer the desired behavior; explicit fresh READY metadata-fetch and click-only private-download assertions cover the current contract.
- The standard Windows `tsx` command failed before discovery with the documented `uv_os_get_passwd` ENOMEM. The suites passed with the documented temporary `process.geteuid` preload, which was removed afterward. Historical D0d, D0c, and D0b counts below remain unchanged.

## D0d verification checkpoint (completed 2026-10-09)

- PASS: 27/27 focused LearningSpace shell, resource UI, and submission UI tests; 96/96 Learning Hub unit tests; 24/24 relevant D0c/F1 storage integration tests; typecheck; targeted ESLint; `git diff --check`; and production build. Tests used mocked requests/provider and an in-memory resource boundary; no shared database or real provider was touched.
- Coverage includes four accessible mobile-safe hash sections and archived reads; server and client materials-scoped reads; explicit MATERIAL/SUBMISSION_ATTACHMENT F1 purpose; unchanged topic grouping and independent five-row pagination; compact selected-task detail; per-task/section in-memory draft state; automatic READY attachment ID and G2 retry without re-upload; F1 credential/finalize retry branches; optional fresh no-store READY picker; current attachment download/unavailable state; privacy-safe UI; existing G1/G2 edit gates and duplicate-submit guard. The standard Windows `tsx` runner required the documented temporary preload, removed afterward. Manual smoke remains owner-pending. D0e and G3 are unstarted.

## D0c verification checkpoint (completed 2026-10-09)

- PASS: 23/23 focused F2 resource contract plus D0c view tests; 24/24 D0c view plus F1 storage integration tests; route smoke; typecheck; targeted ESLint; and `git diff --check`. Tests use an in-memory resource-query boundary and provider mocks, with no shared database.
- Coverage proves omitted-view all-purpose compatibility across MATERIAL, SUBMISSION_ATTACHMENT, and LEGACY_UNCLASSIFIED; materials inclusion/exclusion and existing status policy; ready-files FILE/READY/non-deleted rules across purposes; invalid-view 400; member authorization before resource access; `createdAt desc`; view-independent full-space FILE quota; and no purpose, storage key, or signed URL in the response. Existing client grouping and five-row per-group pagination unit assertions pass. Standard `tsx` hit the documented Windows ENOMEM before discovery; unchanged suites passed with the temporary preload.
- At the D0c checkpoint, D0d was next and unstarted; D0d is complete now. D0e and G3 remain unstarted. Historical D0c/D0b evidence below is unchanged.

## D0b verification checkpoint (completed 2026-10-08)

- PASS: 18/18 focused F1 storage tests, 43/43 complete Learning Hub integration tests with route smoke, 97/97 complete Learning Hub unit tests, `npm run typecheck`, targeted ESLint, and `git diff --check`. Production build, full repository lint, and the five legacy regression scripts were not rerun for D0b. Provider calls are mocked; no shared database or real storage provider was touched.
- Coverage proves explicit `MATERIAL` and `SUBMISSION_ATTACHMENT`, omitted-purpose `LEGACY_UNCLASSIFIED`, reserved-value/unknown/malformed rejection before reservation or provider access, authorization before protected provider behavior, unchanged advisory-lock/quota ordering, and unchanged purpose through READY, quarantine, provider failure, orphan cleanup, and soft delete. Existing F1 coverage continues to prove expiry, downloads, cleanup retry, and race behavior; G2 unit coverage continues to prove purpose-independent READY same-space FILE eligibility.
- The standard Windows `tsx` command failed before discovery with the documented `uv_os_get_passwd` ENOMEM. The suites passed unchanged with the documented temporary `process.geteuid` preload, which was removed afterward. At the 2026-10-08 D0b checkpoint, D0c scoped reads were next; D0d, D0e, and G3 were unstarted then.

## D0a verification checkpoint (completed 2026-10-07)

- PASS: Prisma schema generation and validation, `npm run typecheck`, 21 focused D0a tests after the verifier regression repair, targeted ESLint, and `git diff --check`. Prisma's schema-to-schema SQL diff creates exactly the proposed enum and non-null legacy-default column; the reviewed manual SQL wraps those statements in a transaction.
- PASS: the guarded verifier completed migration 006 clean and representative legacy database execution, classified/old-writer insert checks, unknown-enum rejection, rollback success/refusal, injected-failure atomicity, and run-owned cleanup on the approved disposable Supabase TEST project. The first attempt exposed and then regression-covered a verifier-only `DO $$` replacement-string defect; migration 006 and rollback SQL were unchanged. The final full rehearsal exited successfully. Historical B1/G1/F1/F2/G2 results below are unchanged.

## Status vocabulary

- `BASELINE PASS` or `BASELINE FAIL`: command executed during Task 00.
- `PLACEHOLDER`: coverage required by a future task; no executable test exists yet.
- `PARTIAL PASS`: part of the requirement has executable passing evidence, while explicitly assigned coverage remains pending in a later task.
- `PASS` or `FAIL`: reserved for an implemented, executed test with recorded evidence.

## Historical D0e checkout checkpoint and count rule (2026-10-14)

The current checkout includes completed D0a, D0b, D0c, uncommitted D0d work, UX1, UX2, D0d-F1 repairs, and uncommitted D0e. Status: D0a PASS; D0b PASS; D0c PASS; D0d automated verification through F1 PASS with known limitations; D0e backend implementation/verification complete, backend independent audit `PASS WITH FINDINGS` (LOW only), UI repair verification PASS, and owner-reported M01-M05 PASS. The four real PostgreSQL races are controlled evidence, not exhaustive schedule coverage; the backend audit reviewed test source/evidence without rerunning database tests. No independent UI re-audit or D0e production build ran. The UX2 owner-acceptance block remains historical; the owner later traced missing content to directly inserted incomplete legacy/test tasks and observed correct content on a newly populated task. The owner reports all D0d browser smoke PASS, including G2 blocked-request failure/retry and private file download, plus P1-01 upload success after task navigation and failure/retry recovery, and P1-02 pending G2 editing lock, task navigation, failure recovery, and retry. These browser results are owner-reported, not independently reproduced automated results. F1 did not rerun the build; UX2's build PASS remains earlier evidence. G3 NOT STARTED. No next task has been selected. G1 implements LH 040 with Prisma generate/validate, typecheck, 62 Learning Hub unit tests, 39 integration tests, all five legacy regressions, targeted ESLint, production build, and migration 005 forward/rollback rehearsals all PASS. The F2 pagination repair changed only an implementation-coupled test assertion and did not alter production behavior. The verified B2/C1 repair established a 77-error/32-warning unrelated legacy baseline. After the isolated `LearningResources.tsx` dependency micro-repair, the recorded full-lint result was 77 errors/32 warnings; D0b did not rerun full lint. Except where this section explicitly states a current observation, suite counts and command results below remain historical evidence from their named task checkpoints and must not be rewritten to current totals.

The unit-suite count moved from D0b 97 to D0d 96 because the D0d submission UI test edit reduced that file from six to five top-level test declarations, removing the old render/loading attachment-request assertion. The discovery script and scope are unchanged, and no skipped-test markers were found. This is a confirmed test-count change, not evidence of a discovery-scope or skipped-test regression.

## Test ladder

| Level | Coverage | When required |
| --- | --- | --- |
| T0 | Prisma generate and validate | Schema/client changes |
| T1 | Typecheck and targeted unit/state tests | Every code task |
| T2 | Service/route integration with mocks or disposable DB | Domain, authorization, storage, settlement |
| T3 | Standalone legacy regressions | Any task touching an existing flow |
| T4 | Lint and production build | UI/API/cross-module task end |
| T5 | Full suite, migration matrix, E2E, reconciliation | End of block, pre-pilot, release |

## P0 requirement coverage

Every P0 LH requirement maps to implementation tasks and explicit placeholders below.

| Requirement | Task(s) | Unit/state placeholder | Integration/security/compatibility placeholder | Regression placeholder | Status |
| --- | --- | --- | --- | --- | --- |
| LH 001 | C1 | `LH001-U` token entropy/hash, expiry, usage | `LH001-I` create; `LH001-S` session/self/third-member auth | Invite delivery/provider failure preserves state | C1 PASS; no delivery/provider coupling added |
| LH 002 | C1, C2 | `LH002-U` token state transitions | `LH002-I` preview/accept; `LH002-C` concurrent/idempotent accept | Signup return and existing-space behavior | PASS: C2 covers Vietnamese creator/recipient UI, encrypted logged-out continuation, idempotent server acceptance, stale-state privacy, back navigation, mobile/focus labels, and first Booking action |
| LH 010 | B1, B2, D1; T3-B, T3-C, T3-D | `LH010-U` create/reuse decision | `LH010-I` pair membership; `LH010-L` old Booking/null compatibility | Discover/Booking creation still works | Historical B1/B2 PASS; D1 authorized shell and Booking context PASS; C2 Bring Your Pair PASS. T3-B optional skill/origin COMPLETE: 71 focused tests and 45 distinct PostgreSQL cases, evidence above. T3-C automatic confirmation linkage is technically verified; T3-D setup is COMPLETE and Founder accepted. |
| LH 011 | B1, B2, D1 | `LH011-U` normalize/rename/archive/map | `LH011-I` member auth; `LH011-L` topic/history provenance | Skill moderation/public catalog unchanged | Historical B1/B2 PASS; D1 PASS for authorized topic display, empty/archived read states and long-content UI. Slice 1 Topic management UI is owner-accepted with the conditional P3 limitation above. |
| LH 012 | B2, D1 | `LH012-U` objective/DoD validation/version | `LH012-I` member auth; `LH012-C` optimistic-lock conflict | Booking note and UI long-text behavior | Historical B2 PASS; D1 PASS for objective/definition display, empty and long-Vietnamese UI. Slice 2 versioned Objective/DoD UI is owner-accepted with S05 deferred above. |
| LH 020 | E1, I1 | `LH020-U` mode/checklist rules | `LH020-I` Booking integration and immutable-after-delivery guard | `LH020-R` legacy Live/Calendar/Meet/cancellation | E1 PASS WITH KNOWN LIMITATION: LIVE/HYBRID use the locked AvailableSlot path with no manual fallback; EXERCISE_REVIEW and legacy manual creation remain compatible; three evidence/timing contracts, member-pair linkage, stable snapshots, null-mode compatibility, provider/lifecycle regression, and the early direct-create guard pass. I1 fulfillment transitions remain pending |
| LH 030 | F2 | `LH030-U` HTTPS normalization/validation | `LH030-I` member CRUD; `LH030-S` XSS/SSRF/no-fetch | Safe external navigation and deleted link | PASS: normalized HTTPS-only links; dangerous schemes rejected; membership, space-scoped references, uploader-only soft delete, safe navigation, and no-fetch policy covered. |
| LH 031 | F1, F2 | `LH031-U` MIME/extension/size/key/quota | `LH031-I` signed upload/finalize; `LH031-S` spoof/path/expiry | Orphan cleanup and provider failure | PASS: F1 provider boundary plus F2 quota/lifecycle/uploader/topic/time UI and direct private upload/finalize flow. |
| LH 032 | F1, F2 | `LH032-U` TTL/deleted-state rules | `LH032-I` download issuance; `LH032-S` non-member/IDOR | Archived member and expired URL | PASS: F2 requests F1 download only after user action; lists/activity exclude signed URLs/storage keys and F1 denies deleted files. |
| LH 040 | G1 | `LH040-U` role/deadline/criteria | `LH040-I` create/update; `LH040-S` member/assignee auth | Archived-space read/write; no G1 notification | PASS: create/list/version-checked edit, active-pair/Booking/topic checks, independent dueAt, and START/CANCEL-only transitions. Prisma generate/validate, 62 unit tests, 39 integration tests, five legacy regressions, targeted ESLint, build, and migration 005 forward/rollback rehearsals passed. |
| LH 041 | G2 | `LH041-U` current Submission/revision rules | `LH041-I` text/link/file flow; `LH041-C` concurrent resubmit | Task status and attachment authorization | PASS: first submit, revision gating/count, session author, wrong-space/non-ready file, unsafe URL, empty input, closed task, concurrent claims, event dedupe, mobile draft/validation controls; unit/integration/regression/typecheck/lint/build passed. |
| LH 042 | G3 | `LH042-U` reviewed/revision outcomes | `LH042-I` reviewer auth and state; private content guard | `LH042-R` public Review/Trust unchanged | Implementation COMPLETE; historical automated evidence PASS; 2026-10-16 real PostgreSQL R1-R5 (seven controlled cases), side-effect assertions and cleanup PASS; owner-reported manual G3-M01 through G3-M13 13/13 PASS, not independently reproduced or automated. M08 is UI permission verification. See the historical G3 checkpoint and IMPLEMENTATION_STATE. |
| LH 050 | H1 | `LH050-U` scope/visibility/version | `LH050-I` note CRUD/member auth; `LH050-C` lost update | Archived read, XSS, long Vietnamese | COMPLETE: migration 007 TEST rehearsal and STAGING application PASS; initial full suites 123/123 unit and 58/58 integration PASS; latest H1-11 focused 9/9 unit and 2/2 route PASS; owner-reported H1-01–H1-20 20/20 browser PASS (H1-09/11/15 retested); no independent browser automation or PRODUCTION migration |
| LH 060 | H2 | `LH060-U` event shape/dedupe/redaction | `LH060-I` ordered authorized activity query | `LH060-R` chat remains separate | PASS WITH KNOWN LIMITATION: active-member feed, cursor/redaction/dedupe/deletion/archive tests; fulfillment writer awaits I1 and private-note existence is omitted |
| LH 070 | I1, I2, I3 | `LH070-U` transition/mode eligibility | `LH070-I` deliver/accept/revise/dispute; `LH070-X` concurrent retry/reconciliation | `LH070-R` cancellation/no-show/ledger | PLACEHOLDER |
| LH 080 | K1 | `LH080-U` derived grouping/filter/rebook | `LH080-I` participant history; `LH080-L` legacy null rows | Dashboard/history/profile rendering | PLACEHOLDER |
| LH 090 | J1 | `LH090-U` event/deep-link/dedupe rules | `LH090-I` recipient/auth/retry | `LH090-R` legacy read state/provider failure | PLACEHOLDER |
| LH 100 | A1, M1 | `LH100-U` support permission/audit fields | `LH100-I` report flow; `LH100-S` no bulk private access | Admin role and dispute resolution | PARTIAL PASS: A1 has executable server-session and database-backed admin authorization coverage. M1 support-permission/audit, no-bulk-private-access, and dispute-resolution coverage remain pending. |

## Required cross-cutting suites

| Suite | Cases | Owner | Status |
| --- | --- | --- | --- |
| Authorization | Unauthenticated, suspended, spoofed actor, non-member IDOR, archived member, admin reason/audit | A1, A2, B2, M1 | A1 PASS for server session/chat/admin; A2 PASS for private conversation/user authorization; B2 PASS for active LearningSpace membership, including readable archived spaces, while nonmembers/inactive memberships are denied; M1 cases remain |
| Migration | Clean DB, representative legacy rows, nullable Booking fields, rollback, no row loss | B1, G1, D0a | PASS: B1 migration 004; G1 migration 005 forward/rollback with staging restored post-G1; D0a migration 006 clean/legacy forward, guarded/safe rollback, defaults/classifications, relationship preservation, injected-failure atomicity, and cleanup. |
| Mode transitions | All allowed/forbidden transitions for LIVE, EXERCISE_REVIEW, HYBRID | E1, I1 | E1 PASS for selection contracts and mode immutability after delivery; I1 transition mutations remain pending |
| Settlement | Double click, concurrent request/cron, dispute, rollback, ledger reconciliation | I2, I3 | PLACEHOLDER |
| Storage | MIME/extension mismatch, size/quota, orphan, expiry, delete, filename/path, provider failure | F1, F2 | PASS: F1's 10 provider-mocked service cases plus F2 resource link/file UI, quota/lifecycle display, on-demand download, and no-storage-key/no-signed-URL list/activity boundary. F2 consumes F1's abstraction and has no direct S3 dependency. |
| UI/accessibility | Empty/loading/error, mobile, keyboard/focus/labels/contrast, long Vietnamese | C2, D1, F2, G2, K1 | C2/D1/F2 PASS for their owned route states, responsive/focus-visible UI, labels, quota/empty/error states, safe resource actions, and long Vietnamese content. G2 PASS for mobile form, loading/error retry, file selection, duplicate-click guard, and draft-preserving validation; K1 coverage remains pending. |
| Analytics/privacy | Event definitions, dedupe, raw counts, no private content | L1, M1 | PLACEHOLDER |

## Task F1 storage evidence (2026-09-20)

- `npm run typecheck`: PASS, exit 0. `npm run test:learning-hub`: PASS, 41 tests. `npm run test:learning-hub:integration`: PASS, route smoke plus 35 tests, including ten F1 provider-mocked cases. `npm run test:regression`: PASS, all five scripts. Targeted ESLint over F1 library/test TypeScript: PASS, zero findings. `npm run build`: PASS, 35 generated pages and the known middleware warning.
- The F1 integration fixture uses an in-memory repository and mocked provider; it sends no data to S3, the configured database, or a production bucket. It covers unauthenticated and nonmember denial before provider access, MIME/extension/Office/SVG rejection, oversize/quota/traversal, five-minute upload and ten-minute download expiry, provider-confirmed finalize, archived-member read, deleted resource denial, missing/stale orphan, quarantine, deletion racing with finalize, and provider signing/promotion/removal failure.
- The first production build failed on F1's collection route context type. The type was corrected and the full build passed. The standard Windows `tsx` run failed before test discovery with the previously documented `os.userInfo()` ENOMEM; the unchanged suites passed using a temporary compatibility preload, subsequently removed. Later lint reconciliation confirms F1 has zero findings; the 151-error/34-warning full-repository result is entirely 77/32 unrelated legacy debt plus 74/2 B2/C1 debt.

## Task F2 resource evidence (2026-09-21)

- `npm run typecheck`: PASS. `npm run test:learning-hub`: PASS, 44 tests. `npm run test:learning-hub:integration`: PASS, 35 tests after route smoke. `npm run test:regression`: PASS, all five scripts. Targeted ESLint: PASS. `npm run build`: PASS.
- LH 030, LH 031, and LH 032 are implemented. Coverage includes HTTPS normalization and dangerous-scheme rejection, participant authorization inherited and enforced at the resource/file boundaries, upload-finalize ownership, deleted-file denial, quota and safe lifecycle display, empty/error/mobile states, long Vietnamese filenames, privacy-safe resource activity dedupe, and LearningSpace page regression.
- Resource lists and LearningActivity metadata contain no signed URL or private storage key. Downloads remain issued only on demand through F1 after authorization. F2 consumes the F1 storage abstraction/API and has no direct AWS SDK or S3 dependency.
- Historical F2 checkpoint wording: fulfillment, settlement, notes, tasks, and submissions were pending and G1 was next. G1 and G2 are now complete; Submission review remains G3 scope.

## Later full-lint reconciliation (2026-09-20)

- `npm run lint` reports 151 errors and 34 warnings. The unchanged unrelated legacy baseline is 77 errors and 32 warnings. The additional 74 errors and two warnings are genuine Learning Hub debt introduced by B2/C1, not pre-existing unrelated debt, newly visible untracked files, generated/temp files, or a lint-scope/configuration change.
- B2 contributes 46 errors and one warning: `src/lib/learning-space-service.ts` (22/1), `src/lib/learning-space-route-handlers.ts` (5/0), and `tests/learning-hub/unit/learning-space-service.test.ts` (19/0). C1 contributes 28 errors and one warning: `src/lib/learning-invite-service.ts` (12/1), `src/lib/learning-invite-route-handlers.ts` (2/0), `tests/learning-hub/unit/learning-invite-service.test.ts` (13/0), and `tests/learning-hub/integration/learning-invite-continuation.test.ts` (1/0).
- At this 2026-09-20 checkpoint, all 74 errors were `@typescript-eslint/no-explicit-any`; the two warnings were known unused variables. F1 files had zero lint findings. The lint script, ESLint configuration, and installed lint package versions did not change. The B2/C1 findings were repaired in isolation on 2026-09-21 before F2; the 151/34 count remains historical evidence only.

## B2/C1 lint repair verification (2026-09-21)

- Targeted ESLint across the seven repaired B2/C1 files: PASS, 0 errors/0 warnings. Full `npm run lint`: 77 errors/32 warnings, exactly the unrelated legacy baseline.
- `npm run typecheck`: PASS. `npm run test:learning-hub`: PASS, 41 tests. `npm run test:learning-hub:integration`: PASS, route smoke plus 35 tests. `npm run test:regression`: PASS, all five scripts. `npm run build`: PASS, 35 generated pages with the existing middleware warning.
- The `tsx` suites used the previously documented host-only `.codex-tsx-preload.cjs` containing `process.geteuid = () => 0` through `NODE_OPTIONS`. The untracked helper was removed after the suites and is not a product/runtime dependency. No test was skipped or weakened.

## Historical B2 realtime reconciliation

`tests/learning-hub/integration/realtime-authorization.test.ts` now covers unauthenticated LearningSpace-channel denial before provider access, nonmember denial, active-member authorization, inactive-member denial, and active-member authorization for readable archived spaces. The post-C1 suite result is 23 unit tests, 17 integration tests, and five legacy regressions passing.

## Historical Task 00 baseline evidence

| Command/test | Result |
| --- | --- |
| `npm run db:generate` | BASELINE FAIL: Windows EPERM replacing Prisma query-engine DLL |
| `npx prisma validate` | BASELINE PASS |
| `npm run lint` | BASELINE FAIL: 78 errors and 32 warnings |
| `npx tsc --noEmit` | BASELINE PASS |
| `npm run build` | BASELINE PASS; middleware deprecation warning |
| Five `scripts/test-*.cjs` offline regressions | BASELINE PASS; exact results in `IMPLEMENTATION_STATE.md` |

## Canonical commands

Task 01 created and self-tested the core commands. B1 adds `npm run test:learning-hub:migration`, which requires an explicit local `DISPOSABLE_TEST_DATABASE_URL`, refuses shared/remote endpoints, and never prints secrets. The credential-free B1 migration verification used isolated in-memory PostgreSQL and removed its temporary runtime afterward.

G1 migration 005 was additionally rehearsed manually against the owner-approved staging database through `DIRECT_URL`. That staging rehearsal is separate from the canonical disposable-database migration test command and does not change its safety requirements.

## Historical Task 01 canonical commands

Run these exact commands from the repository root:

- `npm run typecheck`
- `npm run test:learning-hub`
- `npm run test:learning-hub:integration`
- `npm run test:regression`

The unit suite uses `node:test` via the existing `tsx` dependency. The integration command first runs `scripts/test-learning-hub-smoke.ts`, which imports legacy routes and prints prerequisite names only. It does not load dotenv, connect to Prisma, call providers, or write data. Future database-writing tests require an explicit `DISPOSABLE_TEST_DATABASE_URL`; they must reject production/shared URLs and never print secrets.

## Historical Task A1 evidence

| Test/command | Result |
| --- | --- |
| `tests/learning-hub/unit/server-authorization.test.ts` | PASS: 401 missing session; participant 403/404; admin USER/suspended denial and ADMIN success; future membership lookup uses session ID |
| `tests/learning-hub/integration/chat-authorization.test.ts` | PASS: spoofed conversation query blocked; nonparticipant cannot list/read/mark-read; sender/read viewer from session; legitimate list/read/send; Booking-to-chat association |
| `npm run test:learning-hub` | PASS: 7 tests |
| `npm run test:learning-hub:integration` | PASS: import smoke plus 6 tests |
| `npm run test:regression` | PASS: all five legacy regression scripts |
| `npm run typecheck` | PASS |
| Targeted ESLint on changed production/A1 test TypeScript | PASS |
| `npm run lint` | KNOWN PRE-EXISTING LIMITATION: 77 errors, 32 warnings; no changed production/A1 test TypeScript finding |
| `npm run build` | PASS; existing middleware deprecation warning |

## Historical Task A2 evidence

| Test/command | Result |
| --- | --- |
| `tests/learning-hub/unit/realtime-cron-security.test.ts` | PASS: private-only names; missing/invalid/valid cron secret; production bypass denial; explicit non-production test path; no security-boundary logging |
| `tests/learning-hub/integration/realtime-authorization.test.ts` | PASS: unauthenticated denial; guessed conversation/user denial; participant success; user-channel ownership; public/unknown denial; LearningSpace deny-by-default |
| `tests/learning-hub/integration/cron-route-security.test.ts` | PASS: missing/invalid auto-complete authentication stops before data access; valid request preserves empty-batch response |
| Chat/notification realtime regressions | PASS: chat publishes the existing message payload on a private conversation channel; cancellation publishes existing payloads on private user channels without note/file/task/resource/secret fields |
| `npm run test:learning-hub` | PASS: 11 tests |
| `npm run test:learning-hub:integration` | PASS: route smoke plus 12 tests |
| `npm run test:regression` | PASS: all five legacy regression scripts |
| `npm run typecheck` | PASS |
| Targeted ESLint on changed TypeScript | PASS with 0 errors and one pre-existing chat hook warning |
| `npm run lint` | KNOWN PRE-EXISTING LIMITATION: unchanged 77 errors and 32 warnings |
| `npm run build` | PASS: 30 routes including `/api/pusher/auth`; existing middleware deprecation warning |

## Historical Task B1 evidence

| Test/command | Result |
| --- | --- |
| `npm run db:generate` | PASS with Prisma 5.22.0 binary engine; avoided the DLL held by the running dev server |
| `npx prisma validate` | PASS |
| Prisma HEAD-to-working-schema diff | PASS: generated DDL and reviewed migration 004 contain the same enums, columns, tables, indexes, and foreign keys |
| `tests/learning-hub/unit/learning-hub-schema-contract.test.ts` | PASS: ten models, exact mode/fulfillment enums, nullable Booking fields, no member role/pair-skill unique, explicit delete behavior, no Booking update/status alteration |
| Clean disposable migration | PASS: empty pre-B1 schema upgraded to ten Learning Hub tables and eight nullable Booking columns |
| Representative legacy migration | PASS: all six legacy status rows and legacy query payloads retained; every new Booking field remained null |
| Domain invariants on disposable DB | PASS: same pair/primary skill inserted into two spaces; archived space/topic remained readable; free-form topic created no Skill |
| Rollback rehearsal | PASS: new tables/columns/types removed; legacy BookingStatus labels retained |
| `npm run typecheck` | PASS |
| `npm run test:learning-hub:integration` | PASS: route smoke plus 12 tests |
| `npm run test:regression` | PASS: all five legacy scripts |
| `npm run build` | PASS: 30 routes; existing middleware deprecation warning only |
| Full `npm run lint` | KNOWN PRE-EXISTING LIMITATION: 77 errors and 32 warnings baseline; not weakened or hidden |

## Historical Task B2 evidence

- PASS: tests/learning-hub/unit/learning-space-service.test.ts covers two-member capacity, repeated-pair spaces, non-forced reuse, session-bound non-member denial, 409 optimistic conflict, topic-reference preservation, primary-skill audit, and null legacy Booking compatibility.
- PASS: npm run typecheck, npm run test:learning-hub (17), npm run test:learning-hub:integration (12), npm run test:regression (five scripts), and production build.
- Later correction (2026-09-20): the full-repository result is now classified as 77/32 unrelated legacy debt plus 46/1 B2 and 28/1 C1 lint debt. This correction does not alter the historical command results above; The isolated B2/C1 repair was subsequently verified on 2026-09-21 before F2

## Historical Task E1 evidence

- `tests/learning-hub/unit/learning-mode-contracts.test.ts` PASS: exact LIVE, EXERCISE_REVIEW, and HYBRID artifact sets; delivery/review timing; dispute blocking; null legacy mode; and post-delivery mode immutability.
- `tests/learning-hub/integration/learning-booking-integration.test.ts` PASS: server-session-shaped pair authorization, outsider/mismatched-pair/topic denial, advisory lock, stable topic/objective snapshots, all three initial modes, legacy null-mode no-op, AvailableSlot lock ordering, Meet/Calendar acceptance source, cancellation/dispute reachability, fixed one-GP escrow, and unchanged cron source.
- PASS: `npm run typecheck`; `npm run test:learning-hub` (37); `npm run test:learning-hub:integration` (23 after smoke); `npm run test:regression` (five scripts); targeted ESLint; and production build (34 pages).
- Historical E1 result: full `npm run lint` reported 151 errors and 34 warnings, with no finding in E1 TypeScript files and no weakened assertion or lint scope. Later reconciliation attributes the added 74 errors/two warnings to B2/C1, retains 77 errors/32 warnings as unrelated legacy debt, and confirms no lint-scope change.

## E1 narrow AvailableSlot repair evidence

- `tests/learning-hub/unit/learning-booking-scheduling-ui.test.ts` PASS: linked LIVE/HYBRID route to AvailableSlot, complete selection forwarding, empty/stale no-fallback behavior, EXERCISE_REVIEW and legacy manual routing, and the unchanged mentor-profile call.
- `tests/learning-hub/integration/learning-booking-integration.test.ts` PASS: locked-slot mentor/time/slot authority, stale rejection before debit, one create/one debit structure under the row lock, early `createBooking` LIVE/HYBRID guard, EXERCISE_REVIEW eligibility, Calendar/Meet, cancellation/dispute, fixed GP, and unchanged cron.
- PASS: `npm run typecheck`; `npm run test:learning-hub` (41 with documented temporary host preload); `npm run test:learning-hub:integration` (25 after smoke with the same preload); `npm run test:regression` (five scripts); targeted ESLint; and production build (34 pages).
- KNOWN LIMITATION: standard `tsx` still fails before test discovery on this Windows host because `os.userInfo()` returns ENOMEM. No test was skipped or weakened; the temporary compatibility preload was removed. The prior full-lint count/delta remains visible and was not rerun for this narrow repair.
## I1 / LH 070 checkpoint (2026-10-21)

Initial implementation checkpoint: PASS WITH KNOWN LIMITATION. Focused 9/9 service/route tests cover every normal and forbidden fulfillment edge, null linked and null legacy rows, role/session-shaped authorization, mode evidence, revision loop, retry/stale version, competing delivery and acceptance, duplicate conditional claims, cancellation/dispute freeze, activity redaction, and malformed API input. Full Learning Hub unit 148/148; integration 63/63 plus route smoke; Prisma validate and offline schema diff; typecheck; targeted ESLint; five legacy regression scripts; production build; diff check PASS. At this initial checkpoint concurrent claims used an in-memory conditional update and migration 008 had not been applied. The subsequent real disposable PostgreSQL verification is recorded above. I2 GP settlement and I3 cron/deadline policy remain untested and pending.

## MVP Gap Repair Task 1 — initial implementation checkpoint (2026-11-01)

Automated evidence: Learning Hub unit 151/151 and integration 66/66 plus route smoke passed with the established temporary Windows tsx preload; standard launch hit the pre-existing uv_os_get_passwd ENOMEM. Tests exercise session identity, unauthenticated handler denial, query membership predicate and minimal fields, active/archived rendering, links, empty/loading/error markup and focus/responsive classes, alongside existing invite and shell regression coverage. Query and UI evidence is mocked/static; real database, interactive browser, keyboard and mobile viewport verification were not run. Legacy regression scripts passed. See IMPLEMENTATION_STATE for scope and limitations.

### Task 1 real PostgreSQL follow-up (2026-11-01)

Browser statements in this historical follow-up describe its evidence at the time; the later owner-reported manual cases are recorded below.

Preflight PASS: explicit dotenv TEST target `yxyipetjooqsysdhruut`, distinct from application targets; Prisma `SELECT 1`; required LearningSpace/member schema and LEFT enum; authoritative source and Linux Prisma Client schema parity. Focused real PostgreSQL test: **9/9 cases PASS, 10/10 TAP including parent**, with production `findListingSpaces` querying persisted synthetic rows. Cases: active A, active partner B, nonmember C, A's three Spaces without duplicates, archived status, REMOVED/LEFT exclusion, five-field metadata and private-content exclusion, injected session identity and handler 401, unchanged POST handler binding. Cleanup assertion: zero run-owned rows. Windows typecheck, focused ESLint and diff check PASS. POST compatibility also has the prior mock/regression evidence; no new POST mutation was performed. This closes only the real-database listing gap. Browser E2E, live middleware redirect, concurrency and migration were not tested.

### Task 1 account eligibility repair (2026-11-01)

Focused listing unit/handler tests passed **7/7** using injected account reads and the actual eligibility decision. They cover a still-valid session after suspension, Trust Score 29 denial, score 30 acceptance, missing-account denial, no listing read after denial, active and archived success payloads, nonmember isolation and spoofed query identity. Typecheck, targeted ESLint and `git diff --check` passed. The Windows test launcher used the established temporary getEUID preload, removed after the run. These are mocked account/listing boundaries, not real-session or database evidence. The earlier real PostgreSQL result remains evidence for the unchanged Space listing query only; the updated PostgreSQL test was not rerun for this repair.

### Task 1 owner-reported manual verification (2026-11-01)

The owner reports **16/16 PASS**: M01–M12 12/12 and M13–M16 4/4. Codex did not independently reproduce these cases or run Playwright. M12 used Chrome DevTools Network Request Blocking, not a full-page offline reload.

| Case | Owner-reported coverage and expected result | Result |
| --- | --- | --- |
| T1-M01 | Learning Hub entry | PASS |
| T1-M02 | Bring Your Pair invitation creation | PASS |
| T1-M03 | Invitation acceptance and Space creation | PASS |
| T1-M04 | Inviter finds Space | PASS |
| T1-M05 | Recipient finds Space | PASS |
| T1-M06 | Nonmember isolation | PASS |
| T1-M07 | Active/archived Space | PASS |
| T1-M08 | Back/Forward navigation | PASS |
| T1-M09 | Empty state | PASS |
| T1-M10 | Responsive layout at 375px, 768px and desktop | PASS |
| T1-M11 | Keyboard navigation | PASS |
| T1-M12 | API failure and Retry using Network Request Blocking | PASS |
| T1-M13 | Suspended user retaining an existing session: HTTP 403 | PASS |
| T1-M14 | Trust Score 29: HTTP 403 | PASS |
| T1-M15 | Trust Score 30: HTTP 200 | PASS |
| T1-M16 | Eligible account: HTTP 200 and normal My Spaces behavior | PASS |

Evidence remains separate: initial automated unit 151/151, integration 66/66 and five legacy regression scripts passed; post-repair focused authorization tests passed 7/7 with mocked account/listing boundaries. The real PostgreSQL listing test passed 9/9 (10/10 TAP including parent) before the repair; its updated account-read dependency has not been rerun against PostgreSQL and the earlier run does not prove the new account-status check.
