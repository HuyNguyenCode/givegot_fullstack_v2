import assert from 'node:assert/strict'
import test from 'node:test'
import type { Booking, Prisma } from '@prisma/client'
import { commitBookingConfirmation } from '../../../src/lib/learning-booking-confirmation'

type ConfirmationBooking = Pick<Booking,
  'id' | 'mentorId' | 'menteeId' | 'status' | 'startTime' | 'meetingUrl' |
  'learningSpaceId' | 'learningMode' | 'topicId' | 'objective' | 'definitionOfDone' | 'fulfillmentStatus'
>
type WriteFailure = 'space' | 'member' | 'attachment' | 'created activity' | 'linked activity'

const meetingUrl = 'https://meet.google.com/test'

function fixture(overrides: Partial<ConfirmationBooking> = {}, failure?: WriteFailure) {
  const booking: ConfirmationBooking = {
    id: 'booking',
    mentorId: 'mentor',
    menteeId: 'learner',
    status: 'PENDING',
    startTime: new Date(Date.now() + 60 * 60 * 1000),
    meetingUrl: null,
    learningSpaceId: null,
    learningMode: null,
    topicId: null,
    objective: null,
    definitionOfDone: null,
    fulfillmentStatus: null,
    ...overrides,
  }
  const spaces: Prisma.LearningSpaceUncheckedCreateInput[] = []
  const members: Prisma.LearningSpaceMemberUncheckedCreateInput[] = []
  const activities: Prisma.LearningActivityUncheckedCreateInput[] = []
  const writes: string[] = []
  const tx = {
    booking: {
      updateMany: async ({ where, data }: { where: Prisma.BookingWhereInput; data: Partial<ConfirmationBooking> }) => {
        assert.equal(where.id, booking.id)
        if (data.status) {
          assert.deepEqual(Object.keys(data).sort(), ['meetingUrl', 'status'])
          assert.equal(where.status, 'PENDING')
          const after = where.startTime
          assert.ok(after && typeof after === 'object' && 'gt' in after && after.gt instanceof Date)
          if (where.mentorId !== booking.mentorId || where.status !== booking.status || booking.startTime <= after.gt) {
            return { count: 0 }
          }
          writes.push('confirm')
        } else {
          assert.equal(where.learningSpaceId, null)
          assert.deepEqual(Object.keys(data), ['learningSpaceId'])
          assert.equal(booking.status, 'CONFIRMED')
          if (failure === 'attachment' || booking.learningSpaceId !== null) return { count: 0 }
          writes.push('attach')
        }
        Object.assign(booking, data)
        return { count: 1 }
      },
      findUniqueOrThrow: async ({ where }: { where: { id: string } }) => {
        assert.equal(where.id, booking.id)
        assert.equal(booking.status, 'CONFIRMED')
        return { ...booking }
      },
    },
    learningSpace: {
      create: async ({ data }: { data: Prisma.LearningSpaceUncheckedCreateInput }) => {
        if (failure === 'space') throw new Error('mock space write failed')
        const space = { id: 'new-space', state: 'ACTIVE', version: 1, ...data } as const
        writes.push('space')
        spaces.push(space)
        return space
      },
    },
    learningSpaceMember: {
      create: async ({ data }: { data: Prisma.LearningSpaceMemberUncheckedCreateInput }) => {
        if (failure === 'member' && data.userId === booking.menteeId) throw new Error('mock member write failed')
        const member = { status: 'ACTIVE', ...data } as const
        writes.push('member')
        members.push(member)
        return member
      },
    },
    learningActivity: {
      create: async ({ data }: { data: Prisma.LearningActivityUncheckedCreateInput }) => {
        const step = data.eventType === 'LEARNING_SPACE_CREATED' ? 'created activity' : 'linked activity'
        if (failure === step) throw new Error(`mock ${step} write failed`)
        writes.push(step)
        activities.push(data)
      },
    },
  }
  const database = {
    async $transaction<T>(work: (client: Prisma.TransactionClient) => Promise<T>, options: { isolationLevel: string }) {
      assert.equal(options.isolationLevel, 'ReadCommitted')
      return work(tx as unknown as Prisma.TransactionClient)
    },
  }

  return {
    booking, spaces, members, activities, writes,
    confirm: (mentorId = booking.mentorId, url: string | null = meetingUrl) =>
      commitBookingConfirmation(database, { bookingId: booking.id, mentorId, meetingUrl: url }),
  }
}

test('ordinary confirmation persists a fresh active pair Space, linkage, URL and both activities', async () => {
  const f = fixture()
  f.spaces.push({ id: 'existing-space', title: 'Existing pair Space', state: 'ACTIVE', createdById: 'mentor' })
  f.members.push(
    { learningSpaceId: 'existing-space', userId: 'mentor', status: 'ACTIVE' },
    { learningSpaceId: 'existing-space', userId: 'learner', status: 'ACTIVE' },
  )
  assert.deepEqual(await f.confirm(), { learningSpaceId: 'new-space', createdSpace: {
    bookingId: 'booking', spaceId: 'new-space', mentorId: 'mentor', menteeId: 'learner',
  } })
  assert.equal(f.booking.status, 'CONFIRMED')
  assert.equal(f.booking.meetingUrl, meetingUrl)
  assert.equal(f.booking.learningSpaceId, 'new-space')
  assert.equal(f.booking.learningMode, null)
  assert.equal(f.booking.fulfillmentStatus, null)
  assert.deepEqual(f.spaces.map(space => space.id), ['existing-space', 'new-space'])
  assert.deepEqual(f.spaces[1], {
    id: 'new-space', title: 'Không gian học', state: 'ACTIVE', version: 1, createdById: 'mentor',
    primarySkillId: null, objective: null, definitionOfDone: null, creationOrigin: 'BOOKING_CONFIRMATION',
  })
  assert.deepEqual(f.members.slice(2), [
    { learningSpaceId: 'new-space', userId: 'mentor', status: 'ACTIVE' },
    { learningSpaceId: 'new-space', userId: 'learner', status: 'ACTIVE' },
  ])
  assert.deepEqual(f.activities, [
    {
      learningSpaceId: 'new-space', bookingId: 'booking', actorId: 'mentor',
      eventType: 'LEARNING_SPACE_CREATED', entityType: 'LearningSpace', entityId: 'new-space',
      eventKey: 'learning-space:new-space:created', metadata: {},
    },
    {
      learningSpaceId: 'new-space', bookingId: 'booking', actorId: 'mentor',
      eventType: 'LEARNING_BOOKING_LINKED', entityType: 'Booking', entityId: 'booking',
      eventKey: 'learning-booking:booking:linked:new-space', metadata: {},
    },
  ])
  assert.deepEqual(f.writes, ['confirm', 'space', 'member', 'member', 'attach', 'created activity', 'linked activity'])
})

test('confirmation preserves a linked archived Space and all Booking modes and snapshots', async () => {
  for (const learningMode of [null, 'LIVE', 'EXERCISE_REVIEW', 'HYBRID'] as const) {
    const f = fixture({
      learningSpaceId: 'archived-space', learningMode, objective: 'Existing objective',
      definitionOfDone: 'Existing DoD', topicId: 'existing-topic', fulfillmentStatus: learningMode ? 'NOT_STARTED' : null,
    })
    const space = { id: 'archived-space', title: 'Existing Space', state: 'ARCHIVED', createdById: 'learner', creationOrigin: 'USER_INITIATED' } as const
    f.spaces.push(space)
    const expected = { ...f.booking, status: 'CONFIRMED', meetingUrl: null }
    assert.deepEqual(await f.confirm('mentor', null), { learningSpaceId: space.id })
    assert.deepEqual(f.booking, expected)
    assert.deepEqual(f.spaces, [space])
    assert.deepEqual(f.writes, ['confirm'])
  }
})

test('a missing Meet URL remains non-blocking for ordinary confirmation', async () => {
  const f = fixture()
  assert.equal((await f.confirm('mentor', null))?.createdSpace?.spaceId, 'new-space')
  assert.equal(f.booking.meetingUrl, null)
})

test('an unlinked explicit-mode Booking remains outside automatic Space creation', async () => {
  const f = fixture({ learningMode: 'EXERCISE_REVIEW' })
  assert.deepEqual(await f.confirm(), { learningSpaceId: null })
  assert.equal(f.booking.learningMode, 'EXERCISE_REVIEW')
  assert.deepEqual(f.writes, ['confirm'])
})

test('a repeated claim cannot create or attach another Space or replace the Meet URL', async () => {
  const f = fixture()
  assert.ok(await f.confirm())
  assert.equal(await f.confirm('mentor', null), null)
  assert.equal(f.spaces.length, 1)
  assert.equal(f.members.length, 2)
  assert.equal(f.activities.length, 2)
  assert.equal(f.booking.learningSpaceId, 'new-space')
  assert.equal(f.booking.meetingUrl, meetingUrl)
})

test('the conditional claim rejects non-mentors and elapsed sessions and never backfills terminal Bookings', async () => {
  for (const [stage, mentorId] of [
    [{}, 'learner'],
    [{ startTime: new Date(0) }, 'mentor'],
    [{ status: 'CANCELLED' }, 'mentor'],
    [{ status: 'COMPLETED' }, 'mentor'],
    [{ status: 'CONFIRMED' }, 'mentor'],
  ] as const) {
    const f = fixture(stage)
    assert.equal(await f.confirm(mentorId), null)
    assert.equal(f.booking.learningSpaceId, null)
    assert.deepEqual(f.writes, [])
  }
})

test('an ordinary Booking with identical participants cannot create a one-member Space', async () => {
  const f = fixture({ menteeId: 'mentor' })
  await assert.rejects(f.confirm(), /two different members/)
  assert.deepEqual(f.writes, ['confirm'])
})

test('each required write failure rejects the production transaction operation', async () => {
  for (const step of ['space', 'member', 'attachment', 'created activity', 'linked activity'] as const) {
    const f = fixture({}, step)
    const diagnostic = step === 'attachment' ? /already associated/ : new RegExp(`mock ${step} write failed`)
    await assert.rejects(f.confirm(), diagnostic)
  }
})
