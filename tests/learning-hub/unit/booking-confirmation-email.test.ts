import { test } from 'node:test'
import assert from 'node:assert/strict'
import { render } from '@react-email/render'
import BookingConfirmedEmail from '../../../src/emails/BookingConfirmedEmail'

const props = { menteeName: 'Learner', mentorName: 'Mentor', startTimeFormatted: '13:00', dashboardUrl: 'http://localhost:3000/dashboard' }

test('confirmation email adds a Space CTA only when supplied', async () => {
  const ordinary = await render(BookingConfirmedEmail(props))
  assert.match(ordinary, /Xem chi tiết buổi học/)
  assert.doesNotMatch(ordinary, /Vào không gian học/)
  const created = await render(BookingConfirmedEmail({ ...props, meetingUrl: 'https://meet.example/test', spaceUrl: 'http://localhost:3000/learning/space%20id' }))
  assert.match(created, /http:\/\/localhost:3000\/learning\/space%20id/)
  assert.match(created, /Vào không gian học/)
  assert.match(created, /15 phút/)
  assert.doesNotMatch(created, /https:\/\/meet.example\/test/)
})
