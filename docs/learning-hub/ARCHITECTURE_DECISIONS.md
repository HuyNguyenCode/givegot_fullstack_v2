# Learning Hub Architecture Decisions

## Task 3 implementation checkpoint

T3-C.1 and T3-C.2 are PASS, and the core implementation is technically verified. Owner manual acceptance is partially blocked, with TS03 and TS07 outstanding. T3-C.4 Space Booking Visibility & Detail is PENDING / NOT IMPLEMENTED and is the next development task after final scope confirmation. T3-D through T3-G and I2 remain NOT STARTED. See IMPLEMENTATION_STATE and TEST_MATRIX for evidence and scope. ADR 002 nullable skill and origin and ADR 004's Task 3 qualification are now implemented for confirmation. ADR 020 continues to distinguish linkage from mode-aware fulfillment. See IMPLEMENTATION_STATE for the transaction and evidence.


Current Task 3 v1.1 amendments are recorded in ADR 002 and IMPLEMENTATION_STATE. For ordinary Booking confirmation, the T3-C contract creates a new Space; it does not suggest reuse. This narrowly supersedes ADR 004's general reuse suggestion for that journey. ADR 008's historical conditional-backfill allowance does not authorize Task 3 historical Booking or origin backfill. At the T3-B checkpoint T3-C remained NOT STARTED.


## Decision policy

These decisions are accepted for P0 unless the owner explicitly changes them. A later task must record a superseding decision before implementing a conflicting design.

## ADR 001 Persistent LearningSpace

**Status:** Accepted

LearningSpace is a long-lived private relationship container for a pair. Booking remains a session and transaction within that relationship. A workspace per Booking would fragment history and weaken migration value.

## ADR 002 Mutable primary skill

**Status:** Accepted

Original decision: a space has one `primarySkillId` for naming, discovery, contribution grouping, and analytics. It can change under the approved pair policy, with audit, optimistic concurrency, and notification. Historical Bookings and topics retain their original snapshot or reference.

**T3-B amendment (2026-11-24):** The requirement that every Space already have a skill is superseded. The field and relation are nullable. Existing B2 user-initiated and Bring Your Pair creation still require skill; existing member authorization and version checks apply to assignment, and clearing is not added. creationOrigin is server-owned and nullable: USER_INITIATED for existing user-initiated creation, BOOKING_CONFIRMATION for automatic Space creation during successful eligible Booking confirmation, and NULL for unknown historical origin without backfill. Public Space and Invite responses omit origin. See IMPLEMENTATION_STATE for migration and rollback evidence.

## ADR 003 Flexible subtopics

**Status:** Accepted

LearningTopic stores a free-form label, normalized label, optional canonical `skillId`, state, creator, and provenance. Topic is optional on Booking, resource, task, and note. Free-form topics do not create public Skills automatically.

## ADR 004 No hard pair plus skill uniqueness

**Status:** Accepted

Original decision: do not add a database unique constraint over member pair and primary skill. The service suggests reuse of a matching active space but permits a new one for a separate goal, project, or phase. Pair ordering and two-member concurrency still require deterministic service logic.

**Task 3 v1.1 qualification:** Existing explicit user-initiated B2 reuse remains available where applicable. T3-C creates exactly one new pair Space for each successfully confirmed ordinary unlinked Booking, including approved manual paths, without automatically reusing a same-pair Space. Space-originated rebooking retains its link and creates no additional Space. No picker or historical backfill; at the T3-B checkpoint T3-C was NOT STARTED.

## ADR 005 Two active members in MVP

**Status:** Accepted

LearningSpaceMember represents membership; permanent mentor/learner roles do not live on membership. Booking or Task owns the role for a specific exchange. Enforce at most two active members transactionally in the service layer so the schema does not block future group learning.

## ADR 006 Three mode-aware MVP workflows

**Status:** Accepted

P0 ships LIVE, EXERCISE_REVIEW, and HYBRID only. Each mode defines required artifacts, transitions, notifications, and settlement eligibility. VIDEO, DOCUMENT, and ASYNC_Q_AND_A are P1 and require a pilot gate.

## ADR 007 Separate Booking and fulfillment lifecycles

**Status:** Accepted

BookingStatus retains `PENDING`, `CONFIRMED`, `COMPLETED`, `CANCELLED`, `MISSED`, and `DISPUTED`. FulfillmentStatus separately models `NOT_STARTED`, `IN_PROGRESS`, `DELIVERED`, `REVISION_REQUESTED`, `ACCEPTED`, and `SETTLED`. Scheduled time cannot stand in for delivery evidence in asynchronous or hybrid work.

## ADR 008 Additive legacy-compatible schema

**Status:** Accepted

Future Learning Hub models are additive. New Booking fields are nullable and old rows remain readable and actionable. Backfill `learningSpaceId` only when participant and skill provenance are unambiguous. Task 00 permits no migration. The historical conditional-backfill allowance does not authorize Task 3 backfill of historical Booking links or Space creationOrigin. Any future backfill requires a separate approved owner decision.

## ADR 009 Server-session identity and object authorization

**Status:** Accepted

Protected reads and mutations derive identity from NextAuth `auth()` on the server. Client-supplied identities may name targets only after authorization; they never establish the actor. Every private object and signed URL requires membership or narrowly audited admin authorization.

## ADR 010 Private externalized files

**Status:** Accepted

Database rows store metadata and `storageKey`, never a durable signed URL or file body. Browsers upload directly to a private provider with short-lived authorization; downloads are reauthorized. Arbitrary server-side URL fetching is excluded from P0.

F1 implements this with a private AWS S3 bucket and a provider interface. A five-minute signed POST writes only to a random `pending/` key with MIME and size policy conditions. Provider-confirmed finalize copies to a separate random final key before READY, so replay of an upload credential cannot replace a downloadable object. Downloads use at-most-ten-minute signed attachment URLs after ACTIVE membership authorization; archived spaces remain readable only to their ACTIVE members. A provider-deletion failure can leave an already issued URL usable until that bounded expiry. The existing LearningResource schema is sufficient, and a guarded cron plus bucket lifecycle remove orphan staging objects. F2 and later code consume the provider-agnostic storage-service abstraction rather than depend directly on AWS SDK/S3 behavior.

**D0a amendment (2026-10-03):** The original schema-sufficiency statement applies to F1's private storage lifecycle. The later approved product distinction between intentionally shared learning materials and task-submission attachments requires an additive `LearningResource.purpose` enum. `MATERIAL` and `SUBMISSION_ATTACHMENT` record explicit intent; `LEGACY_UNCLASSIFIED` is the non-inferred value for existing rows and older writers. D0a adds only the schema foundation. It does not change F1 authorization, provider behavior, quota, expiry, finalize, download, deletion, F2 reads, or G2 attachment eligibility. D0b and D0c own purpose assignment and scoped reads separately.

## ADR 011 Separate private feedback from public reputation

**Status:** Accepted

SubmissionReview is private. It does not create or update existing public Review and does not directly change Trust Score. Contribution aggregates count only approved, settled evidence and never expose private content.

## ADR 012 Manual notes before AI

**Status:** Accepted

P0 uses versioned manual notes/recaps. P2 may generate an editable draft only from user-selected sources with consent and provenance. Transcript/recording ingestion is P3 and requires separate provider, consent, retention, and deletion decisions.

## ADR 013 Derived history and structured activity

**Status:** Accepted

Learning history is a query/view over spaces, Bookings, artifacts, and deduplicated activity. Do not add a mutable history aggregate. Activity contains structured events and references, not a copy of chat.

## ADR 014 Atomic idempotent settlement

**Status:** Accepted

Settlement uses an eligible-state conditional claim inside a transaction, updates lifecycle state consistently, credits exactly once, and appends an immutable ledger row. Notifications are post-commit and best effort. Dispute freezes settlement.

## ADR 015 Provider boundaries

**Status:** Accepted

Reuse Calendar/Meet, Pusher, email, Prisma/PostgreSQL, and existing GivePoint/Review/Trust capabilities. GiveGot owns workflow, authorization, state, audit, and reputation. Provider failure must not erase committed domain state.

## ADR 016 EXERCISE_REVIEW legacy Booking timestamps are not async workflow timing

**Status:** Accepted

For `EXERCISE_REVIEW` only, `Booking.startTime` and `Booking.endTime` remain unchanged legacy compatibility fields because the existing Booking path requires them. They do not represent synchronous mentor availability, mandatory online attendance, a `LearningTask.dueAt` deadline, a submission deadline, a feedback deadline, fulfillment-completion evidence, a review-window start, or GivePoint-settlement eligibility.

`LearningTask.dueAt` is the independent task deadline. `Submission.submittedAt`, `SubmissionReview.reviewedAt`, `Booking.deliveredAt`, and the later fulfillment lifecycle are the authoritative timestamps for the asynchronous workflow. In particular, no EXERCISE_REVIEW fulfillment or settlement decision may derive from `Booking.endTime`.

This decision changes neither AvailableSlot nor legacy Booking scheduling semantics, Calendar/Meet, auto-complete cron, settlement, or GivePoint pricing. Whether EXERCISE_REVIEW should stop consuming an `AvailableSlot` is a separate deferred product/architecture decision and is not decided or implemented here. G1, G2, and G3 must preserve those boundaries; I1, I2, and I3 retain ownership of enforcement that EXERCISE_REVIEW never settles based on `endTime`.

## Open owner decisions

- Final async review window; 72 hours from `deliveredAt` is the default proposal.
- Pair policy for who may change primary skill; default is either member with audit and notification.
- Archive retention; 30 days after soft delete is the default proposal.
- Office uploads enter P1 only after malware scanning.
- GivePoint totals are hidden by default until owner review.
- GivePoint quantity by learning mode remains an owner decision. E1 preserves the existing Booking amount and introduces no mode-specific pricing; do not market GivePoint as a low hourly wage.
- Whether EXERCISE_REVIEW should stop consuming an `AvailableSlot` remains a separate deferred product/architecture decision. ADR 016 does not change current legacy Booking scheduling.

## ADR 017 Current Submission edit window

**Status:** Accepted for G2 MVP

A task has one current Submission. The assignee may create it only while the active task is OPEN or IN_PROGRESS, then both task and Submission enter SUBMITTED and content is locked. A later revision request must set both records to REVISION_REQUESTED before the same assignee may replace content/link/attachment. Resubmission updates the current row, increments revisionCount once, and writes a uniquely keyed, content-free activity event in the same transaction. G2 does not decide reviewer outcomes or settlement.

## ADR 018 Private Submission review and revision

**Status:** Accepted for G3 MVP (2026-10-15)

The eligible reviewer is the task creator, distinct from its assignee and Submission author. Membership has no permanent mentor role; a linked Booking's mentor/mentee ordering does not replace task ownership. Both participants must remain ACTIVE and unsuspended, and the space must be ACTIVE for review writes. A linked Booking must belong to the space, contain the task pair, and not be CANCELLED, DISPUTED, or MISSED. Archived spaces remain readable to ACTIVE, unsuspended members.

Review requires both Task and Submission to be SUBMITTED and the submitted `submissionId`/`revisionCount` to match the current record. REVIEWED sets Submission to REVIEWED and Task to COMPLETED. REVISION_REQUESTED sets both to REVISION_REQUESTED, reopening work through ADR 017; G2 resubmission returns both to SUBMITTED. This is task work in progress, not a mutation of Booking.fulfillmentStatus. An optional future `revisionDueAt` updates the existing independent Task.dueAt; omission preserves it and explicit null clears it. REVIEWED cannot change the deadline.

A Serializable transaction conditionally claims Task version/status and Submission revision/status, upserts the existing single current SubmissionReview, and writes one event keyed `learning-submission-review:{submissionId}:revision:{revisionCount}`. Duplicate/stale requests and Prisma P2002/P2034 conflicts return 409. Audit retains prior revision numbers, outcomes, actors, timestamps, and explicitly changed deadlines without feedback/submission text, links, or file keys. It is not a historical content snapshot. After resubmit the old review row is retained but not presented as feedback for the new SUBMITTED revision; the next review updates that same row.

No schema/migration, Booking lifecycle/fulfillment, public Review/Trust, GivePoint/ledger/settlement, Calendar/Meet, notification, or cron change is required. I1-I3 still own delivery, acceptance, settlement, and timeout enforcement; Task COMPLETED is not Booking delivery or settlement evidence by itself.

## ADR 019 H1 manual note visibility and deletion

**Status:** Accepted for H1 MVP (2026-10-16)

New notes default to SPACE_MEMBERS. AUTHOR_ONLY restricts reads to the author; BOOKING_PARTICIPANTS requires a linked Booking in the same space and reads only for its participants who remain active space members. Only the author may edit or soft delete. Delete sets deletedAt/deletedById with an optimistic version claim and retains the row for audit; ordinary reads hide it. Archived spaces permit authorized reads but no note writes. Notes render as escaped plain text and are never sent to AI by H1.

## ADR 020 I1 mode-aware fulfillment, without settlement

**Status:** Accepted for I1 (2026-10-21)

The existing nullable `Booking.fulfillmentStatus` is the separate learning lifecycle. Add `DISPUTED` and `CANCELLED` to its enum, retain `SETTLED` for I2, and add nullable `fulfillmentVersion`. An eligible mode-aware linked Booking with null fulfillment status is treated as `NOT_STARTED` at version zero only by the fulfillment service. Space linkage alone does not enroll a Booking; `learningSpaceId != null` does not imply `learningMode != null`. An ordinary linked Booking with null `learningMode` retains legacy completion and GivePoint behavior and is not enrolled in mode-aware fulfillment. The first successful transition materializes the status and increments the version. No old row is backfilled.

The following transition table applies to eligible mode-aware Bookings.

| Current fulfillment | Authorized next state | Evidence and guard |
| --- | --- | --- |
| null (linked) or NOT_STARTED | IN_PROGRESS | Either active Booking participant; Booking CONFIRMED |
| IN_PROGRESS | DELIVERED | Mentor; LIVE requires objective, ended scheduled component, Meet link, and visible Booking recap; EXERCISE_REVIEW requires a completed linked task, current reviewed Submission, and matching reviewed feedback; HYBRID requires completed linked prework and reviewed Submission, mentor acknowledgement, ended scheduled component, Meet link, and visible Booking recap |
| DELIVERED | ACCEPTED | Mentee; Booking CONFIRMED; delivery evidence still present |
| DELIVERED | REVISION_REQUESTED | Mentee; Booking CONFIRMED |
| REVISION_REQUESTED | IN_PROGRESS | Mentor; Booking CONFIRMED; prior `deliveredAt` cleared |
| Any unsettled state | DISPUTED or CANCELLED | Only the existing Booking dispute/cancellation/no-show writer, in the same transaction; terminal Booking state blocks all normal fulfillment writes |
| ACCEPTED, DISPUTED, CANCELLED, SETTLED | no participant action in I1 | I2 owns settlement and admin resolution policy |

Every transition requires server-session identity, active unsuspended membership, the Booking pair, exact expected version, and a conditional status/version/BookingStatus claim inside a Serializable transaction. A stable version-keyed, content-free LearningActivity is written in that transaction. Retries with the prior version receive 409; competing delivery/acceptance attempts cannot both win. `deliveredAt` is set only on delivery, cleared on a revision restart, and is not derived from `endTime`. `acceptedAt` is set only on learner acceptance. The service never changes BookingStatus, wallet, ledger, public Review, or Trust. Existing Booking cancellation/dispute paths may mirror their own terminal outcome into fulfillment; they keep ownership of BookingStatus and financial policy. I1 guards existing legacy payout entry points for mode-aware Bookings; Space-linked Bookings with null learningMode retain legacy completion and GivePoint behavior. I2/I3 will implement mode-aware payout and cron timing.

For I1, LIVE delivery uses elapsed Booking time plus a mentor-authored visible recap as its current session evidence; learner acceptance is separate. EXERCISE_REVIEW evidence is a linked mentor-created task with the learner's current reviewed submission and matching private feedback. HYBRID uses that reviewed prework submitted before the scheduled start as its acknowledgement, plus the scheduled Meet component and a mentor-authored visible recap. A Meet `endTime` alone never supplies delivery evidence. These concrete evidence rules can be expanded only by an explicit later ADR when new artifact types exist.
