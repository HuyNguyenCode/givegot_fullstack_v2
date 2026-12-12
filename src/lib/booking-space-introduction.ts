export function bookingSpaceIntroductionLink(bookingId: string, spaceId: string) {
  return `/learning/${encodeURIComponent(spaceId)}?bookingSpaceIntroduction=${encodeURIComponent(bookingId)}`
}

export function parseBookingSpaceIntroduction(link: string | null) {
  const match = link?.match(/^\/learning\/([^/?#]+)\?bookingSpaceIntroduction=([^&#]+)$/)
  if (!match) return null
  try {
    const spaceId = decodeURIComponent(match[1])
    const bookingId = decodeURIComponent(match[2])
    return bookingSpaceIntroductionLink(bookingId, spaceId) === link ? { bookingId, spaceId } : null
  } catch {
    return null
  }
}

export async function notifyBookingSpaceIntroduction(
  event: { bookingId: string; spaceId: string; mentorId: string; menteeId: string },
  send: (recipient: string, title: string, message: string, type: 'BOOKING', link: string) => Promise<void>,
) {
  const link = bookingSpaceIntroductionLink(event.bookingId, event.spaceId)
  await Promise.allSettled([event.menteeId, event.mentorId].map(async recipient =>
    send(recipient, 'Không gian học của bạn đã sẵn sàng!',
      'Buổi học đã được xác nhận. Hãy cùng khám phá không gian học của hai bạn.', 'BOOKING', link),
  ))
}
