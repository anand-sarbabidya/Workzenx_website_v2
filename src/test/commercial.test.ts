import { beforeEach, describe, expect, it } from 'vitest'
import { firstAdminActor } from '../store/onboarding'
import { changeModuleState } from '../store/activation'
import { selectBusiness } from '../store/context'
import { loadDb, resetDb } from '../store/db'
import { saveRoleGrant } from '../store/grants'
import {
  activateProperty,
  assignConfigurationRole,
  saveAccommodation,
  saveCapacity,
  saveProperty,
  saveRoom,
  saveRoomType,
} from '../store/hotel'
import { saveLocation } from '../store/organization'
import {
  applyScopedRate,
  attachPackage,
  availabilityPreview,
  calendarCell,
  listCommercial,
  openExceptionCount,
  previewGroupRequest,
  resolveException,
  saveGroupPolicy,
  savePropertyPolicy,
  saveRatePlan,
  saveRateSchedule,
  saveReservationPolicy,
  saveRestriction,
  saveSellLimit,
  setRatePlanState,
} from '../store/commercial'

function nadia() {
  const actor = firstAdminActor(loadDb(), 'admin-nadia')
  if (!actor) throw new Error('Nadia is not signed in')
  return actor
}

function activate(moduleId: string) {
  const result = changeModuleState(nadia(), moduleId, 'ACTIVE', 'bus-2001')
  if (!result.ok) throw new Error(result.error.message)
}

function prepareInventory() {
  activate('MOD-001')
  const role = saveRoleGrant(nadia(), { name: 'Hotel configuration administrator', businessId: 'bus-2001', permissions: ['property.configure'], scope: 'SITE', scopeIds: ['site-hbr'] })
  if (!role.ok) throw new Error(role.error.message)
  assignConfigurationRole(nadia(), role.data.id, 'bus-2001')
  const draft = saveProperty(nadia(), { name: 'Harbor Court', siteId: 'site-hbr', timezone: 'Asia/Dhaka' })
  if (!draft.ok) throw new Error(draft.error.message)
  activateProperty(nadia(), draft.data.id)
  const building = saveLocation(nadia(), { title: 'Building A', locationType: 'Building', siteId: 'site-hbr', isActive: true })
  if (!building.ok) throw new Error(building.error.message)
  const floor2 = saveLocation(nadia(), { title: 'Floor 2', locationType: 'Floor', parentId: building.data.id, siteId: 'site-hbr', isActive: true })
  const floor3 = saveLocation(nadia(), { title: 'Floor 3', locationType: 'Floor', parentId: building.data.id, siteId: 'site-hbr', isActive: true })
  if (!floor2.ok || !floor3.ok) throw new Error('floors')
  saveAccommodation(nadia(), { code: 'ACC-KING', name: 'King', active: true })
  saveAccommodation(nadia(), { code: 'ACC-TWIN', name: 'Twin', active: true })
  const kingAcc = loadDb().collections.accommodationTypes.find((row) => row.ref === 'ACC-KING')
  const twinAcc = loadDb().collections.accommodationTypes.find((row) => row.ref === 'ACC-TWIN')
  activate('MOD-002')
  const extended = saveRoleGrant(nadia(), { id: role.data.id, name: 'Hotel configuration administrator', businessId: 'bus-2001', permissions: ['property.configure', 'rooms.configure'], scope: 'SITE', scopeIds: ['site-hbr'], expectedVersion: loadDb().collections.roles.find((row) => row.id === role.data.id)?.version })
  if (!extended.ok) throw new Error(extended.error.message)
  assignConfigurationRole(nadia(), role.data.id, 'bus-2001')
  const king = saveRoomType(nadia(), { code: 'KING', name: 'King', category: 'Deluxe', accommodationTypeId: kingAcc!.id })
  const twin = saveRoomType(nadia(), { code: 'TWIN', name: 'Twin', category: 'Standard', accommodationTypeId: twinAcc!.id })
  if (!king.ok || !twin.ok) throw new Error('types')
  saveCapacity(nadia(), { roomTypeId: king.data.id, maxAdults: 2, maxChildren: 1, maxOccupancy: 3, enforce: true })
  saveCapacity(nadia(), { roomTypeId: twin.data.id, maxAdults: 2, maxChildren: 0, maxOccupancy: 2, enforce: true })
  for (const number of ['204', '205', '206', '207', '208', '209', '210', '212']) {
    saveRoom(nadia(), { number, roomTypeId: king.data.id, floorId: floor2.data.id, active: true })
  }
  saveRoom(nadia(), { number: '301', roomTypeId: twin.data.id, floorId: floor3.data.id, active: true })
  return { roleId: role.data.id, kingId: king.data.id, twinId: twin.data.id }
}

function grantCommercial(roleId: string) {
  const saved = saveRoleGrant(nadia(), {
    id: roleId,
    name: 'Hotel configuration administrator',
    businessId: 'bus-2001',
    permissions: ['property.configure', 'rooms.configure', 'rates.configure', 'reservations.policy.configure'],
    scope: 'SITE',
    scopeIds: ['site-hbr'],
    expectedVersion: loadDb().collections.roles.find((row) => row.id === roleId)?.version,
  })
  if (!saved.ok) throw new Error(saved.error.message)
  assignConfigurationRole(nadia(), roleId, 'bus-2001')
}

describe('Harbor rates and policies', () => {
  beforeEach(() => {
    localStorage.clear()
    sessionStorage.clear()
    resetDb('harbor')
    selectBusiness(nadia(), 'bus-2001')
  })

  it('refuses MOD-004 before MOD-003, then saves scoped rates and recovers a rejected sell limit', () => {
    const setup = prepareInventory()
    const early = changeModuleState(nadia(), 'MOD-004', 'ACTIVE', 'bus-2001')
    expect(early.ok).toBe(false)
    if (!early.ok) expect(early.error.message).toMatch(/MOD-003|reservations/)
    expect(loadDb().collections.businesses.find((row) => row.id === 'bus-2001')?.activatedModules).not.toContain('MOD-004')

    const blockedGrant = saveRoleGrant(nadia(), { id: setup.roleId, name: 'Hotel configuration administrator', businessId: 'bus-2001', permissions: ['property.configure', 'rooms.configure', 'rates.configure'], scope: 'SITE', scopeIds: ['site-hbr'], expectedVersion: loadDb().collections.roles.find((row) => row.id === setup.roleId)?.version })
    expect(blockedGrant.ok).toBe(false)

    activate('MOD-003')
    grantCommercial(setup.roleId)
    activate('MOD-004')
    expect(loadDb().collections.businesses.find((row) => row.id === 'bus-2001')?.activatedModules).toEqual(expect.arrayContaining(['MOD-003', 'MOD-004']))
    expect(loadDb().collections.businesses.find((row) => row.id === 'bus-2001')?.activatedModules).not.toContain('MOD-005')

    const bar1 = saveRatePlan(nadia(), { code: 'BAR-1', name: 'Best available', sellFrom: '2026-12-01', sellTo: '2027-03-31', roomTypeIds: [setup.kingId, setup.twinId] })
    const bar2 = saveRatePlan(nadia(), { code: 'BAR-2', name: 'Corporate', sellFrom: '2026-12-01', sellTo: '2027-03-31', roomTypeIds: [setup.kingId, setup.twinId] })
    expect(bar1.ok && bar2.ok).toBe(true)
    if (!bar1.ok || !bar2.ok) return
    expect(bar1.data.status).toBe('DRAFT')
    const badDates = saveRatePlan(nadia(), { code: 'BAR-X', name: 'Broken', sellFrom: '2027-03-31', sellTo: '2026-12-01', roomTypeIds: [setup.kingId] })
    expect(badDates.ok).toBe(false)
    const activateEarly = setRatePlanState(nadia(), bar1.data.id, 'ACTIVE', bar1.data.version)
    expect(activateEarly.ok).toBe(false)

    expect(saveRateSchedule(nadia(), { ratePlanId: bar1.data.id, roomTypeId: setup.kingId, stayFrom: '2026-12-01', stayTo: '2027-03-31', amount: 18500 }).ok).toBe(true)
    expect(saveRateSchedule(nadia(), { ratePlanId: bar1.data.id, roomTypeId: setup.twinId, stayFrom: '2026-12-01', stayTo: '2027-03-31', amount: 12000 }).ok).toBe(true)
    expect(saveRateSchedule(nadia(), { ratePlanId: bar2.data.id, roomTypeId: setup.kingId, stayFrom: '2026-12-01', stayTo: '2027-03-31', amount: 16000 }).ok).toBe(true)
    expect(saveRateSchedule(nadia(), { ratePlanId: bar2.data.id, roomTypeId: setup.twinId, stayFrom: '2026-12-01', stayTo: '2027-03-31', amount: 11000 }).ok).toBe(true)
    const zero = saveRateSchedule(nadia(), { ratePlanId: bar1.data.id, roomTypeId: setup.kingId, stayFrom: '2027-04-01', stayTo: '2027-04-01', amount: 0 })
    expect(zero.ok).toBe(false)
    const activated = setRatePlanState(nadia(), bar1.data.id, 'ACTIVE', loadDb().collections.ratePlans.find((row) => row.id === bar1.data.id)?.version)
    expect(activated.ok).toBe(true)
    expect(loadDb().collections.ratePlans.find((row) => row.id === bar2.data.id)?.status).toBe('DRAFT')

    const refusedPackage = attachPackage(nadia(), { ratePlanId: bar2.data.id, code: 'PKG-1', name: 'Breakfast', inclusion: 'Breakfast', supplement: 1500, chargeBasis: 'Per adult per night' })
    expect(refusedPackage.ok).toBe(false)
    expect(attachPackage(nadia(), { ratePlanId: bar1.data.id, code: 'PKG-1', name: 'Breakfast', inclusion: 'Breakfast', supplement: 1500, chargeBasis: 'Per adult per night' }).ok).toBe(true)
    expect(listCommercial(nadia(), 'ratePackages').filter((row) => row.ratePlanId === bar2.data.id)).toHaveLength(0)

    expect(saveSellLimit(nadia(), { roomTypeId: setup.kingId, date: '2027-01-15', limit: 6 }).ok).toBe(true)
    const rejected = saveSellLimit(nadia(), { roomTypeId: setup.kingId, date: '2027-01-15', limit: -1 })
    expect(rejected.ok).toBe(false)
    expect(loadDb().collections.sellLimits.find((row) => row.roomTypeId === setup.kingId && row.date === '2027-01-15')?.limit).toBe(6)
    expect(openExceptionCount(nadia())).toBe(1)
    expect(saveSellLimit(nadia(), { roomTypeId: setup.kingId, date: '2027-01-15', limit: -1 }).ok).toBe(false)
    expect(openExceptionCount(nadia())).toBe(1)
    const exception = listCommercial(nadia(), 'configurationExceptions').find((row) => row.status === 'OPEN')
    expect(exception).toBeTruthy()
    expect(saveSellLimit(nadia(), { roomTypeId: setup.kingId, date: '2027-01-15', limit: 6, reason: 'Keep the demonstration limit' }).ok).toBe(true)
    expect(resolveException(nadia(), exception!.id).ok).toBe(true)
    expect(openExceptionCount(nadia())).toBe(0)

    expect(saveRestriction(nadia(), { ratePlanId: bar1.data.id, roomTypeId: setup.kingId, date: '2027-01-15', kind: 'Minimum stay', value: 2 }).ok).toBe(true)
    const preview = availabilityPreview(nadia(), setup.kingId, '2027-01-15')
    expect(preview.sellLimit).toBe(6)
    expect(preview.available).toBe(6)
    expect(preview.explanation).toMatch(/not treated as clean/)
    const unknown = availabilityPreview(nadia(), setup.twinId, '2027-01-16')
    expect(unknown.available).toBeNull()

    expect(saveReservationPolicy(nadia(), { reinstatementAllowed: true, cutoffHours: 24, changeableFields: ['Dates', 'Room type'], guaranteeRequired: false, noShowCharge: false }).ok).toBe(true)
    expect(saveGroupPolicy(nadia(), { respectSellLimit: true, overbookingAllowed: false, extraRooms: null, note: 'Stay within the sell limit' }).ok).toBe(true)
    expect(saveGroupPolicy(nadia(), { respectSellLimit: true, overbookingAllowed: true, extraRooms: null, note: '' , expectedVersion: loadDb().collections.groupPolicies[0]?.version }).ok).toBe(false)
    const group = previewGroupRequest(nadia(), setup.kingId, '2027-01-15', 7)
    expect(group.refused).toBe(true)
    expect(loadDb().collections.groupPolicies).toHaveLength(1)

    const roomsBefore = loadDb().collections.rooms.map((row) => `${row.id}:${row.status}:${row.housekeepingCondition}`).join('|')
    expect(savePropertyPolicy(nadia(), {
      inspectionRequired: true,
      notReadyArrival: 'Queue arrival',
      outOfServiceSellable: false,
      outOfOrderSellable: false,
      earlyCheckInAllowed: false,
      earlyCheckInHour: '',
      checkInTime: '14:00',
      checkOutTime: '12:00',
      unsettledFolioBlocksCheckout: true,
    }).ok).toBe(true)
    expect(loadDb().collections.rooms.map((row) => `${row.id}:${row.status}:${row.housekeepingCondition}`).join('|')).toBe(roomsBefore)

    const kingSchedule = loadDb().collections.rateSchedules.find((row) => row.ratePlanId === bar1.data.id && row.roomTypeId === setup.kingId && row.stayFrom === '2026-12-01')
    const twinBefore = loadDb().collections.rateSchedules.find((row) => row.ratePlanId === bar1.data.id && row.roomTypeId === setup.twinId)?.amount
    const bar2Before = loadDb().collections.rateSchedules.find((row) => row.ratePlanId === bar2.data.id && row.roomTypeId === setup.kingId)?.amount
    expect(saveRateSchedule(nadia(), { id: kingSchedule!.id, ratePlanId: bar1.data.id, roomTypeId: setup.kingId, stayFrom: '2026-12-01', stayTo: '2027-03-31', amount: 19250, expectedVersion: kingSchedule!.version }).ok).toBe(true)
    expect(loadDb().collections.rateSchedules.find((row) => row.id === kingSchedule!.id)?.amount).toBe(19250)
    expect(loadDb().collections.rateSchedules.find((row) => row.ratePlanId === bar1.data.id && row.roomTypeId === setup.twinId)?.amount).toBe(twinBefore)
    expect(loadDb().collections.rateSchedules.find((row) => row.ratePlanId === bar2.data.id && row.roomTypeId === setup.kingId)?.amount).toBe(bar2Before)
    const split = applyScopedRate(nadia(), { ratePlanId: bar1.data.id, roomTypeIds: [setup.kingId], start: '2027-01-15', end: '2027-01-15', amount: 20000 })
    expect(split.ok).toBe(false)
    expect(loadDb().collections.rateSchedules.find((row) => row.id === kingSchedule!.id)?.amount).toBe(19250)

    const cell = calendarCell(nadia(), bar1.data.id, setup.kingId, '2027-01-15')
    expect(cell.amount).toBe(19250)
    expect(cell.sellLimit).toBe(6)
    expect(cell.restrictions.some((row) => row.kind === 'Minimum stay' && row.value === 2)).toBe(true)
    expect(cell.sellable).toMatch(/not inferred/)

    expect(saveReservationPolicy(nadia(), { reinstatementAllowed: true, cutoffHours: 36, changeableFields: ['Dates', 'Room type'], guaranteeRequired: false, noShowCharge: false, expectedVersion: loadDb().collections.reservationPolicies[0]?.version }).ok).toBe(true)
    expect(loadDb().collections.reservationPolicies[0]?.cutoffHours).toBe(36)
    expect(savePropertyPolicy(nadia(), {
      inspectionRequired: true,
      notReadyArrival: 'Queue arrival',
      outOfServiceSellable: false,
      outOfOrderSellable: false,
      earlyCheckInAllowed: false,
      earlyCheckInHour: '',
      checkInTime: '15:00',
      checkOutTime: '12:00',
      unsettledFolioBlocksCheckout: true,
      expectedVersion: loadDb().collections.propertyPolicies[0]?.version,
    }).ok).toBe(true)
    expect(loadDb().collections.propertyPolicies[0]?.checkInTime).toBe('15:00')

    const inactive = setRatePlanState(nadia(), bar1.data.id, 'INACTIVE', loadDb().collections.ratePlans.find((row) => row.id === bar1.data.id)?.version)
    expect(inactive.ok).toBe(true)
    expect(saveRateSchedule(nadia(), { ratePlanId: bar1.data.id, roomTypeId: setup.kingId, stayFrom: '2027-02-01', stayTo: '2027-02-02', amount: 1 }).ok).toBe(false)

    selectBusiness(nadia(), 'bus-river')
    expect(listCommercial(nadia(), 'ratePlans')).toHaveLength(0)
    expect(loadDb().collections.ratePlans.filter((row) => row.businessId === 'bus-2001')).toHaveLength(2)
    selectBusiness(nadia(), 'bus-2001')
  })

  it('keeps a Harborline room and its assignment after commercial setup', () => {
    resetDb('harborline')
    expect(loadDb().collections.rooms.some((row) => row.id === 'room-801')).toBe(true)
    expect(loadDb().collections.housekeepingAssignments.some((row) => row.roomId === 'room-801')).toBe(true)
    expect(loadDb().collections.ratePlans).toHaveLength(0)
  })
})
