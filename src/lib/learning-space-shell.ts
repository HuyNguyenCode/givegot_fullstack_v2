import { prisma } from '@/lib/prisma'

/**
 * D1's small read boundary.  Keeping the authorization call ahead of the
 * query makes it difficult for a route to accidentally render private space
 * metadata before active membership has been established from the session.
 */
export type SpaceBooking = {
  id: string; startTime: Date; endTime: Date; status: string; mentorId: string; menteeId: string
  mentor: { name: string | null }; mentee: { name: string | null }
  learningMode: 'LIVE' | 'EXERCISE_REVIEW' | 'HYBRID' | null
  objective: string | null; definitionOfDone: string | null
  topicId: string | null; topic: { label: string } | null; createdAt: Date
}

export type LearningSpaceShellData = {
  id: string
  title: string
  version: number
  state: 'ACTIVE' | 'ARCHIVED'
  primarySkillName: string
  objective: string | null
  definitionOfDone: string | null
  members: Array<{ id: string; name: string | null; email: string | null }>
  topics: Array<{ id: string; label: string; state: 'ACTIVE' | 'ARCHIVED' }>
  bookings: SpaceBooking[]
}

export type AuthorizedLearningSpaceShellData = LearningSpaceShellData & { viewerId: string }

export async function findShell(spaceId: string): Promise<LearningSpaceShellData | null> {
  const space = await prisma.learningSpace.findUnique({
    where: { id: spaceId },
    select: {
      id: true, title: true, version: true, state: true, objective: true, definitionOfDone: true,
      primarySkill: { select: { name: true } },
      members: { where: { status: 'ACTIVE' }, orderBy: { joinedAt: 'asc' }, select: { user: { select: { id: true, name: true, email: true } } } },
      topics: { orderBy: { createdAt: 'asc' }, select: { id: true, label: true, state: true } },
      bookings: { orderBy: [{ startTime: 'asc' }, { id: 'asc' }], select: {
        id: true, startTime: true, endTime: true, status: true, mentorId: true, menteeId: true,
        mentor: { select: { name: true } }, mentee: { select: { name: true } },
        learningMode: true, objective: true, definitionOfDone: true, topicId: true,
        topic: { select: { label: true } }, createdAt: true,
      } },
    },
  })
  if (!space) return null
  return { ...space, primarySkillName: space.primarySkill?.name ?? 'Chưa thiết lập', members: space.members.map(member => member.user) }
}

type Dependencies = {
  requireMember(spaceId: string): Promise<{ user: { id: string } }>
  findShell(spaceId: string): Promise<LearningSpaceShellData | null>
}

export async function loadLearningSpaceShell(
  spaceId: string,
  dependencies: Dependencies,
): Promise<AuthorizedLearningSpaceShellData | null> {
  // `requireMember` obtains identity from auth(); no client identity reaches
  // this boundary. It intentionally runs before any private read.
  const { user } = await dependencies.requireMember(spaceId)
  const shell = await dependencies.findShell(spaceId)
  return shell && { ...shell, viewerId: user.id }
}
