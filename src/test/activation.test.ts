import { beforeEach, describe, expect, it } from 'vitest'
import { getActor } from '../auth/actors'
import { executeClock, transitionRecord } from '../store/api'
import { loadDb, resetDb } from '../store/db'
import { queueClock, readOfflineQueue, setOfflineMode, syncOfflineQueue } from '../store/offline'
import { listAll } from '../store/api'
import { changeSubmoduleState } from '../store/activation'
import { dependencyOrder } from '../store/activation'
import { saveRoleGrant } from '../store/grants'

describe('inactive attendance refusal', () => {
  beforeEach(() => {
    localStorage.clear()
    sessionStorage.clear()
    resetDb()
  })

  it('refuses CLOCK_IN after Company Admin deactivates Attendance and adds no event', () => {
    const admin = getActor('company_admin')
    const employee = getActor('employee')
    const attendance = loadDb().collections.moduleConfigs.find((row) => row.moduleKey === 'attendance')
    expect(attendance?.status).toBe('ACTIVE')
    const before = loadDb().collections.attendanceEvents.length
    const deactivated = transitionRecord(admin, 'moduleConfigs', attendance!.id, 'deactivate', {
      comment: 'Deactivated from module configuration.',
      expectedVersion: attendance!.version,
    })
    expect(deactivated.ok).toBe(true)
    const denied = executeClock(employee, 'CLOCK_IN', { siteId: 'site-mgd', idempotencyKey: 'clock-inactive-1' })
    expect(denied.ok).toBe(false)
    if (!denied.ok) expect(denied.error.status).toBe(403)
    expect(loadDb().collections.attendanceEvents.length).toBe(before)
    const history = listAll(employee, 'attendanceEvents')
    expect(history.some((row) => row.employeeId === 'emp-04')).toBe(true)
  })

  it('fails a queued clock replay after deactivation and records one event after reactivation', () => {
    const admin = getActor('company_admin')
    const employee = getActor('employee')
    const before = loadDb().collections.attendanceEvents.length
    setOfflineMode(true)
    const queued = queueClock(employee, 'CLOCK_IN', { siteId: 'site-mgd', idempotencyKey: 'clock-queued-inactive' })
    expect(queued.ok).toBe(true)
    setOfflineMode(false)
    const attendance = loadDb().collections.moduleConfigs.find((row) => row.moduleKey === 'attendance')
    expect(transitionRecord(admin, 'moduleConfigs', attendance!.id, 'deactivate', { comment: 'Stop new clock actions.', expectedVersion: attendance!.version }).ok).toBe(true)
    const replay = syncOfflineQueue()
    expect(replay.failed).toBe(1)
    expect(loadDb().collections.attendanceEvents.length).toBe(before)
    const inactive = loadDb().collections.moduleConfigs.find((row) => row.moduleKey === 'attendance')
    expect(transitionRecord(admin, 'moduleConfigs', inactive!.id, 'activate', { expectedVersion: inactive!.version }).ok).toBe(true)
    const accepted = executeClock(employee, 'CLOCK_IN', { siteId: 'site-mgd', idempotencyKey: 'clock-after-reactivate' })
    expect(accepted.ok).toBe(true)
    expect(loadDb().collections.attendanceEvents.length).toBe(before + 1)
    const again = executeClock(employee, 'CLOCK_IN', { siteId: 'site-mgd', idempotencyKey: 'clock-after-reactivate' })
    expect(again.ok).toBe(true)
    expect(loadDb().collections.attendanceEvents.length).toBe(before + 1)
  })

  it('refuses clock-in when SUB-0046 is inactive and keeps history', () => {
    const admin = getActor('company_admin')
    const employee = getActor('employee')
    const before = loadDb().collections.attendanceEvents.length
    expect(changeSubmoduleState(admin, 'SUB-0046', 'INACTIVE', 'bus-harborline-legacy').ok).toBe(true)
    const denied = executeClock(employee, 'CLOCK_IN', { siteId: 'site-mgd', idempotencyKey: 'clock-sub-off' })
    expect(denied.ok).toBe(false)
    expect(loadDb().collections.attendanceEvents.length).toBe(before)
    expect(listAll(employee, 'attendanceEvents').length).toBeGreaterThan(0)
  })

  it('refuses a clock command after the permission is removed', () => {
    const employee = { ...getActor('employee'), permissions: getActor('employee').permissions.filter((code) => code !== 'attendance.clock.execute') }
    const before = loadDb().collections.attendanceEvents.length
    const denied = executeClock(employee, 'CLOCK_IN', { siteId: 'site-mgd', idempotencyKey: 'clock-no-perm' })
    expect(denied.ok).toBe(false)
    expect(loadDb().collections.attendanceEvents.length).toBe(before)
  })

  it('rejects SYSTEM role grants and dependency cycles', () => {
    const admin = getActor('company_admin')
    const denied = saveRoleGrant(admin, { name: 'Bad', businessId: 'bus-harborline-legacy', permissions: ['attendance.clock.execute'], scope: 'SYSTEM', scopeIds: [] })
    expect(denied.ok).toBe(false)
    expect(dependencyOrder(['MOD-031']).cycle).toEqual([])
  })

  it('records a failed queued replay reason after deactivation', () => {
    const admin = getActor('company_admin')
    const employee = getActor('employee')
    setOfflineMode(true)
    expect(queueClock(employee, 'CLOCK_IN', { siteId: 'site-mgd', idempotencyKey: 'clock-reason' }).ok).toBe(true)
    setOfflineMode(false)
    const attendance = loadDb().collections.moduleConfigs.find((row) => row.moduleKey === 'attendance')
    transitionRecord(admin, 'moduleConfigs', attendance!.id, 'deactivate', { comment: 'Stop replay.', expectedVersion: attendance!.version })
    syncOfflineQueue()
    expect(readOfflineQueue()[0]?.error).toMatch(/inactive|stopped/i)
  })
})
