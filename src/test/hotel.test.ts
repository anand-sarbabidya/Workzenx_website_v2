import { beforeEach, describe, expect, it } from 'vitest'
import { firstAdminActor } from '../store/onboarding'
import { changeModuleState } from '../store/activation'
import { selectBusiness } from '../store/context'
import { loadDb, resetDb } from '../store/db'
import { saveRoleGrant } from '../store/grants'
import {
  activateProperty,
  assignAmenities,
  assignConfigurationRole,
  capacityReadiness,
  saveAccommodation,
  saveAmenity,
  saveCapacity,
  savePerson,
  saveProperty,
  saveRoom,
  saveRoomType,
  setRoomActive,
} from '../store/hotel'
import { saveLocation } from '../store/organization'
import { getRecord, listAll } from '../store/api'
import { getActor } from '../auth/actors'

function nadia() {
  const actor = firstAdminActor(loadDb(), 'admin-nadia')
  if (!actor) throw new Error('Nadia is not signed in')
  return actor
}

function activate(moduleId: string) {
  const result = changeModuleState(nadia(), moduleId, 'ACTIVE', 'bus-2001')
  if (!result.ok) throw new Error(result.error.message)
}

describe('Harbor hotel inventory', () => {
  beforeEach(() => {
    localStorage.clear()
    sessionStorage.clear()
    resetDb('harbor')
    const actor = nadia()
    selectBusiness(actor, 'bus-2001')
  })

  it('refuses MOD-002, property save, and rooms.configure before the prerequisites', () => {
    const blocked = changeModuleState(nadia(), 'MOD-002', 'ACTIVE', 'bus-2001')
    expect(blocked.ok).toBe(false)
    if (!blocked.ok) expect(blocked.error.message).toMatch(/MOD-001/)
    expect(loadDb().collections.businesses.find((row) => row.id === 'bus-2001')?.activatedModules).not.toContain('MOD-002')
    activate('MOD-001')
    const denied = saveProperty(nadia(), { name: 'Harbor Court', siteId: 'site-hbr', timezone: 'Asia/Dhaka' })
    expect(denied.ok).toBe(false)
    if (!denied.ok) expect(denied.error.status).toBe(403)
    expect(loadDb().collections.properties.filter((row) => row.businessId === 'bus-2001')).toHaveLength(0)
    const refused = saveRoleGrant(nadia(), { name: 'Hotel configuration administrator', businessId: 'bus-2001', permissions: ['property.configure', 'rooms.configure'], scope: 'SITE', scopeIds: ['site-hbr'] })
    expect(refused.ok).toBe(false)
    expect(loadDb().collections.roles.filter((row) => row.businessId === 'bus-2001')).toHaveLength(0)
  })

  it('configures Harbor inventory and keeps River and room 301 isolated', () => {
    activate('MOD-001')
    const role = saveRoleGrant(nadia(), { name: 'Hotel configuration administrator', businessId: 'bus-2001', permissions: ['property.configure'], scope: 'SITE', scopeIds: ['site-hbr'] })
    expect(role.ok).toBe(true)
    if (!role.ok) return
    expect(assignConfigurationRole(nadia(), role.data.id, 'bus-2001').ok).toBe(true)
    const foreign = saveProperty(nadia(), { name: 'Harbor Court', siteId: 'site-rvr', timezone: 'Asia/Dhaka' })
    expect(foreign.ok).toBe(false)
    const draft = saveProperty(nadia(), { name: 'Harbor Court', siteId: 'site-hbr', timezone: 'Asia/Dhaka' })
    expect(draft.ok).toBe(true)
    if (!draft.ok) return
    expect(draft.data.ref).toBe('PRP-HBR')
    expect(draft.data.status).toBe('DRAFT')
    expect(draft.data.businessDate ?? null).toBeNull()
    const active = activateProperty(nadia(), draft.data.id)
    expect(active.ok).toBe(true)
    if (!active.ok) return
    expect(active.data.businessDate).toBe('2026-12-27')
    const again = activateProperty(nadia(), draft.data.id)
    expect(again.ok).toBe(true)
    expect(loadDb().collections.properties.find((row) => row.id === 'prp-hbr')?.businessDate).toBe('2026-12-27')

    const building = saveLocation(nadia(), { title: 'Building A', locationType: 'Building', siteId: 'site-hbr', isActive: true })
    expect(building.ok).toBe(true)
    if (!building.ok) return
    const floor2 = saveLocation(nadia(), { title: 'Floor 2', locationType: 'Floor', parentId: building.data.id, siteId: 'site-hbr', isActive: true })
    const floor3 = saveLocation(nadia(), { title: 'Floor 3', locationType: 'Floor', parentId: building.data.id, siteId: 'site-hbr', isActive: true })
    expect(floor2.ok && floor3.ok).toBe(true)
    if (!floor2.ok || !floor3.ok) return
    const cycle = saveLocation(nadia(), { id: building.data.id, title: 'Building A', locationType: 'Building', parentId: floor2.data.id, siteId: 'site-hbr', isActive: true })
    expect(cycle.ok).toBe(false)

    expect(saveAccommodation(nadia(), { code: 'ACC-KING', name: 'King', active: true }).ok).toBe(true)
    expect(saveAccommodation(nadia(), { code: 'ACC-TWIN', name: 'Twin', active: true }).ok).toBe(true)
    const kingAcc = loadDb().collections.accommodationTypes.find((row) => row.ref === 'ACC-KING')
    const twinAcc = loadDb().collections.accommodationTypes.find((row) => row.ref === 'ACC-TWIN')
    activate('MOD-002')
    const extended = saveRoleGrant(nadia(), { id: role.data.id, name: 'Hotel configuration administrator', businessId: 'bus-2001', permissions: ['property.configure', 'rooms.configure'], scope: 'SITE', scopeIds: ['site-hbr'], expectedVersion: loadDb().collections.roles.find((row) => row.id === role.data.id)?.version })
    expect(extended.ok).toBe(true)
    expect(assignConfigurationRole(nadia(), role.data.id, 'bus-2001').ok).toBe(true)

    const king = saveRoomType(nadia(), { code: 'KING', name: 'King', category: 'Deluxe', accommodationTypeId: kingAcc!.id })
    const twin = saveRoomType(nadia(), { code: 'TWIN', name: 'Twin', category: 'Standard', accommodationTypeId: twinAcc!.id })
    expect(king.ok && twin.ok).toBe(true)
    if (!king.ok || !twin.ok) return
    expect(king.data.capacityId ?? null).toBeNull()
    const duplicateType = saveRoomType(nadia(), { code: 'KING', name: 'King', category: 'Deluxe', accommodationTypeId: kingAcc!.id })
    expect(duplicateType.ok).toBe(false)
    expect(capacityReadiness(nadia()).missing).toEqual(expect.arrayContaining(['KING', 'TWIN']))
    const bad = saveCapacity(nadia(), { roomTypeId: king.data.id, maxAdults: 2, maxChildren: 0, maxOccupancy: 1, enforce: true })
    expect(bad.ok).toBe(false)
    expect(saveCapacity(nadia(), { roomTypeId: king.data.id, maxAdults: 2, maxChildren: 1, maxOccupancy: 3, enforce: true }).ok).toBe(true)
    expect(saveCapacity(nadia(), { roomTypeId: twin.data.id, maxAdults: 2, maxChildren: 0, maxOccupancy: 2, enforce: true }).ok).toBe(true)
    expect(capacityReadiness(nadia()).ready).toBe(true)

    const room204 = saveRoom(nadia(), { number: '204', roomTypeId: king.data.id, floorId: floor2.data.id, active: true })
    expect(room204.ok).toBe(true)
    if (!room204.ok) return
    expect(room204.data.id).toBe('room-hbr-204')
    expect(room204.data.status).toBe('UNCONFIGURED')
    expect(room204.data.housekeepingCondition).toBe('Unconfigured')
    for (const number of ['205', '206', '207', '208', '209', '210', '212']) {
      expect(saveRoom(nadia(), { number, roomTypeId: king.data.id, floorId: floor2.data.id, active: true }).ok).toBe(true)
    }
    expect(saveRoom(nadia(), { number: '301', roomTypeId: twin.data.id, floorId: floor3.data.id, active: true }).ok).toBe(true)
    const activeRooms = loadDb().collections.rooms.filter((row) => row.businessId === 'bus-2001' && row.status !== 'INACTIVE')
    expect(activeRooms).toHaveLength(9)
    expect(activeRooms.filter((row) => row.roomType === 'KING')).toHaveLength(8)
    expect(saveRoom(nadia(), { number: '204', roomTypeId: king.data.id, floorId: floor2.data.id, active: true }).ok).toBe(false)
    expect(saveRoom(nadia(), { number: '211', roomTypeId: 'missing', floorId: floor2.data.id, active: true }).ok).toBe(false)
    expect(saveRoom(nadia(), { number: '211', roomTypeId: king.data.id, floorId: 'site-rvr', active: true }).ok).toBe(false)
    expect(loadDb().collections.rooms.filter((row) => row.ref === '211')).toHaveLength(0)

    for (const amenity of [['AM-AC', 'Air conditioning'], ['AM-SHOWER', 'Rain shower'], ['AM-DESK', 'Work desk'], ['AM-VIEW', 'City view']]) {
      expect(saveAmenity(nadia(), { code: amenity[0], name: amenity[1], appliesTo: 'Room', active: true }).ok).toBe(true)
    }
    const amenities = loadDb().collections.amenities.filter((row) => row.businessId === 'bus-2001')
    const before = loadDb().collections.rooms.filter((row) => row.businessId === 'bus-2001').length
    expect(assignAmenities(nadia(), 'room-hbr-204', amenities.map((row) => row.id)).ok).toBe(true)
    const deskAndAir = amenities.filter((row) => row.ref === 'AM-AC' || row.ref === 'AM-DESK').map((row) => row.id)
    expect(assignAmenities(nadia(), 'room-hbr-301', deskAndAir).ok).toBe(true)
    expect(loadDb().collections.rooms.filter((row) => row.businessId === 'bus-2001')).toHaveLength(before)
    const withoutView = amenities.filter((row) => row.ref !== 'AM-VIEW').map((row) => row.id)
    expect(assignAmenities(nadia(), 'room-hbr-204', withoutView).ok).toBe(true)
    expect(loadDb().collections.amenityAssignments.filter((row) => row.roomId === 'room-hbr-301')).toHaveLength(2)
    expect(loadDb().collections.amenityAssignments.filter((row) => row.roomId === 'room-hbr-204')).toHaveLength(3)

    const people = [
      ['EMP-200', 'Nadia Islam'],
      ['EMP-221', 'Laila Noor'],
      ['EMP-220', 'Rafiul Hasan'],
      ['EMP-222', 'Farzana Rahman'],
    ]
    for (const [identifier, displayName] of people) {
      expect(savePerson(nadia(), { identifier, displayName, propertyId: 'prp-hbr', department: 'Hotel', active: true }).ok).toBe(true)
    }
    expect(savePerson(nadia(), { identifier: 'EMP-290', displayName: 'Sabrina Quay', propertyId: 'prp-quay', department: 'Front office', active: true }).ok).toBe(false)
    expect(loadDb().collections.users.filter((row) => row.businessId === 'bus-2001')).toHaveLength(0)
    const stale = saveRoom(nadia(), { id: 'room-hbr-204', number: '204', roomTypeId: king.data.id, floorId: floor2.data.id, active: true, expectedVersion: 0 })
    expect(stale.ok).toBe(false)
    expect(loadDb().collections.rooms.find((row) => row.id === 'room-hbr-204')?.ref).toBe('204')

    const extra = saveRoom(nadia(), { number: '213', roomTypeId: king.data.id, floorId: floor2.data.id, active: true })
    expect(extra.ok).toBe(true)
    expect(loadDb().collections.rooms.filter((row) => row.businessId === 'bus-2001' && row.status !== 'INACTIVE')).toHaveLength(10)
    if (extra.ok) expect(setRoomActive(nadia(), extra.data.id, false, extra.data.version).ok).toBe(true)
    expect(loadDb().collections.rooms.filter((row) => row.businessId === 'bus-2001' && row.status !== 'INACTIVE')).toHaveLength(9)
    expect(loadDb().collections.rooms.find((row) => row.ref === '213')?.status).toBe('INACTIVE')

    selectBusiness(nadia(), 'bus-river')
    const river = nadia()
    expect(river.permissions).not.toContain('property.configure')
    expect(listAll(river, 'rooms')).toHaveLength(0)
    expect(listAll(river, 'properties')).toHaveLength(0)
    expect(loadDb().collections.employees.filter((row) => row.businessId === 'bus-river')).toHaveLength(0)
    expect(loadDb().collections.locations.filter((row) => row.businessId === 'bus-river')).toHaveLength(0)
    selectBusiness(nadia(), 'bus-2001')
    expect(loadDb().collections.rooms.filter((row) => row.businessId === 'bus-2001' && row.status !== 'INACTIVE')).toHaveLength(9)
    expect(loadDb().collections.roomTypes.filter((row) => row.businessId === 'bus-2001' && row.capacityId).length).toBe(2)
  })

  it('keeps a Harborline room on its original identifier and assignment', () => {
    resetDb('harborline')
    const supervisor = getActor('housekeeping_supervisor')
    const room = getRecord(supervisor, 'rooms', 'room-801')
    expect(room.ok).toBe(true)
    if (room.ok) expect(room.data.ref).toBe('801')
    expect(loadDb().collections.housekeepingAssignments.some((row) => row.roomId === 'room-801')).toBe(true)
    expect(loadDb().collections.rooms.some((row) => row.id === 'room-hbr-204')).toBe(false)
  })
})
