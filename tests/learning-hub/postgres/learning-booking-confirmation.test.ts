// Explicit disposable TEST runner. All writes use synthetic, run-owned records.
import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'
import { Prisma, PrismaClient } from '@prisma/client'
import { parse } from 'dotenv'

const project = 'yxyipetjooqsysdhruut'
const sourceRoot = '/mnt/f/givegot/givegot-v2'
const files = [
  'tsconfig.json', 'prisma/schema.prisma', 'src/lib/learning-booking-confirmation.ts',
  'src/lib/learning-space-service.ts', 'src/lib/learning-space-listing.ts',
  'src/lib/server-authorization.ts', 'src/lib/auth.ts', 'src/lib/prisma.ts',
  'tests/learning-hub/postgres/learning-booking-confirmation.test.ts',
]
const marker = `t3-c2-${randomUUID()}`
const owned = (name: string) => `${marker}-${name}`
const mentorId = owned('mentor'), menteeId = owned('learner'), skillId = owned('skill')
const originalSpaceId = owned('original-space'), topicId = owned('topic'), noteId = owned('note')
const users = [mentorId, menteeId]
const ids = { ordinary: owned('ordinary'), separate: owned('separate'), linked: owned('linked'),
  historical: owned('historical'), cancelled: owned('cancelled'), failure: owned('failure'), race: owned('race') }
const bookingIds = Object.values(ids)
const originalMeeting = 'https://meet.example.invalid/original'
const meetingUrl = 'https://meet.example.invalid/confirmation'
const evidence = (event: string, detail: Record<string, unknown> = {}) =>
  console.log(JSON.stringify({ event, ...detail }))
let phase = 'A/B/C — local execution preflight'
const redactValues = new Set<string>()

function projectRef(raw: string) {
  let url: URL
  try { url = new URL(raw) } catch { return null }
  redactValues.add(raw)
  if (url.password) {
    redactValues.add(url.password)
    try { redactValues.add(decodeURIComponent(url.password)) } catch { /* keep the encoded form */ }
  }
  if (!['postgresql:', 'postgres:'].includes(url.protocol)) return null
  const direct = /^db\.([a-z0-9]{20})\.supabase\.co$/.exec(url.hostname)?.[1]
  if (direct) return direct
  if (!url.hostname.endsWith('.pooler.supabase.com')) return null
  try { return /\.([a-z0-9]{20})$/.exec(decodeURIComponent(url.username))?.[1] ?? null } catch { return null }
}

function diagnostic(error: unknown) {
  const code = error instanceof Prisma.PrismaClientKnownRequestError || error instanceof Prisma.PrismaClientInitializationError
    ? ('code' in error ? error.code : error.errorCode) : undefined
  let message = error instanceof Error ? error.message : String(error)
  for (const value of redactValues) message = message.replaceAll(value, '[redacted]')
  message = message.replace(/postgres(?:ql)?:\/\/[^\s"'\x60]+/gi, '[redacted database URL]')
  return { name: error instanceof Error ? error.name : undefined, code, message }
}

function localPreflight() {
  assert.equal(process.env.T3_C2_EXECUTE, '1', 'Explicit T3-C.2 opt-in required')
  assert.equal(process.platform, 'linux')
  assert.equal(process.versions.node, '22.23.3')
  for (const file of files) {
    assert.ok(readFileSync(file).equals(readFileSync(resolve(sourceRoot, file))), `Windows/Linux source mismatch: ${file}`)
  }
  assert.equal(Prisma.prismaVersion.client, '5.22.0')
  const normalized = (file: string) => readFileSync(file, 'utf8').replace(/\s+/g, '')
  assert.ok(existsSync('node_modules/.prisma/client/libquery_engine-debian-openssl-3.0.x.so.node'), 'Linux Prisma engine is missing')
  assert.ok(normalized('node_modules/.prisma/client/schema.prisma') === normalized('prisma/schema.prisma'), 'Generated Linux Prisma schema is stale')
  phase = 'D — TEST target identity'
  const local = parse(readFileSync('.env'))
  const target = process.env.DISPOSABLE_TEST_DATABASE_URL ?? local.DISPOSABLE_TEST_DATABASE_URL
  assert.ok(target && projectRef(target) === project, 'Disposable URL does not identify the authorized TEST project')
  const url = new URL(target)
  assert.ok(!['host', 'hostaddr', 'port', 'database', 'dbname', 'user', 'options'].some(key => url.searchParams.has(key)), 'TEST URL has a routing override')
  assert.ok(url.searchParams.getAll('schema').every(value => value === 'public'), 'TEST URL must resolve to public schema')
  for (const key of ['DATABASE_URL', 'DIRECT_URL']) {
    const effective = process.env[key] ?? local[key]
    assert.ok(effective, `${key} is missing for local target comparison`)
    for (const candidate of [effective, local[key]].filter(Boolean)) {
      const ref = projectRef(candidate)
      assert.ok(ref && ref !== project, `${key} is not established as a distinct application project`)
    }
  }
  // Bind the app singleton before dynamically importing the production module.
  process.env.DATABASE_URL = target
  process.env.DIRECT_URL = target
  evidence('LOCAL_READY', { project, targetSeparation: true, node: process.versions.node,
    prisma: Prisma.prismaVersion.client, engine: 'debian-openssl-3.0.x', sourceParity: files.length, marker })
  return target
}

async function checkCatalog(db: PrismaClient) {
  const columns = await db.$queryRaw<Array<{ column_name: string; is_nullable: string; column_default: string | null; udt_name: string }>>`
    SELECT column_name, is_nullable, column_default, udt_name FROM information_schema.columns
    WHERE table_schema='public' AND table_name='LearningSpace' AND column_name IN ('primarySkillId','creationOrigin')`
  assert.ok(columns.some(row => row.column_name === 'primarySkillId' && row.is_nullable === 'YES'), 'Nullable LearningSpace.primarySkillId is required')
  assert.ok(columns.some(row => row.column_name === 'creationOrigin' && row.is_nullable === 'YES' &&
    row.udt_name === 'LearningSpaceCreationOrigin' && row.column_default === null), 'Nullable LearningSpace.creationOrigin without default is required')
  const values = await db.$queryRaw<Array<{ value: string }>>`
    SELECT e.enumlabel::text AS value FROM pg_enum e JOIN pg_type t ON t.oid=e.enumtypid
    JOIN pg_namespace n ON n.oid=t.typnamespace WHERE n.nspname='public' AND t.typname='LearningSpaceCreationOrigin'
    ORDER BY e.enumsortorder`
  assert.deepEqual(values.map(row => row.value), ['USER_INITIATED', 'BOOKING_CONFIRMATION'])
  const constraints = await db.$queryRaw<Array<{ name: string; definition: string }>>`
    SELECT c.conname AS name, pg_get_constraintdef(c.oid) AS definition
    FROM pg_constraint c JOIN pg_namespace n ON n.oid=c.connamespace WHERE n.nspname='public'
    AND c.conname IN ('LearningSpace_primarySkillId_fkey','LearningSpaceMember_pkey','LearningSpaceMember_learningSpaceId_fkey',
      'LearningSpaceMember_userId_fkey','Booking_learningSpaceId_fkey','LearningActivity_learningSpaceId_fkey','LearningActivity_bookingId_fkey')
    ORDER BY c.conname`
  assert.equal(constraints.length, 7, 'Required Space, membership, Booking and activity constraints are missing')
  assert.match(constraints.find(row => row.name === 'LearningSpace_primarySkillId_fkey')?.definition ?? '', /REFERENCES (?:public\.)?"Skill"\(id\).*ON DELETE RESTRICT/)
  assert.match(constraints.find(row => row.name === 'LearningSpaceMember_pkey')?.definition ?? '', /PRIMARY KEY \("learningSpaceId", "userId"\)/)
  const indexes = await db.$queryRaw<Array<{ indexdef: string }>>`
    SELECT indexdef FROM pg_indexes WHERE schemaname='public' AND tablename='LearningActivity' AND indexname='LearningActivity_eventKey_key'`
  assert.match(indexes[0]?.indexdef ?? '', /CREATE UNIQUE INDEX .*\("eventKey"\)/)
  return { columns: columns.sort((a, b) => a.column_name.localeCompare(b.column_name)), values, constraints, indexes }
}

async function bounded<T>(work: Promise<T>, label: string) {
  let timer: ReturnType<typeof setTimeout> | undefined
  try {
    return await Promise.race([work, new Promise<never>((_, reject) => {
      timer = setTimeout(() => reject(new Error(`Timed out: ${label}`)), 10_000)
    })])
  } finally { clearTimeout(timer) }
}

const pid = async (tx: Prisma.TransactionClient) => (await tx.$queryRaw<Array<{ pid: number }>>`SELECT pg_backend_pid() AS pid`)[0].pid

async function checkIndependentContexts(a: PrismaClient, b: PrismaClient) {
  const first = Promise.withResolvers<number>(), second = Promise.withResolvers<number>()
  const release = Promise.withResolvers<void>()
  const check = (db: PrismaClient, ready: (value: number) => void) => db.$transaction(async tx => {
    await tx.$executeRaw`SET TRANSACTION READ ONLY`
    ready(await pid(tx))
    await release.promise
  }, { timeout: 20_000 })
  const done = Promise.all([check(a, first.resolve), check(b, second.resolve)])
  try {
    const pids = await bounded(Promise.race([Promise.all([first.promise, second.promise]), done.then(() => [])]), 'independent read-only transactions')
    assert.equal(new Set(pids).size, 2)
    return pids
  } finally {
    release.resolve()
    await done
  }
}

async function createFixtures(db: PrismaClient) {
  const startTime = new Date(Date.now() + 86400000)
  const endTime = new Date(startTime.getTime() + 3600000)
  await db.$transaction(async tx => {
    await tx.user.createMany({ data: users.map((id, i) => ({ id, email: `${id}@example.invalid`, givePoints: i + 3 })) })
    await tx.skill.create({ data: { id: skillId, name: marker, slug: marker } })
    await tx.learningSpace.create({ data: { id: originalSpaceId, title: marker, primarySkillId: skillId, createdById: mentorId,
      creationOrigin: 'USER_INITIATED', objective: 'Existing Space objective', definitionOfDone: 'Existing Space DoD' } })
    await tx.learningSpaceMember.createMany({ data: users.map(userId => ({ learningSpaceId: originalSpaceId, userId })) })
    await tx.learningTopic.create({ data: { id: topicId, learningSpaceId: originalSpaceId, creatorId: mentorId, label: marker, normalizedLabel: marker } })
    await tx.learningNote.create({ data: { id: noteId, learningSpaceId: originalSpaceId, authorId: menteeId, topicId, content: marker } })
    await tx.booking.createMany({ data: bookingIds.map(id => ({
      id, mentorId, menteeId, startTime, endTime, note: marker, meetingUrl: originalMeeting,
      status: id === ids.historical ? 'CONFIRMED' : id === ids.cancelled ? 'CANCELLED' : 'PENDING',
      ...(id === ids.linked ? { learningSpaceId: originalSpaceId, topicId, learningMode: 'EXERCISE_REVIEW' as const,
        objective: 'Booking snapshot', definitionOfDone: 'Booking DoD snapshot', fulfillmentStatus: 'NOT_STARTED' as const } : {}),
    })) })
    await tx.learningActivity.create({ data: { id: owned('original-activity'), learningSpaceId: originalSpaceId,
      bookingId: ids.linked, actorId: menteeId, eventType: 'LEARNING_BOOKING_LINKED', entityType: 'Booking', entityId: ids.linked,
      eventKey: `learning-booking:${ids.linked}:linked:${originalSpaceId}`, metadata: {} } })
    await tx.transactionLog.createMany({ data: [
      { id: owned('escrow'), userId: menteeId, amount: -1, type: 'BOOKING_CREATED', bookingId: ids.ordinary, referenceId: owned('financial-ref') },
      { id: owned('unrelated-ledger'), userId: mentorId, amount: 3, type: 'INITIAL_BONUS' },
    ] })
  })
}

const ownedSpaces = { createdById: { in: users } }
const booking = (db: PrismaClient, id: string) => db.booking.findUniqueOrThrow({ where: { id } })
const spaceList = (db: PrismaClient) => db.learningSpace.findMany({ where: ownedSpaces, orderBy: { id: 'asc' } })

async function spaceRecords(db: PrismaClient, id: string) {
  return db.learningSpace.findUniqueOrThrow({ where: { id }, include: {
    members: { orderBy: { userId: 'asc' } }, topics: true, notes: true, tasks: true,
    resources: true, activities: { orderBy: { eventKey: 'asc' } },
  } })
}

async function ownedState(db: PrismaClient) {
  const [spaces, bookings, points, ledger, members, activities] = await Promise.all([
    spaceList(db),
    db.booking.findMany({ where: { id: { in: bookingIds } }, orderBy: { id: 'asc' } }),
    db.user.findMany({ where: { id: { in: users } }, select: { id: true, givePoints: true }, orderBy: { id: 'asc' } }),
    db.transactionLog.findMany({ where: { userId: { in: users } }, orderBy: { id: 'asc' } }),
    db.learningSpaceMember.findMany({ where: { userId: { in: users } }, orderBy: [{ learningSpaceId: 'asc' }, { userId: 'asc' }] }),
    db.learningActivity.findMany({ where: { OR: [{ actorId: { in: users } }, { bookingId: { in: bookingIds } }] }, orderBy: { eventKey: 'asc' } }),
  ])
  return { spaces, bookings, points, ledger, members, activities }
}

async function assertNewSpace(db: PrismaClient, id: string, spaceId: string, before: Awaited<ReturnType<typeof booking>>, oldCount: number) {
  assert.equal((await spaceList(db)).length, oldCount + 1, 'Expected exactly one additional Space')
  assert.deepEqual(await booking(db, id), { ...before, status: 'CONFIRMED', meetingUrl, learningSpaceId: spaceId })
  const space = await spaceRecords(db, spaceId)
  assert.deepEqual([space.createdById, space.state, space.version, space.primarySkillId, space.creationOrigin, space.objective, space.definitionOfDone],
    [mentorId, 'ACTIVE', 1, null, 'BOOKING_CONFIRMATION', null, null])
  assert.ok(space.title.trim())
  assert.deepEqual(space.members.map(member => [member.userId, member.status]), [...users].sort().map(userId => [userId, 'ACTIVE']))
  assert.deepEqual([space.topics, space.notes, space.tasks, space.resources], [[], [], [], []])
  assert.deepEqual(space.activities.map(({ bookingId, actorId, eventType, entityType, entityId, eventKey, metadata }) =>
    [bookingId, actorId, eventType, entityType, entityId, eventKey, metadata]), [
    [id, mentorId, 'LEARNING_BOOKING_LINKED', 'Booking', id, `learning-booking:${id}:linked:${spaceId}`, {}],
    [id, mentorId, 'LEARNING_SPACE_CREATED', 'LearningSpace', spaceId, `learning-space:${spaceId}:created`, {}],
  ])
  return { spaces: 1, memberships: space.members.length, activities: space.activities.length, mode: before.learningMode }
}

type Confirm = typeof import('../../../src/lib/learning-booking-confirmation').commitBookingConfirmation

async function verifyRollback(db: PrismaClient, failureClient: PrismaClient, confirm: Confirm) {
  const before = await ownedState(db)
  const original = await spaceRecords(db, originalSpaceId)
  const writes: string[] = []
  let creationKey: string | undefined
  let inject = true
  failureClient.$use(async (params, next) => {
    if (!inject) return next(params)
    assert.equal(params.runInTransaction, true)
    const data = params.args?.data
    if (params.model === 'LearningActivity' && data?.eventType === 'LEARNING_BOOKING_LINKED') {
      assert.equal(data.bookingId, ids.failure)
      assert.ok(creationKey)
      data.eventKey = creationKey
      writes.push('link activity attempted with duplicate key')
      return next(params)
    }
    const result = await next(params)
    writes.push(`${params.model}.${params.action}`)
    if (params.model === 'LearningActivity' && data?.eventType === 'LEARNING_SPACE_CREATED') creationKey = data.eventKey
    return result
  })
  try {
    await assert.rejects(confirm(failureClient, { bookingId: ids.failure, mentorId, meetingUrl }), error => {
      evidence('R08_DATABASE_DIAGNOSTIC', diagnostic(error))
      assert.ok(error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002', 'Expected PostgreSQL unique violation during link activity')
      assert.match(JSON.stringify(error.meta?.target), /eventKey/)
      return true
    })
  } finally { inject = false }
  assert.deepEqual(writes.filter(write => write !== 'Booking.findUniqueOrThrow'), [
    'Booking.updateMany', 'LearningSpace.create', 'LearningSpaceMember.create', 'LearningSpaceMember.create',
    'Booking.updateMany', 'LearningActivity.create', 'link activity attempted with duplicate key',
  ])
  assert.deepEqual(await ownedState(db), before)
  assert.deepEqual(await spaceRecords(db, originalSpaceId), original)
  evidence('R08', { writes, status: 'PENDING', priorUrlPreserved: true, link: null, spaceDelta: 0, memberDelta: 0, activityDelta: 0 })
}

async function verifyContention(db: PrismaClient, a: PrismaClient, b: PrismaClient, confirm: Confirm) {
  const before = await booking(db, ids.race)
  const oldCount = (await spaceList(db)).length
  const winnerReady = Promise.withResolvers<number>(), loserReady = Promise.withResolvers<number>()
  const release = Promise.withResolvers<void>()
  const input = { bookingId: ids.race, mentorId, meetingUrl }
  const winner = confirm({
    $transaction: (work, options) => a.$transaction(async tx => {
      const backend = await pid(tx)
      const result = await work(tx)
      assert.ok(result, 'First confirmation did not claim the Booking')
      winnerReady.resolve(backend)
      await release.promise
      return result
    }, { ...options, timeout: 25_000 }),
  }, input)
  let loser: ReturnType<Confirm> | undefined
  try {
    const blocker = await bounded(Promise.race([winnerReady.promise, winner.then(() => 0)]), 'first confirmation uncommitted')
    assert.ok(blocker)
    loser = confirm({
      $transaction: (work, options) => b.$transaction(async tx => {
        loserReady.resolve(await pid(tx))
        return work(tx)
      }, { ...options, timeout: 25_000 }),
    }, input)
    const waiter = await bounded(Promise.race([loserReady.promise, loser.then(() => 0)]), 'second confirmation started')
    assert.ok(waiter && waiter !== blocker)
    type LockWait = { blocked: boolean; wait: string | null; booking_update: boolean }
    let overlap: LockWait | undefined
    const deadline = Date.now() + 6_000
    do {
      [overlap] = await db.$queryRaw<LockWait[]>`
        SELECT ${blocker}::int = ANY(pg_blocking_pids(pid)) AS blocked, wait_event_type AS wait,
          query LIKE '%UPDATE%"Booking"%' AS booking_update FROM pg_stat_activity WHERE pid=${waiter}::int`
      if (overlap?.blocked) break
      await delay(40)
    } while (Date.now() < deadline)
    assert.deepEqual(overlap, { blocked: true, wait: 'Lock', booking_update: true })
    evidence('R09_LOCK_OVERLAP', { blocker, waiter, ...overlap })
    release.resolve()
    const [committed, lost] = await Promise.all([winner, loser])
    assert.ok(committed?.learningSpaceId)
    assert.equal(lost, null)
    evidence('R09', { winner: 'committed', loser: 'null', ...await assertNewSpace(db, ids.race, committed.learningSpaceId, before, oldCount) })
  } finally {
    release.resolve()
    await Promise.allSettled(loser ? [winner, loser] : [winner])
  }
}

async function cleanup(db: PrismaClient) {
  const spaceIds = (await spaceList(db)).map(space => space.id)
  const spaceScope = { learningSpaceId: { in: spaceIds } }
  const memberScope = { OR: [spaceScope, { userId: { in: users } }] }
  const activityScope = { OR: [spaceScope, { bookingId: { in: bookingIds } }, { actorId: { in: users } }] }
  const ledgerScope = { id: { in: [owned('escrow'), owned('unrelated-ledger')] } }
  const bookingScope = { id: { in: bookingIds } }
  const counts = await db.$transaction(async tx => {
    const activities = await tx.learningActivity.deleteMany({ where: activityScope })
    const notes = await tx.learningNote.deleteMany({ where: { id: noteId } })
    const ledger = await tx.transactionLog.deleteMany({ where: ledgerScope })
    const bookings = await tx.booking.deleteMany({ where: bookingScope })
    const topics = await tx.learningTopic.deleteMany({ where: { id: topicId } })
    const members = await tx.learningSpaceMember.deleteMany({ where: memberScope })
    const spaces = await tx.learningSpace.deleteMany({ where: ownedSpaces })
    const skills = await tx.skill.deleteMany({ where: { id: skillId } })
    const accounts = await tx.user.deleteMany({ where: { id: { in: users } } })
    return { activities, notes, ledger, bookings, topics, members, spaces, skills, accounts }
  })
  const residue = await db.$transaction([
    db.learningActivity.count({ where: activityScope }), db.learningNote.count({ where: spaceScope }),
    db.transactionLog.count({ where: { OR: [ledgerScope, { userId: { in: users } }, { bookingId: { in: bookingIds } }] } }),
    db.booking.count({ where: bookingScope }), db.learningTopic.count({ where: spaceScope }),
    db.learningSpaceMember.count({ where: memberScope }), db.learningSpace.count({ where: ownedSpaces }),
    db.skill.count({ where: { id: skillId } }), db.user.count({ where: { id: { in: users } } }),
    db.learningTask.count({ where: spaceScope }), db.learningResource.count({ where: spaceScope }),
  ])
  evidence('FIXTURE_CLEANUP', { deleted: Object.fromEntries(Object.entries(counts).map(([key, value]) => [key, value.count])), residue })
  assert.ok(residue.every(count => count === 0), 'Owned fixture residue remains')
}

async function main() {
  const target = localPreflight()
  const makeClient = () => new PrismaClient({ datasources: { db: { url: target } }, errorFormat: 'minimal' })
  const db = makeClient(), a = makeClient(), b = makeClient()
  try {
    phase = 'D — TEST connectivity and independent contexts'
    assert.deepEqual(await db.$queryRaw`SELECT 1 AS one`, [{ one: 1 }])
    const pids = await checkIndependentContexts(a, b)
    phase = 'E — live schema prerequisites'
    const baselineSchema = await checkCatalog(db)
    // These typed reads exercise the live columns used by the runner and production operation.
    await Promise.all([
      db.booking.findUnique({ where: { id: ids.ordinary } }), db.user.findUnique({ where: { id: mentorId } }),
      db.skill.findUnique({ where: { id: skillId } }), db.learningSpace.findUnique({ where: { id: originalSpaceId } }),
      db.learningSpaceMember.findUnique({ where: { learningSpaceId_userId: { learningSpaceId: originalSpaceId, userId: mentorId } } }),
      db.learningActivity.findUnique({ where: { id: owned('original-activity') } }), db.learningNote.findUnique({ where: { id: noteId } }),
      db.learningTopic.findUnique({ where: { id: topicId } }), db.transactionLog.findUnique({ where: { id: owned('escrow') } }),
      db.learningTask.findFirst({ where: { learningSpaceId: originalSpaceId } }), db.learningResource.findFirst({ where: { learningSpaceId: originalSpaceId } }),
    ])
    evidence('PREFLIGHT', { select1: true, readOnlyPids: pids, migration009: true, constraints: baselineSchema.constraints.map(row => row.name) })
    const { commitBookingConfirmation: confirm } = await import('../../../src/lib/learning-booking-confirmation')
    const run = (bookingId: string) => confirm(db, { bookingId, mentorId, meetingUrl })
    try {
      phase = 'F — fixture setup'
      await createFixtures(db)
      const initial = await ownedState(db)
      const original = await spaceRecords(db, originalSpaceId)
      const linked = await booking(db, ids.linked)

      phase = 'G/H — R01 ordinary confirmation'
      const ordinary = await booking(db, ids.ordinary)
      const result = await run(ids.ordinary)
      assert.ok(result?.learningSpaceId)
      assert.equal(ordinary.learningMode, null)
      evidence('R01', await assertNewSpace(db, ids.ordinary, result.learningSpaceId, ordinary, 1))

      phase = 'G/H — R02 no same-pair reuse'
      const separate = await booking(db, ids.separate)
      const second = await run(ids.separate)
      assert.ok(second?.learningSpaceId)
      assert.notEqual(second.learningSpaceId, originalSpaceId)
      assert.notEqual(second.learningSpaceId, result.learningSpaceId)
      await assertNewSpace(db, ids.separate, second.learningSpaceId, separate, 2)
      assert.deepEqual(await spaceRecords(db, originalSpaceId), original)
      assert.deepEqual(await booking(db, ids.linked), linked)
      assert.equal((await booking(db, ids.ordinary)).learningSpaceId, result.learningSpaceId)
      evidence('R02', { originalPreserved: true, existingBookingsPreserved: true, copiedContent: 0 })

      phase = 'G/H — R03 linked explicit Booking'
      assert.deepEqual(await run(ids.linked), { learningSpaceId: originalSpaceId })
      assert.deepEqual(await booking(db, ids.linked), { ...linked, status: 'CONFIRMED', meetingUrl })
      assert.equal((await spaceList(db)).length, 3)
      assert.deepEqual(await spaceRecords(db, originalSpaceId), original)
      evidence('R03', { spacePreserved: true, origin: original.creationOrigin, mode: linked.learningMode, snapshotsPreserved: true })

      for (const [label, id] of [['R04', ids.ordinary], ['R05', ids.historical], ['R06', ids.cancelled]]) {
        phase = `G/H — ${label} rejected transition`
        const before = await ownedState(db)
        assert.equal(await run(id), null)
        assert.deepEqual(await ownedState(db), before)
        evidence(label, { response: 'null', bookingUnchanged: true, spaceDelta: 0, memberDelta: 0, activityDelta: 0 })
      }

      phase = 'H — R07 Booking and financial preservation'
      const after = await ownedState(db)
      assert.deepEqual(after.points, initial.points)
      assert.deepEqual(after.ledger, initial.ledger)
      assert.deepEqual(await booking(db, ids.ordinary), { ...ordinary, status: 'CONFIRMED', meetingUrl, learningSpaceId: result.learningSpaceId })
      evidence('R07', { onlyApprovedBookingFieldsChanged: true, balances: after.points.length, ledgerRows: after.ledger.length })

      phase = 'G/H — R08 required write rollback'
      await verifyRollback(db, a, confirm)
      phase = 'G/H — R09 simultaneous confirmation'
      await verifyContention(db, a, b, confirm)
    } catch (error) {
      evidence('VERIFICATION_FAILURE', { phase, ...diagnostic(error) })
      throw error
    } finally {
      phase = 'I — owned-fixture cleanup'
      await cleanup(db)
      assert.deepEqual(await checkCatalog(db), baselineSchema)
      evidence('FINAL_SCHEMA', { migration009: true, catalogUnchanged: true })
    }
  } finally {
    await Promise.allSettled([db.$disconnect(), a.$disconnect(), b.$disconnect()])
  }
}

void main().catch(error => {
  evidence('RUN_FAILED', { phase, ...diagnostic(error) })
  process.exitCode = 1
})
