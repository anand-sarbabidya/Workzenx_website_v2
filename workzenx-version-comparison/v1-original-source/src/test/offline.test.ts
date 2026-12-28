import { beforeEach, describe, expect, it } from 'vitest'
import { getActor } from '../auth/actors'
import { executeClock, readOfflineQueue, runWorkAction, setOfflineMode, submitCleaning, syncOfflineQueue } from '../services/api'
import { loadDb, resetDb, saveDb } from '../store/db'
import { transitionRecord } from '../services/api'

describe('offline queue', () => {
  beforeEach(() => {
    localStorage.clear()
    sessionStorage.clear()
    resetDb()
    setOfflineMode(false)
  })

  it('queues a clock action and replays it once', async () => {
    const employee = getActor('employee')
    const beforeEvents = loadDb().collections.attendanceEvents.length
    const beforeAudit = loadDb().collections.auditEvents.length
    setOfflineMode(true)
    const queued = await executeClock(employee, 'CLOCK_IN', { siteId: 'site-mgd', idempotencyKey: 'clock-offline-1' })
    expect(queued.ok).toBe(true)
    expect(readOfflineQueue()).toHaveLength(1)
    expect(readOfflineQueue()[0]?.idempotencyKey).toBe('clock-offline-1')
    expect(loadDb().collections.attendanceEvents.length).toBe(beforeEvents)

    setOfflineMode(false)
    const first = syncOfflineQueue()
    expect(first.synced).toBe(1)
    expect(readOfflineQueue()).toHaveLength(0)
    const afterEvents = loadDb().collections.attendanceEvents.length
    const afterAudit = loadDb().collections.auditEvents.length
    expect(afterEvents).toBe(beforeEvents + 1)
    expect(afterAudit).toBeGreaterThan(beforeAudit)

    const replay = await executeClock(employee, 'CLOCK_IN', { siteId: 'site-mgd', idempotencyKey: 'clock-offline-1' })
    expect(replay.ok).toBe(true)
    expect(loadDb().collections.attendanceEvents.length).toBe(afterEvents)
    expect(loadDb().collections.auditEvents.length).toBe(afterAudit)
  })

  it('keeps a cleaning submit queued until sync and does not duplicate the service request', async () => {
    const staff = getActor('housekeeping_staff')
    const assignment = loadDb().collections.housekeepingAssignments.find((row) => row.id === 'hk-803')
    expect(assignment?.status).toBe('IN_PROGRESS')
    const checklist = Object.fromEntries(((assignment?.checklist as Array<{ id: string }>) ?? []).map((item) => [item.id, true]))
    setOfflineMode(true)
    const incomplete = await submitCleaning(staff, 'hk-803', { checklistResponses: { c1: true }, notes: 'Missing items' }, assignment!.version, 'clean-incomplete')
    expect(incomplete.ok).toBe(false)
    expect(readOfflineQueue()).toHaveLength(0)
    const queued = await submitCleaning(staff, 'hk-803', {
      checklistResponses: checklist,
      issueFound: true,
      issueCategory: 'Plumbing',
      issueDescription: 'The sink is blocked.',
      notes: 'Queued from the floor.',
    }, assignment!.version, 'clean-offline-1')
    expect(queued.ok).toBe(true)
    expect(loadDb().collections.housekeepingAssignments.find((row) => row.id === 'hk-803')?.status).toBe('IN_PROGRESS')
    expect(readOfflineQueue()[0]?.status).toBe('PENDING')

    setOfflineMode(false)
    expect(syncOfflineQueue().synced).toBe(1)
    const submitted = loadDb().collections.housekeepingAssignments.find((row) => row.id === 'hk-803')
    expect(submitted?.status).toBe('PENDING_INSPECTION')
    const requests = loadDb().collections.serviceRequests.filter((row) => row.assignmentId === 'hk-803').length
    const replay = await submitCleaning(staff, 'hk-803', {
      checklistResponses: checklist,
      issueFound: true,
      issueCategory: 'Plumbing',
      issueDescription: 'The sink is blocked.',
      notes: 'Queued from the floor.',
    }, assignment!.version, 'clean-offline-1')
    expect(replay.ok).toBe(true)
    expect(loadDb().collections.serviceRequests.filter((row) => row.assignmentId === 'hk-803')).toHaveLength(requests)
  })

  it('keeps a queued action when the record version changed before sync', async () => {
    const staff = getActor('housekeeping_staff')
    const assignment = loadDb().collections.housekeepingAssignments.find((row) => row.id === 'hk-801')
    expect(assignment?.status).toBe('ASSIGNED')
    const accepted = await transitionRecord(staff, 'housekeepingAssignments', 'hk-801', 'accept', { expectedVersion: assignment!.version })
    expect(accepted.ok).toBe(true)
    if (!accepted.ok) return
    const started = await transitionRecord(staff, 'housekeepingAssignments', 'hk-801', 'start', { expectedVersion: accepted.data.version })
    expect(started.ok).toBe(true)
    if (!started.ok) return
    setOfflineMode(true)
    const checklist = Object.fromEntries(((loadDb().collections.housekeepingAssignments.find((row) => row.id === 'hk-801')?.checklist as Array<{ id: string }> | undefined) ?? []).map((item) => [item.id, true]))
    const queued = await submitCleaning(staff, 'hk-801', { checklistResponses: checklist, notes: 'Queued' }, started.data.version, 'clean-conflict-1')
    expect(queued.ok).toBe(true)
    setOfflineMode(false)
    const db = loadDb()
    const current = db.collections.housekeepingAssignments.find((row) => row.id === 'hk-801')
    if (current) {
      current.version += 1
      saveDb(db)
    }
    const result = syncOfflineQueue()
    expect(result.conflicts).toBe(1)
    expect(readOfflineQueue()[0]?.status).toBe('CONFLICT')
    expect(loadDb().collections.housekeepingAssignments.find((row) => row.id === 'hk-801')?.status).toBe('IN_PROGRESS')
  })

  it('queues a work-order hold and replays it once', async () => {
    const technician = getActor('facility_technician')
    const workOrder = loadDb().collections.workOrders.find((row) => row.id === 'wo-2')
    expect(workOrder?.status).toBe('IN_PROGRESS')
    const beforeAudit = loadDb().collections.auditEvents.length
    setOfflineMode(true)
    const queued = await runWorkAction(technician, 'wo-2', 'hold', { holdReason: 'Waiting on a replacement valve.' }, workOrder!.version, 'work-offline-1')
    expect(queued.ok).toBe(true)
    expect(readOfflineQueue()[0]?.idempotencyKey).toBe('work-offline-1')
    expect(loadDb().collections.workOrders.find((row) => row.id === 'wo-2')?.status).toBe('IN_PROGRESS')

    setOfflineMode(false)
    expect(syncOfflineQueue().synced).toBe(1)
    expect(loadDb().collections.workOrders.find((row) => row.id === 'wo-2')?.status).toBe('ON_HOLD')
    const afterAudit = loadDb().collections.auditEvents.length
    expect(afterAudit).toBeGreaterThan(beforeAudit)
    expect(syncOfflineQueue().synced).toBe(0)
    const replay = await runWorkAction(technician, 'wo-2', 'hold', { holdReason: 'Waiting on a replacement valve.' }, workOrder!.version, 'work-offline-1')
    expect(replay.ok).toBe(true)
    expect(loadDb().collections.workOrders.find((row) => row.id === 'wo-2')?.status).toBe('ON_HOLD')
    expect(loadDb().collections.auditEvents.length).toBe(afterAudit)
  })
})
