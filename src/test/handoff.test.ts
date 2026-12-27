import { beforeEach, describe, expect, it } from 'vitest'
import { getActor } from '../auth/actors'
import { routeAccess } from '../auth/access'
import { resetDb, loadDb } from '../store/db'
import { transitionRecord } from '../store/api'
import { inspectRoom, submitCleaning } from '../store/operations'

describe('room inspection handoff', () => {
  beforeEach(() => {
    localStorage.clear()
    resetDb()
  })

  it('returns HK-901 to staff, resubmits it, and opens one matching facility request', () => {
    const supervisor = getActor('housekeeping_supervisor')
    const staff = getActor('housekeeping_staff')
    const facility = getActor('facility_supervisor')
    const before = loadDb().collections.housekeepingAssignments
    const pendingBefore = before.filter((row) => row.status === 'PENDING_INSPECTION').length
    const reworkBefore = before.filter((row) => row.status === 'REWORK').length
    const assignment = before.find((row) => row.id === 'hk-901')
    expect(assignment?.status).toBe('PENDING_INSPECTION')

    const reworked = inspectRoom(supervisor, 'hk-901', {
      result: 'REWORK',
      notes: 'Bathroom mirror still has streaks.',
      expectedVersion: assignment!.version,
    })
    expect(reworked.ok).toBe(true)
    if (!reworked.ok) return
    const afterRework = loadDb().collections.housekeepingAssignments
    expect(afterRework.filter((row) => row.status === 'PENDING_INSPECTION').length).toBe(pendingBefore - 1)
    expect(afterRework.filter((row) => row.status === 'REWORK').length).toBe(reworkBefore + 1)
    expect(afterRework.find((row) => row.id === 'hk-901')?.assigneeEmployeeId).toBe('emp-06')
    expect(afterRework.filter((row) => row.id !== 'hk-901' && row.status !== before.find((item) => item.id === row.id)?.status)).toEqual([])

    const started = transitionRecord(staff, 'housekeepingAssignments', 'hk-901', 'start', { expectedVersion: reworked.data.version })
    expect(started.ok).toBe(true)
    if (!started.ok) return
    const checklist = Object.fromEntries(((started.data.checklist as Array<{ id: string }>) ?? []).map((item) => [item.id, true]))
    const resubmitted = submitCleaning(staff, 'hk-901', {
      checklistResponses: checklist,
      issueFound: true,
      issueCategory: 'Plumbing',
      issueDescription: 'The shower drain is slow.',
      notes: 'Recleaned after rework.',
    }, started.data.version)
    expect(resubmitted.ok).toBe(true)
    if (!resubmitted.ok) return
    expect(resubmitted.data.status).toBe('PENDING_INSPECTION')
    const requestId = String(resubmitted.data.serviceRequestId)
    const requests = loadDb().collections.serviceRequests.filter((row) => row.assignmentId === 'hk-901')
    expect(requests).toHaveLength(1)
    expect(requests[0]?.id).toBe(requestId)
    expect(routeAccess(facility, `/fac/triage/${requestId}`)).toBe('ok')
    expect(routeAccess(staff, `/fac/triage/${requestId}`)).toBe('forbidden')
    expect(routeAccess(supervisor, `/fac/triage/${requestId}`)).toBe('forbidden')

    const again = submitCleaning(staff, 'hk-901', {
      checklistResponses: checklist,
      issueFound: true,
      issueCategory: 'Plumbing',
      issueDescription: 'The shower drain is slow.',
      notes: 'Repeat submit',
    }, resubmitted.data.version)
    expect(again.ok).toBe(false)
    expect(loadDb().collections.serviceRequests.filter((row) => row.assignmentId === 'hk-901')).toHaveLength(1)
  })
})
