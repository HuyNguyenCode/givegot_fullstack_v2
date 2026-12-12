import { BookingStatus, type Prisma } from '@prisma/client'
import { createSpaceForBookingConfirmation } from '@/lib/learning-space-service'

type ConfirmationDatabase = {
  $transaction<T>(
    work: (tx: Prisma.TransactionClient) => Promise<T>,
    options: { isolationLevel: 'ReadCommitted' },
  ): Promise<T>
}

export function commitBookingConfirmation(
  database: ConfirmationDatabase,
  { bookingId, mentorId, meetingUrl }: { bookingId: string; mentorId: string; meetingUrl: string | null },
) {
  return database.$transaction(async (tx) => {
    const claim = await tx.booking.updateMany({
      where: { id: bookingId, mentorId, status: BookingStatus.PENDING, startTime: { gt: new Date() } },
      data: { status: BookingStatus.CONFIRMED, meetingUrl },
    })
    if (claim.count !== 1) return null

    // The winning update holds the row lock. Use the current participants and linkage.
    const booking = await tx.booking.findUniqueOrThrow({
      where: { id: bookingId },
      select: { id: true, mentorId: true, menteeId: true, learningSpaceId: true, learningMode: true },
    })
    if (booking.learningSpaceId !== null || booking.learningMode !== null) {
      return { learningSpaceId: booking.learningSpaceId }
    }

    const space = await createSpaceForBookingConfirmation(tx, booking)
    return { learningSpaceId: space.id, createdSpace: {
      bookingId: booking.id, spaceId: space.id, mentorId: booking.mentorId, menteeId: booking.menteeId,
    } }
  }, { isolationLevel: 'ReadCommitted' })
}
