import type { Actor, ApiResult, DemoRecord } from '../types/domain'
import { changeModuleState } from './activation'
import { availabilityPreview, saveGroupPolicy, savePropertyPolicy, saveRatePlan, saveRateSchedule, saveReservationPolicy, saveSellLimit, setRatePlanState } from './commercial'
import { selectBusiness } from './context'
import { loadDb, nowIso, resetDb, saveDb } from './db'
import { assignRole, saveRoleGrant } from './grants'
import { extendConfigurationGrant, KING_CHECKLIST_ITEMS, saveChargeType, saveEligibility, saveHotelChecklist, seedHousekeepingDemo } from './housekeepingConfig'
import { activateProperty, assignConfigurationRole, saveAccommodation, saveCapacity, savePerson, saveProperty, saveRoom, saveRoomType } from './hotel'
import { acceptOperationalInvite, createOperationalUser, recordWorkspaceAccess, sendOperationalInvite } from './invitations'
import { saveLocation } from './organization'
import { firstAdminActor } from './onboarding'
import { activateReadyWorkspace, markWorkspaceReady } from './readiness'

export const LAILA_DEMO_CREDENTIAL = 'harbor-demo'

function fail<T>(status: 403 | 409 | 422, message: string): ApiResult<T> {
  return { ok: false, error: { status, message } }
}

function must<T>(result: ApiResult<T>, label: string): T {
  if (!result.ok) throw new Error(`${label}: ${result.error.message}`)
  return result.data
}

function nadia(): Actor {
  const actor = firstAdminActor(loadDb(), 'admin-nadia')
  if (!actor) throw new Error('Nadia is not signed in.')
  return actor
}

function activate(moduleId: string): void {
  must(changeModuleState(nadia(), moduleId, 'ACTIVE', 'bus-2001'), moduleId)
}

export function configureHarbor(options: { twinCapacity: boolean }): { roleId: string; kingId: string; twinId: string } {
  selectBusiness(nadia(), 'bus-2001')
  activate('MOD-001')
  const role = must(saveRoleGrant(nadia(), { name: 'Hotel configuration administrator', businessId: 'bus-2001', permissions: ['property.configure'], scope: 'SITE', scopeIds: ['site-hbr'] }), 'role')
  must(assignConfigurationRole(nadia(), role.id, 'bus-2001'), 'assign')
  const draft = must(saveProperty(nadia(), { name: 'Harbor Court', siteId: 'site-hbr', timezone: 'Asia/Dhaka' }), 'property')
  must(activateProperty(nadia(), draft.id), 'activate property')
  const building = must(saveLocation(nadia(), { title: 'Building A', locationType: 'Building', siteId: 'site-hbr', isActive: true }), 'building')
  const floor2 = must(saveLocation(nadia(), { title: 'Floor 2', locationType: 'Floor', parentId: building.id, siteId: 'site-hbr', isActive: true }), 'floor 2')
  const floor3 = must(saveLocation(nadia(), { title: 'Floor 3', locationType: 'Floor', parentId: building.id, siteId: 'site-hbr', isActive: true }), 'floor 3')
  must(saveAccommodation(nadia(), { code: 'ACC-KING', name: 'King', active: true }), 'king acc')
  must(saveAccommodation(nadia(), { code: 'ACC-TWIN', name: 'Twin', active: true }), 'twin acc')
  const kingAcc = loadDb().collections.accommodationTypes.find((row) => row.ref === 'ACC-KING')
  const twinAcc = loadDb().collections.accommodationTypes.find((row) => row.ref === 'ACC-TWIN')
  activate('MOD-002')
  must(saveRoleGrant(nadia(), { id: role.id, name: 'Hotel configuration administrator', businessId: 'bus-2001', permissions: ['property.configure', 'rooms.configure'], scope: 'SITE', scopeIds: ['site-hbr'], expectedVersion: loadDb().collections.roles.find((row) => row.id === role.id)?.version }), 'rooms grant')
  must(assignConfigurationRole(nadia(), role.id, 'bus-2001'), 'assign rooms')
  const king = must(saveRoomType(nadia(), { code: 'KING', name: 'King', category: 'Deluxe', accommodationTypeId: kingAcc!.id }), 'king')
  const twin = must(saveRoomType(nadia(), { code: 'TWIN', name: 'Twin', category: 'Standard', accommodationTypeId: twinAcc!.id }), 'twin')
  must(saveCapacity(nadia(), { roomTypeId: king.id, maxAdults: 2, maxChildren: 1, maxOccupancy: 3, enforce: true }), 'king capacity')
  if (options.twinCapacity) must(saveCapacity(nadia(), { roomTypeId: twin.id, maxAdults: 2, maxChildren: 0, maxOccupancy: 2, enforce: true }), 'twin capacity')
  for (const number of ['204', '210']) must(saveRoom(nadia(), { number, roomTypeId: king.id, floorId: floor2.id, active: true }), number)
  must(saveRoom(nadia(), { number: '301', roomTypeId: twin.id, floorId: floor3.id, active: true }), '301')
  must(savePerson(nadia(), { identifier: 'EMP-221', displayName: 'Laila Noor', propertyId: 'prp-hbr', department: 'Front office', active: true }), 'laila')
  must(savePerson(nadia(), { identifier: 'EMP-220', displayName: 'Rafiul Hasan', propertyId: 'prp-hbr', department: 'Housekeeping', active: true }), 'rafiul')
  must(savePerson(nadia(), { identifier: 'EMP-222', displayName: 'Farzana Rahman', propertyId: 'prp-hbr', department: 'Housekeeping', active: true }), 'farzana')
  activate('MOD-003')
  must(saveRoleGrant(nadia(), {
    id: role.id,
    name: 'Hotel configuration administrator',
    businessId: 'bus-2001',
    permissions: ['property.configure', 'rooms.configure', 'rates.configure', 'reservations.policy.configure'],
    scope: 'SITE',
    scopeIds: ['site-hbr'],
    expectedVersion: loadDb().collections.roles.find((row) => row.id === role.id)?.version,
  }), 'commercial grant')
  must(assignConfigurationRole(nadia(), role.id, 'bus-2001'), 'assign commercial')
  activate('MOD-004')
  const plan = must(saveRatePlan(nadia(), { code: 'BAR-1', name: 'Best available', sellFrom: '2026-12-01', sellTo: '2027-03-31', roomTypeIds: [king.id, twin.id] }), 'rate plan')
  must(saveRateSchedule(nadia(), { ratePlanId: plan.id, roomTypeId: king.id, stayFrom: '2026-12-01', stayTo: '2027-03-31', amount: 18500 }), 'king rate')
  must(saveRateSchedule(nadia(), { ratePlanId: plan.id, roomTypeId: twin.id, stayFrom: '2026-12-01', stayTo: '2027-03-31', amount: 12000 }), 'twin rate')
  must(setRatePlanState(nadia(), plan.id, 'ACTIVE', loadDb().collections.ratePlans.find((row) => row.id === plan.id)?.version), 'activate plan')
  must(saveSellLimit(nadia(), { roomTypeId: king.id, date: '2026-12-27', limit: 2 }), 'king limit')
  must(saveSellLimit(nadia(), { roomTypeId: twin.id, date: '2026-12-27', limit: 1 }), 'twin limit')
  const preview = availabilityPreview(nadia(), king.id, '2026-12-27')
  if (preview.available == null) throw new Error('Availability is not reviewable.')
  must(saveReservationPolicy(nadia(), { reinstatementAllowed: true, cutoffHours: 24, changeableFields: ['Dates', 'Room type'], guaranteeRequired: false, noShowCharge: false }), 'reservation policy')
  must(saveGroupPolicy(nadia(), { respectSellLimit: true, overbookingAllowed: false, extraRooms: null, note: 'Stay within the sell limit' }), 'group policy')
  must(savePropertyPolicy(nadia(), {
    inspectionRequired: true,
    notReadyArrival: 'Queue arrival',
    outOfServiceSellable: false,
    outOfOrderSellable: false,
    earlyCheckInAllowed: false,
    earlyCheckInHour: '',
    checkInTime: '14:00',
    checkOutTime: '12:00',
    unsettledFolioBlocksCheckout: true,
  }), 'property policy')
  must(saveRoleGrant(nadia(), { name: 'Reservation clerk', businessId: 'bus-2001', permissions: ['reservations.manage'], scope: 'SITE', scopeIds: ['site-hbr'] }), 'reservation role')
  activate('MOD-006')
  must(extendConfigurationGrant(nadia(), 'housekeeping.configure'), 'housekeeping grant')
  must(seedHousekeepingDemo(nadia()), 'housekeeping demo')
  must(saveHotelChecklist(nadia(), { name: 'KING departure clean', roomTypeId: king.id, items: KING_CHECKLIST_ITEMS }), 'checklist')
  must(saveEligibility(nadia(), { employeeId: 'emp-emp-220', eligible: true }), 'eligibility')
  activate('MOD-005')
  must(extendConfigurationGrant(nadia(), 'folio.configure'), 'folio grant')
  must(saveChargeType(nadia(), { code: 'ROOM', name: 'Room charge', defaultAmount: '', active: true }), 'charge')
  return { roleId: role.id, kingId: king.id, twinId: twin.id }
}

export function loadHarborShortFixture(actor: Actor): ApiResult<{ twinId: string; note: string }> {
  if (actor.id !== 'first_admin') return fail(403, 'The management fixture is loaded by the first administrator.')
  if (loadDb().scenario !== 'harbor') return fail(409, 'The management fixture belongs to the Harbor scenario.')
  resetDb('harbor')
  try {
    const setup = configureHarbor({ twinCapacity: false })
    return { ok: true, data: { twinId: setup.twinId, note: 'Labeled fixture. Harbor is one TWIN capacity correction short of readiness. River stays empty. No reservation was created.' } }
  } catch (error) {
    return fail(422, error instanceof Error ? error.message : 'The management fixture could not be saved.')
  }
}

export function loadConfiguredHarborFixture(actor: Actor): ApiResult<DemoRecord> {
  if (actor.id !== 'first_admin') return fail(403, 'The configured Harbor fixture is loaded by the first administrator.')
  if (loadDb().scenario !== 'harbor') return fail(409, 'The configured Harbor fixture belongs to the Harbor scenario.')
  resetDb('harbor')
  try {
    configureHarbor({ twinCapacity: true })
    must(markWorkspaceReady(nadia(), 'bus-2001'), 'mark ready')
    const workspace = must(activateReadyWorkspace(nadia(), 'bus-2001'), 'activate')
    const employee = loadDb().collections.employees.find((row) => row.businessId === 'bus-2001' && String(row.employeeNo ?? row.ref) === 'EMP-221')
    if (!employee) throw new Error('EMP-221 is missing.')
    const user = must(createOperationalUser(nadia(), { email: 'l.noor@harbor.example', displayName: 'Laila Noor', employeeId: employee.id, businessId: 'bus-2001' }), 'create user')
    const role = loadDb().collections.roles.find((row) => row.businessId === 'bus-2001' && row.title === 'Reservation clerk')
    if (!role) throw new Error('Reservation clerk role is missing.')
    const invited = must(sendOperationalInvite(nadia(), user.id, 'bus-2001', role.id, 'SITE', ['site-hbr']), 'invite')
    must(acceptOperationalInvite(String(invited.inviteToken), { displayName: 'Laila Noor', credential: LAILA_DEMO_CREDENTIAL, confirm: LAILA_DEMO_CREDENTIAL }), 'accept')
    const active = loadDb().collections.users.find((row) => row.id === user.id)
    must(assignRole(nadia(), user.id, role.id, 'bus-2001', active?.version), 'assign role')
    recordWorkspaceAccess(user.id)
    workspace.fixtureNote = 'Configured Harbor fixture built from the same save, invitation, acceptance, and assignment steps as the clean journey. River stays empty. No reservation was created.'
    return { ok: true, data: loadDb().collections.workspaces.find((row) => row.businessId === 'bus-2001') ?? workspace }
  } catch (error) {
    return fail(422, error instanceof Error ? error.message : 'The configured Harbor fixture could not be saved.')
  }
}

export function applyAttendanceOnlySelection(actor: Actor): ApiResult<DemoRecord> {
  if (actor.id !== 'first_admin') return fail(403, 'The attendance-only scenario is applied by the first administrator.')
  const db = loadDb()
  if (db.scenario !== 'harbor') return fail(409, 'The attendance-only scenario belongs to the Harbor tenant.')
  const entitlement = db.collections.entitlements.find((row) => row.tenantId === 'tnt-2001')
  const draft = db.collections.workspaceDrafts.find((row) => row.businessId === 'bus-2001')
  const business = db.collections.businesses.find((row) => row.id === 'bus-2001')
  if (!entitlement || !draft || !business) return fail(409, 'Harbor setup records are missing.')
  entitlement.moduleRefs = ['MOD-031', 'MOD-048', 'MOD-049', 'MOD-050', 'MOD-057']
  draft.systemIds = ['SYS-WORKFORCE']
  draft.moduleIds = ['MOD-031', 'MOD-048', 'MOD-049', 'MOD-050', 'MOD-057']
  draft.title = 'Attendance only'
  business.activatedModules = ['MOD-048', 'MOD-049', 'MOD-050', 'MOD-057']
  business.updatedAt = nowIso()
  saveDb(db)
  return { ok: true, data: draft }
}
