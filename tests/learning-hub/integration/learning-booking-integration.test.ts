import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

import {
  LearningBookingAuthorizationError,
  LearningBookingValidationError,
  loadLearningBookingContext,
  prepareLearningBookingSnapshot,
  type LearningBookingRecord,
  type LearningBookingRepository,
} from '../../../src/lib/learning-booking-service'

const startTime = new Date('2030-01-02T03:00:00.000Z')
const endTime = new Date('2030-01-02T04:00:00.000Z')

function fixture() {
  const space: LearningBookingRecord = {
    id: 'space-1',
    title: 'Pair space',
    state: 'ACTIVE',
    objective: 'Ship the demo',
    definitionOfDone: 'The demo passes review',
    members: [
      { userId: 'mentee', status: 'ACTIVE' },
      { userId: 'mentor', status: 'ACTIVE' },
    ],
    topics: [
      { id: 'topic-1', label: 'Original topic', state: 'ACTIVE' },
      { id: 'topic-old', label: 'Archived topic', state: 'ARCHIVED' },
    ],
  }
  let locks = 0
  let privateReads = 0
  const repository: LearningBookingRepository = {
    lockSpace: async (id) => {
      assert.equal(id, space.id)
      locks += 1
    },
    isActiveMember: async (id, userId) => id === space.id && space.members.some(
      (member) => member.userId === userId && member.status === 'ACTIVE',
    ),
    findSpace: async (id) => {
      privateReads += 1
      return id === space.id ? space : null
    },
  }
  return { repository, space, lockCount: () => locks, privateReadCount: () => privateReads }
}

test('a linked Booking is authorized against the server-session actor and both active pair members', async () => {
  const { repository, lockCount } = fixture()
  const snapshot = await prepareLearningBookingSnapshot(repository, {
    actorId: 'mentee', mentorId: 'mentor', menteeId: 'mentee', startTime, endTime,
    selection: { learningSpaceId: 'space-1', learningMode: 'LIVE', topicId: 'topic-1' },
  })
  assert.equal(lockCount(), 1)
  assert.deepEqual(snapshot, {
    learningSpaceId: 'space-1',
    topicId: 'topic-1',
    learningMode: 'LIVE',
    objective: 'Ship the demo',
    definitionOfDone: 'The demo passes review',
    fulfillmentStatus: 'NOT_STARTED',
  })
})

test('nonmembers, mismatched pairs, and topics outside the active member space are rejected', async () => {
  const outsider = fixture()
  await assert.rejects(
    () => prepareLearningBookingSnapshot(outsider.repository, {
      actorId: 'outsider', mentorId: 'mentor', menteeId: 'outsider', startTime, endTime,
      selection: { learningSpaceId: 'space-1', learningMode: 'HYBRID' },
    }),
    LearningBookingAuthorizationError,
  )
  assert.equal(outsider.privateReadCount(), 0, 'membership must be checked before private metadata')

  const wrongMentor = fixture()
  await assert.rejects(
    () => prepareLearningBookingSnapshot(wrongMentor.repository, {
      actorId: 'mentee', mentorId: 'third-user', menteeId: 'mentee', startTime, endTime,
      selection: { learningSpaceId: 'space-1', learningMode: 'EXERCISE_REVIEW' },
    }),
    LearningBookingAuthorizationError,
  )

  const selfBooking = fixture()
  await assert.rejects(
    () => prepareLearningBookingSnapshot(selfBooking.repository, {
      actorId: 'mentee', mentorId: 'mentee', menteeId: 'mentee', startTime, endTime,
      selection: { learningSpaceId: 'space-1', learningMode: 'LIVE' },
    }),
    LearningBookingAuthorizationError,
  )

  const archivedTopic = fixture()
  await assert.rejects(
    () => prepareLearningBookingSnapshot(archivedTopic.repository, {
      actorId: 'mentee', mentorId: 'mentor', menteeId: 'mentee', startTime, endTime,
      selection: { learningSpaceId: 'space-1', learningMode: 'LIVE', topicId: 'topic-old' },
    }),
    LearningBookingValidationError,
  )
})

test('Booking topic and objective snapshots remain stable after the space changes', async () => {
  const { repository, space } = fixture()
  const snapshot = await prepareLearningBookingSnapshot(repository, {
    actorId: 'mentee', mentorId: 'mentor', menteeId: 'mentee', startTime, endTime,
    selection: { learningSpaceId: 'space-1', learningMode: 'LIVE', topicId: 'topic-1' },
  })
  space.objective = 'Changed later'
  space.topics[0].label = 'Renamed later'
  assert.equal('objective' in snapshot && snapshot.objective, 'Ship the demo')
  assert.equal('topicId' in snapshot && snapshot.topicId, 'topic-1')
})

test('explicit independent booking values and nulls bypass Space defaults for all modes', async () => {
  for (const learningMode of ['LIVE', 'EXERCISE_REVIEW', 'HYBRID'] as const) {
    const { repository } = fixture()
    const snapshot = await prepareLearningBookingSnapshot(repository, {
      actorId: 'mentee', mentorId: 'mentor', menteeId: 'mentee', startTime, endTime,
      selection: { learningSpaceId: 'space-1', learningMode, topicId: 'topic-1', objective: 'Booking goal', definitionOfDone: 'Booking criteria' },
    })
    assert.equal(snapshot.objective, 'Booking goal')
    assert.equal(snapshot.definitionOfDone, 'Booking criteria')
    assert.equal(snapshot.topicId, 'topic-1')
    if (learningMode !== 'LIVE') {
      const empty = await prepareLearningBookingSnapshot(repository, {
        actorId: 'mentee', mentorId: 'mentor', menteeId: 'mentee', startTime, endTime,
        selection: { learningSpaceId: 'space-1', learningMode, objective: null, definitionOfDone: null },
      })
      assert.equal(empty.objective, null)
      assert.equal(empty.definitionOfDone, null)
    }
  }
})

test('all three modes initialize workflow state without changing legacy null-mode creation', async () => {
  for (const learningMode of ['LIVE', 'EXERCISE_REVIEW', 'HYBRID'] as const) {
    const { repository } = fixture()
    const snapshot = await prepareLearningBookingSnapshot(repository, {
      actorId: 'mentee', mentorId: 'mentor', menteeId: 'mentee', startTime, endTime,
      selection: { learningSpaceId: 'space-1', learningMode },
    })
    assert.equal('learningMode' in snapshot && snapshot.learningMode, learningMode)
    assert.equal('fulfillmentStatus' in snapshot && snapshot.fulfillmentStatus, 'NOT_STARTED')
  }

  let queried = false
  const legacy = await prepareLearningBookingSnapshot({
    lockSpace: async () => { queried = true },
    isActiveMember: async () => { queried = true; return false },
    findSpace: async () => { queried = true; return null },
  }, {
    actorId: 'mentee', mentorId: 'mentor', menteeId: 'mentee', startTime, endTime,
  })
  assert.deepEqual(legacy, {})
  assert.equal(queried, false)
})

test('context loading exposes active topics only after pair membership succeeds', async () => {
  const { repository } = fixture()
  const context = await loadLearningBookingContext(repository, {
    learningSpaceId: 'space-1', actorId: 'mentee', mentorId: 'mentor',
  })
  assert.deepEqual(context.topics, [{ id: 'topic-1', label: 'Original topic' }])
})

test('AvailableSlot locking rejects stale requests and keeps one Booking plus one GP debit in the locked path', () => {
  const bookingSource = readFileSync('src/actions/booking.ts', 'utf8')
  const slotPath = bookingSource.slice(
    bookingSource.indexOf('export async function bookAvailableSlot'),
    bookingSource.indexOf('export const bookSlot = bookAvailableSlot'),
  )

  const lockIndex = slotPath.indexOf('FOR UPDATE')
  const takenIndex = slotPath.indexOf('if (lockedSlot.isBooked)')
  const debitIndex = slotPath.indexOf('givePoints: { decrement: 1 }')
  const createIndex = slotPath.indexOf('const booking = await tx.booking.create')
  assert.ok(lockIndex >= 0 && lockIndex < takenIndex && takenIndex < createIndex)
  assert.ok(takenIndex < debitIndex, 'a stale slot must fail before the GP debit')
  assert.equal((slotPath.match(/givePoints: \{ decrement: 1 \}/g) ?? []).length, 1)
  assert.equal((slotPath.match(/const booking = await tx\.booking\.create/g) ?? []).length, 1)
  assert.match(slotPath, /mentorId: lockedSlot\.mentorId/)
  assert.match(slotPath, /slotId: lockedSlot\.id/)
  assert.match(slotPath, /startTime: lockedSlot\.startTime/)
  assert.match(slotPath, /endTime: lockedSlot\.endTime/)
  assert.match(slotPath, /data: \{ isBooked: true \}/)
  assert.match(slotPath, /isolationLevel: 'ReadCommitted'/)
})

test('createBooking rejects linked LIVE and HYBRID before every business side effect while leaving EXERCISE_REVIEW eligible', () => {
  const bookingSource = readFileSync('src/actions/booking.ts', 'utf8')
  const createPath = bookingSource.slice(
    bookingSource.indexOf('export async function createBooking'),
    bookingSource.indexOf('export async function acceptBooking'),
  )
  const guardIndex = createPath.indexOf("learningSelection?.learningMode === 'LIVE'")
  assert.ok(guardIndex >= 0)
  assert.match(createPath, /learningSelection\?\.learningMode === 'LIVE' \|\| learningSelection\?\.learningMode === 'HYBRID'/)
  assert.doesNotMatch(createPath.slice(0, createPath.indexOf('// ── Time-gate')), /EXERCISE_REVIEW/)
  for (const sideEffect of [
    'checkReviewGate(menteeId)',
    'prisma.$transaction',
    'givePoints: { decrement: 1 }',
    'tx.booking.create',
    'tx.transactionLog.create',
    'createNotification(',
  ]) {
    assert.ok(
      guardIndex < createPath.indexOf(sideEffect),
      `LIVE/HYBRID guard must precede ${sideEffect}`,
    )
  }
})

test('both ordinary Booking creation paths keep PENDING state without creating a Space', () => {
  const bookingSource = readFileSync('src/actions/booking.ts', 'utf8')
  for (const [start, end] of [
    ['export async function bookAvailableSlot', 'export const bookSlot = bookAvailableSlot'],
    ['export async function createBooking', 'export async function acceptBooking'],
  ]) {
    const flow = bookingSource.slice(bookingSource.indexOf(start), bookingSource.indexOf(end))
    assert.match(flow, /const learningBooking = await prepareLearningBookingSnapshot\(/)
    assert.match(flow, /status: BookingStatus\.PENDING,[\s\S]*?\.\.\.learningBooking/)
    assert.doesNotMatch(flow, /learningSpace\.create|createSpaceForBookingConfirmation|commitBookingConfirmation/)
  }
})

test('acceptBooking gates existing post-confirmation side effects on the committed winner', () => {
  const source = readFileSync('src/actions/booking.ts', 'utf8')
  const accept = source.slice(source.indexOf('export async function acceptBooking'), source.indexOf('export async function declineBooking'))
  const meet = accept.indexOf('meetingUrl = await createGoogleMeetForMentor(')
  const commit = accept.indexOf('await commitBookingConfirmation(')
  const effects = accept.indexOf('revalidatePath(')
  const notify = accept.indexOf('await createNotification(')
  const email = accept.indexOf('await sendEmail(')
  assert.ok(meet >= 0 && meet < commit && commit < effects && effects < notify && notify < email)
  assert.match(accept.slice(0, meet), /mentorId = \(await requireAuthenticatedUser\(\)\)\.id/)
  assert.match(accept.slice(0, meet), /booking\.mentorId !== mentorId/)
  assert.match(accept.slice(0, meet), /booking\.status !== BookingStatus\.PENDING/)
  assert.match(accept.slice(0, meet), /booking\.startTime <= new Date\(\)/)
  assert.match(accept.slice(commit, effects), /if \(!confirmation\) \{\s*return \{ success: false/)
  assert.match(accept.slice(notify, email), /createNotification\(\s*booking\.menteeId,/)
  assert.match(accept.slice(email), /to: mentee\.email/)
  assert.match(accept.slice(email), /catch \(error\) \{[\s\S]*return \{ success: false/)

  const provider = readFileSync('src/lib/gcal.ts', 'utf8')
  assert.match(provider, /catch \(error\) \{[\s\S]*return null/)
})

test('sequential decline and cancellation retain their Space-independent status transition', () => {
  const source = readFileSync('src/actions/booking.ts', 'utf8')
  for (const [start, end] of [
    ['export async function declineBooking', 'export async function completeSessionWithReview'],
    ['export async function cancelBooking', 'function buildPointsChange'],
  ]) {
    const flow = source.slice(source.indexOf(start), source.indexOf(end))
    assert.match(flow, /data: \{ status: BookingStatus\.CANCELLED, slotId: null \}/)
    assert.match(flow, /mirrorTerminalFulfillment\(tx, bookingId, 'CANCELLED',/)
    assert.doesNotMatch(flow, /learningSpace|createSpaceForBookingConfirmation|commitBookingConfirmation/i)
  }
})

test('Calendar/Meet, cancellation, dispute, fixed one-GP escrow, and cron remain intact', () => {
  const bookingSource = readFileSync('src/actions/booking.ts', 'utf8')
  const confirmationSource = readFileSync('src/lib/learning-booking-confirmation.ts', 'utf8')
  const cronSource = readFileSync('src/app/api/cron/auto-complete/route.ts', 'utf8')

  assert.match(bookingSource, /createGoogleMeetForMentor\(/)
  assert.match(confirmationSource, /status: BookingStatus\.CONFIRMED, meetingUrl/)
  assert.match(bookingSource, /status: BookingStatus\.CANCELLED/)
  assert.match(bookingSource, /status: 'DISPUTED'/)

  assert.equal((bookingSource.match(/givePoints: \{ decrement: 1 \}/g) ?? []).length, 2)
  assert.ok((bookingSource.match(/amount:\s+-1/g) ?? []).length >= 2)
  assert.doesNotMatch(bookingSource, /learningMode[^\n]*(?:givePoints|amount)|(?:givePoints|amount)[^\n]*learningMode/)
  assert.match(cronSource, /learningMode: null/)
})
