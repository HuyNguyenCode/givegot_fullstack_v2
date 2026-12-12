import { prisma } from '@/lib/prisma'

export async function findAccessibleBookingSpace(actorId: string, bookingId: string, expectedSpaceId?: string) {
  if (typeof bookingId !== 'string' || !bookingId.trim()) return null
  const booking = await prisma.booking.findFirst({
    where: {
      id: bookingId,
      learningSpaceId: expectedSpaceId,
      OR: [{ mentorId: actorId }, { menteeId: actorId }],
      learningSpace: { is: { members: { some: { userId: actorId, status: 'ACTIVE' } } } },
    },
    select: { learningSpaceId: true },
  })
  return booking?.learningSpaceId ?? null
}
