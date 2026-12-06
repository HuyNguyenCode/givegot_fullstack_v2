import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { bookingInterval, bookingPage, openSpaceBookings, SpaceBookings } from '../../../src/components/learning/SpaceBookings'
import type { SpaceBooking } from '../../../src/lib/learning-space-shell'

const now = new Date('2030-01-01T00:00:00Z')
function item(id: string, values: Partial<SpaceBooking> = {}): SpaceBooking {
  return {
    id, startTime: new Date('2030-01-02'), endTime: new Date('2030-01-03'),
    createdAt: new Date('2029-01-01'), status: 'PENDING', mentorId: 'mentor', menteeId: 'learner',
    mentor: { name: 'Mentor' }, mentee: { name: 'Learner' }, learningMode: null,
    objective: null, definitionOfDone: null, topicId: null, topic: null, ...values,
  }
}

test('open list applies status and mode-specific time rules', () => {
  const past = new Date('2029-01-01')
  const rows = [
    item('ordinary'), item('live', { learningMode: 'LIVE' }), item('hybrid', { learningMode: 'HYBRID' }),
    item('async', { learningMode: 'EXERCISE_REVIEW', endTime: past, status: 'CONFIRMED' }),
    item('old', { endTime: past }), ...['CANCELLED', 'COMPLETED', 'MISSED', 'DISPUTED'].map(status => item(status, { status, learningMode: 'EXERCISE_REVIEW' })),
  ]
  assert.deepEqual(openSpaceBookings(rows, now).map(row => row.id), ['async', 'hybrid', 'live', 'ordinary'])
  assert.equal(openSpaceBookings([], now).length, 0)
  assert.equal(openSpaceBookings([rows[0]], now).length, 1)
})

test('pagination is bounded, deterministic and clamps after data changes', () => {
  const rows = openSpaceBookings(Array.from({ length: 11 }, (_, index) => item(String(index).padStart(2, '0'))), now)
  assert.deepEqual(bookingPage(rows, 1).rows.map(row => row.id), ['00', '01', '02', '03', '04'])
  assert.equal(bookingPage(rows, 2).rows.length, 5)
  assert.equal(bookingPage(rows, 8).page, 3)
  assert.equal(bookingPage(rows.slice(0, 1), 3).page, 1)
})

test('summary displays the Booking objective, scheduled times, mode and status', () => {
  const booking = item('live', { learningMode: 'LIVE', objective: 'TEST-01: Học Playwright cơ bản',
    startTime: new Date('2026-12-01T01:00:00Z'), endTime: new Date('2026-12-01T02:00:00Z') })
  const html = renderToStaticMarkup(createElement(SpaceBookings, { bookings: [booking], nextBooking: booking }))
  assert.match(html, /TEST-01: Học Playwright cơ bản/)
  assert.match(html, /08:00/)
  assert.match(html, /09:00/)
  assert.match(html, /Học trực tiếp/)
  assert.match(html, /Chờ xác nhận/)
})

test('summary gives ordinary bookings a neutral fallback and avoids async legacy times', () => {
  const ordinary = item('ordinary')
  const html = renderToStaticMarkup(createElement(SpaceBookings, { bookings: [ordinary], nextBooking: ordinary }))
  assert.match(html, /Buổi học chưa có mục tiêu/)
  assert.doesNotMatch(html, /Buổi học thông thường|Hình thức học/)
  const asyncBooking = item('async', { learningMode: 'EXERCISE_REVIEW', objective: 'Async objective' })
  const asyncHtml = renderToStaticMarkup(createElement(SpaceBookings, { bookings: [asyncBooking], nextBooking: asyncBooking }))
  const summary = asyncHtml.slice(0, asyncHtml.indexOf('space-booking-list'))
  assert.match(summary, /Async objective/)
  assert.match(summary, /Bài tập và nhận xét/)
  assert.doesNotMatch(summary, /07:00/)
})

test('intervals use Vietnamese local dates across midnight and year boundaries', () => {
  assert.equal(bookingInterval(new Date('2026-12-01T01:00Z'), new Date('2026-12-01T02:00Z')), '08:00 – 09:00 · 01/12/2026')
  assert.equal(bookingInterval(new Date('2026-12-01T16:30Z'), new Date('2026-12-01T17:30Z')), '23:30 01/12/2026 – 00:30 02/12/2026')
  assert.equal(bookingInterval(new Date('2026-12-31T16:30Z'), new Date('2026-12-31T17:30Z')), '23:30 31/12/2026 – 00:30 01/01/2027')
})

test('mixed modes sort newest first before paging without changing the input', () => {
  const rows = [
    item('old-live', { learningMode: 'LIVE', createdAt: new Date('2028-01-01') }),
    item('new-async', { learningMode: 'EXERCISE_REVIEW', createdAt: new Date('2029-03-01') }),
    item('new-live', { learningMode: 'LIVE', createdAt: new Date('2029-04-01') }),
    item('tie-b', { createdAt: new Date('2029-02-01') }), item('tie-a', { createdAt: new Date('2029-02-01') }),
    item('old-async', { learningMode: 'EXERCISE_REVIEW', createdAt: new Date('2028-02-01') }),
  ]
  const sorted = openSpaceBookings(rows, now)
  assert.deepEqual(sorted.map(row => row.id), ['new-live', 'new-async', 'tie-a', 'tie-b', 'old-async', 'old-live'])
  assert.equal(bookingPage(sorted, 1).rows.length, 5)
  assert.equal(bookingPage(sorted, 2).rows[0].id, 'old-live')
  assert.equal(rows[0].id, 'old-live')
})

test('detail and navigation use Booking data and the validated Space context', () => {
  const component = readFileSync('src/components/learning/SpaceBookings.tsx', 'utf8')
  const page = readFileSync('src/app/book/[mentorId]/page.tsx', 'utf8')
  assert.match(component, /bookings\.find\(booking => booking\.id === selected\)/)
  assert.match(component, /booking\.objective \|\| 'Chưa thiết lập'/)
  assert.match(component, /booking\.definitionOfDone \|\| 'Chưa thiết lập'/)
  assert.match(component, /booking\.topic\?\.label/)
  assert.match(component, /showModal\(\)/)
  assert.doesNotMatch(component, /acceptBooking|cancelBooking|declineBooking/)
  assert.match(page, /if \(result\.success\)[\s\S]*if \(learningContext\)[\s\S]*encodeURIComponent\(learningContext\.id\)/)
  assert.match(page, /else \{\s*alert\(`\$\{result\.message\}`\)\s*router\.push\('\/dashboard'\)/)
})
