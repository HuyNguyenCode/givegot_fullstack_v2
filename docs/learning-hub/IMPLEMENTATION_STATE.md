# Learning Hub Implementation State

## Task 3 — Consolidated J1 Handoff

J1 is NOT STARTED. Use this handoff with the owner's “Đọc trước J1.docx” and current J1 Playbook prompt. The external document was unavailable at the checked Downloads location. T3-E/T3-F acceptance does not implement J1 or downgrade its original reliability requirements.

### Booking introduction and notification delivery

Only the winning committed Booking confirmation that actually creates a Space invokes introductions, using createdSpace, not existing linkage, same pair, status, creationOrigin or timestamp. One best-effort attempt per Booking participant is made; the Learner introduction replaces the ordinary confirmation notice for that event, while existing-Space confirmation retains its existing notice. Booking ID, Space ID and recipient form a logical identity, not an implemented durable dedupe key. This event is not a LearningSpace invitation.

Reuse existing Notification storage, createNotification, authenticated reads, read/unread state and NotificationBell 30-second polling. Private Pusher Booking events are separate from notification delivery. Persisted notifications can be retrieved through authorized reads. Recipient writer failures settle independently and cannot undo committed Booking/Space. The documented pre-isolation link-construction exception can reach the outer Booking catch after commit, skip email and misreport failure; no ordinary-data runtime reproduction was established. No durable notification dedupe, retry, post-process-failure recovery or exactly-once delivery exists; partial/missing delivery is possible. Founder accepted this Task 3 best-effort boundary, without changing future J1 requirements.

The BOOKING marker is /learning/{spaceId}?bookingSpaceIntroduction={bookingId}. Preserve notification ownership, actual Booking participation and linked Space, ACTIVE membership, independent destination authorization, popup, “Mở không gian học”, “Để sau” and ordinary notification navigation. Both Dashboard calendars use SessionDetailDialog. Resolution uses server-session identity, actual participation/linkage and ACTIVE membership; authorized PENDING or CANCELLED linked Bookings can provide entry. Unlinked/unauthorized targets have no CTA; lookup failure hides the CTA. Null skill does not block access; archived read policy remains. Link possession grants no authorization.

### Existing confirmation email and meeting behavior

Reuse the existing single Learner confirmation email guarded by Learner email and invoked after the winning commit. Only createdSpace adds an introduction via optional spaceUrl; existing-Space confirmation keeps ordinary email. Preserve subject, session details, Dashboard CTA and Meet guidance. src/actions/booking.ts, src/emails/BookingConfirmedEmail.tsx and src/lib/email.ts use Resend/sendEmail. Optional URL preparation uses new URL(getAppUrl()), HTTP/HTTPS, base.origin and encoded created Space ID at /learning/{spaceId}, without the popup marker. Existing sign-in continuation and independent authorization remain. NEXTAUTH_URL or localhost fallback is unchanged; invalid optional URL preparation does not independently suppress ordinary email, but malformed global configuration need not produce a valid Dashboard link. base.origin can discard a deployment path prefix. No Mentor/welcome email, provider, sender domain or preference model was added. Send invocation, provider acceptance and inbox receipt are distinct. Email failure does not undo committed data; no durable retry, dedupe, provider idempotency guarantee, outbox or recovery exists. Existing-Space Email Entry Enhancement is owner-deferred.

Calendar/Meet creation is attempted before the claim and may return null; the winner persists the available URL. Confirmation email keeps Dashboard-based Meet guidance; Dashboard visibility follows existing status, timing and URL conditions. The reminder route uses its existing eligibility and stored URL, with direct Meet CTA when available. Scheduler/frequency is unverified; an observed reminder does not establish scheduler configuration. No Calendar, reminder or cron changes are authorized here.

### Original J1 events and verification requirements

Eight future event groups: (1) LearningSpace invitation; (2) resource added; (3) Task assigned; (4) Task due soon; (5) submission received; (6) feedback ready; (7) delivery accepted; (8) auto settlement. Invitation follows a successful authorized invite; resource follows committed authorized creation; assignment targets the actual assignee; submission targets the authorized Task creator; feedback targets its authorized recipient; acceptance follows a committed I1 event; settlement follows the authoritative committed I2 event. Due-soon policy depends on separately approved deadlines/scheduling. Do not invent recipients, triggers or permanent Space roles.

Nine future verification categories, none marked PASS by Task 3: (1) one notification per event; (2) retry deduplication; (3) provider failure; (4) deep-link authorization; (5) wrong recipient; (6) due boundary; (7) notification read-state regression; (8) existing Booking notification regression; (9) no private payload leakage. Durable retry/deduplication cannot be replaced by best-effort calls. LearningActivity uniqueness is not Notification uniqueness; unprotected check-then-insert is not durable deduplication. Do not automatically retry non-idempotent operations.

Future J1 must assess committed authoritative events, correct recipients, event-derived identity, concurrent delivery, retry/recovery, domain rollback and provider failure, current authorization, private payloads, stale/inaccessible links and Booking notification compatibility. Never invalidate successful domain commits for provider failure or send success before commit. Do not expose private notes, Submission, Review or file content in subjects, previews, links or realtime payloads. Reuse approved mechanisms when suitable; new schema, durable storage, outbox/queue/worker, cron/schedule, provider, permission model, public API or domain transition requires separate owner approval.

Before Task due-soon work, confirm Task.dueAt semantics, eligible states, lead time, revision requests, changed/cleared deadlines, cancellation/completion, dedupe identity and approved scheduling; I3 does not automatically settle every Task reminder decision. For future email distinguish code capability, target-environment provider configuration, actual sending, approved channel/recipient policy and delivery/retry guarantees. No new email channels, Web Push, Mobile Push or infrastructure are implied. Reassess actual contracts after I2/I3.

### Accepted evidence and limitations

T3-E: 39 focused tests and Founder UAT 18/18 passed. TS07 accepted with known limitations: T3-C.2 checked sequential and competing claims with one Space; Founder observed repeat rejection and no extra introductions, but persisted Notification counts and concurrent delivery were not independently verified on real DB. T3-F: 14/14 focused tests and Founder LOCAL real-email/browser UAT 10/10; AC-15 PASS LOCAL, deployed origin and unrestricted delivery unverified. T3-G.1: Founder canonical unit 221/221 and integration 75/75 plus smoke; five legacy scripts passed after harness repair; typecheck, targeted ESLint and diff check passed in separate runs. Production build NOT RUN; no new real PostgreSQL, migration, provider or automated browser verification. Codex Windows ENOMEM remains unresolved. See TEST_MATRIX.

## Task 3 — Downstream compatibility handoff

I1/ADR 020: Space linkage alone does not enroll mode-aware fulfillment; ordinary linked null-mode Bookings keep legacy completion/GP and are not initialized LIVE. Generic Task completion is not Booking delivery or acceptance.

I2 is NEXT / NOT STARTED and requires separate owner authorization. Preserve legacy null-mode completion/payout, Booking amounts and financial records, mode-specific eligibility, authoritative delivery evidence, dispute/cancellation boundaries, atomic conditional idempotent settlement and TransactionLog integrity. Space linkage, generic activity or unlinked Task completion alone does not authorize settlement; Task COMPLETED is not fulfillment ACCEPTED. EXERCISE_REVIEW endTime is not settlement eligibility. Existing economics and settlement policy decisions remain unresolved; no pricing, timing or GP allocation is introduced.

I3 remains NOT STARTED. Preserve null-mode legacy cron eligibility and explicit-mode fulfillment/settlement policy; ADR 016/020 prohibit treating EXERCISE_REVIEW legacy timestamps as async deadlines. LearningTask.dueAt is independent of Booking scheduling. Do not repurpose Booking reminders for Task deadlines; actual reminder scheduler remains unverified.

K1 preserves persistent Space history, existing linkage, same-Space rebooking, archived read/rebooking policy, T3-C.4 visibility/order/pagination/detail, unlinked historical Bookings and independent Space/Booking Objective/DoD. No arbitrary pair reuse, Discover picker, historical backfill or transfer. A11 audit-only; ARCH-001/002 separate, with no proposed archive/restore rule adopted as current policy.

K2 supports nullable mutable Primary Skill and historical Booking snapshots/Topic references. Separate generic activity and Task/Submission completion from Booking fulfillment and authoritative settlement/ledger evidence; do not disclose private feedback, notes or files through aggregates or infer financial contribution from generic activity.

L1 preserves USER_INITIATED, BOOKING_CONFIRMATION and NULL unknown historical origin. USER_INITIATED is not exclusively Bring Your Pair; BOOKING_CONFIRMATION identifies approved automatic creation. No historical inference/backfill. Automatic Space, memberships and Booking linkage alone do not establish meaningful activation or completed learning loops; activation, learning-loop, rebooking and retention remain separate measures.

## T3-G.1 regression and T3-G.2 evidence reconciliation

T3-G.1 COMPLETE — PASS WITH KNOWN LIMITATIONS. T3-G.2 COMPLETE, committed at cc9b25c; T3-G.3 COMPLETE. Task 3 COMPLETE — ACCEPTED WITH KNOWN LIMITATIONS; final checkpoint commit PENDING. AC-20 PASS; I2 NEXT / NOT STARTED. I2, I3 and J1 remain NOT STARTED. No subsequent implementation starts automatically. T3-F was committed at dee726f; the G-F03 harness repair was subsequently committed at b3f1061. Push status is unverified.

G-F01 and G-F02 CLOSED / PASS: Founder-reported canonical PowerShell unit 221/221 and integration 75/75 plus route import smoke PASS supersede the incomplete Codex runs; Codex's ENOMEM host issue was not repaired. G-F03 CLOSED / PASS: strict cancellation harness loading failed on new T3-C/T3-E imports before assertions. The test-only scripts/test-cancellation-preview.cjs repair adds explicit commitBookingConfirmation and notifyBookingSpaceIntroduction mocks that record and throw on calls, plus a final assertion catching even swallowed exceptions. Strict unknown-dependency rejection and existing cancellation, refund, authorization and preview assertions remain. Cancellation script and all five canonical legacy scripts passed; diff check passed with a line-ending warning. No production code or database/provider behavior changed in that repair. Mock evidence is not exhaustive live cancellation or concurrency proof. G-F04 CLOSED / PASS with recovered detailed owner-supplied T3-A/A13 evidence below. G-F05 CLOSED: T3-F commit corrected. G-F06 CLOSED: the consolidated handoff enumerates all eight J1 event groups and nine verification requirements. No new product regression was confirmed; no offline regression execution blocker remains within accepted scope. See TEST_MATRIX for separately attributed runs.

## Recovered T3-A / A13 audit evidence

The Founder supplied the original detailed A01–A13 audit, based on the original Implementation Plan v1.1; the original audit was read-only and performed no tests, implementation, migrations, database operations or infrastructure changes. A13 is AUDIT COMPLETE, CONDITIONAL GO, HIGH effort, not approved or implemented. Historical source references are not newly verified line numbers.

The audit identified CancellationImpactDialog.tsx handleCancel (historically around line 88), which awaits success before the receipt and delays parent refresh until dismissal, as a possible future popup location; Dashboard cards, CancelBookingDialog, SessionDetailDialog and UnifiedDashboardCalendar were also considered. For an all-cancelled condition, PENDING, CONFIRMED, COMPLETED, MISSED and DISPUTED block eligibility. A zero-count query after success alone cannot identify the final concurrent cancellation; transition evidence or serialization, concurrent Booking creation/attachment and repeats require consideration. These are feasibility findings, not implemented rules.

Unused-Space assessment considered LearningTask, Submission, SubmissionReview, LearningResource, LearningNote, skill/detail update activity and historical setup changes. Visible feeds alone omit deleted/unready resources, private notes and cleared setup; creation bookkeeping is not user activity. Future eligibility must not reveal private-note existence or counts. Original provenance was insufficient; creator, Booking count, invitation absence and current content were rejected as sole inference. T3-B subsequently supplied nullable server-owned USER_INITIATED and BOOKING_CONFIRMATION, with NULL for unknown historical origin; it did not implement A13 eligibility or hiding.

The audit assessed durable per-Space/user Keep/Hide and presentation/dismissal state separate from membership/lifecycle; client-only storage is insufficient across devices. Cancellation/refund remains authoritative even if future eligibility or preference fails; hiding would affect only the choosing user's list, not membership, authorization, deletion or archive. Hidden-list and Unhide require separate approval. Future impact includes preference schema, eligibility/decision/restore APIs, transition evidence, listing/UI, concurrency with Booking and content creation, privacy, repeat prompts and receipt lifecycle. Outstanding owner decisions include dismissal persistence, hidden-list/restore UX, future activity in hidden Spaces, treatment of topics/incomplete uploads and approval of schema, cancellation evidence and listing changes. None is authorized or implemented.

## T3-F checkpoint and J1 handoff

T3-F is COMPLETE, Founder accepted and committed at dee726f. T3-G.1 and T3-G.2 are COMPLETE; T3-G.3 is COMPLETE; complete Task 3 through T3-G before the separate I2–L1 playbook. Nothing starts automatically. T3-F.1 read-only audit was GO; it changed no files, ran no tests, accessed no database and contacted no provider. The external Task 3 v1.1 document was unavailable; implementation used owner-approved requirements and reconciled repository records.

The winning committed confirmation uses confirmation.createdSpace, not a linked Space, origin, pair, status or timestamp inference, to add an introduction to the existing single Learner confirmation email when the Learner has an email address. There is no additional Mentor or welcome email. The existing React Email template accepts optional spaceUrl?: string and shows “Vào không gian học” only when supplied; existing-Space confirmations retain their prior email without a new-Space claim. Subject, session information, Dashboard CTA, Meet guidance, branding and footer remain. Production changes: src/actions/booking.ts and src/emails/BookingConfirmedEmail.tsx; focused test: tests/learning-hub/unit/booking-confirmation-email.test.ts.

Inside the existing email error boundary, new URL(getAppUrl()) accepts HTTP/HTTPS and combines base.origin with /learning/{encoded createdSpace.spaceId}. Invalid optional URL preparation leaves the ordinary email path available; a malformed global origin can still make its Dashboard link unusable. getAppUrl uses NEXTAUTH_URL or localhost:3000; LOCAL is accepted, while STAGING/PRODUCTION origin and unrestricted recipient delivery remain unverified release prerequisites. base.origin drops any configured path prefix: conditional non-blocking compatibility risk, proposed P3 only, no subpath requirement or runtime defect established. The email uses no T3-E marker. Existing pathname callback and independent server-session/ACTIVE-membership authorization remain; possession of the link does not grant access. Null skill and archived read policy are unchanged.

Resend and the existing sendEmail helper remain best effort. Email preparation and sending occur after commit; ordinary email failure does not undo Booking or Space. Send attempt, provider acceptance and inbox receipt are distinct. Winner-only invocation is retained, with no durable email deduplication, provider idempotency guarantee, retry, recovery, outbox, queue or worker; exactly-once delivery is not claimed. The separately documented T3-E pre-isolation notification-link failure can prevent reaching the email block. No claim covers all possible post-commit failures.

Supplementary Meet inspection: confirmation attempts Calendar/Meet before the claim; the URL may be null and the winner persists it. Confirmation email receives that value and provides existing Dashboard guidance, not a direct Meet CTA. Dashboard join visibility is 15 minutes before start through end, subject to existing status/time/URL conditions, not proof of Google access enforcement. The reminder route selects confirmed Bookings starting 10–15 minutes after execution and uses the stored URL for a direct Meet CTA when present, otherwise Dashboard. Founder supplied existing confirmation and reminder inbox evidence, including a reminder approximately 15 minutes before start. Actual scheduler/frequency is NOT VERIFIED; the route was not in the inspected vercel.json, which alone does not establish failure. Direct Meet omission is existing non-blocking behavior/limitation, original intent unverified; no T3-F repair. Meet, Dashboard timing, reminders and cron were unchanged.

Post-implementation external Booking diff review: PASS, no additional repair required. The optional template contract finding is CLOSED / PASS, supported by reported typecheck, rendering and Founder email/navigation results; Codex did not independently re-execute the full-file diff. Owner-deferred Existing-Space Email Entry Enhancement (previous working label T3-F.3) is not implemented or authorized and is not a failed criterion or T3-G prerequisite. Any future linked-Space CTA must not imply a newly created Space; timing and design remain undecided.

T3-F J1 handoff: preserve the existing confirmation event, Learner-only address guard, winner-only post-commit send, createdSpace condition, optional spaceUrl, getAppUrl configuration, ordinary Space destination, sign-in callback and independent authorization, and email failure and delivery boundaries above. Founder LOCAL real-email/browser acceptance is 10/10; deployed origin and unrestricted delivery remain unverified. Preserve Meet/reminder behavior and the unverified scheduler, conditional subpath risk and owner-deferred existing-Space CTA. Consolidation with T3-E is complete through T3-G.3; see the authoritative “Task 3 — Consolidated J1 Handoff” section above for use alongside the owner's “Đọc trước J1.docx”. J1 retains the eight event groups and nine verification requirements recorded there; neither T3-E nor T3-F best-effort limitations downgrade J1 reliability. No new J1 email policy, recipients, reminders, push channels or retry architecture is authorized.

## T3-E checkpoint and J1 handoff

T3-E is COMPLETE, Founder accepted and committed at 6a810f3. T3-F is COMPLETE, Founder accepted and committed; T3-G.3 is COMPLETE; I2, I3 and J1 remain NOT STARTED. T3-E started on feature/learning-hub-mvp at ffd3fc1 after T3-D checkpoint 714b69e. The original Task 3 v1.1 document was unavailable at its external path; implementation used the owner-approved J1-compatible contract and reconciled repository documentation.

A committed winning Booking confirmation that creates a new Space invokes one best-effort introduction attempt for each participant. The Learner introduction replaces the ordinary confirmation notification for that event; existing-Space confirmations retain existing behavior. Ordinary notification writer failures, including synchronous exceptions and rejected promises, are isolated independently per recipient: one failure does not prevent the other attempt, the existing email attempt or a successful Booking response. Notification failure cannot undo committed Booking or Space data. Existing email recipients and invocation remain unchanged. Existing Notification storage and createNotification are reused. NotificationBell polls every 30 seconds; successfully persisted notifications can be retrieved on return. Private Pusher Booking events are separate from notification delivery.

Post-UAT notification integration inspection: helper compatibility and ordinary writer failure isolation PASS by source inspection. The existing asynchronous rejected-writer test checks both recipient attempts; it does not execute acceptBooking, a real Notification insert or an email provider. No new runtime verification was performed. Conditional non-blocking risk: the introduction helper constructs its link before recipient isolation. If link construction throws, its rejection can reach acceptBooking's outer catch after commit, skip the email attempt and return success: false. This path is source-confirmed, but no reachable ordinary-data trigger was established and runtime reachability is NOT VERIFIED. Deferral is recommended; separate owner risk acceptance has not been established. This is not a reproduced runtime bug.

Post-UAT Dashboard integration inspection: server authorization PASS by source inspection. src/actions/notifications.ts resolveDashboardBookingSpace and src/lib/booking-space-access.ts derive the actor from the authenticated session and require actual Booking participation and ACTIVE membership in the actual linked Space; invalid, unlinked or unauthorized targets return null. The Promise<string | null> resolver contract is compatible with BookingSpaceEntry in src/components/SessionDetailDialog.tsx, and the destination independently authorizes access. A PENDING or CANCELLED Booking may provide entry to its existing linked Space when the actor remains authorized; no CONFIRMED-only rule applies. Existing tests use mocked query predicates and unavailable-target assertions; no independent live authenticated database verification occurred in the inspection. The Dashboard CTA is hidden when lookup fails, while other Booking operations remain available under their existing contracts. This is a non-blocking UX limitation; no retry or loading UI repair was authorized.

The BOOKING notification marker is /learning/{spaceId}?bookingSpaceIntroduction={bookingId}; popup actions are “Mở không gian học” and “Để sau”. Existing authenticated read actions enforce notification ownership; applicable server contracts check Booking participation and active Space membership, and the destination independently authorizes Space access. Ordinary notification navigation remains. Both Dashboard calendars reuse SessionDetailDialog. Null Primary Skill is non-blocking and existing archived Space read eligibility remains.

TS07 is ACCEPTED WITH KNOWN VERIFICATION LIMITATIONS. T3-C.2 real PostgreSQL verified sequential repeats and competing claims with one winner and one new Space. T3-E focused automated evidence covers winner-only dispatch, recipient attempts, no redundant Learner notification and no introduction on repeated, losing or failed confirmation. Founder browser verification observed rejection of the repeat, no duplicate Space and no additional introduction for either participant. Persisted Notification row counts and concurrent notification delivery were not independently verified on real DB; general retry/delivery deduplication was neither implemented nor verified. Exactly-once delivery is not claimed. See TEST_MATRIX for evidence and the original historical T3-C.3 result.

J1 handoff: the logical event identity comprises Booking ID, Space ID and recipient identity. Preserve the event condition, existing storage, authenticated reads, polling, marker, popup and Dashboard authorization, winner-only post-commit dispatch, independent recipient attempts and existing email behavior above. There is no durable notification event deduplication, automatic retry or recovery after post-commit process failure; delivery can be partial or missing. The owner accepts these limitations for T3-E, not as a reduction of J1's original reliability contract. J1 retains its eight event groups: LearningSpace invitation, resource added, Task assigned, Task due soon, submission received, feedback ready, delivery accepted and auto settlement. Preserve all nine original verification requirements, existing T3-E behavior and avoidance of redundant Booking introductions. No new email or deadline policy is authorized; Web Push and Mobile Push were not implemented. Consolidation with T3-F is complete through T3-G.3; see the authoritative “Task 3 — Consolidated J1 Handoff” section above for future J1 execution alongside the owner's “Đọc trước J1.docx”.

T3-A, T3-B and T3-C are COMPLETE. T3-D and T3-E are COMPLETE and Founder accepted; T3-E is committed at 6a810f3. T3-F is COMPLETE, Founder accepted and committed at dee726f. T3-G.1 is COMPLETE — PASS WITH KNOWN LIMITATIONS; T3-G.2 and T3-G.3 are COMPLETE; Task 3 is COMPLETE — ACCEPTED WITH KNOWN LIMITATIONS, final checkpoint commit PENDING; I2 is NEXT / NOT STARTED; I2, I3 and J1 remain NOT STARTED. TS07 is accepted with known verification limitations. See IMPLEMENTATION_STATE and TEST_MATRIX.

Deferred backlog, owner priority pending: Booking GivePoint Display awaits verified I2/I3 settlement and an agreed ledger interpretation. Auto-expand, page selection and highlight of a newly created Booking remain deferred.

Functional acceptance is recorded subject to known limitations. Final visual/design acceptance is not claimed. The broader Learning Hub UI/UX redesign remains outside T3-C.4.

## T3-D Space Setup UI checkpoint

T3-D is COMPLETE and Founder accepted. Existing approved Skill catalog loads after membership authorization. Both eligible active members can assign an unset Primary Skill or change it through the existing primarySkill PATCH, account eligibility, lifecycle, activity and expectedVersion contracts. Inline guidance is non-blocking; the shared Space version and existing details editor, archive/restore and T3-C.4 Booking behavior remain. No schema, migration, service or business-rule changes were required.

Six focused test files passed 38 tests; a subsequent shell rerun passed 7/7. These overlapping counts are separate. npm run typecheck, targeted ESLint and git diff --check passed. No real PostgreSQL or automated browser testing was performed for T3-D. Founder manual acceptance reported 17 PASS, 0 FAIL, 0 BLOCKED, 0 NOT RUN and 0 N/A, resolving the earlier manual-verification limitations. D-UAT-01–17 covered null-skill access, non-blocking setup, first assignment, persistence, change, cancel, shared version, other member visibility and mutation, conflict, archive/restore, Booking visibility/detail, Booking independence, historical preservation and failed update.

Open non-blocking finding: the UI distinguishes assignment from change using the fallback label “Chưa thiết lập”. An approved Skill with that exact name can receive assignment copy; persistence uses Skill ID. No persistence defect was reported.

Page/Shell Skill catalog compatibility: FALSE POSITIVE / CLOSED. The current page loads the approved Skill catalog and the current Shell accepts and uses the compatible skills prop. Separately, a Skill catalog query failure can propagate from page rendering; runtime impact was not verified. This source-level risk is non-blocking, deferral is recommended, and no repair was authorized.

## T3-C.4 accepted contract

The current/next summary and rebooking CTA remain. The authorized read-only detail dialog shows selected Booking participants, status, applicable mode, persisted Booking Objective and DoD, current Topic label, creation date and applicable Vietnam-local scheduled interval. Null mode has no mode label or field. Notes and meeting links are omitted. The collapsible open list counts PENDING/CONFIRMED only. EXERCISE_REVIEW remains eligible after its legacy endTime; null-mode, LIVE and HYBRID require endTime not elapsed. COMPLETED, CANCELLED, MISSED and DISPUTED are excluded. The entire eligible list sorts createdAt DESC, ID ASC before five-row pagination, without mode or status grouping. Current/next selection remains independent; Task and Note retain the full shared Booking array in its established order.

Space Objective and DoD are independent of Booking values. A new Space-originated Booking initializes Objective and optional DoD empty, accepts independent input, preserves drafts through validation or unsuccessful responses and clears submitted drafts after success. LIVE retains its required Objective; other existing mode rules remain. The form submits explicit null for empty permitted fields, preserves the Topic selector and same-Space active Topic validation, and uses existing snapshot persistence. Space values and historical Bookings are not rewritten. The shared service retains its omitted-field Space fallback for other callers. Ordinary Discover/Profile behavior remains. No schema or migration was introduced.

T3-C.4e owner manual results were 28 PASS, 1 FAIL, 1 BLOCKED and 2 NOT RUN. C4-20 network failure can leave submission loading and is owner-deferred. C4-16 was BLOCKED for lack of an eligible past-endTime PENDING/CONFIRMED EXERCISE_REVIEW fixture; the COMPLETED fixture was correctly excluded. F02-03 cross-midnight and F02-04 cross-year were manual NOT RUN, with reported automated coverage. TS03 subsequently passed by owner report; TS07 was outstanding at that checkpoint; subsequent T3-E acceptance is recorded above.

T3-C.4f.1 found Space-driven Objective prefill and Space DoD submission, with no independent DoD input or previous-Booking lookup. The original observed text source was not data-verified. T3-C.4f.2 passed 17 focused tests, typecheck, targeted ESLint and diff check. Windows tsx first failed before discovery with uv_os_get_passwd ENOMEM; the existing in-process workaround passed. Form assertions were static and snapshot checks used service fixtures. Latest owner retest reported 15 PASS, 0 FAIL, 0 BLOCKED, 0 NOT RUN and 1 N/A: BF-01 through BF-13 and BF-15/BF-16 PASS; BF-14 N/A because an unsuccessful server response could not be exercised manually. Earlier BF-03 FAIL and BF-06/BF-07 BLOCKED are superseded; the earlier missing Topic selector cause is unverified.

The read-only T3-C pre-commit diff audit passed with non-blocking findings, covering confirmation/linkage, authorization, list/detail, form, regressions and scope. It ran no tests and accessed no database. A source-confirmed low-severity presentation issue remains a proposed P3 deferral: when only eligible EXERCISE_REVIEW work has elapsed legacy endTime, the current/next empty text can imply no linked Booking while the open list counts it. This is not a confirmed data, filtering, authorization or linkage defect. Stale checkpoint and ordering documentation was reconciled.

Separate backlog: Booking Learning Information Management proposes optional Discover/Profile Objective/DoD and post-creation Objective/DoD/Topic editing inside the authorized Space by Mentor or Learner. PENDING remains read-only after submission; CONFIRMED is the proposed baseline for editing, and other statuses remain read-only. No two-party approval is proposed for the MVP. Additional restrictions will be reassessed during I2/I3 design. Implementation timing and technical assessment remain undecided; fulfillment-based restrictions are not approved policy. This is outside T3-C.4.

## Historical T3-C checkpoint (2026-11-28)

Task 1 and Task 2 are implemented. T3-A and T3-B are COMPLETE. T3-C.1 and T3-C.2 are PASS, and the separate typecheck repair passed. T3-C.3 originally yielded 10 PASS and 2 BLOCKED; subsequent owner evidence records TS03 PASS. I1 retains its recorded limitations. Earlier checkpoint statements are historical.

The production entry is acceptBooking in src/actions/booking.ts, which calls commitBookingConfirmation in src/lib/learning-booking-confirmation.ts. Its conditional future PENDING claim, status and Meet URL, new Space, two memberships, Booking attachment and creation/link activities are in one transaction. src/lib/learning-space-service.ts reuses persistSpaceForBooking for createSpaceForBookingConfirmation and the existing createFromConfirmedBooking. Automatic Spaces start with title "Không gian học", null skill/objective/DoD and BOOKING_CONFIRMATION origin. A successful ordinary unlinked null-mode Booking creates a fresh Space for its exact pair, including the existing manual Booking path. Existing Space-originated Bookings retain their link, mode and snapshots. Pending, rejected and pre-confirmation cancelled Bookings create no Space; historical confirmed unlinked Bookings are not backfilled. Cancellation after confirmation preserves the Space and data. Only the committed winner reaches the existing confirmation notification and email. Google Calendar/Meet remains before database confirmation.

T3-C.1 focused non-database verification passed 47/47. T3-C.2 real disposable PostgreSQL passed R01–R09, including a unique eventKey failure after actual writes that rolled back the transaction and two independent concurrent confirmation contexts with one winner, one Space, two active members and two activities. Eleven cleanup residue counts were zero and the final schema matched preflight. Real-runtime cancelBooking was not exercised by this runner; owner manual TS06 subsequently passed. Live Google/email, settlement and cross-operation races were not verified. See TEST_MATRIX.

The separate owner-approved repair of tests/learning-hub/postgres/learning-space-migration-009.test.ts resolved the earlier Error.code and ES2017 BigInt typecheck errors. npm run typecheck and the Founder/PO independent rerun passed with zero errors; diff check passed. Migration rehearsal was not rerun. B07 remains a manual SQL PASS and its automation diagnostic remains deferred.

T3-C.4 addresses the owner-observed visibility gap: the Space shows only the nearest Booking while a later rebooking was found in the Task Booking dropdown. No linkage defect was demonstrated in that checked scenario. Approved direction improves visibility and read-only inspection while bounding the list. The approved implementation retains the nearest summary, adds a collapsible five-row list and read-only dialog, and returns successful Space-originated bookings to the Space with feedback. No Booking rules, GP, fulfillment, settlement or mutation controls are authorized by this direction; a migration requires separate approval. Subsequent owner testing resolved TS03; TS07 was outstanding at that checkpoint; subsequent T3-E acceptance is recorded above.

A11 existing-partner independent Space feasibility is CONDITIONAL GO and remains unapproved. A13 user-controlled hiding is CONDITIONAL GO with HIGH effort and remains unapproved. Neither was implemented. BUG-01 remains P2 OPEN / DEFERRED, as do confirmation-versus-cancellation races. T3-C prevents duplicate confirmation locally, but Calendar/Meet can create an external event before a failed or losing database claim; this pre-existing exposure has additional post-provider write failure points. Provider compensation remains deferred. Application staging/production migration 009 parity and rollout remain unverified.


## Task 3 T3-B checkpoint (2026-11-24)

T3-A, T3-B.0, T3-B.1 and T3-B.2/R1 are COMPLETE. T3-B is COMPLETE; At the T3-B checkpoint T3-C was READY / NOT STARTED. Earlier checkpoint statements below are historical. Task 1 and Task 2 are implemented. I1 retains its recorded limitations; I2 and I3 remain NOT STARTED.

Migration 009 makes LearningSpace.primarySkillId and its Skill relation optional, preserving the restricted Skill foreign key and indexes. LearningInvite.primarySkillId remains required. Nullable creationOrigin has no default or backfill. USER_INITIATED is stamped server-side by B2 direct creation, B2 manual creation from a confirmed Booking, and fresh Bring Your Pair acceptance. At the T3-B checkpoint BOOKING_CONFIRMATION was reserved for the then-unimplemented T3-C automatic writer. NULL means unknown historical origin. Reuse, retry and edits preserve origin. It is not client-controlled or exposed by Space and Invite APIs; existing response fields are preserved and primarySkillId may be null. Detail and My Spaces show "Chưa thiết lập" for missing skill. Existing skill labels and title/objective/DoD editor remain; skill assignment UI belongs to T3-D.

T3-B.1 passed Prisma validation, generation 5.22.0, typecheck, static SQL and historical migration checks, diff check, and 71 focused tests (55 unit and 16 non-database integration across 11 files). The first Windows runner failed before discovery with uv_os_get_passwd ENOMEM; the in-process tsx/cjs bootstrap passed. No permanent host fix is claimed. Build and full application regression were NOT RUN. T3-B.1 did not execute SQL.

Disposable TEST PostgreSQL rehearsal passed 45 distinct cases: 44 automated across the initial and R1 runs and one Founder/PO manual PASS. A01–A12, B01–B06, B08–B09, P01–P04, C01–C02, D01–D08, E01–E05 and F01–F05 passed automatically. On 2026-11-24 B07 was accepted as PASS — MANUAL SQL VERIFICATION: an INSERT with NULL LearningInvite.primarySkillId returned PostgreSQL 23502; catalog showed text, NOT NULL and no default, and remaining_test_records was zero. The synthetic inviter establishes the NOT NULL invariant only, not a successful invitation workflow. The original automated B07 diagnostic remains unresolved and deferred; its assertion is intact. R1 uses T3_B2_RESUME_POST_009=1 without rerunning B07. This is non-blocking for T3-C. Runner: tests/learning-hub/postgres/learning-space-migration-009.test.ts.

Both rollback refusal conditions were independently verified under exclusive table lock: null skill and non-null origin. Each refusal preserved schema, fixture and existing data. Safe rollback restored NOT NULL and removed origin and enum while preserving relevant foreign keys, indexes, Space data, memberships and Booking links. Forward reapplication succeeded. Do not bypass guards by deleting Spaces, fabricating skills or clearing provenance. A compatible fix or roll-forward may be needed after relevant writes; older null-unsafe application code is unsafe once null-skill Spaces exist.

As last verified, disposable TEST has migration 009 applied with nullable skill/origin, both enum values, no origin default, preserved constraints/indexes, zero rehearsal fixtures and passing final catalog/data digests. Application STAGING and PRODUCTION were not accessed, verified or migrated by T3-B. Apply 009 to the relevant application database before deploying dependent code; consider automatic deployment triggered by Git push. Rehearsal does not establish deployment parity.

Seven later focused diff findings were reviewed and closed with no confirmed T3-B regression and no fixes. (1) publicLearningSpace generic compatibility was a false positive, with no unsafe serializer cast. (2) Invite acceptance preserves existing top-level and nested fields and fresh/reuse/retry/null-Space semantics while omitting only origin; LearningInviteJoin still uses space.id. (3) USER_INITIATED schema compatibility was verified on TEST; deployment remains a prerequisite. (4) Prisma type compatibility passed generation and typecheck; build was not run. (5) Internal origin omission is expected, with no dependent consumer identified and no exhaustive external audit claimed. (6) findShell compatibility showed no defect, with no complete real-session/real-Prisma page run. (7) findShell authorization showed no defect: the production loader awaits server-session ACTIVE membership before the query, no unprotected production caller was identified, selected private fields are unchanged, and tests cover rejection before query. Existing null Space on invite retry when lookup is missing and separate membership/query operations predate T3-B; neither is a confirmed new defect or blocker.

T3-C handoff: newly confirmed ordinary unlinked Bookings, including approved manual Booking paths, create exactly one new pair Space with null skill and BOOKING_CONFIRMATION origin. Do not reuse an arbitrary same-pair Space. Space-originated Bookings retain their link. No picker or historical backfill. Enforce approved linkage consistency and duplicate prevention without a general concurrency redesign; broader confirmation/decline race concerns remain deferred. Space linkage alone does not enroll fulfillment: ordinary linked Bookings retain learningMode = null and legacy completion/GP behavior. Space activity alone is not settlement evidence. A11/A13 remain unapproved; At the T3-B checkpoint T3-C through T3-G were unimplemented. T3-B did not modify Booking, cancellation, Calendar/Meet, slots, cron, GP, fulfillment, settlement or learning-artifact business logic; no full regression is claimed.


## Current G2 acceptance (2026-11-23)

**G2 Stale Task Submission Guard — ACCEPTED / CLOSED.** This checkpoint covers the focused G2 repair. Overall Learning Hub MVP acceptance is separate. I2 and I3 remain unstarted.

Every G2 POST requires `freshness.requirements` with `title`, `description`, `acceptanceCriteria`, `dueAt` and `topicId`, plus `freshness.previousSubmission` set to `null` for a first submission or `{ submissionId, revisionCount }` for a resubmission. Missing or malformed freshness returns HTTP 400. The existing Serializable transaction compares freshness before the conditional Task claim. Confirmed requirements changes return HTTP 409 with `TASK_REQUIREMENTS_CHANGED`. A stale revision identity returns HTTP 409 with `STALE_SUBMISSION_REVISION`. Other 409s retain the error-only envelope. Deadlines compare by effective timestamp and Topics by ID, including archived Topics. The comparison excludes `bookingId`. Same-value edits, exact reverts and status-only START remain eligible when the other submission conditions are met.

The frontend keeps a per-Task baseline of the requirements the learner viewed. Either typed stale conflict requires an explicit refresh that reads the current Task, Submission and Space archive state together. Failed, older or canceled results leave the baseline intact. Refresh preserves text, the HTTPS link and the READY attachment ID and label. It triggers neither an automatic POST nor a re-upload. The learner manually submits again using the retained draft and file. A successful POST resets the baseline for the next eligible revision window, and the G3 revision and review flow remains compatible.

Recorded evidence: **73/73** focused unit/UI, **6/6** in-process route integration, **10/10** real PostgreSQL cases and **10/10** Founder-reported manual browser QA (G2-01–G2-10). Typecheck, targeted ESLint and `git diff --check` passed at their recorded implementation checkpoints. See [TEST_MATRIX](TEST_MATRIX.md#lh-041-g2-founder-manual-browser-qa-2026-11-23) for the manual cases and November 22 automation evidence.

Post-implementation source audit closed the POST compatibility, requirements refresh and untyped 409 retry findings. The current frontend sends the mandatory baseline, the current refresh producer supplies the full response, and every manual retry after an untyped 409 is revalidated on the server. Incomplete HTTP 200 validation is a hypothetical risk. G5-F02 remains a separate unresolved P2 with a confirmed code inconsistency and unverified runtime impact. G2's refresh checks stale results before applying them. See [CHANGELOG](CHANGELOG.md#2026-11-23--g2-stale-task-submission-guard-acceptance-and-documentation-reconciliation) for the audit disposition.

## Historical G2 stale Task submission guard implementation (2026-11-22)

**PASS WITH KNOWN LIMITATION.** Every G2 POST requires `freshness.requirements` (title, description, acceptanceCriteria, dueAt, topicId) and `freshness.previousSubmission` (explicit null for first submission, or submissionId and revisionCount). Invalid preconditions return 400. The existing Serializable G2 transaction checks eligible Task and Submission records before its conditional version/status claim. It compares persisted requirements with normalized deadline timestamps and compares Topic IDs even when the Topic is archived. Booking is outside the comparison. Mismatches return 409 with `TASK_REQUIREMENTS_CHANGED` or `STALE_SUBMISSION_REVISION` before any write. Other conflicts retain the error-only envelope.

Learner details use a Task-keyed baseline. The explicit G2 refresh reads the scoped Task, current Submission and archive state together, discards canceled or older results, and presents the accepted requirements before a manual retry. Draft text, link and READY attachment ID and label stay in parent state. A successful POST clears the saved baseline so the next eligible revision captures its own snapshot. The separate G5-F02 refresh path remains deferred.

Verification used mocked transactions, in-process route handlers and UI helper/render tests. Focused unit/UI 73/73 and route integration 6/6 passed with the file-free Windows tsx workaround. Typecheck, targeted ESLint and diff check passed. Real PostgreSQL concurrency and interactive browser QA were outside this run.

### Focused PostgreSQL verification attempt (2026-11-22)

**BLOCKED at TEST connectivity.** The focused runner is `tests/learning-hub/postgres/learning-g2-stale-submission.test.ts`. Ubuntu under WSL ran it as `huynguyenquoc` in `/home/huynguyenquoc/givegot-test-linux` using Node 22.23.3, npm 10.9.9 and Prisma 5.22.0 with the Debian OpenSSL 3 engine. The final source manifest matched Windows byte-for-byte (`21667c6940eca87a66bb7b1e88ca17c3b458579f4043aa35ad0fb34530c73b4a`), and generated-client schema and imported dependency version checks passed. The Linux-local `.env` and dependencies were preserved.

Dotenv target checks confirmed `DISPOSABLE_TEST_DATABASE_URL` identifies TEST project `yxyipetjooqsysdhruut` and differs from both application targets. WSL DNS and TCP probes to the configured pooler succeeded. Two Prisma startup attempts returned P1001. A final single-connection attempt also failed with PrismaClientInitializationError on the initial SELECT 1. Live schema, a second usable PostgreSQL connection, and R1–R6 remain unverified. Fixture execution was never reached, so database cleanup was unnecessary. See TEST_MATRIX for the planned schedules and prior mock evidence.

**Post-resume retry — BLOCKED at live schema preflight.** The owner reported resuming TEST project `yxyipetjooqsysdhruut`. The unchanged runner passed source and target checks on both invocations. The first failed at SELECT 1 with `PrismaClientInitializationError`. After a 30-second startup wait, the one retry passed SELECT 1 and held two independent read-only PostgreSQL transactions on backends 6966 and 6965. The next query, which checks `information_schema.columns`, failed with Prisma `P1017`. Initial connectivity was demonstrated on the retry. Sustained connectivity and live schema prerequisites remain unverified. The fixture runner never started, so R1–R6 are unverified and no cleanup was needed.

**Focused retry — real PostgreSQL PASS, 10/10 cases.** The unchanged Linux runner exited 0 on disposable TEST project `yxyipetjooqsysdhruut`, run `g2-pg-7863e86e-1863-4af4-9440-0fbd2f6978c4` (2026-11-22 13:17:16–13:17:57 UTC). Source and target guards passed. SELECT 1 and the live schema checks passed on the same Prisma client, and the preflight observed two independent read-only sessions. The earlier P1001/P1017 errors did not recur. The owner reported restarts in TEST logs around 13:11:30–13:11:41 UTC. Correlation with the earlier failures remains unconfirmed.

Real G1/G2 transactions overlapped on backends 7803 and 7804 in each of R2–R4. R2 committed the G1 edit, R3 committed the G2 submission, and R4 committed only the left G2 request. R5 verified the G3 revision lifecycle and real P2002 rollback after successful Task and Submission updates. The runner confirmed zero remaining rows across all nine cleanup checks for each of the ten fixtures and unchanged Booking, GivePoint and ledger snapshots. TEST_MATRIX records the per-case results. Interactive browser QA was pending at this November 22 checkpoint.

## Current G5 reconciliation (2026-11-22)

G5-A/B/C and G5C-10 are implemented in the current uncommitted working tree; G5 is ACCEPTED WITH KNOWN LIMITATIONS. G5-A lets the creator edit title, description, acceptance criteria and dueAt only in OPEN via G1 versioned PATCH. G5-B allows the creator to confirm cancellation in OPEN/IN_PROGRESS; Founder reports OPEN cancellation PASS and G5-08 IN_PROGRESS cancellation PASS through the UI with database-prepared state; the START workflow was not verified. G5-13 is the narrowly approved G1 backend exception: preserve an unchanged Topic even if no longer ACTIVE, validate newly selected non-null Topics as ACTIVE and same-Space, and permit explicit null clearing. Founder reports 4/4 PASS; the historical record's actual Topic state was not independently inspected. G5-C uses the authorized Topic list for creator OPEN edits: preserve, choose active, or clear; unavailable unchanged Topics remain. Founder initially reported 12/13 PASS, with G5C-10 failing. G5C-10 was repaired: 409 retains the draft; confirmed refresh replaces all five editable fields and baseline version; failed refresh retains draft and conflict. Founder reports 9/9 retests PASS, not independent browser/E2E evidence.

Separate historical automation checkpoints: basic G5 173/173 unit and 68/68 integration plus route smoke; G5-13 7/7 focused; G5-C 28/28 focused; G5C-10 22/22 focused. Typecheck, targeted ESLint and diff check passed at their reported checkpoints; Windows tsx ENOMEM required documented temporary or file-free workarounds. No current rerun is claimed.

Open/deferred: proposed GG-LH-G5-F01 optional frontend Task.version, P3, no confirmed runtime failure, G1 version guards retained. GG-LH-G5-F02 stale refresh return versus newer parent row: code inconsistency confirmed, runtime impact NOT VERIFIED, test-only attempt BLOCKED for lack of component/DOM interaction utilities; no tests added or executed in that attempt. P2 LOGGED / UNRESOLVED in the existing backlog; no fix approved and no data-loss vulnerability proven. G5-D Booking association editing/removal is P3 post-pilot, unimplemented, requiring later I1/I2/I3 compatibility review. G5 does not change Booking fulfillment or GP settlement; I2/I3 remain unstarted, MVP Gap Task 3 separate, J1 pending.

## Historical G5C-10 conflict refresh repair (2026-11-21)

G5C-10 conflict refresh now asks for explicit confirmation before replacing the unsaved edit draft, then resets all editable fields and version from the authorized Task read. Failure retains conflict protection and draft; the keyed editor guards against applying a late result to another selection. No API or lifecycle changes. Focused helper/render and existing Submission UI tests passed 22/22 via file-free Windows tsx workaround; typecheck, targeted ESLint and diff check passed. Interactive two-tab, refresh failure and selection-race browser QA remain pending.

## Historical G5-C Task Topic editing checkpoint (2026-11-20)

G5-C adds Topic selection to the existing creator-only OPEN Task editor using the shared authorized Space Topic list and existing versioned G1 PATCH. Unchanged associations are omitted, a new active Topic sends its ID, and explicit clearing sends null; unavailable existing Topics are retained unless changed. The owner reports G5-13 manual retest 4/4 PASS; this is not independently reproduced. No backend, schema or lifecycle change was made for G5-C. Browser acceptance and interactive conflict recovery remain pending.

## Historical G5 basic Task management checkpoint (2026-11-20)

G5 basic Task edit/cancel UI implemented: creator can edit title, description, acceptance criteria and deadline only while OPEN, or confirm cancellation while OPEN/IN_PROGRESS. The existing versioned G1 PATCH remains authoritative; conflicts offer a current-data refresh and preserve the edit draft while the detail remains mounted. Existing submission drafts and attachments remain parent-owned. No backend, schema, Booking, I1 or notification changes. Windows typecheck, targeted ESLint, unit 173/173 and integration 68/68 plus route smoke passed; suites used the documented temporary tsx preload after standard startup ENOMEM. Browser interaction and response-loss ambiguity remain unverified.
## Slice 4A/5 owner evidence reconciliation (2026-11-18)

This is the historical Slice 4A/5 checkpoint. The latest Task 3 checkpoint at the top of this document governs current status. **Slice 4A: IMPLEMENTED — OWNER AUTOMATED VERIFICATION PASS — SEPARATE MANUAL API ACCEPTANCE NOT CONFIRMED.** The owner reports both standard Learning Hub unit and integration suites PASS. Space PATCH, Topic POST and Topic PATCH apply the My Spaces decision: missing or suspended account or Trust Score below 30 receives 403; score 30 passes eligibility, with ACTIVE membership and action rules still required. Direct Space GET and archived reads retain membership-based service authorization; this does not establish a complete restricted-account read-only experience.

**Slice 5: ACCEPTED / CLOSED.** The owner reports both suites PASS and manual S5-M01–M12 12/12 PASS. Existing B2 details PATCH supports title-only and combined details updates. Title is trimmed, required, at most 200 UTF-16 code units; duplicate names and edits with linked Bookings are allowed. Booking rows/history stay unchanged; the existing LEARNING_SPACE_DETAILS_UPDATED event, eligibility, lifecycle and version rules are reused. Successful save updates the persisted title, current heading and shared version; My Spaces reflects it on a subsequent fetch. No schema or migration was added.

Codex implementation-time suite attempts stopped before discovery with Windows tsx `uv_os_get_passwd` ENOMEM; they were NOT RUN. The owner subsequently reported both suites PASS; no root-cause repair or independent Codex rerun is claimed. Slice 5 Codex typecheck, targeted ESLint, legacy regressions and diff check passed with line-ending warnings. Owner manual results are not Codex browser, Playwright or real-database verification; dedicated automated coverage of S5-01–S5-26 is partial. Git commit status for this work has not been verified as complete by this reconciliation.

Deferred: LH-TOPIC-002 (related GG-LH-TD-001), conditional Topic parent-props risk P3 without confirmed reachable reproduction; Slice 2 S05 whitespace UX; the Slice 4A pre-transaction eligibility race; and Slice 4B restricted-account UI/entry, read consistency/privacy and listing/layout/middleware redirects. Slice 5 F1 backend support and F3 shell wiring are CLOSED; F2 incomplete successful Objective/DoD response is a real risk, not reproduced, with P3 deferral proposed. A separate shell details parent-props stale-state risk is not reproduced and is proposed P3, pending backlog classification. GG-LH-TD-002: pre-existing `addMember()` uses `member()`; a possible eligibility policy gap is open/deferred/pending inspection, with no proven bypass or approved repair. MVP Gap Task 3, I2 settlement and I3 cron/deadline work remain separate and unfinished.

## Slice 5 title editing (2026-11-16)
The existing B2 details PATCH accepts `title`, alone or with Objective/DoD, in one versioned transaction. The creation validator trims and requires a string of at most 200 UTF-16 code units; duplicates are allowed, linked Bookings do not block the update, and the existing content-free LEARNING_SPACE_DETAILS_UPDATED event is reused. The existing details UI updates the current heading and shared version from the response; My Spaces reflects the persisted title on its next fetch. Slice 4A mutation authorization remains in place; archived Spaces reject the update. No schema, Booking, or GP changes.

Codex runtime unit/integration verification was blocked before discovery by the known Windows tsx `uv_os_get_passwd` ENOMEM; legacy regressions passed. Owner manual acceptance and focused runtime tests remain pending. Topic stale-props P3, S05 and Slice 4B remain deferred.

## Slice 4A mutation eligibility (2026-11-14)

Space PATCH, Topic POST and Topic PATCH now check the session user's current database account before membership and mutation, reusing the My Spaces decision: missing or suspended accounts and Trust Score below 30 receive 403; score 30 is eligible. Existing Space GET, archived reads, `addMember`, global membership authorization and unrelated APIs retain their previous paths. The account read precedes the existing transaction, so an account change after that read remains a timing limitation. The complete restricted-account read-only experience and cross-service consistency remain deferred to Slice 4B; current GET behavior alone does not establish that experience.

Codex verification: typecheck, targeted ESLint and legacy regression scripts PASS; Learning Hub unit and integration commands stopped before discovery on Windows tsx `uv_os_get_passwd` ENOMEM, so the added service/route cases require owner execution. No browser or database verification is claimed. Slice 4B backlog: S4B-01 restricted-account read-only UI and entry/navigation; S4B-02 consistent reads across Learning Hub subject to membership, visibility and privacy; S4B-03 My Spaces, root layout, middleware and `/suspended` redirect impact. Topic stale-props P3 and S05 remain deferred.

## Slice 1–3 Owner Acceptance Reconciliation (2026-11-14)

This checkpoint supersedes the older pending statements below for current status. The owner reports `npm run test:learning-hub` and `npm run test:learning-hub:integration` PASS for each slice; Codex did not independently run those later tests or the owner’s manual browser cases. Earlier Codex tsx `uv_os_get_passwd` ENOMEM failures remain historical implementation-time evidence; no root-cause fix is claimed.

- Slice 1 Topic Management: **ACCEPTED WITH KNOWN LIMITATION**. All owner-executed manual cases PASS. Create/rename/archive and historical Topic display refresh Task options while retaining the open Task draft and optional `topicId`. The stale parent-props concern is a conditional risk, medium confidence, with no reachable problematic refresh path confirmed; owner deferred it P3 pending a real refresh path or reproduction. Codex reported implementation-time typecheck, targeted ESLint and diff check PASS.
- Slice 2 Objective/DoD: **ACCEPTED WITH KNOWN ISSUE**. Owner manual S01–S04 and S06–S10 PASS; S05 FAIL and deferred. Whitespace-only input reports success then shows the empty state; null clearing is supported, and whether this is validation or UX remains unresolved. Source-only `findShell` version check is **CLOSED: VERIFIED — NO FIX REQUIRED**: version is selected, projected and passed from the required Prisma integer field; no alternative production path was found in the inspected flow.
- Slice 3 Archive/Restore: **ACCEPTED**, owner manual ARC-01–ARC-16 16/16 PASS. Owner-approved Option A retains drafts on cancel/failure/409, discards the unsaved Create Task draft after confirmed archive, and does not restore it. Codex reported implementation-time typecheck, targeted ESLint and diff check PASS.

At this 2026-11-14 checkpoint, the management API current-account eligibility gap remained open for Slice 4 and title editing was pending Slice 5. See the current Slice 4A/5 reconciliation above. MVP Gap Task 3 Discover-to-Space, I2 GivePoint settlement and I3 mode-aware cron/deadline work remain separate and unfinished.

## Space archive/restore UI slice (2026-11-11)
The Space shell shares lifecycle state and version with details editing and uses the existing B2 archive/restore PATCH. A shared in-flight guard prevents overlapping local Space mutations. Archive requires confirmation; under owner-approved Option A, unsaved Task drafts are discarded only after confirmed archive success, and restore does not recover them. Archived read access and rebooking remain available. Typecheck and targeted ESLint passed; the focused tsx tests could not start due to Windows `uv_os_get_passwd` ENOMEM. Browser acceptance remains pending. The existing management account eligibility gap remains assigned to Slice 4 and precludes a public-launch claim. Slice 1 stale Topic props and Slice 2 S05 remain deferred.

## Space details UI slice (2026-11-09)
Objective and Definition of Done editing uses the existing B2 versioned PATCH contract, including null clearing and explicit conflict feedback. Archived spaces remain read-only. Browser acceptance is pending. Existing B2 account suspension/Trust Score checks remain a separate Slice 4 security repair; this is not public-launch ready. The Windows tsx runner could not start because of uv_os_get_passwd ENOMEM; focused runtime coverage remains pending.

## Topic management UI slice (2026-11-09)
Topic management controls are implemented in the existing LearningSpace view: members of an ACTIVE Space can create, rename ACTIVE Topics, and archive ACTIVE Topics; archived Topics remain visible, and archived Spaces remain read-only. The existing B2 POST/PATCH contracts and session/membership authorization are reused without API, schema, or business-rule changes. Topic state is held by the mounted LearningSpace sections client component and passed to both the Topic list and the still-mounted Create Task form; mutation success updates options immediately and invalidates an archived selection through the form's existing active-topic guard. Create Task remains optional-topic and its API contract is unchanged. Duplicate labels remain allowed.

Verification: typecheck and targeted ESLint PASS. `git diff --check` PASS. Standard unit and integration commands could not start test discovery because the Windows tsx runner raised the known `uv_os_get_passwd` ENOMEM; an inline retry hit the same host failure. Focused UI/contract tests are added but NOT RUN; no manual browser acceptance is claimed. No database, migration, broad regression, or build verification was performed.

Known security limitation remains: B2 Topic management handlers enforce active Space membership but do not perform the current-account suspended/Trust Score eligibility check used by My Spaces. This separately scheduled repair remains required before public launch; this slice does not change shared authorization.

## Task 2 final reconciliation (2026-11-08)
Task 2 UI and G1 metadata, G4 network-message, and G7 success-message repairs are committed in 88ff5b3, af20727, 3142b95 and cdf2ed6. Founder accepts the focused repairs: G1 manual retests all pass; G4 3 pass/1 blocked (RT-G4-04 client validation prevented an HTTP error); G7 6 pass/1 blocked (RT-G7-05 stale-timer overlap not reproduced through normal UI). Neither blocked case establishes a defect. G2 is closed as expected mentor teaching-skill display, separate from the correct Space title. Founder defers G3-A P3, G3-B P2, G6-A P3; G5 is separate backlog and G6-B a future J1 candidate. A lost response after server creation can make manual retry ambiguous. No idempotency infrastructure was added. Task 2 acceptance is PASS WITH KNOWN LIMITATION, Task 2 — ACCEPTED: PASS WITH KNOWN LIMITATION; see TEST_MATRIX. Task 3 Discover-to-Space remains unstarted; separately I2 is the next unfinished playbook task.

## Historical Task 2 pre-repair reconciliation (2026-11-08)
Historical snapshot only. The final reconciliation above supersedes these open findings.

Task 2 pre-repair checkpoint (2026-11-08): implementation exists, but owner manual acceptance is not complete. Owner reports 19 PASS, 5 FAIL, 2 PASS with known bug/limitation and 1 partial out of 27; Codex did not independently execute browser QA. Owner also reports standard Windows unit 156/156 and integration 68/68, zero failures/skips, including route-import smoke. This is separate from the earlier Codex ENOMEM and workaround evidence below; no ENOMEM root-cause fix is established. Earlier Codex typecheck, targeted ESLint, five legacy regressions and build passed, not rerun for this reconciliation.

Open: G1-A missing linkage on Task cards (M01/M08); G1-B missing creator in detail (M02); G1-C missing Topic in detail (M06); G4 unclear browser-generated network errors (M17); G7 success message is set without a clearing path. G6-A manual Task refresh is owner-approved but unimplemented. G2: owner reports “Hàng không vũ trụ” in a Booking-related area of a Singing Space; exact label/record relation and cause are unconfirmed, with no data-integrity conclusion. Deferred: G3 date-picker locale UX (P2), G5 Task edit/delete (separate backlog), G6-B assignment/deadline notifications (J1 or separately approved). I1 remains implemented; I2 is next and not started, I3 pending. No repairs are claimed.

## Task 2 UI checkpoint (2026-11-02)

Task 2 Create Task UI and responsibility presentation is implemented, with verification limitations. The existing G1 POST creates Tasks for the other active member; the UI inserts the returned Task, filters the complete list before eight-item pagination, and displays Booking roles and nonblocking reversed-direction/frozen-status guidance. The authorized page projection adds only Booking mentorId/menteeId. G1/G2/G3/I1 services, schema, Booking and financial behavior are unchanged. Windows typecheck, targeted ESLint, five legacy regression scripts and production build passed. Standard Learning Hub unit and integration commands failed before discovery on the documented Windows tsx uv_os_get_passwd ENOMEM; an inline workaround also failed in its worker. A file-free inline tsx/cjs workaround passed all 156 unit tests including five new focused cases; the same workaround passed 67/68 integration tests but could not resolve an extensionless dynamic import in the legacy smoke case. The separate route smoke failed for the same workaround limitation. Browser behavior remains unverified. git diff --check reports the pre-existing user-owned trailing blank lines in LearningSpaceShell.tsx. No database or browser QA was run.

Historical checkpoint: post-I1 reconciliation (2026-10-26). I1 implementation, disposable PostgreSQL verification, STAGING migration 008, automated gap audit, and owner-reported runtime smoke are complete at their stated evidence levels. I2 is NEXT, NOT STARTED; I3 remains pending.

## Standalone Teaching Calendar A2 date-range bug fix (2026-10-28)

Implementation status: **PASS WITH KNOWN LIMITATION**. This standalone Calendar bug fix is separate from Learning Hub implementation checkpoint A2 and did not advance or replace the then-current post-I1 checkpoint. I1 implementation is unchanged; I2 is NEXT, NOT STARTED, and I3 remains pending with their existing dependencies, scope, and sequencing.

Problem and implementation: Teaching Calendar previously queried only AvailableSlot records newer than seven days before the current date, so navigating to older weeks could show a blank calendar while Learning Calendar displayed historical Bookings. `src/actions/slots.ts` now accepts an optional visible date range in `getAllMentorSlots`, querying surviving mentor slots with `startTime < rangeEnd` and `endTime > rangeStart`. These overlap predicates preserve the exclusive range end and use absolute instants without truncating timezone offsets. Existing one-argument callers retain the seven-day cutoff and prior error contract. `src/components/MentorCalendarManager.tsx` supplies the displayed FullCalendar week/day range, refreshes the current range after existing slot mutations, ignores superseded responses, and reports load errors explicitly. Unverified events are cleared while loading; a failed read is distinguished from a successful empty range. Existing event mapping, statuses, styling, dialogs, callbacks, and slot interaction rules are preserved.

Automated implementation verification: targeted Calendar tests 15/15 PASS; Learning Hub unit tests 148/148 PASS; Learning Hub integration tests 64/64 PASS; legacy route smoke and all five existing regression scripts PASS. Typecheck, targeted lint, production build, and `git diff --check` PASS, with six pre-existing lint warnings and the existing middleware deprecation warning. Calendar tests exercise the actual query and component callbacks with mocked data access and FullCalendar; they do not establish browser layout or pointer-interaction behavior. Tests/build were not rerun for this documentation update.

OWNER-REPORTED manual SQL-fixture Calendar rendering: TC-A2 and TC-C01 through TC-C04, 5/5 PASS. Cancelled Booking display tests used STAGING SQL fixtures rather than end-to-end cancellation workflow execution. This manual evidence is separate from the automated checks and was not independently reproduced by Codex. Other browser smoke tests have not been confirmed as completed.

Known limitations and scope: Teaching Calendar remains AvailableSlot-based; Bookings without a surviving linked Slot do not appear as Booking events. The 07:00–22:00 display window is unchanged. Production changes are limited to the two Calendar read/presentation files, with targeted tests under `tests/calendar/`. AvailableSlot create/update/delete services, Mentee Calendar, Booking lifecycle, GivePoint, wallet, escrow, settlement, Learning Hub domain/fulfillment services, database schema, and migrations were unchanged. No new I2/I3 contract or task sequencing decision is introduced.

## Historical post-I1 checkpoint and owner-reported HTTP smoke (2026-10-26)

I1 implementation is complete with known limitations under ADR 020. Migration 008 passed disposable TEST forward/rollback and controlled real concurrency, then was applied to STAGING project `tuamfxfquhyccserzmab` on 2026-10-21 with precheck/postcheck PASS and all 102 historical Booking rows preserved. The 11-case automated audit combines unit, in-process route, and real PostgreSQL evidence; it is distinct from the owner's later browser run.

The owner reports localhost real HTTP/browser-session smoke using existing STAGING test data: HTTP-01 unauthenticated GET was redirected to `/auth/signin`, and fetch followed it to HTTP 200 HTML with no fulfillment JSON; access control passed, while the expected 401 JSON contract did not. HTTP-02 authenticated mentor GET returned 200 JSON, then POST START returned 200 JSON with `IN_PROGRESS`/version 1 for Booking `8650dab9-5008-42bf-9e1a-55f31f935aff` in LearningSpace `e4f0b7cc-5122-44f0-bfe9-7bfbba2996b1`. HTTP-03 authenticated learner DELIVER returned 403 with “Booking role cannot perform this transition”; a subsequent GET retained `IN_PROGRESS`/version 1 on the separate test Booking `demo_booking_req_id`. HTTP-04 authenticated nonmember GET returned 403 with “Active learning space membership required”.

These are owner-reported results. Codex did not independently reproduce the browser requests, run Playwright, inspect network cookies or GP/ledger effects of the manual POST, or rerun PostgreSQL tests. The HTTP-01 redirect versus 401 JSON is a LOW-priority documented API contract deviation pending a client-compatibility/contract decision; no code fix or ticket is accepted here. I2 linked GP settlement is NEXT, NOT STARTED and must prove atomic, idempotent ledger release; I3 cron/deadline policy remains pending. R-004, R-010, and R-017 remain open/partial. The owner-deferred H2 Gap B remains acceptable only for the controlled pilot and must be reassessed before public launch or material risk change.

## Historical Codex real HTTP verification attempt (2026-10-26)

Status: **BLOCKED**. No existing local/approved TEST-connected I1 application server and no suitable browser-managed test sessions were available. The local port inspection found no listener on 3000–3005 or 8080; the available browser inventory contained no GiveGot tab. The repository's application DATABASE_URL/DIRECT_URL are distinct from DISPOSABLE_TEST_DATABASE_URL, so starting a server from this checkout could select STAGING. No server was started, no credentials/session were created, and no STAGING/production request was made.

Minimum manual runtime prerequisite: open an already running app wired only to disposable TEST project yxyipetjooqsysdhruut; sign in manually with existing test-owned provider, learner, and nonmember accounts; use an existing eligible test-owned linked Booking. In the browser console, set the two IDs from the known test fixture or eligible Booking UI, then run:

~~~js
const spaceId = 'TEST_OWNED_SPACE_ID'
const bookingId = 'TEST_OWNED_BOOKING_ID'
const endpoint = '/api/learning/spaces/' + spaceId + '/bookings/' + bookingId + '/fulfillment'
const request = (method, body) => fetch(endpoint, {
  method,
  credentials: 'include',
  headers: body ? { 'content-type': 'application/json' } : undefined,
  body: body ? JSON.stringify(body) : undefined,
}).then(async response => ({ status: response.status, body: await response.json() }))
~~~

1. In an unauthenticated browser profile, run request('GET'); record the actual HTTP result. The implemented route is expected to return 401 with an Authentication required error.
2. In the existing provider session, first run await request('GET') and record its version. Then run await request('POST', { action: 'START', expectedVersion: 0 }) only when that response is NOT_STARTED/version 0. Expected result: 200, IN_PROGRESS, version 1. Confirm through the authorized GET or eligible Booking UI that state/version persisted.
3. In the existing learner session for the same Booking, run await request('POST', { action: 'DELIVER', expectedVersion: 1 }). Expected result: 403 with no state/version change; confirm with await request('GET').
4. In the existing nonmember session, run await request('GET'). Record the actual contract: the current service is expected to return 403 for an existing active space where the session user lacks membership.

Do not run a state-changing request on any record other than the designated TEST-owned Booking. These are pending instructions, not successful runtime evidence. I2 settlement and I3 cron/deadline policy remain unstarted.

## Historical I1 automated test gap closure (2026-10-26)

Status: **PASS WITH KNOWN LIMITATION**. Audited manual I1-01 through I1-11 against the existing unit, in-process route, and real disposable PostgreSQL evidence; the case-by-case map is in TEST_MATRIX. Added one focused route test for exact 400 validation and 403 nonmember JSON, and tightened existing GET/POST response assertions. Added a DML-only post-008 disposable TEST lifecycle runner for real persisted EXERCISE_REVIEW revision/acceptance and HYBRID evidence after the scheduled meeting ends. Existing LIVE START/DELIVER/ACCEPT race evidence was reused; the DDL-bearing migration verifier was not rerun.

The TEST runner used Linux Node 22.23.3, Prisma 5.22.0, Linux-local dependencies, and dotenv-loaded `DISPOSABLE_TEST_DATABASE_URL`. It guarded the project reference `yxyipetjooqsysdhruut` against DATABASE_URL/DIRECT_URL, passed SELECT 1 and required 004–008 schema checks before writes, and used unique synthetic run-owned rows. EXERCISE_REVIEW delivery was blocked until current reviewed feedback existed, then the real service persisted START, DELIVER, REQUEST_REVISION, RESUME, re-DELIVER and ACCEPT through version 6 with six exact audit metadata entries. Learner DELIVER and nonmember read/write were rejected. HYBRID delivery remained blocked after the Meet ended until reviewed prework existed, then reached DELIVERED/version 2 with two audit entries. Replayed DELIVER did not duplicate activity. BookingStatus stayed CONFIRMED; fixture GivePoints and Booking TransactionLog count stayed at baseline. The `finally` cleanup asserted zero remaining test-owned rows. No DDL or STAGING/production application-data mutation occurred.

Final checks: PostgreSQL lifecycle runner PASS; focused route 3/3 PASS; focused service unit 7/7 PASS; `npm run typecheck` PASS. These are real database service calls and in-process handler tests with injected actors; no running HTTP server or real cookie/session was available in the existing test infrastructure, so browser-session authentication remains manual/runtime verification. The production session authorizer was not changed; these tests inject a test actor at the service boundary. No production application code, Prisma schema, migration, dependency, STAGING data, or production data changed. I2 still owns atomic linked GP settlement and I3 owns cron/deadline policy; this task establishes no settlement concurrency.

## I1 migration 008 STAGING deployment (2026-10-21)

**STAGING MIGRATION: APPLIED. PRECHECK: PASS. POSTCHECK: PASS.** The configured GiveGot STAGING Supabase project reference was `tuamfxfquhyccserzmab`. Repository `DATABASE_URL`, `DIRECT_URL`, and `SUPABASE_URL` resolved to that same project; `DISPOSABLE_TEST_DATABASE_URL` resolved to the distinct TEST project `yxyipetjooqsysdhruut`. The selected `DIRECT_URL` connection reached the expected PostgreSQL database. No credential or connection string was printed, and no TEST or production connection was used for this deployment.

Read-only preflight found migrations 004–007 prerequisites intact, the exact existing BookingStatus and pre-008 FulfillmentStatus labels, all three 008 additions absent, and no partial/conflicting 008 state. The established Linux manual workflow applied only `prisma/migrations-manual/008_learning_fulfillment_state.sql` through Prisma `db execute` using `DIRECT_URL`. No `db push`, reset, prior migration, rollback, fixture, backfill, or application-data mutation was run. A restricted local snapshot of pre-DDL Booking identity/status/fulfillment fields was retained in the Linux execution workspace as `.i1-staging-008-booking-snapshot-1792575463985.json` (102 rows; SHA-256 `24b195499736744e00f4b1ce3ac71f71db8685ebc7a09bf06870ec5a2e77c364`).

Read-only postcheck confirmed nullable integer `Booking.fulfillmentVersion` with no default, both new FulfillmentStatus enum labels, all 102 historical versions null, the exact pre/post Booking-row digest, unchanged BookingStatus labels and row values, and unchanged LearningActivity/TransactionLog/LearningNote/LearningSpace counts. Catalog comparison found only 008's one column and two enum labels; indexes and constraints were unchanged. Updated Linux Prisma Booking and LearningNote model reads succeeded. The prior disposable TEST forward/rollback/concurrency evidence remains separate. STAGING rollback was not attempted; the reviewed guidance requires pausing writers and exporting fulfillment/activity history before any downgrade, and prefers roll-forward after I1 writes.

Limitations and next assumptions: this confirms schema deployment and read compatibility, not browser behavior, live fulfillment transitions, or I2 GP settlement concurrency. I2 may rely on 008 being present on this STAGING project and the earlier disposable TEST transition races, but must independently establish atomic settlement. I3 cron/deadline policy remains pending. Production remains unmigrated. No production application source changed; stop after 008.

## I1 disposable PostgreSQL verification (2026-10-21)

Status: **PASS WITH KNOWN LIMITATION**. The execution-only Ubuntu workspace used Linux Node 22.23.3, Linux Prisma 5.22.0, Linux-local dependencies, and `DISPOSABLE_TEST_DATABASE_URL` loaded through dotenv. The TEST project reference was `yxyipetjooqsysdhruut`; the target was checked distinct from `DATABASE_URL` and `DIRECT_URL` without printing secrets. `SELECT 1` passed, two independent PostgreSQL backend sessions opened, and prerequisite Learning Hub schema/migrations 004-007 were present. Migration 008 was absent before the rehearsal. No application, staging, or production connection was used.

The focused runner `tests/learning-hub/postgres/learning-i1-verification.test.ts` created a legacy null-mode Booking and a linked null-fulfillment Booking before 008. An injected transaction abort left all 008 changes absent. Forward 008 added the two terminal enum labels and nullable, no-default integer `fulfillmentVersion`; both old rows retained null fulfillment/version/timestamps and `CONFIRMED` BookingStatus, and no historical backfill occurred. Before any I1 write, the reviewed rollback guidance was rehearsed by exporting a fixture digest, dropping only the version column, retaining the enum labels, checking old rows with raw SQL while the generated model lacked that column, and reapplying 008. A new linked Booking stored `NOT_STARTED`/version 0. After versioned writes, the guarded rollback was refused and schema/data were preserved. Final disposable TEST schema has 008 applied; all run-owned fixture rows were deleted and confirmed absent. The synchronized Linux source files and Linux Prisma client were restored from execution-workspace backups; its local `.env` was left untouched.

Actual `createLearningFulfillmentService` calls on two separate Prisma clients paused two serializable PostgreSQL transactions after they read the same Booking version. START, DELIVER, and ACCEPT each produced exactly one success and one 409 conflict. Persisted states advanced IN_PROGRESS/1, DELIVERED/2, ACCEPTED/3 with exactly one audit event per version, valid delivery/acceptance timestamps, and no lost update or partial mutation. Stale START and repeated DELIVER/ACCEPT claims were rejected without additional activity. Fixture users' GivePoints and fixture Booking TransactionLog count remained unchanged. The existing focused unit/route suite reran on Linux and passed 9/9. No production feature source changed for this verification.

At the earlier disposable TEST checkpoint, the real race proof covered controlled schedules, not all interleavings or settlement concurrency, and migration 008 had not yet reached an application database. The later STAGING deployment is recorded above. I2 settlement and I3 cron/deadline policy remain pending. The prior I1 static/mock, full-suite, typecheck, build, and legacy regression evidence below remains separate and was not rerun in full for the TEST verification.

## H2 audit findings repair — tests and status (2026-10-19)

Status: PASS WITH KNOWN LIMITATION. H2 Actor Attribution is FIXED / VERIFIED / CLOSED: owner manual 6/6 PASS and historical owner-executed 135/135 unit plus 61/61 integration PASS. H2 Missing Activity Events is IMPLEMENTED and owner manual 8/8 PASS; its later automated-suite and production-build status remain unconfirmed. AUD-01 transaction-local authorization is covered for LINK deletion and LearningNote create, update, and delete: the existing transaction rechecks active, unsuspended membership and ACTIVE space state before changing a source row or appending activity. Existing transaction semantics still permit a membership revocation or archive transition after that recheck to race without added locking or isolation changes. AUD-02 adds the Vietnamese LEARNING_SPACE_DETAILS_UPDATED timeline label. AUD-03 remains POTENTIAL / DEFERRED with no confirmed UI reproduction.

Verification: focused activity/resource/note unit tests 20/20, full Learning Hub unit 139/139, integration route smoke plus 61/61, typecheck, targeted ESLint, five offline legacy regression scripts, and diff check passed. The Windows tsx ENOMEM was a historical startup issue for these successfully completed suites; the temporary preload was removed. Latest production build: NOT RERUN. No database, provider, Booking, GP, schema, or migration behavior changed.

## GG-LH-ACT-006 Gap A LINK creation transaction-local authorization (2026-10-19)

Status: FIXED / AUTOMATED VERIFIED — PASS WITH KNOWN LIMITATION. `createLearningLink()` now rechecks active, unsuspended membership and ACTIVE LearningSpace state as its first transaction operation before reference validation, resource creation, or activity creation. Focused boundary coverage rejects membership invalidation, suspension, and archive after preflight without a resource or activity; an eligible creation writes exactly one redacted `LEARNING_RESOURCE_CREATED` event. Verification passed: focused 4/4, Learning Hub unit 141/141, integration route smoke plus 61/61, typecheck, targeted ESLint, five legacy regressions, and diff check. Production build: NOT RERUN. The guard closes the preflight-to-transaction window; it does not fix Gap B. Later real PostgreSQL TEST evidence at READ COMMITTED reproduced B1 LINK creation/archive, B3 shared Note creation/archive, and B6 LINK creation/suspension after the transaction-local check. Gap B is CONFIRMED, UNFIXED, and owner-DEFERRED for the controlled MVP pilot; no production exploit is claimed. Reassess before public launch or if product usage or risk materially changes.

## I1 mode-aware fulfillment state machine (2026-10-21)

Initial implementation checkpoint: PASS WITH KNOWN LIMITATION. The pre-code Booking transition audit is in `I1_TRANSITION_AUDIT.md`, and ADR 020 fixes the I1 state/evidence contract. Added nullable `Booking.fulfillmentVersion` and `DISPUTED`/`CANCELLED` FulfillmentStatus values through reviewed manual migration 008; no existing row was backfilled, and no shared database had been migrated at that checkpoint. The later STAGING deployment is recorded above. A linked Booking with null fulfillment state enters at effective NOT_STARTED/version zero; a null-mode legacy Booking remains outside the service.

The new GET/POST fulfillment API uses server-session identity, active unsuspended Booking-pair membership, an ACTIVE space for writes, exact expected version, a conditional BookingStatus/status/version claim in a Serializable transaction, and a content-free LearningActivity event in that transaction. Mentor delivery requires mode-specific source evidence: LIVE elapsed scheduled Meet plus visible mentor recap; EXERCISE_REVIEW completed linked task/current reviewed Submission/feedback; HYBRID reviewed prework submitted before scheduled start plus elapsed Meet and visible recap. Learner acceptance and revision request are separate; revision restarts clear deliveredAt. Cancellation, no-show, and dispute Booking writers mirror terminal fulfillment in their existing transactions. Existing BookingStatus meanings, old rows, public Review, Trust, GP amounts, and ledger logic remain unchanged. The legacy manual completion actions and the existing auto-complete cron now exclude linked modes from time-only GP release; I2/I3 will provide linked settlement and mode-aware cron timing.

Changed files and reasons: `prisma/schema.prisma` and `prisma/migrations-manual/008_*` define the additive state/version migration and rollback guidance; `src/lib/learning-fulfillment-*` and the new `/api/learning/spaces/[spaceId]/bookings/[bookingId]/fulfillment` route enforce the transition API; `src/actions/booking.ts`, `src/actions/admin.ts`, and `src/app/api/cron/auto-complete/route.ts` mirror terminal outcomes and guard existing payout entries; I1 unit/route tests plus the adjusted schema, Booking integration, and offline regression assertions verify those boundaries; the Learning Hub decision, audit, plan, state, context, test, risk, regression, and changelog files record the contract. POST accepts only `{ action, expectedVersion }`; GET returns status, version, deliveredAt, and acceptedAt. No visible UI is added. Before applying migration 008, rollback is file-level reversion. After applying it, pause writers and export fulfillment fields/activity; prefer roll-forward because PostgreSQL enum labels cannot be safely removed from populated history.

Initial implementation verification: Prisma Client generated with binary engine after the known Windows DLL lock blocked the default generator; `prisma validate` and an offline HEAD-to-I1 schema diff matched migration 008; typecheck PASS; focused I1 service/route 9/9 PASS; full Learning Hub unit 148/148 and integration 63/63 plus route smoke PASS; all five legacy regression scripts PASS; targeted ESLint and production build PASS; `git diff --check` PASS. The standard Windows tsx launcher still hits the documented pre-discovery `uv_os_get_passwd` ENOMEM; suites used the temporary host-only getEUID preload, removed after verification. At this initial checkpoint concurrency was tested with conditional in-memory claims, and migration 008 had not been applied to TEST/STAGING/PRODUCTION. Subsequent disposable TEST verification and STAGING deployment are recorded above; production remains unmigrated. A pair member can still be revoked after the transaction-local membership check under the known Gap B pattern; no real overlapping revocation test was run for I1. I1 does not add a learner-facing fulfillment UI or execute GP settlement; linked no-show fraud/admin financial decisions remain existing Booking policy pending I2 review. Next assumptions: I2 owns atomic linked settlement and I3 owns mode-aware cron/deadline behavior. Stop after I1.

## H2 missing activity events micro-repair (2026-10-18)

Status: IMPLEMENTED; focused runtime tests are blocked by the local test runner. Resource soft deletion now appends `LEARNING_RESOURCE_DELETED` inside its successful link or serializable file mutation transaction. Successful edits and soft deletions of notes that remain `SPACE_MEMBERS` append `LEARNING_NOTE_UPDATED` and `LEARNING_NOTE_DELETED` in the same version-checked transaction. Event keys use the resource ID or the post-mutation note version, so retries deduplicate. Metadata is limited to resource kind/status or note type/version; it contains no note content, feedback, URL, storage key, or signed URL. Private notes, stale conflicts, rejected deletions, and failed mutations create no shared event. Existing session authorization, archived history, pagination, ordering, and source-row preservation remain unchanged.

Verification: `npm run typecheck`, targeted ESLint, `npm run test:regression`, and `git diff --check` passed. Focused `tsx` tests could not start because Windows Node fails before discovery at `uv_os_get_passwd` with `ENOMEM`. The build produced its output artifacts, but the local runner detached before returning a final exit status; no confirmed build result is claimed. Rollback is limited to the H2 activity writer/label/test/documentation edits; existing activity history is append-only and remains after rollback.

## H2 actor attribution micro-repair (2026-10-17)

Status: IMPLEMENTED; focused runtime tests blocked by the local test environment. Activity reads now select only the related actor `name` in the existing authorized query and return `actorName`; the History timeline renders it with the timestamp beneath each description. A named actor keeps that display name, a missing or deleted actor becomes `Thành viên GiveGot`, and an event without an actor becomes `Hệ thống`. The query remains one relational read with no client requests per event; ordering, cursor pages, metadata redaction, writers, server-session authorization, and archived history are unchanged.

Verification: `npm run typecheck`, targeted ESLint, `npm run test:regression`, and `git diff --check` passed. The focused activity unit and route tests and `npm run test:learning-hub` could not start because Windows Node fails in tsx pre-discovery at `uv_os_get_passwd` with `ENOMEM`; a WSL retry reached tsx but the Windows `node_modules` contains the incompatible `@esbuild/win32-x64` binary. The production build completed its output artifacts after the local runner detached before returning its final status, so this checkpoint does not claim a confirmed build exit result.

## H2 / LH 060 structured activity checkpoint (2026-10-16)

Status: PASS WITH KNOWN LIMITATION. H2 adds an authorized, append-only LearningActivity feed at GET /api/learning/spaces/[spaceId]/activity. It uses server-session identity, active membership, descending occurredAt plus id ordering, 20-row cursor pages, no-store responses, and metadata allowlisting on read (including older rows). The LearningSpace History tab now shows a compact timeline with empty, loading, error/retry, mobile, and load-more states; no chat transcript or LMS sidebar is added.

New content-free writes occur in existing transactions for space creation, topic create/rename/archive, task assignment, space-visible GENERAL/RECAP note creation, and LearningSpace-linked Booking creation. Existing resource, Submission/revision, and private review/revision-request events remain the source for those milestones. Unique eventKey plus upsert deduplicates retryable append calls, including repeated provider event keys. Deleted source entities do not remove their activity rows. No schema, migration, backfill, old Booking row, GP/settlement, cron, public Review/Trust, chat, provider, or notification behavior changed.

Known limitation: AUTHOR_ONLY and BOOKING_PARTICIPANTS notes deliberately create no shared timeline event so their existence is not disclosed to the other member. I1/I2/I3 fulfillment writers do not yet exist; H2 reserves LEARNING_FULFILLMENT_CHANGED and the future transition owner must append it atomically with a stable key. No historical activity backfill was attempted. Rollback is file-level H2 source/test/docs reversion; existing activity rows remain harmless structured history.

Verification: focused H2 and changed-service tests passed; full unit 132/132, integration 60/60, five offline legacy regression scripts, typecheck and production build passed. The standard Windows tsx launcher hit its documented pre-discovery uv_os_get_passwd ENOMEM; unchanged suites passed under a temporary getEUID preload. No database or real webhook was contacted. Next task may rely on the read/event contract and must preserve the privacy boundary; it may not infer settlement from activity.

## Historical H1/LH 050 checkpoint (reconciled 2026-10-16)

H1 implementation is COMPLETE in the preserved working tree. The UI labels the existing audited soft delete “Xóa ghi chú”; ADR 019 still governs privacy and deletion. Migration 007 passed disposable Supabase TEST forward, legacy/default/enum/index checks, safe rollback, unsafe rollback refusal, and fixture cleanup. Owner-authorized STAGING forward application, schema checks, and Prisma Notes queries passed. No PRODUCTION migration was performed.

The initial implementation checkpoint passed 123/123 Learning Hub unit tests, 58/58 integration tests, five legacy regressions, typecheck, targeted lint, and build. The latest H1-11 repair checkpoint passed 9/9 focused Notes unit tests, 2/2 Notes route tests, five legacy regressions, typecheck, targeted lint, and diff check; no newer full-suite run is claimed. The owner reports browser cases H1-01 through H1-20 20/20 PASS, including H1-10 soft delete and H1-19 Booking ownership, with H1-09 stale edit, H1-11 archived/deleted-note recovery, and H1-15 network retry retested PASS. These browser results are owner-reported, not independently reproduced or automated; browser automation was not run.

Deferred H1-UX-01 (long/many note scrolling) and H1-UX-02 (top editor scrolling) are P2 UX backlog, not H2 blockers. Future group learning and multi-learner slots remain Post-MVP design work. At this historical H1 checkpoint, H2/LH 060 was the NEXT SAFE TASK and had NOT STARTED. I1/I2/I3 and J1 remained pending; fulfillment, GivePoint settlement, and cron risks remained open. H2 is now implemented. Dated sections below retain their original checkpoint scope.

## H1-11 archived-note recovery (2026-10-16)

Status: PASS WITH KNOWN LIMITATION. When another tab archives the edited note, its next GET response no longer falls back to the stale edit object. The client removes that edit target, disables save, and leaves the current textarea content available for copying. It never recreates or restores the archived note. A 404 update response now has Vietnamese recovery copy; a successful reload explains that the note was archived elsewhere and that the draft is available to copy.

- Scope: `LearningNotes` client state and focused H1 tests only. Server authorization, version claims, types, visibility, soft-deletion semantics, Booking, GP, AI, schema, and migrations are unchanged.
- Verification: `npx tsc --noEmit`, targeted ESLint, focused Notes unit 9/9, Notes route tests 2/2, `git diff --check`, and all five legacy regression scripts PASS. Focused coverage includes archived note while editing, 404 recovery, absent-note reload, disabled repeat save, no resurrection, and retained draft text. Browser automation was not run.

## H1 Notes recovery UX repair (2026-10-16)

Status: PASS WITH KNOWN LIMITATION. Confirmed the existing retry button already invoked the Notes GET handler. The handler left the old error visible after a successful response, surfaced browser-native `Failed to fetch`, and kept the stale edit base version. Reload now fetches the list, clears errors only after a valid response, refreshes the edited note's server version, and preserves the editor fields as the unsaved draft. A visible status message tells the member that the draft was retained. Failed reloads retain a concise Vietnamese retry message; retry performs no POST or PATCH.

- Scope: only `LearningNotes` client recovery state and focused H1 test evidence changed. Server session authorization, note types and visibility, conditional version checks, soft deletion, archive behavior, Booking ownership, and recap behavior are unchanged. No database, migration, Booking, GivePoint, fulfillment, or AI path was touched.
- Verification: `npx tsc --noEmit`, focused Notes unit 9/9, focused Notes route tests 2/2, targeted ESLint, `git diff --check`, and all five legacy regression scripts PASS. The regular Windows `tsx` launcher still fails before discovery due the documented host `uv_os_get_passwd` issue; the focused tests passed with the established temporary getEUID preload, which was removed afterward. Browser automation was not run.

## Historical H1 migration 007 STAGING application (2026-10-16)

Status: PASS WITH KNOWN LIMITATION. Owner-authorized migration 007 was applied once to the configured GiveGot STAGING Supabase project through the established Linux manual-migration path and application `DIRECT_URL`. Local identity guards confirmed `DATABASE_URL`, `DIRECT_URL`, and `SUPABASE_URL` identify the same documented application project and that it differs from `DISPOSABLE_TEST_DATABASE_URL`; no secret or connection string was printed. No TEST or PRODUCTION database was connected during this application.

- Prerequisites: PASS. `LearningNote`, `LearningSpace`, and `Booking` existed; the pre-H1 LearningNote columns and visibility enum were intact; migrations 005/006 prerequisites (`LearningTask.version` and `LearningResource.purpose`) existed; and all migration 007 columns, enum, and index were absent. There was no partial migration state. STAGING contained zero LearningNote rows before application.
- Execution: PASS. Only `prisma/migrations-manual/007_learning_note_type_soft_delete.sql` ran. No `db push`, reset, unrelated migration, row deletion, database recreation, or rollback ran. A second read-only invocation detected the complete state and did not reapply migration 007.
- Post-migration: PASS. `LearningNoteType` has exactly `GENERAL` and `RECAP`; `LearningNote.type` is non-null with the `GENERAL` default; `deletedAt` and `deletedById` are nullable; and `LearningNote_learningSpaceId_deletedAt_createdAt_idx` exists. Prisma LearningNote list/count queries succeeded. Pre/post snapshots confirmed LearningNote, Booking, and LearningSpace data were unchanged; the LearningNote preservation check was vacuous because the table was empty.
- Verification: focused H1 service/render/route tests passed 7/7 after application. Prisma schema validation and task typecheck/targeted lint were already clean in the authoritative source. Browser UI verification was not executed, so visible Notes behavior on the deployed STAGING application remains unverified.
- Source: authoritative HEAD `d63be35759d8b054e1d3e29eff0ee752351b86c5` plus the preserved uncommitted H1 implementation and migration files. No H2 or Booking/GP/settlement work was started.

## Historical H1 manual notes and recap implementation (2026-10-16)

Status: PASS WITH KNOWN LIMITATION. H1/LH 050 adds manual private notes and recaps only. The starting tree was clean; no pre-existing user change was overwritten.

- Schema/migration: additive LearningNoteType (GENERAL/RECAP), type default GENERAL for old rows, deletedAt/deletedById for audited soft deletion, and an active-list index. Migration 007 matches Prisma's schema diff. No Booking column, BookingStatus, fulfillment, ledger, provider, notification, cron, or AI path changed. No shared database was touched; live forward/rollback migration rehearsal remains a deployment gate.
- API: GET/POST /api/learning/spaces/[spaceId]/notes and GET/PATCH/DELETE item routes. Server session supplies author identity. ACTIVE unsuspended members read according to SPACE_MEMBERS, BOOKING_PARTICIPANTS, or AUTHOR_ONLY visibility. Booking scope requires the same space and author participation. Archived spaces remain readable but reject writes. Only the author edits or soft deletes. Conditional version claims return 409 on stale edits. Deleted rows retain content, author, version, and deletedById for audit but are invisible to normal reads.
- UI: the LearningSpace notes tab now provides a mobile-sized plain-text editor, visibility and optional linked Booking selection, safe escaped rendering, author actions, and an optional recap prompt after an ended eligible linked session. Legacy Bookings without a LearningSpace have no new mandatory step. No chat is ingested and note content is not sent to AI.
- Verification: Prisma generate/validate, typecheck, focused H1 7/7, full Learning Hub unit 123/123, integration 58/58 plus route smoke, five legacy regression scripts, targeted ESLint, schema diff parity, and git diff --check passed. The Windows tsx host hit the pre-existing uv_os_get_passwd ENOMEM before discovery; the unchanged suites passed with the documented one-command host preload, removed after use. Production build PASS (35 static pages and new dynamic notes routes; existing middleware warning). On 2026-10-16, the existing Linux `givegot-test-linux` workspace rehearsed migration 007 only through its isolated `DISPOSABLE_TEST_DATABASE_URL`: source parity, connection isolation, `SELECT 1`, pre-H1 schema prerequisites, forward migration, legacy/default/enum/index/soft-delete checks, unsafe rollback refusal, allowed rollback, unrelated Booking/LearningSpace preservation, and run-owned fixture cleanup all passed. The tested source was authoritative HEAD `d63be35759d8b054e1d3e29eff0ee752351b86c5` plus the uncommitted H1 source, migration, and focused rehearsal test files; the synchronized critical files matched byte-for-byte. The TEST schema was returned to pre-H1 after the rollback. No STAGING or PRODUCTION connection or migration ran. Manual browser smoke remains unverified.
- Compatibility/rollback: old LearningNote rows read as GENERAL with SPACE_MEMBERS and version 1; old Booking/dashboard/history behavior remains. Roll back application files directly. Migration rollback refuses to discard RECAP or soft-deleted rows; after H1 writes, preserve data and roll forward.
- Next assumptions: H2 can derive structured note events separately without copying note content. I1-I3 retain fulfillment and settlement ownership; P2 AI requires explicit source consent and is not authorized by H1.


## Historical G3 checkpoint (reconciled 2026-10-16)

- G3/LH 042 implementation: COMPLETE in the preserved uncommitted working tree. Authoritative repository `F:\givegot\givegot-v2`, branch `feature/learning-hub-mvp`, HEAD `3e0cb6f8c2bf0d009195f0305f8979b7fccd516b` (D0e committed). This was the G3 checkpoint at that reconciliation; older checkpoint sections below retain their original temporal scope, counts, limitations, and outcomes.
- Automated implementation evidence (historical 2026-10-15): unit 118/118, integration 56/56 plus smoke, five legacy regressions, typecheck, targeted lint, production build, and diff checks PASS. Full lint retained unrelated 77 errors/32 warnings. Focused G2/G3 mock rerun on 2026-10-16: 18/18 PASS. These are separate historical results, not tests rerun or combined into a new total by this reconciliation.
- Real PostgreSQL evidence (2026-10-16): G3 concurrency VERIFIED; R1-R5 passed in seven controlled cases through the established Linux/disposable Supabase TEST environment, with independent overlapping real Prisma/PostgreSQL transactions where applicable, invariant/isolation assertions, and verified cleanup of all seven synthetic fixtures. The real PostgreSQL concurrency limitation is CLOSED for those schedules; no claim covers every theoretical interleaving. Detailed original run evidence follows below.
- Owner manual evidence: all G3-M01 through G3-M13 accepted as owner-reported PASS, as individually recorded below. No independent reproduction, screenshots/logs, Playwright execution, or automated E2E evidence is claimed. At that G3 reconciliation, this superseded earlier browser-unverified statements without changing the earlier reports.
- Task creator owns review authorization. REVIEWED completes LearningTask and sets Submission REVIEWED, not Booking completion/fulfillment or GP release. REVISION_REQUESTED reopens G2 editing through the dual REVISION_REQUESTED state. Duplicate/stale decisions return 409. Private feedback does not update public Review/Trust. No GP settlement, Booking fulfillment, notification, or cron change is implied; ADR 018 is unchanged.
- I1/I2/I3 and J1 remain pending. At this historical G3 checkpoint, H1 was the next safe task in the dependency registry (D1 complete), had NOT STARTED, and was not authorized by that documentation task. Unresolved GP/fulfillment/settlement/cron business risks remain open; no unrelated risk is closed.
- Documentation reconciliation only: F-01 current-state contradictions corrected; F-02 owner evidence and M08 scope recorded; F-03 regression checkpoint added; F-04 older current headings given historical scope. No tests/build/database verification were rerun and no production/test/schema/migration/config, WSL, database, or git staging/commit operation was performed.

### Owner-reported G3 manual browser evidence (recorded 2026-10-16)

OWNER-REPORTED MANUAL BROWSER SMOKE: 13/13 PASS — not independently reproduced or automated.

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

G3-M08 verifies that the assignee cannot see feedback input or review actions on tasks created by the other participant. The assignee may still view authorized feedback and resubmit after a revision request. No separate review page or review URL is required. Backend authorization is supported by separate automated tests, not inferred from this UI check. Other case descriptions, screenshots, execution logs, or automation were not supplied by this reconciliation and are not invented.

## Historical G3 real PostgreSQL verification checkpoint (2026-10-16)

The following preserves the verification-only report before the later owner-manual reconciliation. Its browser-unverified statement describes that checkpoint, not the current owner-reported acceptance above.

- Verification-only status: PASS. G3 REAL POSTGRESQL CONCURRENCY: VERIFIED for the seven controlled cases below. This closes the real-PostgreSQL concurrency limitation recorded on 2026-10-15; it does not claim exhaustive schedules or browser smoke. Historical implementation/test results below remain intact. No production code, schema, migration, application DB, H1, I1, settlement, or notification work was changed or executed.
- Authoritative checkout: `F:\givegot\givegot-v2`, HEAD `3e0cb6f8c2bf0d009195f0305f8979b7fccd516b`, branch `feature/learning-hub-mvp`. All pre-existing uncommitted G3 source/test/docs changes were preserved. Added only the explicit PostgreSQL verifier `tests/learning-hub/postgres/learning-g3-race.test.ts` and evidence in IMPLEMENTATION_STATE, TEST_MATRIX, and CHANGELOG; risk classifications are unchanged.
- REAL POSTGRESQL environment: established Linux workspace `/home/huynguyenquoc/givegot-test-linux` via WSL; Node `22.23.3`, Prisma/client `5.22.0`, tsx `4.21.0`, dotenv `17.3.1`. Only Linux-local `.env` `DISPOSABLE_TEST_DATABASE_URL` was connected. Local guards verified URL inequality and different Supabase project identities versus both application DATABASE_URL and DIRECT_URL. Application URLs were compared locally, never connected or printed. No Windows connection troubleshooting, D0a verifier role, TLS override/approval, migration, reset, or provider was used.
- Source synchronization: copied exactly the verifier's 17-file manifest (G2/G3 and transitive auth/task/resource/Prisma dependencies, schema/config/lockfile, and relevant mock tests) from `/mnt/f/givegot/givegot-v2`. Existing Linux source copies were preserved in `/home/huynguyenquoc/givegot-test-linux/.g3-source-backup-OxueLj`; Linux .env and node_modules were not overwritten. Installed imported package versions matched the authoritative lockfile. Byte parity was asserted before and after execution; Linux-local .env hash was unchanged. The generated-client schema differed only in alignment whitespace; its whitespace-normalized data model matched exactly, so no generation/setup/migration was necessary.
- Execution manifest SHA-256: `bec6e6b5c40521c2bed8ade742c3b51a6b0d7f98163df874cef89dca6df95938`. Authoritative G3 SHA-256: `2538351901dd88561ac912dbc7698d79c7d81aed7d619326b333447e71ecd1e1`; G2: `dff8041e8797e0b5a900dab4d2ba452473560756df3c3ef6d3aecdd5a8d019fb`; Prisma schema: `afbbb66d00d483f118dbc951fa9e71bc3c64d5a50b520127a1d6016d268fa097`. The exact current implementation, rather than stale Linux G3 source, was exercised.
- Read-only preflight PASS: SELECT 1; two concurrently held READ ONLY transactions with distinct backend PIDs `1286726` and `1286725` in the execution run (the separate preflight also passed); current scalar columns/nullability for 13 prerequisite models; exact Task/Submission/review/space/member enums; unique Submission.taskId, SubmissionReview.submissionId, LearningActivity.eventKey indexes; validated RESTRICT review/submission/task ownership foreign keys. TEST schema had no missing prerequisite; no migrations were applied. The runner defaults to this read-only mode and requires `G3_POSTGRES_EXECUTE=1` to create fixtures.
- Real transaction method: actual G3/G2 service factories, injected immutable authenticated synthetic creator/assignee identities, and real membership/pair checks; independent Prisma clients limited to one connection each. The test configures a 30-second transaction timeout but does not replace/mock Prisma $transaction or operations. Test-only middleware pauses after the real Submission.findUnique returns inside each transaction. Both operations read revision 1; PostgreSQL pg_stat_activity independently observed two simultaneous `idle in transaction` backends (`1286728`/`1286729`) at the Submission read for every overlapping case. R2 deliberately releases/commits one before releasing the other; R1/R3 release both together. R4 is the requested stale sequential lifecycle check, not an overlap claim.

| Real case | Observed commit / rejected operation | Final Task / Submission | Revision / review rows / activities |
| --- | --- | --- | --- |
| R1 simultaneous REVIEWED | B committed REVIEWED; A rejected 409 | COMPLETED / REVIEWED | 1 / 1 / 2 |
| R2 REVIEWED wins | A committed REVIEWED; B revision request rejected 409 | COMPLETED / REVIEWED | 1 / 1 / 2 |
| R2 revision request wins | B committed REVISION_REQUESTED; A reviewed rejected 409 | REVISION_REQUESTED / REVISION_REQUESTED | 1 / 1 / 2 |
| R3 duplicate revision requests | B committed; A rejected 409; only B's deadline retained | REVISION_REQUESTED / REVISION_REQUESTED | 1 / 1 / 2 |
| R4 stale review after real G2 resubmit | Revision-1 request rejected 409 with exact DB snapshot unchanged; valid revision-2 review then committed using same review row | COMPLETED / REVIEWED | 2 / 1 / 4 |
| R5 from SUBMITTED | G3 revision request committed; overlapping G2 edit rejected 409, original content retained | REVISION_REQUESTED / REVISION_REQUESTED | 1 / 1 / 2 |
| R5 from REVISION_REQUESTED | G2 resubmit committed; overlapping G3 review of desired revision 2 rejected 409, previous review unchanged | SUBMITTED / SUBMITTED | 2 / 1 / 3 |

- R3 represents two independent requests by the same sole eligible task creator, not two distinct authorized reviewer roles. R5 has no simultaneously eligible edit/review transition from one committed state: G3 requires Task/Submission SUBMITTED, whereas G2 replacement requires both REVISION_REQUESTED. Both actual boundary attempts were overlapped and verified without manufacturing an invalid DB state. The retained R5 review describes revision 1 and is not feedback for the unreviewed new revision 2.
- PostgreSQL assertions checked actual Task version/status/deadline, Submission identity/content/status/revisionCount, single current review identity/content/outcome/reviewer, expected activity count/event keys/outcome metadata, and no duplicate activity. R2 revision winner retained only its deadline `2026-10-18T03:43:28.922Z`; R3 retained only winner B's `2026-10-18T03:43:36.788Z` (synthetic UTC test values). Each successful transition incremented Task.version exactly once. No loser partial writes or forbidden feedback/submission text in activity metadata remained. Snapshot counts and content digests for all TEST Booking, TransactionLog, TrustHistory, public Review, and MentorReview rows, unrelated User GP/Trust values, and each fixture pair's GP/Trust values remained unchanged for each case and after cleanup. No Booking fixture was needed.
- Run identity: `g3-pg-5e7b147c-c91b-4f31-affc-6a8743bd335c`; each fixture marker appends its case label. Synthetic emails use `example.invalid`. Exact synthetic space/task identities are listed below for reproducibility. Cleanup deleted only the run-owned activity/review/submission/task/membership/space/skill/user rows, in dependency order. All eight checked categories returned zero for each of seven fixtures; global unrelated snapshots matched the pre-run baseline and source/config parity rechecked successfully. Run exit 0, FINAL_PASS, seven cases, cleanup verified, zero application connections.

| Fixture suffix | LearningSpace ID | Task ID |
| --- | --- | --- |
| R1 | 32fee880-2352-4c65-b985-95951c3885f6 | b00f3ffb-d441-4543-b3a0-d8b1b52f8eaf |
| R2-reviewed-wins | dacf9dd5-74ab-47c9-bbef-45e01f929846 | cddbb280-c8f0-4c16-8df7-85af6c319358 |
| R2-revision-wins | 554de21b-d757-4758-a30a-0fe3a3f1d110 | f3dfa471-3185-4318-ac95-5efdb5229dce |
| R3 | d9705906-6af1-421f-afd7-fab41928f01d | ef9f363e-5fa5-4714-aed4-3b456c289be2 |
| R4 | 90f0ea8e-8c8c-4443-93f5-60c4b14f0b70 | 735eee3e-09e3-4dd6-b24c-b1993c192045 |
| R5-SUBMITTED | 796cec7b-9fd4-4e73-bbc2-20a619c4f88a | 2deba1f1-985a-4bf3-bf57-1dffeae1e80a |
| R5-REVISION_REQUESTED | 59291263-a448-4e9c-afb2-c0663a521f52 | 6940fe92-bdcc-4d98-a78e-d4711787ba32 |

- Exact Linux commands (after adding the existing Node v22.23.3 bin directory to PATH and entering `~/givegot-test-linux`): `npx --no-install tsx tests/learning-hub/postgres/learning-g3-race.test.ts` read-only preflight PASS; `G3_POSTGRES_EXECUTE=1 npx --no-install tsx tests/learning-hub/postgres/learning-g3-race.test.ts` seven real cases/cleanup PASS. STATIC/MOCK evidence, separate from PostgreSQL: `npx --no-install tsx --test tests/learning-hub/unit/learning-submission-review.test.ts tests/learning-hub/unit/learning-submission-service.test.ts tests/learning-hub/integration/learning-submission-review-routes.test.ts` 18/18 PASS; `npx --no-install eslint tests/learning-hub/postgres/learning-g3-race.test.ts` PASS; Windows `npm run typecheck` PASS. Historical full suites/build/lint were not rerun for this verification-only task.
- Next safe playbook task: H1 (depends on completed D1). This task does not authorize starting H1. G3 browser smoke remains unverified as a separate implementation limitation; there was no G3 production defect or suspected fix from these PostgreSQL cases.

## Historical G3 Submission review and revision checkpoint (2026-10-15)

- Starting checkout: clean on `feature/learning-hub-mvp`, HEAD `3e0cb6f8c2bf0d009195f0305f8979b7fccd516b` (`fix(learning-hub): protect current submission attachments (D0e)`). This supersedes the earlier uncommitted D0e/current-HEAD statements below, which describe their dated checkpoints. The owner explicitly authorized G3 in the implementation prompt.
- Status: PASS WITH KNOWN LIMITATION. LH 042 adds a session-backed private review service, GET/POST `/api/learning/spaces/[spaceId]/tasks/[taskId]/submission/review`, selected-task feedback display/form, service/route/render tests, and route smoke coverage.
- Task creator is the eligible counterpart, regardless of linked Booking mentor/mentee ordering. Active unsuspended membership and task pair, ACTIVE space, scoped Task/Submission, and linked Booking participant/status guards apply. CANCELLED, DISPUTED, and MISSED Bookings reject new reviews; existing authorized feedback remains readable.
- REVIEWED changes Submission to REVIEWED and Task to COMPLETED only. REVISION_REQUESTED changes both records to REVISION_REQUESTED to reopen G2 editing; optional future revisionDueAt uses Task.dueAt, omission preserves it, null clears it. See ADR 018. No Booking fulfillment mutation occurs.
- The client supplies the reviewed Submission ID/revision, never reviewer identity. A Serializable conditional Task version/status and Submission revision/status claim, current-review upsert, and revision-keyed safe activity commit together. Duplicate/stale reviews return 409; P2002/P2034 map to 409. G2 revision count/event semantics and D0e current attachment protection are untouched.
- Prior revision decisions remain in structured audit; prior private content is not snapshotted into activity. The single current review row is retained after resubmit and hidden for the new SUBMITTED revision until reviewed again. Feedback is plain text, member-only, no-store, and independent from public Review/Trust.
- No schema, migration, backfill, production/shared DB operation, real provider call, Booking/fulfillment, GP, wallet/ledger/settlement, Calendar/Meet, notification, or cron changes. Rollback is a source revert; retained review rows/activity remain compatible with the existing schema. Export review rows if downgrading product visibility is a concern; do not erase audit.
- Verification (exit 0 unless stated): `npm run typecheck`; `npx tsx --test tests/learning-hub/unit/learning-submission-review.test.ts tests/learning-hub/integration/learning-submission-review-routes.test.ts` (11/11); `npx tsx --test tests/learning-hub/unit/learning-submission-review-ui.test.ts` (3/3); `npm run test:learning-hub` (118/118); `npm run test:learning-hub:integration` (route smoke plus 56/56); `npm run test:regression` (all five scripts); targeted `npx eslint` across all G3 source/test files, changed task UI, and smoke script (0 errors/warnings); `npm run build` (35 static pages and the new dynamic review route; existing middleware deprecation warning); `git diff --check`. `npm run lint` exits 1 with the unchanged 77-error/32-warning legacy baseline and no G3 finding. The standard focused tsx command exits 1 before discovery with the documented Windows uv_os_get_passwd ENOMEM; the same tests pass with `NODE_OPTIONS=--require=F:/givegot/givegot-v2/.tmp-g3-host-preload.cjs` providing the documented getEUID workaround. The helper is removed after verification. One G3 test assertion initially expected lowercase datetime instead of React's emitted dateTime; it was corrected and the focused/full unit suites rerun successfully.
- Known limitations: browser smoke and real PostgreSQL G3 races have not run; concurrency/rollback tests use an explicitly serialized transactional mock, not a database schedule proof. UI tests exercise rendered controls/request behavior, not mounted browser timing. I1-I3 and J1 remain unimplemented and are not authorized by G3. No commit, stage, push, or deployment was performed.
- Changed-file inventory: `src/lib/learning-submission-review-service.ts` owns validation/auth/state/audit; `src/lib/learning-submission-review-route-handlers.ts` owns JSON/error/cache behavior; `src/app/api/learning/spaces/[spaceId]/tasks/[taskId]/submission/review/route.ts` exposes GET/POST; `src/components/learning/LearningSubmissionReview.tsx` provides private feedback/form controls; `src/components/learning/LearningSubmissions.tsx` mounts them in selected task detail.
- Verification files: `tests/learning-hub/helpers/submission-review-fixture.ts` supplies an isolated rollback-capable transactional mock; `tests/learning-hub/unit/learning-submission-review.test.ts` covers domain/security/state/side-effect invariants; `tests/learning-hub/unit/learning-submission-review-ui.test.ts` covers render/request behavior; `tests/learning-hub/integration/learning-submission-review-routes.test.ts` covers HTTP plus G2 round trip; `scripts/test-learning-hub-smoke.ts` imports the new route.
- Repository memory: `ARCHITECTURE_DECISIONS.md` records ADR 018; `IMPLEMENTATION_STATE.md`, `CONTEXT_PACKET.md`, `IMPLEMENTATION_PLAN.md`, `TEST_MATRIX.md`, `REGRESSION_CHECKLIST.md`, and `CHANGELOG.md` under `docs/learning-hub/` record scope, exact evidence, limitations, rollback, and next assumptions. MASTER_SPEC and RISK_REGISTER required no policy/risk change.

## Historical D0e FILE attachment deletion checkpoint (reconciled 2026-10-14)

D0e is implemented in F1 FILE deletion. The uploader's delete request rechecks ACTIVE membership and LearningSpace state, FILE ownership/state, and current `Submission.attachmentResourceId` references within one short Prisma Serializable transaction. A current reference returns privacy-safe HTTP 409; an unreferenced FILE is conditionally marked DELETED. Prisma `P2034` maps to 409, and provider removal starts only after commit. All FILE purposes receive the same protection. G2's existing Serializable submission transaction, F1 orphan cleanup, schema, migrations, and F2 LINK deletion remain unchanged.

Verification: focused F1 integration 22/22; Learning Hub unit 105/105; Learning Hub integration 53/53; and the real disposable PostgreSQL race suite 4/4 controlled scenarios (submit wins, delete wins, controlled overlap, revision A to B) passed. Typecheck, targeted ESLint, all five offline legacy regression scripts, and `git diff --check` passed. The backend independent audit was `PASS WITH FINDINGS`, with LOW-only documentation findings: already-DELETED legacy FILE rows are not restored; current Submissions that already reference unavailable/deleted legacy FILEs remain unavailable; orphan cleanup is unchanged; and the four real races do not cover every theoretical schedule. The audit reviewed the test source and evidence without independently rerunning database tests.

D0e-UI-001 now recognizes the specific current-Submission FILE conflict and keeps the confirmation open with the Vietnamese explanation and a Close action. D0e-UI-002 hides and guards FILE deletion in ARCHIVED LearningSpaces while preserving reads/downloads. The UI repair changed only `LearningResources.tsx` and its contract test: focused UI 19/19, relevant F1/F2 integration 28/28, typecheck, targeted ESLint, and diff check passed. The owner reports M01-M05 PASS, including M03 and M05 after the repair. No independent UI re-audit or D0e production build was run. D0e remains uncommitted; G3 is NOT STARTED and is not authorized by this checkpoint.

## Historical D0d pre-commit reconciliation (2026-10-13)

D0d, UX1, UX2, and D0d-F1 are implemented and remain uncommitted. D0d-F1 repaired parent-owned per-task upload settlement across task navigation and a per-task G2 pending lock. Its automated verification passed 14/14 focused submission UI tests, 105/105 Learning Hub unit tests, 24/24 relevant integrations, typecheck, targeted ESLint, and `git diff --check`. Production build was not rerun for F1; UX2's build PASS is earlier evidence.

At the UX2 checkpoint, automated checks passed but owner acceptance was blocked by the observed missing task content. The owner later established that affected legacy/test tasks were inserted directly into Supabase without complete content; a newly populated task showed its title, description, and acceptance criteria in the actual UI. This is owner-observed test-data provenance, not a backend or UI fix, and does not rewrite the historical UX2 result. The owner now reports PASS for all D0d browser smoke, including sections, task selection/pagination, draft retention, direct F1/G2, materials separation, existing-file picker, mobile, archived behavior, G2 blocked-request failure/retry, and private file download. The owner also reports PASS for P1-01 upload success after task navigation and upload failure/retry recovery, and P1-02 pending G2 editing lock, task navigation, failure recovery, and retry. These are owner-reported browser results, not independently reproduced automated results. D0e is NOT STARTED and requires owner approval; G3 is NOT STARTED. No next implementation task is selected.

## D0d-F1 two P1 async-state repairs (verified 2026-10-12)

- P1-01: the selected Form previously owned upload busy/error state and could unmount while F1 continued, leaving a remounted form with stale disabled retry/cancel controls. LearningSubmissions now owns per-task upload state and the in-flight guard. Completion or failure updates the mounted parent, retains the correct task draft/READY ID, and unlocks retry/cancel after failure. An already READY file is not re-uploaded.
- P1-02: text and HTTPS link inputs previously remained editable during G2, allowing edits after the sent snapshot to disappear when the form became read-only. LearningSubmissions now owns per-task submit state. Pending G2 disables text, link, file change/removal, picker selection, and submit across task changes; parent guards also reject stale draft updates and duplicate POSTs. Failure unlocks and preserves the draft/READY ID; success displays the returned current Submission. Other tasks remain usable.
- Verification: focused submission UI 14/14; Learning Hub unit 105/105; relevant resource/storage integration 24/24; typecheck; targeted ESLint; and git diff check PASS. Deferred-request state-transition tests cover failure after task switching, retry unlock, duplicate prevention, independent tasks, READY completion after navigation, pending G2 disabled markup, failure retention, and same-ID retry. The Windows tsx host preload was temporary and removed. Production build was not rerun because no route, import, configuration, dependency, or server boundary changed. No database or real provider was used.
- Owner visual review and primary D0d smoke were completed before this repair. Manual acceptance of the two new race scenarios remains pending. The existing harness has no mounted browser DOM; tests exercise request state transitions and server-rendered disabled controls, not browser event timing. D0e and G3 remain unstarted; no commit or push was made.

## D0d-UX2 content visibility and file-control repair (verified 2026-10-10)

- Automated verification: PASS; owner acceptance: BLOCKED on the unexplained running-page discrepancy. The owner rejected D0d-UX1's visual result because the observed page showed statuses but omitted task titles and requirements. Source tracing shows G1 requires title and acceptance criteria at creation, lists full Prisma task rows in createdAt-desc order, and the client reads those rows without a field remap. UX1 JSX already referenced task.title, description, and acceptanceCriteria, while hiding the optional text sections for null values. No stylesheet rule hiding titles was found. The precise cause of the owner's running-page discrepancy is unverified without inspecting that environment's authorized task response or build.
- UX2 renders title-first list rows and a persistent requirements block in the selected desktop/mobile detail. It displays an explicit invalid-title fallback, localized status badge, optional due date, Mô tả bài tập, and Yêu cầu hoàn thành with restrained empty states. The approved 35/65 desktop split, mobile list/detail/back flow, eight-row order-preserving pagination, archived reads, G2 edit gate, in-memory drafts, current Submission, and F1/G2 attachment flow remain. A styled, focusable label now contains the native file input without exposing its browser-default control.
- Verification: 33/33 focused LearningSpace/resource/submission UI tests, including actual server-rendered task and form fixtures; 102/102 Learning Hub unit tests; 24/24 relevant resource/storage integrations; typecheck; targeted ESLint; production build; and git diff check passed. The Windows tsx pre-discovery ENOMEM required the documented temporary preload, removed after tests. Render tests prove supplied fixture content appears in HTML; they do not prove the owner's browser receives the same data or establish screenshot-perfect visual acceptance. No database or real provider was used.
- DueAt remains optional in G1 and is rendered only when present. Whether the specific tasks in the owner's screenshot have a dueAt is unknown without their authorized runtime response. D0e and G3 remain unstarted.

## D0d-UX1 master/detail and submission-form repair (verified 2026-10-09)

- Automated status at the UX1 checkpoint: PASS WITH KNOWN LIMITATION as a bounded repair inside D0d. Owner visual acceptance was later rejected, prompting UX2. Desktop Công việc & bài nộp uses an approximately 35/65 master/detail layout in one viewport, with a compact task list on the left and the selected detail on the right. The list preserves server order and paginates locally at eight rows. Mobile opens on the list, switches to the chosen detail, and provides a focus-managed back-to-list action. Task and submission status enums are localized in the client; authoritative task titles and optional due dates come unchanged from G1.
- The selected detail contains the read-only current Submission and, only under the unchanged G2 edit gate, a separated Bài làm của bạn form for text, optional HTTPS link, and optional file. Direct file selection still initiates F1 with `SUBMISSION_ATTACHMENT`, uploads, finalizes, retains the READY ID, and submits that ID through G2. Upload/finalize/READY/G2 states and errors are presented separately. A G2 failure preserves the per-task draft and READY association; retry does not re-upload. Removing a draft association does not delete its LearningResource. The secondary picker remains closed by default and fetches fresh `view=ready-files` data with `no-store` on every open.
- Verification: 30/30 focused LearningSpace shell/resource/submission UI tests, 99/99 Learning Hub unit tests, 24/24 relevant resource/storage integration tests, typecheck, targeted ESLint, `git diff --check`, and production build passed. The standard Windows `tsx` runner failed before discovery with the documented ENOMEM; the unchanged commands then passed under the temporary host preload, which was removed after verification. Tests used mocks/in-memory boundaries; no shared database or real provider was used. The former render/loading attachment assertion was not restored; equivalent behavior is covered by explicit fresh metadata-fetch and click-only private-download assertions.
- Limitations remain the owning D0d limitations: drafts are in-memory only and current deleted attachments use the explicit unavailable state rather than historical metadata. D0e deletion protection remains recommended and unstarted; G3 remains unstarted.

## D0d four-section LearningSpace and submission flow (verified 2026-10-09)

- Status: PASS WITH KNOWN LIMITATION. Shared title/pair/skill/objective/definition/topics/Booking context remains above four responsive hash-linked sections. Tài liệu uses the server-side `materials` read and scoped refreshes after upload/link/delete. Its F1 file initiation sends `MATERIAL`; direct task uploads send `SUBMISSION_ATTACHMENT`.
- Công việc & bài nộp shows compact selectable rows and one full-width detail. The existing G2 edit gate remains assignee plus OPEN/IN_PROGRESS first submit or dual REVISION_REQUESTED state, excluding archived spaces. Per-task in-memory drafts retain content, HTTPS link, selected existing file, local selected file, and finalized READY ID across task/section changes. Direct upload auto-starts after file selection, finalizes, shows an attached card, and submits the same ID to G2; G2 failures keep the draft/ID for retry. The secondary picker fetches `view=ready-files` with `no-store` each time it opens. Current attachment metadata uses the same scoped view, independently of materials; unavailable/deleted attachment copy remains explicit.
- Verification: focused shell/resource/submission tests 27/27; Learning Hub unit suite 96/96; relevant D0c/F1 storage integration tests 24/24; typecheck; targeted ESLint (0 findings); `git diff --check`; production build (35 routes/pages) passed. Standard Windows `tsx` failed before discovery with documented ENOMEM, then unchanged tests passed under temporary host preload, removed afterward. No shared database or real provider was used. Manual owner smoke has not run. Offline legacy regression scripts and full repository lint were not rerun because shared legacy/domain logic did not change.
- Limitations: drafts are local to the mounted page and do not survive reload/cross-navigation; F2 LINK creation retains LEGACY_UNCLASSIFIED, which D0c intentionally includes in materials. Deleted current attachments display unavailable rather than historical metadata. D0e deletion protection remains recommended to prevent deleting a current submission attachment; D0e and G3 are unstarted. Next safe task: separately approve/implement D0e.

## D0c scoped resource reads (verified 2026-10-09)

- Status: PASS. `GET /api/learning/spaces/[spaceId]/resources` accepts omitted `view` for the unchanged all-purpose PENDING/READY/QUARANTINED list, `view=materials` for MATERIAL and LEGACY_UNCLASSIFIED in those statuses, and `view=ready-files` for READY, non-deleted FILE rows of every purpose. Unsupported values return the existing F2 JSON 400 validation response after member authorization. All views retain `createdAt desc`.
- Scope is a Prisma `findMany` predicate. The independent FILE PENDING/READY/QUARANTINED quota aggregate, response shape and private-field exclusions, archived-member reads, and one-argument page caller remain unchanged. No schema, migration, F1 lifecycle, F2 link write, G2 eligibility, LearningResources grouping/pagination, or UI change was made.
- Verification: 23/23 focused resource view and F2 unit tests, 24/24 resource view and F1 storage integration tests, route smoke, `npm run typecheck`, targeted ESLint, and `git diff --check` passed. Tests used an in-memory Prisma boundary and mocked storage; no shared database or provider was touched. The standard Windows `tsx` command hit the documented pre-discovery ENOMEM; the unchanged suites passed with the temporary preload, removed after testing. Full lint, production build, and offline legacy regressions were not rerun.
- At the D0c checkpoint, D0d was the next safe slice. D0d is complete now; D0e deletion protection and G3 SubmissionReview remain unstarted.

## D0b resource-purpose assignment (verified 2026-10-08)

- Status: PASS. `POST /api/learning/spaces/[spaceId]/files` accepts optional `purpose`. Explicit `MATERIAL` and `SUBMISSION_ATTACHMENT` are persisted on the new PENDING FILE row; omission is normalized and persisted as `LEGACY_UNCLASSIFIED`. Explicit `LEGACY_UNCLASSIFIED`, unknown strings, non-strings, null, arrays, and objects return the existing F1 400 validation style before reservation or provider access.
- Purpose is decided after server-session/member authorization and before provider bucket/signing access. It is included in the existing transaction-scoped advisory-lock reservation after the unchanged booking/topic checks and quota aggregate. No heuristic uses topic, Booking, filename, uploader, time, or Submission references.
- Finalize, READY, quarantine, provider failure, expiry/orphan cleanup, download, and soft delete do not write `purpose`. F1 identity, authorization, archive, ownership, MIME/extension, size, quota, lock, signed expiry, provider, random-key, finalize, cleanup, download, and deletion contracts are unchanged. G2 still accepts any READY, non-deleted, same-space FILE attachment and has no purpose predicate.
- Verification: focused F1 storage test PASS (18); complete Learning Hub integration PASS (43, including route smoke); complete Learning Hub unit PASS (97); `npm run typecheck` PASS; targeted ESLint PASS. The standard `tsx` command reproduced the documented Windows `uv_os_get_passwd` ENOMEM before discovery; the unchanged suites passed under the documented temporary preload, which was removed after verification. No shared database or real storage provider was used.
- At the 2026-10-08 D0b checkpoint, D0c scoped resource reads were next; D0d LearningSpace/UI/submission-flow redesign, D0e deletion protection, and G3 SubmissionReview were unstarted then.

## D0a resource-purpose schema foundation (verified 2026-10-07)

- Status: PASS. `LearningResourcePurpose` has `MATERIAL`, `SUBMISSION_ATTACHMENT`, and `LEGACY_UNCLASSIFIED`; `LearningResource.purpose` is non-null with a database default of `LEGACY_UNCLASSIFIED`. Manual migration 006 creates only that enum and column in a transaction. It does not infer or update old intent, alter relationships/storage keys, or touch Booking, Task, or Submission.
- The paired rollback takes an exclusive resource-table lock and aborts if any classified row exists; after classified writes, retain the additive column and prefer roll-forward unless an explicit preservation plan is approved. The approved disposable Supabase TEST rehearsal passed clean and representative legacy forward paths, old-writer defaults, explicit classifications, invalid-enum rejection, relationship preservation, classified-row rollback refusal, safe rollback, injected forward failure atomicity, and run-owned cleanup.
- The first live rehearsal exposed a verifier-only defect: JavaScript replacement-string processing collapsed the injected PostgreSQL `DO $$` guard to invalid `DO $` for transaction-bearing SQL. A replacement callback now preserves the dollar quotes, and a focused regression assertion covers them. Migration 006 and its rollback were unchanged.
- Verification: Prisma schema validation/generation, 21 focused D0a tests, `npm run typecheck`, targeted lint and schema-parity checks, and the complete rehearsal all passed. The Supabase intermediate `X509_STRICT` Key Usage result occurred only in an additional diagnostic after normal certificate-chain and hostname verification passed; it is not a D0a product or migration limitation, so the final status is plain `PASS`.
- No F1 initiation/finalize/download/delete, F2 service/API/UI, G1, G2, provider, quota, Booking, GP, settlement, or cron behavior changed during D0a. At the D0a checkpoint, D0b purpose assignment was next, with D0c scoped reads to follow. D0b and D0c are complete now; D0d owns the LearningSpace four-section and submission-flow redesign. G3 remains separate and unstarted. The historical G2 checkpoint below remains its original evidence.

## Task G2 completion (2026-09-28)

- Status: PASS. LH 041 adds one current Submission per task through a session-backed GET/POST task endpoint and a mobile LearningSpace submission form. No schema, migration, Booking, reviewer outcome, GivePoint, settlement, notification, or cron behavior changes.
- Only the task assignee may submit. Both task participants must remain active, unsuspended space members and the space must be active. Input cannot supply author identity. An attachment must reference a READY, non-deleted FILE LearningResource in the same space. Text is capped at 20,000 characters; external links use the F2 HTTPS normalization and are never server-fetched.
- Edit window: first submit is permitted when a task is OPEN or IN_PROGRESS and has no Submission. The submission then becomes read-only in SUBMITTED. Resubmission is permitted only when both task and current Submission are REVISION_REQUESTED, by the same session assignee. CANCELLED, COMPLETED, REVIEWED, archived, and inconsistent states reject writes. G3 will own transitions into REVISION_REQUESTED.
- The first submit sets submittedAt and revisionCount=1. Resubmission updates the same row, advances submittedAt, and increments revisionCount once. A conditional task version/status claim within a serializable transaction protects concurrent submits; one privacy-safe LearningActivity event per revision has a unique event key and no submitted content, URL, or storage key.
- The LearningSpace form lists tasks, offers mobile text, HTTPS URL, and READY file selection, shows loading/errors, blocks duplicate clicks, and retains draft fields after validation or request failure. A successful submit displays the current revision and removes editing until a revision request.
- Verification: typecheck, targeted ESLint, Learning Hub unit and integration suites, all five legacy regressions, and production build passed. The unit runner required the documented temporary Windows getEUID preload because the host's tsx temporary-directory initialization raises uv_os_get_passwd ENOMEM without it; the helper was removed after tests. The pre-repair full lint result was 77 errors/33 warnings; audit confirmed the extra `react-hooks/exhaustive-deps` warning in `LearningResources.tsx` pre-dated G2 and was unrelated. The follow-up micro-repair memoized `resourceGroups`, updated its dependency, and restored full lint to 77 errors/32 warnings. No G2 file has a lint finding.
- G3 may rely on the current Submission row and must set both task and Submission to REVISION_REQUESTED to reopen editing. It must preserve the G2 event-key/revision convention and keep private feedback separate from public Review/Trust.

## Task G1 completion (2026-09-28)

- Status: PASS. LH 040 is complete. The F2 resource-pagination blocker was an implementation-coupled source assertion; its test-only repair retained production pagination behavior.

- LH 040 task domain adds protected task list/create/update APIs under `/api/learning/spaces/[spaceId]/tasks`. The server session supplies creator/actor identity. Both task participants must be distinct active, unsuspended space members; optional Booking must belong to the space and contain both participants; optional topic must be active in the space. Archived spaces remain readable and reject task writes.
- Task fields are title, description, required acceptance criteria, independent optional future `dueAt`, optional Booking/topic, creator, assignee, status, timestamps, and an additive integer version. Creator may edit an OPEN task and request `CANCEL` for OPEN/IN_PROGRESS; assignee may request `START` for OPEN. The server maps those actions to states; client-supplied status is rejected. Submission, review, and completed states remain unavailable to G1 client mutations.
- Migration `005_learning_task_version.sql` adds only `LearningTask.version INTEGER NOT NULL DEFAULT 1` and does not backfill Booking. Forward and rollback rehearsals passed on the approved staging `DIRECT_URL`; forward SQL was reapplied after rollback, leaving staging in the post-G1 schema state. Existing Booking scheduling, AvailableSlot, Calendar/Meet, cron, fulfillment, settlement, GivePoint, and notifications are unchanged.
- Final verification: `npm run db:generate`, `npx prisma validate`, `npm run typecheck`, targeted ESLint, and production build passed. `npm run test:learning-hub` passed 62/62; `npm run test:learning-hub:integration` passed 39/39; all five legacy regression scripts passed. Migration 005 forward and rollback rehearsals passed.
- G2 may rely on G1 task ownership, active pair checks, status/version conditional updates, and independent dueAt, but must implement Submission transitions separately. No notification, submission, review, or settlement side effect exists in G1.

## Historical checkout checkpoint (2026-10-14)

- Recorded: 2026-10-14, Asia/Saigon.
- Branch: `feature/learning-hub-mvp`.
- Current HEAD: `43c0ced83281f5cd35a967929aba6d1061f7acf6` (`feat(learning-hub): complete D0d LearningSpace and submission UX`). D0e changes are uncommitted.
- Previously recorded D0c commit: `5cd35d49dbd91bda998d9caf41e002febd3a46d4` (`feat(learning-hub): add D0c scoped resource views`).
- Previously recorded G2 commit: `b9cf25172d6895d45589fbdd6abed42a489ba25c` (`fix(learning-hub): support direct file attachment in G2 submissions`).
- Current checkout checkpoint: G2, D0a-D0d (including UX1, UX2, and D0d-F1), and D0e are implemented. D0e backend audit is `PASS WITH FINDINGS` (LOW only); its controlled real PostgreSQL race evidence and later UI repair verification are recorded above. The owner reports D0e M01-M05 PASS. No independent UI re-audit or production build ran. G3 is NOT STARTED; D0e has no commit ID.
- Historical baseline before Task A1 authoring: `b2342f4c07430c2441ae4bcc2ec410fc27dfefb1`.
- Status: D0a-D0c PASS; D0d automated verification PASS with its recorded limitations and owner-reported manual acceptance PASS; D0e implementation and verification complete, backend audit `PASS WITH FINDINGS` (LOW only), UI repair verification PASS, and owner-reported M01-M05 PASS; no independent UI re-audit or production build. G3 NOT STARTED. Historical UX2 acceptance and prior D0d/G1/G2 evidence remain in their dated sections.
- Production behavior: a Booking started from a LearningSpace carries a server-authorized `learningSpaceId`, optional active `topicId`, selected LIVE/EXERCISE_REVIEW/HYBRID mode, objective/definition snapshots, and `NOT_STARTED` fulfillment state. LIVE and HYBRID now select a future unbooked mentor AvailableSlot and use the existing locked slot path; EXERCISE_REVIEW retains the E1 manual-time `createBooking` path. Legacy Booking creation remains valid with all Learning Hub fields null.
- Schema/migration behavior: ten Learning Hub models plus eight nullable Booking fields; additive migrations 004, 005, and 006 with paired rollback SQL/notes and no Booking backfill. Migration 005 adds only `LearningTask.version` with default 1. Migration 006 adds only `LearningResourcePurpose` and non-null `LearningResource.purpose` with database default `LEGACY_UNCLASSIFIED`; its rollback refuses classified rows.
- API behavior: F1 provides session-bound private file initiation, finalize, signed download, and soft-delete routes under `/api/learning/spaces/[spaceId]/files`, plus a secret-protected cleanup cron. F2 adds member-authorized resource collection/item routes under `/api/learning/spaces/[spaceId]/resources`. G1 adds protected task list/create and item-update routes under `/api/learning/spaces/[spaceId]/tasks`; G2 adds the session-backed current-submission route under `/api/learning/spaces/[spaceId]/tasks/[taskId]/submission`; `getLearningBookingContext` and E1 Booking guards remain intact.
- Learning Hub implementation: F2 uses F1's provider-agnostic storage-service/API abstraction and does not import or depend directly on the AWS SDK or S3. G1 provides task create/list/version-checked edit with active-pair, Booking/topic ownership, START/CANCEL transition, and independent dueAt rules. Resource lists and activity return no signed URL or storage key. G2 implements current Submission; review, fulfillment, settlement, and notes remain pending.
- D0b verification: 18/18 focused F1 storage tests, 43/43 Learning Hub integration tests, 97/97 Learning Hub unit tests, typecheck, targeted ESLint, and `git diff --check` passed. Production build, full repository lint, and the five legacy regression scripts were not rerun for D0b. Historical G2/F1 verification remains in its owning sections and is not D0b evidence; the 77-error/32-warning full-lint result is a historical repository baseline, not a fresh D0b lint run.
- D0c verification: 23/23 focused F2/D0c tests, 24/24 relevant integration tests, route smoke, typecheck, targeted ESLint, and `git diff --check` passed. Production build, full lint, and the five legacy regression scripts were not rerun for D0c.
- F2 Resource domain and UI completed on 2026-09-21. Active members can list, add, reopen, and delete their HTTPS links or F1 private files from LearningSpace. Resource metadata carries optional Booking/topic references; safe status, uploader, topic, time, and quota are displayed. Link/file deletion remains uploader-only and soft deletes preserve audit/provider cleanup. No server URL fetch, file parsing, raw video, Booking, fulfillment, or settlement behavior was added.
- At that checkpoint, D0d was next. D0d is complete now; D0e is complete and uncommitted. G3 remains separate and NOT STARTED.

### OWNER DECISION — EXERCISE_REVIEW scheduling semantics

For `EXERCISE_REVIEW` only, `Booking.startTime` and `Booking.endTime` remain unchanged legacy compatibility fields required by the current Booking path. They are not synchronous mentor availability, mandatory online attendance, `LearningTask.dueAt`, a submission or feedback deadline, fulfillment-completion evidence, a review-window start, or GivePoint-settlement eligibility. `LearningTask.dueAt` is an independent task deadline; `Submission.submittedAt`, `SubmissionReview.reviewedAt`, `Booking.deliveredAt`, and the later fulfillment lifecycle are the authoritative async workflow timestamps.

This documentation decision makes no production change: AvailableSlot semantics, legacy Booking scheduling, Calendar/Meet, auto-complete cron, settlement, and GivePoint pricing remain unchanged. Whether EXERCISE_REVIEW should stop consuming an AvailableSlot is deferred as a separate product/architecture decision. G1/G2/G3 must not alter those boundaries. I1/I2/I3 retain the existing responsibility to enforce that EXERCISE_REVIEW does not settle from `endTime`.

### OPEN PRODUCT DECISION — GivePoint quantity by learning mode

The GP quantity for EXERCISE_REVIEW and HYBRID remains intentionally unresolved. E1 preserves the existing integer one-GP Booking escrow and ledger semantics for every mode. It adds no mode-specific pricing, fractional GP, or time-based calculation from preparation, task, document, video, or feedback work. Wallet, settlement, TransactionLog, and cron behavior are unchanged. An owner decision is required before any future task changes GP quantity by mode.

## Task F1 private storage infrastructure

- Recorded: 2026-09-20, Asia/Saigon. Starting `git status --short --untracked-files=all` was clean; no pre-existing user change was present. Scope is the provider abstraction and signed file boundary only.
- Files: `src/lib/learning-storage-provider.ts` implements the S3 adapter; `learning-storage-service.ts` owns validation, session identity, member policy, quota, state and cleanup; `learning-storage-route-handlers.ts`/`learning-storage-runtime.ts` and four file API routes expose the boundary; the cleanup cron route and `vercel.json` schedule purge work; `infra/learning-storage.yaml` specifies a private bucket; `tests/learning-hub/integration/learning-storage.test.ts` uses mocked provider calls. `package.json`/lock add the AWS SDK signer/client packages. The F1 runbook, context, matrix, regression, risk, and changelog rows record behavior and operations.
- Session and authorization: `requireAuthenticatedUser()` provides the actor. ACTIVE membership is required before private resource lookup or signing. Upload, finalize, and deletion require an ACTIVE space; downloads also allow ARCHIVED spaces for their still-active members. Finalize and delete require the uploader. No client actor ID authorizes any action.
- Validation and quota: exact PDF/JPEG/PNG/TXT/Markdown extension/MIME pairs; unsafe path/control filename rejection; integer positive size with a 20 MiB file cap. The per-space 500 MiB quota counts READY, PENDING, and QUARANTINED reservations under the existing PostgreSQL LearningSpace advisory lock. Office and SVG files are excluded. S3 POST policy binds the key, MIME, size ceiling, and five-minute expiry.
- Lifecycle: a random pending key is reserved in the existing LearningResource table. After S3 HEAD confirms exact MIME and size, the adapter copies to the final random `spaces/...` key, verifies its metadata and PDF/JPEG/PNG signature or UTF-8 text prefix, then conditionally marks READY. Staging remains isolated from a reusable upload credential. Missing uploads remain PENDING; mismatches become QUARANTINED; either is purged after 15 minutes. Download credentials last ten minutes and force attachment/octet-stream. Soft deletion blocks new URLs before provider removal; failed removals remain retryable by the cron. S3's `pending/` one-day lifecycle is a crash backstop.
- Schema/migration/data: none. Existing B1 `LearningResource` fields and statuses are reused, with no old-row backfill or Booking change. No signed URL is persisted. No real bucket or shared database was written during F1 verification. Bucket deployment, server-only IAM credentials, and the exact app CORS origin are required before production use; see the runbook.
- Compatibility/rollback: legacy Booking, Calendar/Meet, cancellation, no-show, dispute, wallet/ledger, Review/Trust, chat, notifications, dashboard/history, and existing cron logic were not edited; all five offline regressions passed. Roll back the F1 routes, service, provider, schedule, bucket template, package additions, tests, and docs only. Before disabling a deployed F1 boundary, stop file writers and retain/export any new LearningResource rows and storage objects; do not delete the bucket or old rows automatically.
- Required evidence: unauthenticated/nonmember, wrong MIME/Office/SVG, oversize/quota, traversal, five/ten-minute expiry, archived member, deleted resource, missing and stale orphan finalize, a deletion/finalize race, provider failure, and successful member upload/download passed with provider mocks. `npm run typecheck`, both Learning Hub suites, `npm run test:regression`, targeted ESLint, and `npm run build` passed. The initial build found a route-context type mismatch; it was fixed and the production build passed. The standard `tsx` run fails before test discovery on this host with the documented `os.userInfo()` ENOMEM; a temporary compatibility preload made the unchanged suites pass and was removed. The 2026-09-21 isolated B2/C1 repair removed its 74 errors/two warnings and restored full lint to the unrelated 77-error/32-warning legacy baseline; F1 introduces zero findings.
- Next assumptions: F2 may use only these file APIs and existing rows; it must provide resource list/detail and safe HTTPS link/UI behavior, and retain member authorization on every private read. Do not begin F2, fulfillment, settlement, or AI automatically.

## Historical baseline note

The four memory files the Task 00 prompt required first did not exist at that baseline. Task 00 created the complete memory set from the supplied references, the tracked playbook at that HEAD, and repository evidence available then.

## Historical Task 00 pre-existing dirty state

Captured with `git status --short --untracked-files=all` before authoring. These entries are user-owned and were not restored, edited, staged, or deleted:

```text
 D "docs/GiveGot Learning Hub Codex Implementation Prompt Playbook.docx"
 D "docs/GiveGot Learning Hub Product and Technical Specification.docx"
?? "docs/learning-hub/Codex_GiveGot Learning Hub Product and Technical Specification.docx"
?? docs/learning-hub/GPT_GiveGot_Learning_Hub_MVP_Spec_v1.0.docx
```

Task 00 adds only the ten requested Markdown files under `docs/learning-hub/`.

## Historical application route inventory (pre-G3)

Verified by source inventory and successful Next.js build:

```text
/
/_not-found
/admin
/admin/finance
/admin/reports
/admin/skills
/admin/users
/api/auth/[...nextauth]
/api/conversations
/api/cron/auto-complete
/api/cron/reminders
/api/cron/review-deadlines
/api/messages
/api/test-trust
/api/test-wallet
/api/vnpay/create-payment
/api/vnpay/ipn
/api/vnpay/return
/auth/signin
/book/[mentorId]
/chat
/dashboard
/discover
/history
/learning/[spaceId]
/learning/new
/learning/invite/[token]
/homepage
/mentor/[mentorId]
/policies/cancellation
/profile
/profile/[id]
/suspended
/wallet
```

Current protected Learning Hub APIs are `POST /api/pusher/auth`, `/api/learning/spaces/*` including F1 file, F2 resource, G1 task, G2 submission, G3 review, and H1 Notes routes, and `/api/learning/invites/*`. The H1 collection/item routes are `/api/learning/spaces/[spaceId]/notes` and `/api/learning/spaces/[spaceId]/notes/[noteId]`. `/learning/[spaceId]` includes the Notes editor and optional recap affordance.

## Current schema

`prisma/schema.prisma` validates with 27 models: the 17 legacy models plus LearningSpace, LearningSpaceMember, LearningTopic, LearningInvite, LearningResource, LearningTask, Submission, SubmissionReview, LearningNote, and LearningActivity.

Booking keeps its legacy mentor/mentee, slot, schedule, BookingStatus, note, meeting, review, transaction, conversation, blind-review, absence, and report fields. B1 adds nullable `learningSpaceId`, `topicId`, `learningMode`, `objective`, `definitionOfDone`, `fulfillmentStatus`, `deliveredAt`, and `acceptedAt` fields.

BookingStatus remains exactly `PENDING`, `CONFIRMED`, `COMPLETED`, `CANCELLED`, `MISSED`, and `DISPUTED`. FulfillmentStatus is a separate nullable lifecycle with `NOT_STARTED`, `IN_PROGRESS`, `DELIVERED`, `REVISION_REQUESTED`, `ACCEPTED`, and `SETTLED`.

`LearningResource.purpose` uses `LearningResourcePurpose` (`MATERIAL`, `SUBMISSION_ATTACHMENT`, `LEGACY_UNCLASSIFIED`), is non-null, and defaults at the database layer to `LEGACY_UNCLASSIFIED`. D0a supplies only this schema foundation; D0b assigns purpose on writes and D0c applies purpose-aware scoped reads. `LearningNote.type` uses `GENERAL`/`RECAP` with default `GENERAL`; nullable `deletedAt`/`deletedById` support audited soft deletion under ADR 019.

The data source is PostgreSQL with `DATABASE_URL`, `DIRECT_URL`, and the pgvector extension. The repository uses Prisma 5.22.0 and notes `prisma db push`; it has no standard `prisma/migrations` history.

## Current migrations

Only `prisma/migrations-manual/` exists:

- `001_skill_category_to_enum.sql`: converts legacy Skill category strings to SkillCategory; drops/renames columns after backfill.
- `002_skill_embedding_readiness.sql`: additive BR-11 readiness fields, audit backup, vector eligibility check; explicitly reviewed/manual.
- `003_withdrawal_rejection_atomic_refund.sql`: adds `REFUND_WITHDRAWAL_REJECTED` to TransactionType.

Migration 004 adds the B1 domain additively and has paired executable rollback SQL plus a production rollback note. Migration 005 adds `LearningTask.version INTEGER NOT NULL DEFAULT 1`, with `005_learning_task_version.rollback.sql` and its rollback note. Migration 006 adds `LearningResourcePurpose` and non-null `LearningResource.purpose` with `LEGACY_UNCLASSIFIED` as the database default; its guarded rollback refuses classified rows. The full clean, legacy, rollback, and atomic-failure rehearsal passed on the disposable Supabase TEST project on 2026-10-07. No ambiguous historical row is inferred or reclassified. Migration 007 adds `LearningNoteType`, the `GENERAL` default, audited soft-delete columns, and an active-list index; disposable TEST forward/rollback/refusal/cleanup and owner-authorized STAGING forward/schema/Prisma checks passed. No PRODUCTION migration ran.

## Current scripts

Package scripts:

- `dev`, `build`, `start`, `lint`.
- `typecheck`, `test:learning-hub`, `test:learning-hub:integration`, `test:learning-hub:migration`, and `test:regression`.
- `db:generate`, `db:push`, `db:seed`, `db:backfill-embeddings`, `db:backfill-transactions`, `db:migrate-skill-category`.
- `postinstall` runs Prisma generate.

Repository scripts:

- Interactive/provider or data-changing: `scripts/google-oauth-setup.ts`, `scripts/seed-users.ts`; Prisma seed/backfill/migration/admin utilities under `prisma/`. Not run in Task 00.
- Offline regressions: `scripts/test-cancellation-preview.cjs`, `scripts/test-pa02-deadlines.cjs`, `scripts/test-quiz-publication.cjs`, `scripts/test-skill-approval.cjs`, `scripts/test-withdrawal-rejection.cjs`.
- The Learning Hub unit/integration commands use the existing `tsx` harness. On this Windows host they require the documented one-command compatibility preload; no runtime dependency was added.

## Environment variable names

Values were not read or recorded.

`.env`: `CRON_SECRET`, `DATABASE_URL`, `DIRECT_URL`, `GEMINI_API_KEY`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REDIRECT_URI`, `GOOGLE_REFRESH_TOKEN`, `NEXT_PUBLIC_PUSHER_APP_KEY`, `NEXT_PUBLIC_PUSHER_CLUSTER`, `NEXT_PUBLIC_SHOW_DEV_BAR`, `NEXTAUTH_SECRET`, `NEXTAUTH_URL`, `PUSHER_APP_ID`, `PUSHER_SECRET`, `RESEND_API_KEY`, `SUPABASE_SERVICE_ROLE`, `SUPABASE_URL`, `VNP_HASHSECRET`, `VNP_RETURNURL`, `VNP_TMNCODE`, `VNP_URL`.

`.env.restore-test`: `RESTORE_DATABASE_URL`.

## Verified current findings

### Server-session identity and private realtime

- Conversations and messages derive actor identity from the server session; client-supplied identity-like fields do not authorize reads or writes.
- Message reads enforce conversation participation, and persisted message senders are session-owned.
- Conversation and user realtime channels are private and server-authorized. LearningSpace realtime authorizes active members through the B2 membership lookup.
- Production cron routes require the shared `CRON_SECRET`; missing or invalid credentials fail before data access.

### Current auto-complete behavior

- `src/app/api/cron/auto-complete/route.ts` computes `cutoffTime = now - 72 hours`.
- It selects every Booking where `status = CONFIRMED` and `endTime < cutoffTime`; no mode or fulfillment predicate exists.
- It conditionally changes status to COMPLETED in a transaction, credits the mentor one GivePoint, creates a BOOKING_COMPLETED TransactionLog, and sends best-effort notifications.
- Mode-aware fulfillment and settlement remain I1-I3 scope; no Learning Hub mode/fulfillment predicate has been added to auto-complete.

## Historical Task 00 baseline command evidence

| Command | Exit | Result |
| --- | ---: | --- |
| `npm run db:generate` | 1 | Failed with Windows `EPERM` renaming `node_modules/.prisma/client/query_engine-windows.dll.node.tmp3664` to the live query-engine DLL. Not fixed. |
| `npx prisma validate` | 0 | Schema valid; Prisma 5.22.0. |
| `npm run lint` | 1 | 110 findings: 78 errors, 32 warnings. Existing files include scripts plus application lint debt. Not fixed. |
| `npx tsc --noEmit` | 0 | Passed with no output. |
| `npm run build` | 0 | Compiled, typechecked, generated 29 static pages, and emitted the route list above. Warned that `middleware` convention is deprecated. |

Tool versions: Node `v24.18.0`, npm `11.16.0`, Prisma CLI/client `5.22.0`, Windows x64.

## Safe regression results

All five scripts are offline/mock-based and did not connect to or mutate a database:

| Script | Exit | Result |
| --- | ---: | --- |
| `node scripts/test-cancellation-preview.cjs` | 0 | PASS: cancellation policy, atomic 12-hour boundary receipt, actor-safe receipts, authorization. |
| `node scripts/test-pa02-deadlines.cjs` | 0 | PASS: PA-02 timeline, disclosure, deadline dedupe, auto-complete notifications. |
| `node scripts/test-quiz-publication.cjs` | 0 | PASS: owner/GIVE/APPROVED/READY gates and owner-only private lookup. |
| `node scripts/test-skill-approval.cjs` | 0 | PASS: moderation/readiness/concurrency, profile/publication regressions, migration source checks; SQL not executed. |
| `node scripts/test-withdrawal-rejection.cjs` | 0 | PASS: atomic reject refund, ledger, rollback, idempotency, approval isolation, admin authorization. |

Data-changing seed, backfill, manual migration, OAuth, and database push scripts were intentionally not run.

## Reference review limitation

Both supplied DOCX files were fully extracted at paragraph and table level. Visual rendering was attempted with the packaged document renderer but could not start because the bundled runtime exposed no `soffice.exe` on PATH or under its dependency root. No DOCX was edited. This does not affect the textual requirement baseline.

## Historical E1 task-entry assumptions

- C1's server-session-bound invite backend, including encrypted login continuation, exists and remains the authority for invite acceptance.
- D1's server-session/member-authorized `/learning/[spaceId]` shell exists and remains read-only.
- C2 Bring Your Pair onboarding is complete: `/learning/new` creates the link, `/learning/invite/[token]` continues logged-out recipients safely, and acceptance opens the authorized shell with the existing first-Booking action.
- E1 owns Booking and mode integration only. It must preserve server-session identity, old Booking rows with null Learning Hub fields, legacy Booking lifecycle, Calendar/Meet, cancellation, no-show, dispute, wallet/ledger, Review/Trust, chat, notifications, Discover, dashboard, history, and cron behavior unless an explicit E1 contract changes them.
- Keep settlement, storage, resources, tasks, submissions, reviews, notes, activity, notifications, providers, analytics, and other future-task work out of E1 scope.
- Existing baseline failures remain separate from task-introduced failures and must not be hidden by skips or weakened assertions.

## Historical task evidence

The following sections record the state and verification evidence at their named checkpoints. They are not current-checkout claims unless the checkpoint section explicitly says so.

## Task 01 completion

- Recorded: 2026-09-12, Asia/Saigon.
- Status: PASS WITH KNOWN LIMITATION.
- Scope: minimal test harness only; production behavior, API, schema, migrations, and database rows remain unchanged.

### Added

- Package commands: `typecheck`, `test:learning-hub`, `test:learning-hub:integration`, and `test:regression`.
- Deterministic `node:test` helpers for a fixed clock, server-session-shaped authenticated actors, and explicit Prisma mocks.
- An import-only legacy route smoke script for conversations, messages, and auto-complete. It records prerequisite names without reading dotenv, calling providers, connecting to Prisma, or printing secrets.

### Verification

- PASS: `npm run db:generate`; `npx prisma validate`; `npm run typecheck`; `npm run test:learning-hub` (3 tests); `npm run test:learning-hub:integration` (smoke plus 1 test); `npm run test:regression` (all five legacy scripts); `npm run build`.
- KNOWN LIMITATION, pre-existing and not changed: `npm run lint` fails with 78 errors and 32 warnings in existing application and script files.

### Compatibility and rollback

- Legacy routes are import-smoke tested; the five existing offline regressions continue to pass. No test connects to a database or external provider.
- Rollback is removal of the Task 01 package scripts, test helpers/tests, smoke script, and Task 01 documentation entries. Preserve the four user-owned DOCX dirty-state entries unchanged.

## Task A1 completion

- Recorded: 2026-09-12, Asia/Saigon.
- Starting worktree: clean according to `git status --short --untracked-files=all`; no pre-existing user change was modified.
- Scope: reusable server identity/authorization plus concrete chat, Booking/review, notification, and admin spoofing paths named by A1.

### Added and changed behavior

- Added `server-authorization.ts` with `AuthorizationError`, `requireAuthenticatedUser`, `requireConversationParticipant`, `requireAdminUser`, and the schema-independent `LearningSpaceMembershipLookup`/`requireLearningSpaceMember` contract.
- Conversations list/create and messages list/read/send obtain the actor from NextAuth `auth()`. Client `userId`, viewer ID, and `senderId` remain accepted only for UI compatibility and never authorize or select the sender.
- Chat GET/POST endpoints document 401 unauthenticated, 403 nonparticipant, and 404 missing-object behavior. Authorized response bodies and the Booking mentee=userA/mentor=userB mapping remain unchanged.
- Booking lifecycle, cancellation, no-show, Booking lists/receipts, and blind-review actions overwrite actor-like parameters with the server-session user before authorization. Blind-review author/receiver IDs come from the Booking.
- Notification reads and read-state mutations scope to the session user. Internal notification creation moved to a non-server-action module so a browser cannot choose arbitrary recipients/content.
- Previously unguarded admin user/report/skill/withdrawal reads and mutations now enforce the database-backed ADMIN role; generic report authorship comes from the session; absence resolution verifies that the report belongs to the supplied Booking.

### Schema, migration, data, API, and visible UI

- Schema/migration/database rows: unchanged. No Prisma migration or data-changing test ran.
- API: only authorization/error behavior changed; successful conversation/message JSON shapes remain compatible.
- UI: no component changes. Existing clients can continue sending legacy identity fields.
- Realtime and cron security remain unchanged and belong to A2.

### Verification

- PASS: `npm run test:learning-hub` — 7 tests.
- PASS: `npm run test:learning-hub:integration` — smoke plus 6 tests.
- PASS: `npm run test:regression` — all five legacy scripts.
- PASS: `npm run typecheck`.
- PASS: targeted ESLint over all changed production and A1 test TypeScript files.
- PASS: `npm run build`; 29 routes generated, with the pre-existing middleware deprecation warning.
- KNOWN LIMITATION, pre-existing: full `npm run lint` reports 77 errors and 32 warnings. No changed production or A1 test TypeScript file has a lint finding; existing CommonJS regression scripts retain their documented lint errors.

### Compatibility and rollback

- Legacy Booking, cancellation, PA-02, quiz, skill, withdrawal, chat response, and Booking-to-chat association behavior passed.
- Rollback is file-level reversion of the A1 source/test/documentation changes. There is no schema, migration, data, or provider rollback.

### Next assumptions

- A2 can use the session and conversation guards for private Pusher authorization and owns mandatory production `CRON_SECRET`.
- B1 can implement the membership lookup interface after A2; it must remain additive/nullable and preserve legacy rows.
- Do not treat client identity fields as actor identity in any future endpoint or action.

## Task A2 completion

- Recorded: 2026-09-16, Asia/Saigon.
- Starting worktree: clean according to `git status --short`; no pre-existing user change was present or modified.
- Status: PASS WITH KNOWN LIMITATION.
- Scope: realtime privacy and cron authentication only.

### Added and changed behavior

- Added strict private channel constructors for conversations, users, and future LearningSpaces.
- Added `POST /api/pusher/auth`, which derives identity from the server session, authorizes conversation participants, authorizes only the matching user channel, rejects public/unknown channels, and denies LearningSpace subscriptions until a concrete membership authorizer is wired.
- Chat publishes/subscribes on `private-conversation-*`. Booking-cancellation realtime publishes on `private-user-*`.
- Added one shared cron guard to auto-complete, reminders, and review-deadlines. Production requires a configured matching `CRON_SECRET`; missing configuration fails closed.
- Preserved a deliberate local test path requiring non-production `NODE_ENV` plus `x-givegot-local-cron: 1`. The header cannot bypass production authentication.

### Schema, migration, data, API, and visible UI

- Schema/migration/database rows: unchanged; no migration or data-changing test ran.
- API: one new Pusher authorization endpoint; unauthorized cron requests now fail before data access. Authorized cron payloads and business logic remain unchanged.
- UI: no layout or copy change. Chat transparently uses private subscriptions.
- Settlement: unchanged `CONFIRMED` plus `endTime < now - 72h` legacy rule, transaction claim, credit, and notifications. Mode-aware settlement remains I1-I3 scope.

### Verification

- PASS: `npm run typecheck`.
- PASS: `npm run test:learning-hub` — 11 tests.
- PASS: `npm run test:learning-hub:integration` — route smoke plus 12 tests.
- PASS: `npm run test:regression` — all five legacy scripts, including private notification realtime and unchanged PA-02 auto-complete behavior.
- PASS: targeted ESLint over changed TypeScript — 0 errors; one pre-existing `src/app/chat/page.tsx` hook-dependency warning.
- PASS: `npm run build` — 30 routes including `/api/pusher/auth`; existing middleware deprecation warning only.
- KNOWN PRE-EXISTING LIMITATION: full `npm run lint` remains 77 errors and 32 warnings, exactly the A1 baseline.

### Compatibility and rollback

- Legacy request/response payloads, Booking lifecycle, notification content, 72-hour timing, transaction semantics, and old rows remain compatible.
- Pusher clients must use the repository client configuration so private subscriptions authenticate through `/api/pusher/auth`.
- Rollback is file-level reversion of A2 source, test, and documentation changes; no schema or data rollback is required.

### Next assumptions

- B1 may add only reviewed additive/nullable schema with representative legacy fixtures and no shared `db push`.
- B2 can supply the concrete LearningSpace membership authorizer before any LearningSpace realtime event is enabled.
- I1-I3, not A2, own mode-aware fulfillment and settlement timing.

## Task B1 completion

- Recorded: 2026-09-16, Asia/Saigon.
- Starting worktree: clean according to `git status --short --untracked-files=all`; no pre-existing user change was present or modified.
- Status: PASS WITH KNOWN LIMITATION.
- Scope: schema, reviewed migration, rollback, fixtures, and verification only.

### Added and changed behavior

- Added the ten approved Learning Hub models and supporting enums. LearningSpace is persistent across Bookings; `primarySkillId` is mutable; LearningTopic has a free-form normalized label plus optional canonical Skill relation; archive/soft-delete state preserves history.
- LearningSpaceMember uses composite space/user identity and intentionally has no mentor/learner role or database two-member cap. There is no pair-plus-primary-skill unique constraint; B2 owns transactional active-member enforcement and reuse suggestions.
- Booking received eight nullable Learning Hub fields. Old rows remain valid and unmodified; BookingStatus retains all six legacy labels and meanings.
- Relations specify `Restrict` where domain/audit history must prevent hard deletion and `SetNull` where an optional reference may be detached without deleting the retained record. Query-path and lifecycle indexes are explicit.
- Submission and SubmissionReview enforce one current row per task/submission for MVP. LearningActivity deduplicates on `eventKey`; no mutable LearningHistory table was added.

### Migration, rollback, and data

- Added `004_learning_hub_domain_schema.sql`, matching Prisma's HEAD-to-working-schema diff. It is additive, transactional, contains no `UPDATE "Booking"`, and never alters BookingStatus.
- Added executable rollback SQL plus a rollback note requiring writer pause and export of new-domain tables/columns before a production downgrade.
- Added minimal pre-B1 schema and representative legacy fixtures covering PENDING, CONFIRMED, COMPLETED, CANCELLED, MISSED, and DISPUTED Bookings.
- Credential-free in-memory PostgreSQL execution passed an empty legacy baseline, the representative legacy copy, old Booking queries, same-pair/two-space insertion, archived space/topic reads, no topic-to-Skill auto-publication, nullable legacy fields, unchanged BookingStatus, and rollback rehearsal. The temporary runtime was removed; configured remote databases were never contacted.

### API, UI, identity, settlement, and providers

- API and visible UI: unchanged. No `/learning` or `/api/learning` route was added.
- Identity: no service boundary was added in B1. B2 must use `auth()`/the existing server authorization contract and must never trust a client actor ID.
- Settlement, cron timing, GivePoint, public Review/Trust, storage, Calendar/Meet, email, and realtime behavior: unchanged.

### Verification

- PASS: `npm run db:generate` using Prisma binary-engine generation because the already-running dev server held the library DLL; generated Prisma Client 5.22.0.
- PASS: `npx prisma validate`; Prisma's generated schema diff matches migration 004.
- PASS: `npm run typecheck` and B1 schema/migration contract tests.
- PASS: clean and representative legacy migration paths plus rollback rehearsal on isolated in-memory PostgreSQL.
- PASS: `npm run test:learning-hub:integration` (12 tests), `npm run test:regression` (all five scripts), and production build (30 routes).
- KNOWN PRE-EXISTING LIMITATION: full lint remains the documented 77 errors and 32 warnings; B1 changed TypeScript is checked separately.

### Compatibility, rollback, and next assumptions

- Legacy Booking queries, dashboards/history build surface, cancellation, PA-02, quiz, Skill, withdrawal, chat, realtime, cron, and ledger behavior remain compatible.
- Rollback before Learning Hub writes uses the paired SQL. After writes, pause writers and export the ten tables/eight Booking fields first; roll-forward is preferred.
- B2 may implement only server-session-backed LearningSpace services, including a transaction/lock that rejects a third active member. It must not add a hard pair/skill unique or auto-create Skill rows.
- Do not begin UI, invite delivery, storage/provider integration, fulfillment, or settlement automatically.

## Task B2 completion

- Recorded: 2026-09-16, Asia/Saigon.
- Status: PASS WITH KNOWN LIMITATION.
- Added server-session-backed LearningSpace/Topic service handlers and `/api/learning/spaces` routes; no UI, schema, migration, provider, mode, fulfillment, settlement, or legacy Booking lifecycle change.
- Direct and confirmed-Booking creation require two distinct active users and an existing primary Skill. The service uses a transaction-scoped PostgreSQL advisory lock before membership capacity changes; there is no pair-plus-skill unique constraint, so reuse is suggested but creation remains allowed.
- Reads and mutations use active membership derived from `auth()`; archived spaces remain readable to members and reject normal mutations, while restore is allowed. Topics are soft-archived without changing historical `Booking.topicId` references. Primary-skill changes write structured activity with the previous/new IDs and version.
- LearningSpace Pusher authorization now checks the concrete active-membership repository; no LearningSpace content is published by B2.
- Verification: typecheck; 17 Learning Hub unit tests; 12 integration tests; all five legacy regressions; production build. Full lint remains the pre-existing 77-error/32-warning baseline.
- Later correction (2026-09-20): preserve that checkpoint record, but classify the then-current 151-error/34-warning repository result as 77/32 unrelated legacy debt plus 46 errors/one warning from B2 and 28 errors/one warning from C1. The isolated B2/C1 repair completed on 2026-09-21 before F2.
- Compatibility/rollback: no schema/data migration or backfill; legacy Bookings with null Learning Hub fields remain unchanged/readable. Rollback is file-level reversion of B2 routes, services, tests, realtime authorizer wiring, and docs.

## Task C1 completion

- Recorded: 2026-09-16, Asia/Saigon.
- Status: PASS.
- Added a session-bound LearningInvite backend: a 256-bit raw token is returned only on creation, while PostgreSQL receives only its SHA-256 hash. Invites retain inviter, primary skill, initial objective, expiry, one-use pair limit, acceptance/revocation timestamps, and optional resulting LearningSpace.
- Acceptance holds transaction-scoped advisory locks for the invite and any selected space. It is idempotent only for the original recipient and rejects self acceptance, revoked/expired/exhausted state, a different-user replay, primary-skill mismatch, and a reuse choice that would create a third active member.
- A recipient may explicitly attach the accepted invite to an existing active matching pair space or omit that choice to create another space for the same pair. No pair-plus-skill uniqueness was introduced.
- Logged-out preview preserves the raw token only as an AES-GCM encrypted, ten-minute, HttpOnly, SameSite=Lax cookie. The cookie is cleared after acceptance; token hashes and raw tokens are never logged or returned in previews.
- Verification: `npm run typecheck`; 23 Learning Hub unit tests; route smoke plus 13 integration tests; all five legacy regressions; targeted ESLint; and production build. The Windows runner initially failed before test discovery because `tsx` calls `os.userInfo()` on this host; the test command passed without changing source after a one-command `NODE_OPTIONS` compatibility preload supplying the unavailable Windows `geteuid` path. The temporary preload was deleted.
- Later correction (2026-09-20): C1 accounts for 28 errors/one warning within the later-classified 74 errors/two warnings of B2/C1 Learning Hub lint debt; the remaining B2 share is 46 errors/one warning. All 74 errors are `@typescript-eslint/no-explicit-any`, and the warnings are known unused variables.
- Later resolution (2026-09-21): the isolated seven-file typing repair removed all 74 B2/C1 errors and both warnings without changing intended runtime behavior. Targeted ESLint is 0/0 and full lint is the unrelated 77-error/32-warning legacy baseline.
- Compatibility/rollback: no schema, migration, backfill, Booking, Discover, social graph, email, notification, or provider change. Old rows remain valid. Rollback is file-level reversion of C1 routes/services/tests/docs; no database rollback is needed.
- Historical checkpoint: D1 was next after C1. D1, C2, and E1 are now complete; F1 is next in registry order.

## Task D1 LearningSpace shell

- Recorded: 2026-09-17, Asia/Saigon. Status: PASS WITH KNOWN LIMITATION.
- Added the mobile-first `/learning/[spaceId]` server route. It authorizes active membership from the server session before reading any shell metadata; unauthorized, unauthenticated, and absent IDs resolve through the same not-found route result, so the page does not disclose a private space's existence.
- The read-only shell displays the pair, mutable primary skill, active subtopics, objective, definition of done, current/next linked Booking, archive state, and the required resources/tasks/notes/history placeholders. Archived spaces remain readable and offer only the existing Book-next-session path; D1 adds no artifact or detail mutation UI/API.
- Route-local loading/error UI, responsive layout, explicit focus-visible controls, wrapping/whitespace handling for long Vietnamese copy, and empty-state content are included. RootLayout continues to own global navigation; the shell adds only a local Dashboard back link.
- Verification: `npm run typecheck`; 28 Learning Hub unit tests (including D1 member, nonmember, archived, empty, long Vietnamese, mobile, keyboard/focus, and navigation assertions); route smoke plus 17 integration tests; and all five legacy regressions. The unit/integration commands used the documented one-command Windows `tsx` compatibility preload and no project runtime dependency.
- Compatibility/rollback: no schema, migration, Booking lifecycle, dashboard/history source, provider, resource/task/note, or legacy UI code changed. Old rows remain valid. Rollback is file-level reversion of the D1 route/component/loader/tests/docs only.
- Historical checkpoint: C2 began after D1. C2 and E1 are now complete; F1 is next in registry order. Do not begin it automatically.

## Task E1 Booking and Learning Mode integration

- Recorded: 2026-09-17, Asia/Saigon. Status: PASS WITH KNOWN LIMITATION.
- Affected production files: `src/actions/booking.ts` integrates an optional LearningSpace snapshot into both Booking creation paths; `src/actions/learning-booking.ts` supplies a server-session context read; `src/lib/learning-booking-service.ts` owns pair/topic validation and snapshot preparation; `src/lib/learning-mode-contracts.ts` owns the three evidence/timing contracts; `/book/[mentorId]` and the LearningSpace CTA expose mode selection only for LearningSpace-originated bookings.
- Identity and authorization: the client never supplies the authoritative actor. The Booking actions overwrite `menteeId` from `requireAuthenticatedUser()`, take the existing LearningSpace advisory lock inside the Booking transaction, and require the actor plus selected mentor to be the two active members. Missing, inactive, outsider, self-pair, mismatched-pair, and cross-space/archived-topic choices are rejected without exposing private membership.
- Mode contracts: LIVE requires objective, scheduled Booking, Meet link, recap, elapsed scheduled component, and learner acceptance. EXERCISE_REVIEW requires task, submission, feedback, `deliveredAt`, and learner acceptance or expiry of a review window anchored to `deliveredAt`; `endTime` is not consulted. HYBRID requires prework, acknowledgement/questions, scheduled Booking, Meet link, recap, `deliveredAt`, and learner acceptance; its prework deadline and review window use artifact/delivery anchors rather than Meet `endTime`. Meeting end alone is never sufficient.
- Data behavior: no schema, migration, backfill, or existing row changed. A linked new Booking stores existing nullable fields and initializes fulfillment to `NOT_STARTED`; an unlinked legacy Booking still writes none of those fields. Booking objective/definition and topic reference are transaction-time snapshots and are not rewritten when the LearningSpace changes later.
- Legacy/provider behavior: AvailableSlot retains `SELECT ... FOR UPDATE`, the `isBooked` recheck, and the one-slot/one-Booking path. Calendar/Meet acceptance remains unchanged. Existing PENDING/CONFIRMED/COMPLETED/CANCELLED/MISSED/DISPUTED transitions, cancellation/no-show/dispute actions, wallet escrow, immutable TransactionLog amounts, settlement, notifications, and cron remain reachable and unchanged. The existing review gate now applies its `endTime` rule only to legacy-null and LIVE bookings; it does not apply Meet timing to async/hybrid work.
- Verification: `npm run typecheck` PASS; `npm run test:learning-hub` PASS (37); `npm run test:learning-hub:integration` PASS (23 after route smoke); `npm run test:regression` PASS (all five scripts); targeted ESLint PASS; `npm run build` PASS (34 generated pages, existing middleware deprecation warning only). At the E1 checkpoint, full `npm run lint` recorded 151 errors and 34 warnings, with no finding in an E1 TypeScript file. Later reconciliation attributes 74 errors/2 warnings to B2/C1, retains 77 errors/32 warnings as unrelated legacy debt, and confirms no lint scope or configuration change. The standard `tsx` invocation reproduced the known Windows `os.userInfo()` ENOMEM host issue before discovery; the same commands passed with the previously documented temporary preload, which was removed.
- Rollback: revert only the E1 source, test, and documentation changes. No schema or data rollback is required. Existing linked rows remain compatible because every E1 Booking field was introduced as nullable in B1.
- Next assumptions: F1 may add private storage without changing E1 mode or GP contracts. G1 may use the EXERCISE_REVIEW/HYBRID artifact requirements after E1. I1-I3 still own fulfillment mutations, settlement enforcement, and mode-aware cron; do not infer settlement eligibility from this read-only evaluator alone.

## E1 narrow AvailableSlot repair

- Recorded: 2026-09-18, Asia/Saigon. Status: PASS WITH KNOWN LIMITATION.
- Root cause confirmed: the LearningSpace CTA opened the legacy manual `/book/[mentorId]` form, and E1 passed linked LIVE/HYBRID selections to `createBooking`, which created arbitrary client-timed Bookings without `slotId`. The already-integrated `bookAvailableSlot` path was not exposed by that page.
- LIVE/HYBRID now load only future unbooked slots from `getAvailableSlots`, render a required slot selector, submit the selected slot plus the complete LearningSpace selection to `bookAvailableSlot`, and refresh availability after a failed/stale attempt. Empty availability has no manual fallback.
- `createBooking` now rejects linked LIVE/HYBRID immediately after server authentication, before time/review gates, Prisma transaction entry, GP debit, Booking/TransactionLog creation, notifications, or email. EXERCISE_REVIEW and unlinked legacy bookings keep their prior manual-time path.
- The locked slot remains authoritative for mentor, start/end time, and `slotId`; `FOR UPDATE`, the post-lock `isBooked` check, one GP debit, one Booking create, and the slot update remain ordered in the existing transaction. The mentor-profile calendar component was not changed.
- No schema, migration, BookingStatus, FulfillmentStatus, GP quantity, wallet/escrow, settlement, TransactionLog semantics, cron, provider integration, artifact, or fulfillment-state-machine change was made. F1 remains unstarted and next in registry order.
- Verification: `npm run typecheck` PASS; `npm run test:learning-hub` PASS (41); route smoke plus `npm run test:learning-hub:integration` PASS (25); `npm run test:regression` PASS (all five scripts); targeted ESLint PASS; `npm run build` PASS (34 pages, existing middleware deprecation warning only). Standard `tsx` failed before discovery with the documented Windows `os.userInfo()` ENOMEM; both suites passed unchanged under the temporary compatibility preload, which was removed.

## Historical repository-memory and B2 realtime reconciliation

- Recorded: 2026-09-16, Asia/Saigon. Status: PASS.
- Reconciled the stale pre-B2 integration assertion with the actual B2 authorizer. Private LearningSpace channels require a server session and ACTIVE membership; nonmembers and LEFT/REMOVED memberships are denied. An archived LearningSpace remains readable, so its active members remain authorized.
- Verification: `npm run typecheck`; 23 Learning Hub unit tests; route smoke plus 17 integration tests; and all five legacy regressions. No production behavior, schema, API, or UI changed.
- Historical reconciliation only: B2, C1, D1, C2, and E1 are complete; F1 is next in registry order.

## MVP Gap Repair Task 1 — initial implementation checkpoint (2026-11-01)

Dashboard exposes Learning Hub creation and My Spaces. `/learning` lists session-owned ACTIVE memberships, including archived spaces, with a link back from the space shell. GET `/api/learning/spaces` selects listing metadata only, ignores client identity, and leaves POST and invitation creation/acceptance unchanged. No schema, migration, Booking, financial, or fulfillment changes. Listing is unpaginated; browser and real-database listing verification were not performed. Existing middleware may redirect unauthenticated API requests to sign-in before the handler returns 401. Task 2, Task 3 and I2–L1 remain outside this repair.

Task 1 verification detail: typecheck PASS; `test:learning-hub` 151/151 and `test:learning-hub:integration` 66/66 plus smoke PASS with temporary host preload; `test:regression` five scripts PASS; targeted ESLint on new/other changed files PASS. Including the dashboard produces its pre-existing `react-hooks/set-state-in-effect` error and two `react-hooks/exhaustive-deps` warnings. `git diff --check` PASS. Production build passed with existing middleware deprecation warning; final rerun after source edits is tracked in the task report.

### Task 1 focused real PostgreSQL verification (2026-11-01)

The browser verification statements in this historical PostgreSQL checkpoint describe evidence available at that time; the later owner-reported manual results are recorded below.

**PASS for the real-database listing gap.** The existing Ubuntu execution workspace used Linux Node 22.23.3, Linux Prisma 5.22.0 and Linux-local dependencies. Only `src/lib/learning-space-listing.ts`, `src/lib/learning-space-listing-handler.ts`, `src/app/api/learning/spaces/route.ts` and the new focused PostgreSQL test were synchronized from authoritative Windows source; schema, Prisma helper, auth helper and session helper already matched byte-for-byte. `.env`, `node_modules` and Linux Prisma engine were preserved. Dotenv-loaded `DISPOSABLE_TEST_DATABASE_URL` identified only approved TEST project `yxyipetjooqsysdhruut`, differed from application `DATABASE_URL` and `DIRECT_URL`, and passed a read-only Prisma `SELECT 1`. LearningSpace, membership, Skill, User and LEFT member-status schema prerequisites passed; source and Linux Prisma Client schema parity passed. No migration ran.

`tests/learning-hub/postgres/learning-space-listing.test.ts` created unique synthetic users, Skill, three Spaces, ACTIVE/REMOVED/LEFT memberships and a private note. Actual `findListingSpaces` Prisma reads and an in-process GET handler with injected session identity passed 9/9 focused cases (10/10 TAP including parent): A and B see their shared Space and partner names; C does not; A sees three unique Spaces; archived Space remains visible; REMOVED and LEFT memberships do not qualify; only the five approved metadata fields appear; a client `userId` cannot switch identity; a missing session returns handler-level 401; POST remains bound to its original collection handler. Middleware redirect and browser cookie authentication were not executed. The POST check reuses prior mock/regression evidence and source binding, without a new mutation. Cleanup deleted only run-owned rows and asserted zero remaining users, Skill, Spaces, memberships and notes. Windows `npm run typecheck`, targeted ESLint for the new test and `git diff --check` passed. No production source, schema, migration or dependency changed. The previous mock/static tests remain separate evidence; browser E2E, concurrency and pagination remain unverified or out of scope.

### Task 1 account eligibility repair (2026-11-01)

The browser statement in this historical repair checkpoint predates the owner-reported manual results below.

Review found that an ACTIVE member with an existing session could call the listing API after suspension, because the listing authenticated identity but did not read current account status. The GET listing service now reads `User.isSuspended` and `User.trustScore` by session user ID and returns 403 before listing when the account is absent, suspended, or below 30, matching the existing sign-in/root-layout policy. Score 30 remains eligible. Client identity cannot change the lookup. The listing query, archived/member rules and POST are unchanged; the existing PostgreSQL test was updated for the new dependency but not rerun, so its earlier 9/9 result applies to the unchanged listing query, not this new account check. No database, schema or migration was used by this repair. Browser behavior, account-status races and middleware redirects remain untested.

### Task 1 current verification reconciliation (2026-11-01)

The owner reports **T1-M01–M12 12/12 PASS** and **T1-M13–M16 4/4 PASS**, for **16/16 manual PASS**. The original suite covers entry, invitation and acceptance, both members finding the Space, nonmember isolation, active/archived Spaces, navigation, empty state, responsive layouts, keyboard navigation and API failure/retry. M12 used Chrome DevTools Network Request Blocking, not a full-page offline reload. The authorization suite reports a retained-session suspended user and Trust Score 29 each receiving HTTP 403, and Trust Score 30 and an eligible account each receiving HTTP 200; the latter also had normal My Spaces behavior. See TEST_MATRIX for the individual cases. Codex did not independently reproduce these owner-reported results or run Playwright.

The earlier unit 151/151, integration 66/66 and five legacy regression passes remain the initial implementation evidence; the focused authorization repair passed 7/7, typecheck, targeted ESLint and diff check. The 9/9 real PostgreSQL listing result predates the authorization repair and does not prove its account-status check; the updated PostgreSQL test was not rerun. Account-status races and live middleware redirect behavior remain unverified. Historical statements above that browser interaction was untested refer to those earlier checkpoints, not this later owner-reported manual verification.
