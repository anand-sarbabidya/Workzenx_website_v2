import { beforeEach, describe, expect, it } from 'vitest'
import { getActor } from '../auth/actors'
import { todayWorkDate } from '../store/attendance'
import { changeModuleState } from '../store/activation'
import { selectBusiness } from '../store/context'
import { loadDb, resetDb } from '../store/db'
import { saveRoleGrant } from '../store/grants'
import {
  activateProperty,
  assignConfigurationRole,
  saveAccommodation,
  saveCapacity,
  savePerson,
  saveProperty,
  saveRoom,
  saveRoomType,
} from '../store/hotel'
import {
  applyRestriction,
  clearRestriction,
  extendConfigurationGrant,
  hotelReadiness,
  KING_CHECKLIST_ITEMS,
  loadHarborOperationsFixture,
  previewRoleAccess,
  saveChargeType,
  saveEligibility,
  saveHotelChecklist,
  saveHousekeepingStatus,
  seedHousekeepingDemo,
} from '../store/housekeepingConfig'
import { saveLocation } from '../store/organization'
import { firstAdminActor } from '../store/onboarding'
import { assignRooms, inspectRoom, submitCleaning, transitionRecord, verifyWorkOrder } from '../services/api'
import { savePropertyPolicy } from '../store/commercial'

function nadia() {
  const actor = firstAdminActor(loadDb(), 'admin-nadia')
  if (!actor) throw new Error('Nadia is not signed in')
  return actor
}

function activate(moduleId: string) {
  const result = changeModuleState(nadia(), moduleId, 'ACTIVE', 'bus-2001')
  if (!result.ok) throw new Error(result.error.message)
}

function prepareHarbor() {
  activate('MOD-001')
  const role = saveRoleGrant(nadia(), { name: 'Hotel configuration administrator', businessId: 'bus-2001', permissions: ['property.configure'], scope: 'SITE', scopeIds: ['site-hbr'] })
  if (!role.ok) throw new Error(role.error.message)
  assignConfigurationRole(nadia(), role.data.id, 'bus-2001')
  const draft = saveProperty(nadia(), { name: 'Harbor Court', siteId: 'site-hbr', timezone: 'Asia/Dhaka' })
  if (!draft.ok) throw new Error(draft.error.message)
  activateProperty(nadia(), draft.data.id)
  const building = saveLocation(nadia(), { title: 'Building A', locationType: 'Building', siteId: 'site-hbr', isActive: true })
  if (!building.ok) throw new Error('building')
  const floor2 = saveLocation(nadia(), { title: 'Floor 2', locationType: 'Floor', parentId: building.data.id, siteId: 'site-hbr', isActive: true })
  if (!floor2.ok) throw new Error('floor')
  saveAccommodation(nadia(), { code: 'ACC-KING', name: 'King', active: true })
  const kingAcc = loadDb().collections.accommodationTypes.find((row) => row.ref === 'ACC-KING')
  activate('MOD-002')
  const extended = saveRoleGrant(nadia(), { id: role.data.id, name: 'Hotel configuration administrator', businessId: 'bus-2001', permissions: ['property.configure', 'rooms.configure'], scope: 'SITE', scopeIds: ['site-hbr'], expectedVersion: loadDb().collections.roles.find((row) => row.id === role.data.id)?.version })
  if (!extended.ok) throw new Error(extended.error.message)
  assignConfigurationRole(nadia(), role.data.id, 'bus-2001')
  const king = saveRoomType(nadia(), { code: 'KING', name: 'King', category: 'Deluxe', accommodationTypeId: kingAcc!.id })
  if (!king.ok) throw new Error('king')
  saveCapacity(nadia(), { roomTypeId: king.data.id, maxAdults: 2, maxChildren: 1, maxOccupancy: 3, enforce: true })
  for (const number of ['204', '210']) {
    const saved = saveRoom(nadia(), { number, roomTypeId: king.data.id, floorId: floor2.data.id, active: true })
    if (!saved.ok) throw new Error(saved.error.message)
  }
  savePerson(nadia(), { identifier: 'EMP-220', displayName: 'Rafiul Hasan', propertyId: 'prp-hbr', department: 'Housekeeping', active: true })
  savePerson(nadia(), { identifier: 'EMP-222', displayName: 'Farzana Rahman', propertyId: 'prp-hbr', department: 'Housekeeping', active: true })
  return { roleId: role.data.id, kingId: king.data.id }
}

describe('Batch 17 housekeeping configuration and operations', () => {
  beforeEach(() => {
    localStorage.clear()
    sessionStorage.clear()
    resetDb('harbor')
    selectBusiness(nadia(), 'bus-2001')
  })

  it('refuses housekeeping and folio grants before the modules are active, then saves configuration without creating a job', () => {
    const setup = prepareHarbor()
    expect(extendConfigurationGrant(nadia(), 'housekeeping.configure').ok).toBe(false)
    expect(saveRoleGrant(nadia(), { id: setup.roleId, name: 'Hotel configuration administrator', businessId: 'bus-2001', permissions: ['property.configure', 'rooms.configure', 'housekeeping.configure'], scope: 'SITE', scopeIds: ['site-hbr'], expectedVersion: loadDb().collections.roles.find((row) => row.id === setup.roleId)?.version }).ok).toBe(false)
    activate('MOD-006')
    expect(extendConfigurationGrant(nadia(), 'housekeeping.configure').ok).toBe(true)
    expect(nadia().permissions).toContain('housekeeping.configure')
    expect(nadia().permissions).not.toContain('folio.configure')
    const jobs = loadDb().collections.housekeepingAssignments.length
    const roomBefore = loadDb().collections.rooms.find((row) => row.id === 'room-hbr-204')
    expect(seedHousekeepingDemo(nadia()).ok).toBe(true)
    expect(saveHousekeepingStatus(nadia(), { id: loadDb().collections.housekeepingStatuses.find((row) => row.ref === 'VD')?.id, code: 'VD', label: 'Vacant and dirty', meaning: 'Vacant dirty', active: true, expectedVersion: loadDb().collections.housekeepingStatuses.find((row) => row.ref === 'VD')?.version }).ok).toBe(true)
    const roomAfter = loadDb().collections.rooms.find((row) => row.id === 'room-hbr-204')
    expect(roomAfter?.status).toBe(roomBefore?.status)
    expect(roomAfter?.housekeepingCondition).toBe(roomBefore?.housekeepingCondition)
    expect(loadDb().collections.housekeepingAssignments.length).toBe(jobs)
    expect(loadDb().collections.housekeepingStatuses.filter((row) => row.businessId === 'bus-2001').map((row) => row.ref).sort()).toEqual(['OC', 'OD', 'OOO', 'OOS', 'VC', 'VD'])
    expect(saveHotelChecklist(nadia(), { name: 'KING departure clean', roomTypeId: setup.kingId, items: KING_CHECKLIST_ITEMS }).ok).toBe(true)
    expect(saveHotelChecklist(nadia(), { name: 'Broken', roomTypeId: setup.kingId, items: [{ id: 'a', label: '', required: true, order: 1, photoRequired: false }] }).ok).toBe(false)
    expect(saveHotelChecklist(nadia(), { name: 'Duplicate order', roomTypeId: setup.kingId, items: [
      { id: 'a', label: 'One', required: true, order: 1, photoRequired: false },
      { id: 'b', label: 'Two', required: true, order: 1, photoRequired: false },
    ] }).ok).toBe(false)
    expect(saveEligibility(nadia(), { employeeId: 'emp-emp-220', eligible: true }).ok).toBe(true)
    expect(saveEligibility(nadia(), { employeeId: 'emp-emp-222', eligible: true }).ok).toBe(true)
    expect(saveEligibility(nadia(), { employeeId: 'emp-290', eligible: true }).ok).toBe(false)
    const visible = loadDb().collections.employees.filter((row) => row.businessId === 'bus-2001')
    expect(visible.some((row) => row.ref === 'EMP-290' || row.title === 'Sabrina Quay')).toBe(false)
  })

  it('keeps a local hold after inspection and work-order verification, and refuses assignment while Configuring until the labeled fixture', async () => {
    const setup = prepareHarbor()
    activate('MOD-006')
    extendConfigurationGrant(nadia(), 'housekeeping.configure')
    seedHousekeepingDemo(nadia())
    saveHotelChecklist(nadia(), { name: 'KING departure clean', roomTypeId: setup.kingId, items: KING_CHECKLIST_ITEMS })
    saveEligibility(nadia(), { employeeId: 'emp-emp-220', eligible: true })
    saveEligibility(nadia(), { employeeId: 'emp-emp-222', eligible: true })
    const hold = applyRestriction(nadia(), { roomId: 'room-hbr-210', reason: 'Air conditioning not cooling' })
    expect(hold.ok).toBe(true)
    if (!hold.ok) return
    expect(hold.data.workOrderId).toBeNull()
    const supervisor = getActor('housekeeping_supervisor')
    const blockedConfiguring = await assignRooms(supervisor, { serviceDate: todayWorkDate(), roomIds: ['room-hbr-204'], serviceType: 'CHECKOUT_CLEAN', employeeId: 'emp-emp-220', priority: 'HIGH' })
    expect(blockedConfiguring.ok).toBe(false)
    expect(loadHarborOperationsFixture(nadia()).ok).toBe(true)
    expect(loadDb().collections.workspaces.find((row) => row.businessId === 'bus-2001')?.state ?? '').toBe('CONFIGURING')
    const held = await assignRooms(supervisor, { serviceDate: todayWorkDate(), roomIds: ['room-hbr-210'], serviceType: 'CHECKOUT_CLEAN', employeeId: 'emp-06', priority: 'HIGH' })
    expect(held.ok).toBe(false)
    const assigned = await assignRooms(supervisor, { serviceDate: todayWorkDate(), roomIds: ['room-hbr-204'], serviceType: 'CHECKOUT_CLEAN', employeeId: 'emp-06', priority: 'HIGH' })
    if (!assigned.ok) throw new Error(assigned.error.message)
    expect(assigned.ok).toBe(true)
    if (!assigned.ok) return
    const frozen = assigned.data[0].checklistVersion
    const checklistId = String(assigned.data[0].checklistTemplateId)
    const edited = saveHotelChecklist(nadia(), { id: checklistId, name: 'KING departure clean', roomTypeId: setup.kingId, items: KING_CHECKLIST_ITEMS.map((item) => item.id === 'king-1' ? { ...item, label: 'Strip bed carefully' } : item), expectedVersion: loadDb().collections.checklistTemplates.find((row) => row.id === checklistId)?.version })
    expect(edited.ok).toBe(true)
    expect(loadDb().collections.housekeepingAssignments.find((row) => row.id === assigned.data[0].id)?.checklistVersion).toBe(frozen)
    const frozenItems = loadDb().collections.housekeepingAssignments.find((row) => row.id === assigned.data[0].id)?.checklist as Array<{ label: string }> | undefined
    expect(frozenItems?.[0]?.label).toBe('Strip bed')

    const staff = getActor('housekeeping_staff')
    const accepted = await transitionRecord(staff, 'housekeepingAssignments', assigned.data[0].id, 'accept', { expectedVersion: assigned.data[0].version })
    if (!accepted.ok) throw new Error(accepted.error.message)
    expect(accepted.ok).toBe(true)
    if (!accepted.ok) return
    const started = await transitionRecord(staff, 'housekeepingAssignments', assigned.data[0].id, 'start', { expectedVersion: accepted.data.version })
    expect(started.ok).toBe(true)
    if (!started.ok) return
    const incomplete = await submitCleaning(staff, assigned.data[0].id, { checklistResponses: { 'king-1': true }, notes: 'Missing required items' }, started.data.version, 'clean-incomplete')
    expect(incomplete.ok).toBe(false)
    const answers = Object.fromEntries(KING_CHECKLIST_ITEMS.map((item) => [item.id, true]))
    const submitVersion = loadDb().collections.housekeepingAssignments.find((row) => row.id === assigned.data[0].id)!.version
    const submitted = await submitCleaning(staff, assigned.data[0].id, { checklistResponses: answers, issueFound: true, issueCategory: 'HVAC', issueDescription: 'Air conditioning not cooling', notes: 'Departure clean finished' }, submitVersion, 'clean-once')
    if (!submitted.ok) throw new Error(submitted.error.message)
    expect(submitted.ok).toBe(true)
    if (!submitted.ok) return
    const requestId = submitted.data.serviceRequestId
    const replay = await submitCleaning(staff, assigned.data[0].id, { checklistResponses: answers, issueFound: true, issueCategory: 'HVAC', issueDescription: 'Air conditioning not cooling', notes: 'Departure clean finished' }, submitVersion, 'clean-once')
    expect(replay.ok).toBe(true)
    expect(loadDb().collections.serviceRequests.filter((row) => row.assignmentId === assigned.data[0].id)).toHaveLength(1)
    expect(loadDb().collections.housekeepingAssignments.find((row) => row.id === assigned.data[0].id)?.serviceRequestId).toBe(requestId)

    const reworked = await inspectRoom(supervisor, assigned.data[0].id, { result: 'REWORK', notes: 'Bathroom missed.', expectedVersion: loadDb().collections.housekeepingAssignments.find((row) => row.id === assigned.data[0].id)!.version })
    if (!reworked.ok) throw new Error(reworked.error.message)
    expect(reworked.ok).toBe(true)
    if (!reworked.ok) return
    const restarted = await transitionRecord(staff, 'housekeepingAssignments', assigned.data[0].id, 'start', { expectedVersion: reworked.data.version })
    expect(restarted.ok).toBe(true)
    if (!restarted.ok) return
    const resubmitted = await submitCleaning(staff, assigned.data[0].id, { checklistResponses: answers, issueFound: true, issueCategory: 'HVAC', issueDescription: 'Air conditioning not cooling', notes: 'Corrected' }, restarted.data.version, 'clean-again')
    expect(resubmitted.ok).toBe(true)
    expect(loadDb().collections.serviceRequests.filter((row) => row.assignmentId === assigned.data[0].id)).toHaveLength(1)
    const roomHold = applyRestriction(nadia(), { roomId: 'room-hbr-204', reason: 'Air conditioning not cooling' })
    expect(roomHold.ok).toBe(true)
    const passed = await inspectRoom(supervisor, assigned.data[0].id, { result: 'PASS', notes: 'Inspection passed while the hold remains.', expectedVersion: loadDb().collections.housekeepingAssignments.find((row) => row.id === assigned.data[0].id)!.version })
    expect(passed.ok).toBe(true)
    expect(loadDb().collections.rooms.find((row) => row.id === 'room-hbr-204')?.status).not.toBe('READY')
    expect(loadDb().collections.roomRestrictions.find((row) => row.roomId === 'room-hbr-204' && row.status === 'ACTIVE')).toBeTruthy()

    const db = loadDb()
    db.collections.workOrders.unshift({
      id: 'wo-hold',
      companyId: 'co-harbor',
      businessId: 'bus-2001',
      siteId: 'site-hbr',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: 'admin-nadia',
      version: 1,
      status: 'PENDING_VERIFICATION',
      ref: 'WO-HOLD',
      title: 'Air conditioning',
      requestId: String(requestId),
    })
    const { saveDb } = await import('../store/db')
    saveDb(db)
    const facility = getActor('facility_supervisor')
    const verified = await verifyWorkOrder(facility, 'wo-hold', { result: 'PASS', notes: 'Cooling restored', expectedVersion: 1 })
    expect(verified.ok).toBe(true)
    expect(loadDb().collections.roomRestrictions.some((row) => row.roomId === 'room-hbr-210' && row.status === 'ACTIVE')).toBe(true)
    if (hold.ok) expect(clearRestriction(nadia(), hold.data.id, loadDb().collections.roomRestrictions.find((row) => row.id === hold.data.id)!.version).ok).toBe(true)
    expect(loadDb().collections.roomRestrictions.find((row) => row.id === hold.data.id)?.status).toBe('CLEARED')
  })

  it('saves charge types only with folio.configure, rejects duplicate ROOM, and keeps readiness prerequisites module-scoped', () => {
    const setup = prepareHarbor()
    activate('MOD-006')
    extendConfigurationGrant(nadia(), 'housekeeping.configure')
    expect(saveChargeType(nadia(), { code: 'ROOM', name: 'Room charge', defaultAmount: '', active: true }).ok).toBe(false)
    activate('MOD-003')
    const commercial = saveRoleGrant(nadia(), { id: setup.roleId, name: 'Hotel configuration administrator', businessId: 'bus-2001', permissions: ['property.configure', 'rooms.configure', 'housekeeping.configure', 'rates.configure', 'reservations.policy.configure'], scope: 'SITE', scopeIds: ['site-hbr'], expectedVersion: loadDb().collections.roles.find((row) => row.id === setup.roleId)?.version })
    expect(commercial.ok).toBe(true)
    assignConfigurationRole(nadia(), setup.roleId, 'bus-2001')
    activate('MOD-004')
    expect(extendConfigurationGrant(nadia(), 'folio.configure').ok).toBe(false)
    activate('MOD-005')
    expect(extendConfigurationGrant(nadia(), 'folio.configure').ok).toBe(true)
    expect(saveChargeType(nadia(), { code: 'ROOM', name: 'Room charge', defaultAmount: '', active: true }).ok).toBe(true)
    expect(saveChargeType(nadia(), { code: 'BRKF', name: 'Breakfast', defaultAmount: '1500', active: true }).ok).toBe(true)
    expect(saveChargeType(nadia(), { code: 'MINIBAR', name: 'Minibar', defaultAmount: '0', active: true }).ok).toBe(true)
    expect(loadDb().collections.chargeTypes.find((row) => row.ref === 'ROOM')?.amountBlank).toBe(true)
    expect(loadDb().collections.chargeTypes.find((row) => row.ref === 'MINIBAR')?.defaultAmount).toBe(0)
    expect(saveChargeType(nadia(), { code: 'ROOM', name: 'Room again', defaultAmount: '', active: true }).ok).toBe(false)
    const stranger = { ...nadia(), permissions: nadia().permissions.filter((code) => code !== 'folio.configure') }
    expect(saveChargeType(stranger, { code: 'SPA', name: 'Spa', defaultAmount: '', active: true }).ok).toBe(false)
    const readiness = hotelReadiness(nadia())
    expect(readiness.checks.some((check) => check.id === 'charge-type')).toBe(true)
    expect(readiness.checks.some((check) => check.id === 'housekeeping')).toBe(true)
    const clerk = saveRoleGrant(nadia(), { name: 'Reservation clerk', businessId: 'bus-2001', permissions: ['reservations.manage'], scope: 'SITE', scopeIds: ['site-hbr'] })
    expect(clerk.ok).toBe(true)
    if (clerk.ok) {
      const preview = previewRoleAccess(nadia(), clerk.data.id, 'bus-2001')
      expect(preview[0].reason).toMatch(/does not claim she has access/)
    }
    expect(saveRoleGrant(nadia(), { name: 'Front desk', businessId: 'bus-2001', permissions: ['frontdesk.checkin'], scope: 'SITE', scopeIds: ['site-hbr'] }).ok).toBe(true)
    expect(saveRoleGrant(nadia(), { name: 'Housekeeping staff', businessId: 'bus-2001', permissions: ['housekeeping.cleaning.execute'], scope: 'ASSIGNED', scopeIds: [] }).ok).toBe(true)
    expect(savePropertyPolicy).toBeTypeOf('function')
  })

  it('refuses an inactive attendant and keeps the Harborline room ready after pass', async () => {
    resetDb('harborline')
    const supervisor = getActor('housekeeping_supervisor')
    const staff = getActor('housekeeping_staff')
    const db = loadDb()
    const person = db.collections.employees.find((row) => row.id === 'emp-06')
    if (person) person.status = 'INACTIVE'
    const { saveDb } = await import('../store/db')
    saveDb(db)
    const refused = await assignRooms(supervisor, { serviceDate: todayWorkDate(), roomIds: ['room-804'], serviceType: 'CHECKOUT_CLEAN', employeeId: 'emp-06', priority: 'HIGH' })
    expect(refused.ok).toBe(false)
    resetDb('harborline')
    const assigned = await assignRooms(getActor('housekeeping_supervisor'), { serviceDate: todayWorkDate(), roomIds: ['room-804'], serviceType: 'CHECKOUT_CLEAN', employeeId: 'emp-06', priority: 'HIGH' })
    expect(assigned.ok).toBe(true)
    if (!assigned.ok) return
    const accepted = await transitionRecord(staff, 'housekeepingAssignments', assigned.data[0].id, 'accept', { expectedVersion: assigned.data[0].version })
    if (!accepted.ok) throw new Error(accepted.error.message)
    const started = await transitionRecord(staff, 'housekeepingAssignments', assigned.data[0].id, 'start', { expectedVersion: accepted.data.version })
    if (!started.ok) throw new Error(started.error.message)
    const checklist = Object.fromEntries(((started.data.checklist as Array<{ id: string }>) ?? []).map((item) => [item.id, true]))
    const submitted = await submitCleaning(staff, assigned.data[0].id, { checklistResponses: checklist, notes: 'Done' }, started.data.version)
    if (!submitted.ok) throw new Error(submitted.error.message)
    const passed = await inspectRoom(getActor('housekeeping_supervisor'), assigned.data[0].id, { result: 'PASS', notes: 'Ready', expectedVersion: submitted.data.version })
    expect(passed.ok).toBe(true)
    expect(loadDb().collections.rooms.find((row) => row.id === 'room-804')?.status).toBe('READY')
  })
})
