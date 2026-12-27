import { beforeEach, describe, expect, it } from 'vitest'
import { changeModuleState } from '../store/activation'
import { selectBusiness } from '../store/context'
import { loadDb, resetDb } from '../store/db'
import { saveCapacity } from '../store/hotel'
import { applyAttendanceOnlySelection, configureHarbor, LAILA_DEMO_CREDENTIAL, loadConfiguredHarborFixture, loadHarborShortFixture } from '../store/harborFixtures'
import { acceptOperationalInvite, createOperationalUser, operationalActor, recordWorkspaceAccess, sendOperationalInvite, signInOperational } from '../store/invitations'
import { firstAdminActor } from '../store/onboarding'
import { activateReadyWorkspace, evaluateReadiness, markWorkspaceReady } from '../store/readiness'
import { assignRole } from '../store/grants'
import { assignRooms, inspectRoom, submitCleaning, transitionRecord } from '../services/api'
import { getActor } from '../auth/actors'
import { todayWorkDate } from '../store/attendance'
import { loadHarborOperationsFixture } from '../store/housekeepingConfig'
import { KING_CHECKLIST_ITEMS } from '../store/housekeepingConfig'

function nadia() {
  const actor = firstAdminActor(loadDb(), 'admin-nadia')
  if (!actor) throw new Error('Nadia is not signed in')
  return actor
}

describe('Batch 18 readiness and user activation', () => {
  beforeEach(() => {
    localStorage.clear()
    sessionStorage.clear()
    resetDb('harbor')
    selectBusiness(nadia(), 'bus-2001')
  })

  it('fails only TWIN capacity, opens TWIN, and refuses invitation before activation', () => {
    const loaded = loadHarborShortFixture(nadia())
    expect(loaded.ok).toBe(true)
    if (!loaded.ok) return
    const evaluation = evaluateReadiness(nadia(), 'bus-2001')
    const failed = evaluation.checks.filter((row) => row.result === 'fail')
    expect(failed.map((row) => row.id)).toEqual(['capacity'])
    expect(failed[0]?.route).toContain(loaded.data.twinId)
    expect(failed[0]?.route).not.toContain('KING')
    expect(failed[0]?.sourceRecord?.ref).toBe('TWIN')
    const before = JSON.stringify(loadDb().collections.roomTypes)
    evaluateReadiness(nadia(), 'bus-2001')
    expect(JSON.stringify(loadDb().collections.roomTypes)).toBe(before)
    const employee = loadDb().collections.employees.find((row) => String(row.employeeNo) === 'EMP-221')
    const created = createOperationalUser(nadia(), { email: 'l.noor@harbor.example', displayName: 'Laila Noor', employeeId: employee!.id, businessId: 'bus-2001' })
    expect(created.ok).toBe(true)
    if (!created.ok) return
    const role = loadDb().collections.roles.find((row) => row.title === 'Reservation clerk')
    expect(sendOperationalInvite(nadia(), created.data.id, 'bus-2001', role!.id, 'SITE', ['site-hbr']).ok).toBe(false)
    expect(markWorkspaceReady(nadia(), 'bus-2001').ok).toBe(false)
    expect(saveCapacity(nadia(), { roomTypeId: loaded.data.twinId, maxAdults: 2, maxChildren: 0, maxOccupancy: 2, enforce: true }).ok).toBe(true)
    const passed = evaluateReadiness(nadia(), 'bus-2001')
    expect(passed.ready).toBe(true)
    expect(passed.checks.filter((row) => row.result === 'fail')).toHaveLength(0)
    expect(markWorkspaceReady(nadia(), 'bus-2001').ok).toBe(true)
    expect(loadDb().collections.workspaces.find((row) => row.businessId === 'bus-2001')?.state).toBe('READY')
    expect(loadDb().collections.auditEvents.some((row) => row.action === 'readiness.mark')).toBe(true)
  })

  it('refuses stale activation, then completes Laila access without creating a reservation', () => {
    expect(loadHarborShortFixture(nadia()).ok).toBe(true)
    const twin = loadDb().collections.roomTypes.find((row) => row.ref === 'TWIN' && row.businessId === 'bus-2001')
    expect(saveCapacity(nadia(), { roomTypeId: twin!.id, maxAdults: 2, maxChildren: 0, maxOccupancy: 2, enforce: true }).ok).toBe(true)
    const marked = markWorkspaceReady(nadia(), 'bus-2001')
    expect(marked.ok).toBe(true)
    if (!marked.ok) return
    expect(saveCapacity(nadia(), { roomTypeId: twin!.id, maxAdults: 2, maxChildren: 1, maxOccupancy: 3, enforce: true, expectedVersion: loadDb().collections.occupancyCapacities.find((row) => row.roomTypeId === twin!.id && !row.roomId)?.version }).ok).toBe(true)
    expect(activateReadyWorkspace(nadia(), 'bus-2001', marked.data.fingerprint).ok).toBe(false)
    expect(markWorkspaceReady(nadia(), 'bus-2001').ok).toBe(true)
    expect(activateReadyWorkspace(nadia(), 'bus-2001').ok).toBe(true)
    expect(loadDb().collections.workspaces.find((row) => row.businessId === 'bus-2001')?.state).toBe('ACTIVE')
    const reservationsBefore = loadDb().collections.auditEvents.filter((row) => String(row.action).includes('reservation')).length
    const employee = loadDb().collections.employees.find((row) => String(row.employeeNo) === 'EMP-221')
    const created = createOperationalUser(nadia(), { email: 'l.noor@harbor.example', displayName: 'Laila Noor', employeeId: 'EMP-221', businessId: 'bus-2001' })
    expect(created.ok).toBe(true)
    if (!created.ok) return
    expect(employee?.id).toBe(created.data.employeeId)
    const role = loadDb().collections.roles.find((row) => row.title === 'Reservation clerk')!
    expect(sendOperationalInvite(nadia(), created.data.id, 'bus-2001', role.id, 'SYSTEM', ['site-hbr']).ok).toBe(false)
    expect(sendOperationalInvite(nadia(), created.data.id, 'bus-2001', role.id, 'SITE', ['site-rvr']).ok).toBe(false)
    const invited = sendOperationalInvite(nadia(), created.data.id, 'bus-2001', role.id, 'SITE', ['site-hbr'])
    expect(invited.ok).toBe(true)
    if (!invited.ok) return
    expect(sendOperationalInvite(nadia(), created.data.id, 'bus-2001', role.id, 'SITE', ['site-hbr']).ok).toBe(false)
    expect(loadDb().collections.users.find((row) => row.id === created.data.id)?.grantEffective).toBe(false)
    expect(acceptOperationalInvite(String(invited.data.inviteToken), { displayName: 'Laila Noor', credential: LAILA_DEMO_CREDENTIAL, confirm: LAILA_DEMO_CREDENTIAL }).ok).toBe(true)
    expect(signInOperational('l.noor@harbor.example', LAILA_DEMO_CREDENTIAL).ok).toBe(true)
    const pending = operationalActor(created.data.id)
    expect(pending?.permissions.includes('reservations.manage')).toBe(false)
    const active = loadDb().collections.users.find((row) => row.id === created.data.id)!
    expect(assignRole(nadia(), created.data.id, role.id, 'bus-2001', active.version).ok).toBe(true)
    const granted = operationalActor(created.data.id)
    expect(granted?.permissions.includes('reservations.manage')).toBe(true)
    expect(granted?.title).toBe('Reservation clerk')
    expect(loadDb().collections.users.find((row) => row.id === created.data.id)?.workspaceAccessedAt).toBeFalsy()
    recordWorkspaceAccess(created.data.id)
    expect(loadDb().collections.users.find((row) => row.id === created.data.id)?.workspaceAccessedAt).toBeTruthy()
    expect(loadDb().collections.auditEvents.some((row) => row.action === 'workspace.access')).toBe(true)
    expect(loadDb().collections.auditEvents.filter((row) => String(row.action).includes('reservation')).length).toBe(reservationsBefore)
  })

  it('keeps River isolated, uses the attendance path when only Attendance is selected, and loads a populated fixture from the same transitions', async () => {
    configureHarbor({ twinCapacity: true })
    selectBusiness(nadia(), 'bus-river')
    const river = evaluateReadiness(nadia(), 'bus-river')
    expect(river.checks.some((row) => row.sourceRecord?.ref === 'TWIN' || row.evidence.includes('KING'))).toBe(false)
    expect(loadDb().collections.rooms.some((row) => row.businessId === 'bus-river')).toBe(false)
    expect(activateReadyWorkspace(nadia(), 'bus-river').ok).toBe(false)
    resetDb('harbor')
    selectBusiness(nadia(), 'bus-2001')
    expect(applyAttendanceOnlySelection(nadia()).ok).toBe(true)
    expect(changeModuleState(nadia(), 'MOD-031', 'ACTIVE', 'bus-2001').ok).toBe(true)
    const attendance = evaluateReadiness(nadia(), 'bus-2001')
    expect(attendance.checks.find((row) => row.id === 'property')?.applicable).toBe(false)
    expect(attendance.checks.find((row) => row.id === 'capacity')?.result).toBe('na')
    expect(attendance.checks.find((row) => row.id === 'attendance-module')?.applicable).toBe(true)
    resetDb('harbor')
    selectBusiness(nadia(), 'bus-2001')
    const populated = loadConfiguredHarborFixture(nadia())
    expect(populated.ok).toBe(true)
    expect(loadDb().collections.workspaces.find((row) => row.businessId === 'bus-2001')?.state).toBe('ACTIVE')
    expect(loadDb().collections.users.find((row) => String(row.email) === 'l.noor@harbor.example')?.grantEffective).toBe(true)
    expect(loadDb().collections.rooms.some((row) => row.businessId === 'bus-river')).toBe(false)
    expect(loadHarborOperationsFixture(nadia()).ok).toBe(true)
    const supervisor = getActor('housekeeping_supervisor')
    const assigned = await assignRooms(supervisor, { serviceDate: todayWorkDate(), roomIds: ['room-hbr-204'], serviceType: 'CHECKOUT_CLEAN', employeeId: 'emp-06', priority: 'HIGH' })
    expect(assigned.ok).toBe(true)
    if (!assigned.ok) return
    const staff = getActor('housekeeping_staff')
    const accepted = await transitionRecord(staff, 'housekeepingAssignments', assigned.data[0].id, 'accept', { expectedVersion: assigned.data[0].version })
    if (!accepted.ok) throw new Error(accepted.error.message)
    const started = await transitionRecord(staff, 'housekeepingAssignments', assigned.data[0].id, 'start', { expectedVersion: accepted.data.version })
    if (!started.ok) throw new Error(started.error.message)
    const answers = Object.fromEntries(KING_CHECKLIST_ITEMS.map((item) => [item.id, true]))
    const submitted = await submitCleaning(staff, assigned.data[0].id, { checklistResponses: answers, notes: 'Departure clean finished' }, started.data.version, 'batch18-clean')
    expect(submitted.ok).toBe(true)
    if (!submitted.ok) return
    const passed = await inspectRoom(supervisor, assigned.data[0].id, { result: 'PASS', notes: 'Ready', expectedVersion: loadDb().collections.housekeepingAssignments.find((row) => row.id === assigned.data[0].id)!.version })
    expect(passed.ok).toBe(true)
  })
})
