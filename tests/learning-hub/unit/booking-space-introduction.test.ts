import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { bookingSpaceIntroductionLink, notifyBookingSpaceIntroduction, parseBookingSpaceIntroduction } from '../../../src/lib/booking-space-introduction'
import { findAccessibleBookingSpace } from '../../../src/lib/booking-space-access'
import { prisma } from '../../../src/lib/prisma'

const event = { bookingId: 'booking', spaceId: 'space', mentorId: 'mentor', menteeId: 'learner' }

test('one introduction is attempted per participant even when a recipient fails', async () => {
  const attempts: Array<[string, string, string, string, string]> = []
  await notifyBookingSpaceIntroduction(event, async (...args) => {
    attempts.push(args)
    if (args[0] === 'learner') throw new Error('recipient failed')
  })
  assert.deepEqual(attempts.map(([recipient, , , type, link]) => [recipient, type, link]), [
    ['learner', 'BOOKING', bookingSpaceIntroductionLink('booking', 'space')],
    ['mentor', 'BOOKING', bookingSpaceIntroductionLink('booking', 'space')],
  ])
  assert.doesNotMatch(JSON.stringify(attempts), /https?:|meet|submission|signed/i)
})

test('introduction marker round-trips and does not intercept normal destinations', () => {
  const link = bookingSpaceIntroductionLink('booking&one', 'space /two')
  assert.deepEqual(parseBookingSpaceIntroduction(link), { bookingId: 'booking&one', spaceId: 'space /two' })
  for (const legacy of [null, '/dashboard', '/learning/space', '/chat/123', '/learning/space?task=123',
    '/learning/space?bookingSpaceIntroduction=%zz', 'https://example.test/learning/space?bookingSpaceIntroduction=booking']) {
    assert.equal(parseBookingSpaceIntroduction(legacy), null)
  }
})

test('Booking destination lookup combines participant, linkage and active membership in one query', async t => {
  const original = prisma.booking.findFirst
  const queries: unknown[] = []
  let accessible = true
  Reflect.set(prisma.booking, 'findFirst', async (query: unknown) => {
    queries.push(query)
    return accessible ? { learningSpaceId: 'space' } : null
  })
  t.after(() => Reflect.set(prisma.booking, 'findFirst', original))
  assert.equal(await findAccessibleBookingSpace('mentor', 'booking', 'space'), 'space')
  assert.deepEqual(queries[0], {
    where: {
      id: 'booking', learningSpaceId: 'space',
      OR: [{ mentorId: 'mentor' }, { menteeId: 'mentor' }],
      learningSpace: { is: { members: { some: { userId: 'mentor', status: 'ACTIVE' } } } },
    },
    select: { learningSpaceId: true },
  })
  assert.equal(await findAccessibleBookingSpace('mentor', ' '), null)
  assert.equal(queries.length, 1)
  accessible = false
  assert.equal(await findAccessibleBookingSpace('learner', 'booking'), null)
  assert.equal(await findAccessibleBookingSpace('learner', 'booking', 'mismatched'), null)
})

test('notification ownership and both Dashboard paths use the authorized Space resolution', () => {
  const actions = readFileSync('src/actions/notifications.ts', 'utf8')
  const detail = readFileSync('src/components/SessionDetailDialog.tsx', 'utf8')
  const bell = readFileSync('src/components/NotificationBell.tsx', 'utf8')
  const dashboard = readFileSync('src/app/dashboard/page.tsx', 'utf8')
  assert.match(actions, /id: notificationId, userId: actor\.id, type: 'BOOKING'/)
  assert.match(actions, /findAccessibleBookingSpace\(actor\.id, reference\.bookingId, reference\.spaceId\)/)
  assert.match(bell, /markNotificationAsRead\(notification\.id, userId\)/)
  assert.match(bell, /resolveBookingSpaceIntroduction\(notification\.id\)/)
  assert.match(bell, /router\.push\(notification\.link\)/)
  assert.match(bell, /<dialog[\s\S]*Để sau[\s\S]*Mở không gian học/)
  assert.match(dashboard, /<MentorCalendarManager/)
  assert.match(dashboard, /<MenteeScheduleCalendar/)
  for (const component of ['MentorCalendarManager', 'MenteeScheduleCalendar']) {
    assert.match(readFileSync(`src/components/${component}.tsx`, 'utf8'), /<SessionDetailDialog/)
  }
  assert.match(detail, /resolveDashboardBookingSpace\(bookingId\)/)
  assert.match(detail, /return spaceId \? <Link/)
})

test('only committed new-Space confirmation takes the introduction dispatch branch before existing email', () => {
  const source = readFileSync('src/actions/booking.ts', 'utf8')
  const accept = source.slice(source.indexOf('export async function acceptBooking'), source.indexOf('export async function declineBooking'))
  assert.match(accept, /await commitBookingConfirmation\([\s\S]*if \(!confirmation\) \{\s*return \{ success: false/)
  assert.match(accept, /if \(confirmation\.createdSpace\) \{\s*await notifyBookingSpaceIntroduction\(confirmation\.createdSpace, createNotification\)\s*\} else await createNotification\(/)
  assert.match(accept, /notifyBookingSpaceIntroduction\([\s\S]*await sendEmail\(/)
})
