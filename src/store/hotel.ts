import { actorHas } from '../auth/actors'
import type { Actor, ApiResult, DemoDb, DemoRecord } from '../types/domain'
import { resolveWorkContext } from './context'
import { loadDb, newId, nowIso, saveDb } from './db'
import { moduleIsActive } from './eligibility'

export const DEMO_BUSINESS_DATE = '2026-12-27'

function fail<T>(status: 403 | 404 | 409 | 422, message: string, fields?: Record<string, string>): ApiResult<T> {
  return { ok: false, error: { status, message, fields } }
}

function audit(db: DemoDb, actor: Actor, action: string, collection: string, record: DemoRecord, comment: string): void {
  db.collections.auditEvents.unshift({
    id: newId('aud'),
    companyId: record.companyId,
    businessId: record.businessId ?? null,
    siteId: record.siteId ?? null,
    createdAt: nowIso(),
    updatedAt: nowIso(),
    createdBy: actor.userId,
    version: 1,
    status: 'RECORDED',
    ref: `AUD-${db.collections.auditEvents.length + 1}`,
    title: `${action} · ${record.ref}`,
    actorName: actor.name,
    action,
    module: 'hotel',
    targetCollection: collection,
    targetId: record.id,
    occurredAt: nowIso(),
    comment,
  })
}

function contextOf(actor: Actor) {
  const db = loadDb()
  const context = resolveWorkContext(actor, db)
  return { db, context }
}

function businessRecord(db: DemoDb, businessId: string | null) {
  return db.collections.businesses.find((row) => row.id === businessId) ?? null
}

function activeProperty(db: DemoDb, businessId: string | null) {
  return db.collections.properties.find((row) => row.businessId === businessId && row.status === 'ACTIVE') ?? null
}

function historyEntry(action: string, detail: string) {
  return { at: nowIso(), action, detail }
}

function pushHistory(record: DemoRecord, action: string, detail: string): void {
  const history = Array.isArray(record.history) ? [...record.history] : []
  history.unshift(historyEntry(action, detail))
  record.history = history
}

export function hotelScope(actor: Actor) {
  const { db, context } = contextOf(actor)
  const business = businessRecord(db, context.businessId)
  return { db, context, business }
}

export function listHotel(actor: Actor, collection: 'properties' | 'accommodationTypes' | 'roomTypes' | 'occupancyCapacities' | 'amenities' | 'amenityAssignments' | 'rooms' | 'employees' | 'locations' | 'roles'): DemoRecord[] {
  const { db, context } = contextOf(actor)
  if (!context.businessId) return []
  return db.collections[collection].filter((row) => row.businessId === context.businessId)
}

export function saveProperty(actor: Actor, input: {
  id?: string
  name: string
  siteId: string
  timezone: string
  expectedVersion?: number
}): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'property.configure')) return fail(403, 'Saving a property needs property.configure.')
  const { db, context } = contextOf(actor)
  if (!context.businessId || !context.companyId) return fail(409, 'Select a business before saving a property.')
  if (!moduleIsActive(db, actor, 'MOD-001', context.businessId)) return fail(409, 'MOD-001 must be active before property setup.')
  const name = input.name.trim()
  if (name.length < 2 || name.length > 80) return fail(422, 'Property name must be 2 to 80 characters.', { name: 'Property name must be 2 to 80 characters.' })
  const site = db.collections.sites.find((row) => row.id === input.siteId)
  if (!site || site.businessId !== context.businessId) return fail(422, 'The site belongs to another business.', { siteId: 'The site belongs to another business.' })
  if (!['Asia/Dhaka', 'Asia/Dubai', 'Europe/London', 'UTC'].includes(input.timezone)) return fail(422, 'Select a listed IANA timezone.', { timezone: 'Select a listed IANA timezone.' })
  const stamp = nowIso()
  if (input.id) {
    const current = db.collections.properties.find((row) => row.id === input.id && row.businessId === context.businessId)
    if (!current) return fail(404, 'Property not found.')
    if (input.expectedVersion != null && current.version !== input.expectedVersion) return fail(409, 'This property changed since you opened it. Refresh and try again.')
    current.title = name
    current.timezone = input.timezone
    current.updatedAt = stamp
    current.version = Number(current.version) + 1
    pushHistory(current, 'property.edit', 'Name or timezone updated. Business and site stayed the same.')
    audit(db, actor, 'property.edit', 'properties', current, 'Property edited.')
    saveDb(db)
    return { ok: true, data: current }
  }
  if (db.collections.properties.some((row) => row.businessId === context.businessId)) {
    return fail(409, 'This business already has a property.')
  }
  const business = businessRecord(db, context.businessId)
  const property: DemoRecord = {
    id: context.businessId === 'bus-2001' ? 'prp-hbr' : newId('prp'),
    companyId: context.companyId,
    businessId: context.businessId,
    siteId: site.id,
    createdAt: stamp,
    updatedAt: stamp,
    createdBy: actor.userId,
    version: 1,
    status: 'DRAFT',
    ref: context.businessId === 'bus-2001' ? 'PRP-HBR' : `PRP-${String(business?.ref ?? 'NEW')}`,
    title: name,
    timezone: input.timezone,
    currency: String(site.currency ?? 'BDT'),
    businessDate: null,
    businessDateOrigin: null,
    history: [historyEntry('property.create', 'Saved as Draft. No business date was created.')],
  }
  db.collections.properties.unshift(property)
  audit(db, actor, 'property.create', 'properties', property, 'Draft property saved.')
  saveDb(db)
  return { ok: true, data: property }
}

export function activateProperty(actor: Actor, propertyId: string, expectedVersion?: number): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'property.configure')) return fail(403, 'Activating a property needs property.configure.')
  const { db, context } = contextOf(actor)
  const property = db.collections.properties.find((row) => row.id === propertyId && row.businessId === context.businessId)
  if (!property) return fail(404, 'Property not found.')
  if (expectedVersion != null && property.version !== expectedVersion) return fail(409, 'This property changed since you opened it. Refresh and try again.')
  if (property.status === 'ACTIVE') return { ok: true, data: property }
  if (!property.title || !property.siteId || !property.timezone) return fail(422, 'Required property fields are missing.')
  property.status = 'ACTIVE'
  if (!property.businessDate) {
    property.businessDate = DEMO_BUSINESS_DATE
    property.businessDateOrigin = 'Initialized once when the property was activated'
    property.businessDateState = 'Open'
  }
  property.version = Number(property.version) + 1
  property.updatedAt = nowIso()
  pushHistory(property, 'property.activate', `Business date ${String(property.businessDate)} initialized once.`)
  audit(db, actor, 'property.activate', 'properties', property, 'Property activated. Business date initialized once.')
  saveDb(db)
  return { ok: true, data: property }
}

export function deactivateProperty(actor: Actor, propertyId: string, expectedVersion?: number): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'property.configure')) return fail(403, 'Deactivating a property needs property.configure.')
  const { db, context } = contextOf(actor)
  const property = db.collections.properties.find((row) => row.id === propertyId && row.businessId === context.businessId)
  if (!property) return fail(404, 'Property not found.')
  if (expectedVersion != null && property.version !== expectedVersion) return fail(409, 'This property changed since you opened it. Refresh and try again.')
  property.status = 'INACTIVE'
  property.version = Number(property.version) + 1
  property.updatedAt = nowIso()
  pushHistory(property, 'property.deactivate', 'New room setup stops. Existing records remain readable.')
  audit(db, actor, 'property.deactivate', 'properties', property, 'Property deactivated.')
  saveDb(db)
  return { ok: true, data: property }
}

export function saveAccommodation(actor: Actor, input: { id?: string; code: string; name: string; active: boolean; expectedVersion?: number }): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'property.configure')) return fail(403, 'Accommodation types need property.configure.')
  const { db, context } = contextOf(actor)
  const property = activeProperty(db, context.businessId)
  if (!property) return fail(409, 'An active property is required.')
  const code = input.code.trim().toUpperCase()
  const name = input.name.trim()
  if (!code) return fail(422, 'Code is required.', { code: 'Code is required.' })
  if (!name) return fail(422, 'Name is required.', { name: 'Name is required.' })
  const duplicate = db.collections.accommodationTypes.find((row) => row.propertyId === property.id && String(row.ref).toUpperCase() === code && row.id !== input.id)
  if (duplicate) return fail(409, 'Accommodation code must be unique in this property.', { code: 'Accommodation code must be unique in this property.' })
  const nameClash = db.collections.accommodationTypes.find((row) => row.propertyId === property.id && String(row.title).toLowerCase() === name.toLowerCase() && row.id !== input.id)
  if (nameClash) return fail(409, 'Accommodation name must be unique in this property.', { name: 'Accommodation name must be unique in this property.' })
  if (input.id) {
    const current = db.collections.accommodationTypes.find((row) => row.id === input.id && row.businessId === context.businessId)
    if (!current) return fail(404, 'Accommodation type not found.')
    if (input.expectedVersion != null && current.version !== input.expectedVersion) return fail(409, 'This accommodation type changed since you opened it.')
    if (!input.active && db.collections.roomTypes.some((row) => row.accommodationTypeId === current.id && row.status === 'ACTIVE')) {
      return fail(409, 'This accommodation type is referenced by an active room type.')
    }
    current.title = name
    current.status = input.active ? 'ACTIVE' : 'INACTIVE'
    current.version = Number(current.version) + 1
    current.updatedAt = nowIso()
    audit(db, actor, 'accommodation.save', 'accommodationTypes', current, 'Accommodation type saved.')
    saveDb(db)
    return { ok: true, data: current }
  }
  const record: DemoRecord = {
    id: newId('acc'),
    companyId: context.companyId,
    businessId: context.businessId,
    siteId: property.siteId,
    propertyId: property.id,
    createdAt: nowIso(),
    updatedAt: nowIso(),
    createdBy: actor.userId,
    version: 1,
    status: input.active ? 'ACTIVE' : 'INACTIVE',
    ref: code,
    title: name,
  }
  db.collections.accommodationTypes.unshift(record)
  audit(db, actor, 'accommodation.create', 'accommodationTypes', record, 'Accommodation type saved.')
  saveDb(db)
  return { ok: true, data: record }
}

export function saveRoomType(actor: Actor, input: {
  id?: string
  code: string
  name: string
  category: string
  accommodationTypeId: string
  active?: boolean
  expectedVersion?: number
}): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'rooms.configure')) return fail(403, 'Room types need rooms.configure.')
  const { db, context } = contextOf(actor)
  if (!moduleIsActive(db, actor, 'MOD-002', context.businessId)) return fail(409, 'MOD-002 must be active before room types.')
  const property = activeProperty(db, context.businessId)
  if (!property || property.status !== 'ACTIVE') return fail(409, 'An active property is required.')
  const code = input.code.trim().toUpperCase()
  const name = input.name.trim()
  const category = input.category.trim()
  if (!code) return fail(422, 'Room type code is required.', { code: 'Room type code is required.' })
  if (!name) return fail(422, 'Name is required.', { name: 'Name is required.' })
  if (!category) return fail(422, 'Category is required.', { category: 'Category is required.' })
  const accommodation = db.collections.accommodationTypes.find((row) => row.id === input.accommodationTypeId && row.propertyId === property.id)
  if (!accommodation || accommodation.status !== 'ACTIVE') return fail(422, 'Select an active accommodation type on this property.', { accommodationTypeId: 'Select an active accommodation type on this property.' })
  const duplicate = db.collections.roomTypes.find((row) => row.propertyId === property.id && String(row.ref).toUpperCase() === code && row.id !== input.id)
  if (duplicate) return fail(409, 'Room type code must be unique in this property.', { code: 'Room type code must be unique in this property.' })
  if (input.id) {
    const current = db.collections.roomTypes.find((row) => row.id === input.id && row.businessId === context.businessId)
    if (!current) return fail(404, 'Room type not found.')
    if (input.expectedVersion != null && current.version !== input.expectedVersion) return fail(409, 'This room type changed since you opened it.')
    if (input.active === false && db.collections.rooms.some((row) => row.roomTypeId === current.id && row.status !== 'INACTIVE')) {
      return fail(409, 'This room type is referenced by an active room.')
    }
    current.title = name
    current.category = category
    current.accommodationTypeId = accommodation.id
    if (input.active != null) current.status = input.active ? 'ACTIVE' : 'INACTIVE'
    current.version = Number(current.version) + 1
    current.updatedAt = nowIso()
    audit(db, actor, 'roomType.save', 'roomTypes', current, 'Room type saved. Capacity reference unchanged.')
    saveDb(db)
    return { ok: true, data: current }
  }
  const record: DemoRecord = {
    id: context.businessId === 'bus-2001' ? `rtype-${code.toLowerCase()}` : newId('rtype'),
    companyId: context.companyId,
    businessId: context.businessId,
    siteId: property.siteId,
    propertyId: property.id,
    createdAt: nowIso(),
    updatedAt: nowIso(),
    createdBy: actor.userId,
    version: 1,
    status: 'ACTIVE',
    ref: code,
    title: name,
    category,
    accommodationTypeId: accommodation.id,
    capacityId: null,
  }
  db.collections.roomTypes.unshift(record)
  audit(db, actor, 'roomType.create', 'roomTypes', record, 'Room type saved before capacity. No room was created.')
  saveDb(db)
  return { ok: true, data: record }
}

function whole(value: unknown, label: string, minimum: number): string | null {
  if (typeof value !== 'number' || !Number.isInteger(value) || value < minimum) return `${label} must be a whole number of ${minimum} or greater.`
  return null
}

export function saveCapacity(actor: Actor, input: {
  roomTypeId: string
  roomId?: string
  maxAdults: number
  maxChildren: number
  maxOccupancy: number
  enforce: boolean
  expectedVersion?: number
}): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'rooms.configure')) return fail(403, 'Capacity needs rooms.configure.')
  const { db, context } = contextOf(actor)
  const roomType = db.collections.roomTypes.find((row) => row.id === input.roomTypeId && row.businessId === context.businessId)
  if (!roomType) return fail(404, 'Room type not found.')
  const adultsError = whole(input.maxAdults, 'Maximum adults', 0)
  const childrenError = whole(input.maxChildren, 'Maximum children', 0)
  const occupancyError = whole(input.maxOccupancy, 'Maximum occupancy', 1)
  if (adultsError) return fail(422, adultsError, { maxAdults: adultsError })
  if (childrenError) return fail(422, childrenError, { maxChildren: childrenError })
  if (occupancyError) return fail(422, occupancyError, { maxOccupancy: occupancyError })
  if (input.maxOccupancy < input.maxAdults) {
    return fail(422, 'Maximum occupancy cannot be less than maximum adults.', { maxOccupancy: 'Maximum occupancy cannot be less than maximum adults.' })
  }
  if (input.roomId) {
    const room = db.collections.rooms.find((row) => row.id === input.roomId && row.businessId === context.businessId)
    if (!room || room.roomTypeId !== roomType.id) return fail(422, 'The room override must belong to this room type.')
  }
  const existing = db.collections.occupancyCapacities.find((row) => row.roomTypeId === roomType.id && (input.roomId ? row.roomId === input.roomId : !row.roomId) && row.businessId === context.businessId)
  if (existing && input.expectedVersion != null && existing.version !== input.expectedVersion) {
    return fail(409, 'This capacity changed since you opened it. The previous capacity remains.')
  }
  const stamp = nowIso()
  const record = existing ?? {
    id: newId('cap'),
    companyId: context.companyId,
    businessId: context.businessId,
    siteId: roomType.siteId,
    propertyId: roomType.propertyId,
    createdAt: stamp,
    updatedAt: stamp,
    createdBy: actor.userId,
    version: 0,
    status: 'ACTIVE',
    ref: input.roomId ? `CAP-${String(roomType.ref)}-${input.roomId}` : `CAP-${String(roomType.ref)}`,
    title: `${String(roomType.ref)} capacity`,
    roomTypeId: roomType.id,
    roomId: input.roomId ?? null,
  }
  record.maxAdults = input.maxAdults
  record.maxChildren = input.maxChildren
  record.maxOccupancy = input.maxOccupancy
  record.enforce = input.enforce
  record.version = Number(record.version) + 1
  record.updatedAt = stamp
  if (!existing) db.collections.occupancyCapacities.unshift(record)
  if (!input.roomId) {
    roomType.capacityId = record.id
    roomType.version = Number(roomType.version) + 1
    db.collections.rooms.filter((room) => room.roomTypeId === roomType.id && room.businessId === context.businessId && !room.capacityOverride).forEach((room) => {
      room.effectiveAdults = input.maxAdults
      room.effectiveChildren = input.maxChildren
      room.effectiveOccupancy = input.maxOccupancy
      room.capacitySource = `Room type ${String(roomType.ref)}`
    })
  } else {
    const room = db.collections.rooms.find((row) => row.id === input.roomId)
    if (room) {
      room.capacityOverride = true
      room.effectiveAdults = input.maxAdults
      room.effectiveChildren = input.maxChildren
      room.effectiveOccupancy = input.maxOccupancy
      room.capacitySource = `Room override on ${String(room.ref)}`
    }
  }
  audit(db, actor, 'capacity.save', 'occupancyCapacities', record, 'Capacity saved. Rooms without an override inherit the room type.')
  saveDb(db)
  return { ok: true, data: record }
}

export function capacityReadiness(actor: Actor): { ready: boolean; missing: string[] } {
  const { db, context } = contextOf(actor)
  const missing = db.collections.roomTypes
    .filter((row) => row.businessId === context.businessId && row.status === 'ACTIVE' && !row.capacityId)
    .map((row) => String(row.ref))
  return { ready: missing.length === 0, missing }
}

function floorOk(db: DemoDb, businessId: string, siteId: string, floorId: string): DemoRecord | null {
  const floor = db.collections.locations.find((row) => row.id === floorId)
  if (!floor || floor.businessId !== businessId || floor.siteId !== siteId) return null
  const type = String(floor.locationType ?? '')
  if (type !== 'Floor' && type !== 'FLOOR') return null
  if (floor.status !== 'ACTIVE' && floor.isActive === false) return null
  if (floor.isActive === false) return null
  return floor
}

export function saveRoom(actor: Actor, input: {
  id?: string
  number: string
  roomTypeId: string
  floorId: string
  active: boolean
  expectedVersion?: number
}): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'rooms.configure')) return fail(403, 'Rooms need rooms.configure.')
  const { db, context } = contextOf(actor)
  const property = db.collections.properties.find((row) => row.businessId === context.businessId)
  if (!property || property.status !== 'ACTIVE') return fail(409, 'An active property is required before rooms.')
  const number = input.number.trim()
  if (!number) return fail(422, 'Room number is required.', { number: 'Room number is required.' })
  const roomType = db.collections.roomTypes.find((row) => row.id === input.roomTypeId && row.businessId === context.businessId)
  if (!roomType || roomType.status !== 'ACTIVE') return fail(422, 'Select an active room type on this property.', { roomTypeId: 'Select an active room type on this property.' })
  const floor = floorOk(db, String(context.businessId), String(property.siteId), input.floorId)
  if (!floor) return fail(422, 'Select an active floor on this property.', { floorId: 'Select an active floor on this property.' })
  const duplicate = db.collections.rooms.find((row) => row.propertyId === property.id && String(row.ref) === number && row.id !== input.id)
  if (duplicate) return fail(409, 'Room number must be unique in this property.', { number: 'Room number must be unique in this property.' })
  if (input.id) {
    const current = db.collections.rooms.find((row) => row.id === input.id && row.businessId === context.businessId)
    if (!current) return fail(404, 'Room not found.')
    if (input.expectedVersion != null && current.version !== input.expectedVersion) return fail(409, 'This room changed since you opened it. Refresh and try again.')
    current.ref = number
    current.title = `Room ${number}`
    current.roomTypeId = roomType.id
    current.roomType = String(roomType.ref)
    current.floorId = floor.id
    current.locationId = floor.id
    current.activeFlag = input.active
    current.status = input.active ? String(current.housekeepingCondition === 'Unconfigured' ? 'UNCONFIGURED' : current.status) : 'INACTIVE'
    if (!input.active) current.status = 'INACTIVE'
    current.version = Number(current.version) + 1
    current.updatedAt = nowIso()
    pushHistory(current, 'room.edit', 'Room updated. Housekeeping condition was not set Ready.')
    audit(db, actor, 'room.edit', 'rooms', current, 'Room edited.')
    saveDb(db)
    return { ok: true, data: current }
  }
  const capacity = db.collections.occupancyCapacities.find((row) => row.id === roomType.capacityId)
  const id = context.businessId === 'bus-2001' ? `room-hbr-${number}` : newId('room')
  const record: DemoRecord = {
    id,
    companyId: context.companyId,
    businessId: context.businessId,
    siteId: property.siteId,
    propertyId: property.id,
    createdAt: nowIso(),
    updatedAt: nowIso(),
    createdBy: actor.userId,
    version: 1,
    status: input.active ? 'UNCONFIGURED' : 'INACTIVE',
    ref: number,
    title: `Room ${number}`,
    roomNumber: number,
    roomType: String(roomType.ref),
    roomTypeId: roomType.id,
    floorId: floor.id,
    locationId: floor.id,
    activeFlag: input.active,
    housekeepingCondition: 'Unconfigured',
    occupancy: 'Unknown',
    restriction: null,
    capacityOverride: false,
    effectiveAdults: capacity?.maxAdults ?? null,
    effectiveChildren: capacity?.maxChildren ?? null,
    effectiveOccupancy: capacity?.maxOccupancy ?? null,
    capacitySource: capacity ? `Room type ${String(roomType.ref)}` : 'Missing capacity reference',
    history: [historyEntry('room.create', 'Physical room saved. It is not clean, released, or available for sale.')],
  }
  db.collections.rooms.unshift(record)
  audit(db, actor, 'room.create', 'rooms', record, 'Room created without a Ready or available state.')
  saveDb(db)
  return { ok: true, data: record }
}

export function setRoomActive(actor: Actor, roomId: string, active: boolean, expectedVersion?: number): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'rooms.configure')) return fail(403, 'Rooms need rooms.configure.')
  const { db, context } = contextOf(actor)
  const room = db.collections.rooms.find((row) => row.id === roomId && row.businessId === context.businessId)
  if (!room) return fail(404, 'Room not found.')
  if (expectedVersion != null && room.version !== expectedVersion) return fail(409, 'This room changed since you opened it. Refresh and try again.')
  room.activeFlag = active
  room.status = active ? 'UNCONFIGURED' : 'INACTIVE'
  if (active && room.housekeepingCondition && room.housekeepingCondition !== 'Unconfigured') room.status = String(room.housekeepingCondition).toUpperCase()
  room.version = Number(room.version) + 1
  room.updatedAt = nowIso()
  pushHistory(room, active ? 'room.reactivate' : 'room.deactivate', active ? 'Room reactivated. A maintenance restriction is not cleared.' : 'Room deactivated. History remains.')
  audit(db, actor, active ? 'room.reactivate' : 'room.deactivate', 'rooms', room, active ? 'Room reactivated.' : 'Room deactivated.')
  saveDb(db)
  return { ok: true, data: room }
}

export function saveAmenity(actor: Actor, input: { id?: string; code: string; name: string; appliesTo: string; active: boolean; expectedVersion?: number }): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'rooms.configure')) return fail(403, 'Amenities need rooms.configure.')
  const { db, context } = contextOf(actor)
  const property = activeProperty(db, context.businessId)
  if (!property) return fail(409, 'An active property is required.')
  const code = input.code.trim().toUpperCase()
  const name = input.name.trim()
  if (!code || !name) return fail(422, 'Amenity code and name are required.')
  if (input.appliesTo !== 'Room' && input.appliesTo !== 'Room type') return fail(422, 'Applies to must be Room or Room type.')
  const duplicate = db.collections.amenities.find((row) => row.propertyId === property.id && String(row.ref) === code && row.id !== input.id)
  if (duplicate) return fail(409, 'Amenity code must be unique in this property.')
  if (input.id) {
    const current = db.collections.amenities.find((row) => row.id === input.id && row.businessId === context.businessId)
    if (!current) return fail(404, 'Amenity not found.')
    if (input.expectedVersion != null && current.version !== input.expectedVersion) return fail(409, 'This amenity changed since you opened it.')
    current.title = name
    current.appliesTo = input.appliesTo
    current.status = input.active ? 'ACTIVE' : 'INACTIVE'
    current.version = Number(current.version) + 1
    current.updatedAt = nowIso()
    saveDb(db)
    return { ok: true, data: current }
  }
  const record: DemoRecord = {
    id: newId('amn'),
    companyId: context.companyId,
    businessId: context.businessId,
    siteId: property.siteId,
    propertyId: property.id,
    createdAt: nowIso(),
    updatedAt: nowIso(),
    createdBy: actor.userId,
    version: 1,
    status: input.active ? 'ACTIVE' : 'INACTIVE',
    ref: code,
    title: name,
    appliesTo: input.appliesTo,
  }
  db.collections.amenities.unshift(record)
  audit(db, actor, 'amenity.create', 'amenities', record, 'Amenity saved. Inventory counts are unchanged.')
  saveDb(db)
  return { ok: true, data: record }
}

export function assignAmenities(actor: Actor, roomId: string, amenityIds: string[]): ApiResult<DemoRecord[]> {
  if (!actorHas(actor, 'rooms.configure')) return fail(403, 'Amenities need rooms.configure.')
  const { db, context } = contextOf(actor)
  const room = db.collections.rooms.find((row) => row.id === roomId && row.businessId === context.businessId)
  if (!room) return fail(404, 'Room not found.')
  const beforeCount = db.collections.rooms.filter((row) => row.businessId === context.businessId && row.activeFlag !== false).length
  const chosen = amenityIds.map((id) => db.collections.amenities.find((row) => row.id === id && row.businessId === context.businessId))
  if (chosen.some((row) => !row || row.status !== 'ACTIVE')) return fail(422, 'Select active amenities on this property.')
  db.collections.amenityAssignments = db.collections.amenityAssignments.filter((row) => !(row.roomId === room.id && row.businessId === context.businessId))
  const saved = chosen.map((amenity) => {
    const record: DemoRecord = {
      id: newId('asg'),
      companyId: context.companyId,
      businessId: context.businessId,
      siteId: room.siteId,
      propertyId: room.propertyId,
      createdAt: nowIso(),
      updatedAt: nowIso(),
      createdBy: actor.userId,
      version: 1,
      status: 'ACTIVE',
      ref: `${room.ref}-${String(amenity?.ref)}`,
      title: String(amenity?.title),
      roomId: room.id,
      amenityId: amenity?.id,
    }
    db.collections.amenityAssignments.unshift(record)
    return record
  })
  pushHistory(room, 'amenity.assign', `Amenities saved: ${saved.map((row) => row.title).join(', ') || 'none'}.`)
  const afterCount = db.collections.rooms.filter((row) => row.businessId === context.businessId && row.activeFlag !== false).length
  if (afterCount !== beforeCount) return fail(409, 'Amenity save must leave inventory counts unchanged.')
  audit(db, actor, 'amenity.assign', 'rooms', room, 'Room amenities saved. Inventory count unchanged.')
  saveDb(db)
  return { ok: true, data: saved }
}

export function savePerson(actor: Actor, input: {
  id?: string
  identifier: string
  displayName: string
  propertyId: string
  department: string
  active: boolean
  expectedVersion?: number
}): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'core.user.create')) return fail(403, 'Saving a person needs core.user.create.')
  const { db, context } = contextOf(actor)
  if (!context.businessId) return fail(409, 'Select a business before saving a person.')
  const identifier = input.identifier.trim().toUpperCase()
  const displayName = input.displayName.trim()
  const department = input.department.trim()
  if (!identifier) return fail(422, 'Person identifier is required.', { identifier: 'Person identifier is required.' })
  if (!displayName) return fail(422, 'Display name is required.', { displayName: 'Display name is required.' })
  if (!department) return fail(422, 'Department is required.', { department: 'Department is required.' })
  const property = db.collections.properties.find((row) => row.id === input.propertyId)
  if (!property || property.businessId !== context.businessId) return fail(422, 'The property belongs to another business.', { propertyId: 'The property belongs to another business.' })
  const duplicate = db.collections.employees.find((row) => row.businessId === context.businessId && String(row.employeeNo ?? row.ref).toUpperCase() === identifier && row.id !== input.id)
  if (duplicate) return fail(409, 'Person identifier must be unique in this business.', { identifier: 'Person identifier must be unique in this business.' })
  if (input.id) {
    const current = db.collections.employees.find((row) => row.id === input.id)
    if (!current || current.businessId !== context.businessId) return fail(403, 'This person is outside the current business.')
    if (input.expectedVersion != null && current.version !== input.expectedVersion) return fail(409, 'This person changed since you opened it. Refresh and try again.')
    current.title = displayName
    current.propertyId = property.id
    current.departmentName = department
    current.status = input.active ? 'ACTIVE' : 'INACTIVE'
    current.version = Number(current.version) + 1
    current.updatedAt = nowIso()
    audit(db, actor, 'person.edit', 'employees', current, 'Person updated. No login was created.')
    saveDb(db)
    return { ok: true, data: current }
  }
  const [firstName, ...rest] = displayName.split(' ')
  const record: DemoRecord = {
    id: context.businessId === 'bus-2001' ? `emp-${identifier.toLowerCase()}` : newId('emp'),
    companyId: context.companyId,
    businessId: context.businessId,
    siteId: property.siteId,
    propertyId: property.id,
    createdAt: nowIso(),
    updatedAt: nowIso(),
    createdBy: actor.userId,
    version: 1,
    status: input.active ? 'ACTIVE' : 'INACTIVE',
    ref: identifier,
    employeeNo: identifier,
    title: displayName,
    firstName,
    lastName: rest.join(' '),
    departmentName: department,
    personKind: 'MINIMUM',
    linkedUserId: null,
  }
  db.collections.employees.unshift(record)
  audit(db, actor, 'person.create', 'employees', record, 'Minimum person saved. No login, payroll, or attendance grant.')
  saveDb(db)
  return { ok: true, data: record }
}

export function personMatches(actor: Actor, personId: string): { ambiguous: boolean; matches: string[] } {
  const { db, context } = contextOf(actor)
  const person = db.collections.employees.find((row) => row.id === personId && row.businessId === context.businessId)
  if (!person) return { ambiguous: false, matches: [] }
  const hrActive = moduleIsActive(db, actor, 'MOD-029', context.businessId)
  if (!hrActive) return { ambiguous: false, matches: [] }
  const matches = db.collections.employees.filter((row) => row.id !== person.id && row.businessId === context.businessId && String(row.title).toLowerCase() === String(person.title).toLowerCase())
  return { ambiguous: matches.length > 0, matches: matches.map((row) => row.id) }
}

export function assignConfigurationRole(actor: Actor, roleId: string, businessId: string): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'core.role.manage')) return fail(403, 'Assigning a role needs role authority.')
  const db = loadDb()
  const admin = db.collections.tenantAdmins.find((row) => row.id === actor.userId)
  const role = db.collections.roles.find((row) => row.id === roleId && row.businessId === businessId)
  if (!admin || !role) return fail(404, 'Administrator or role not found.')
  const before = Array.isArray(admin.permissions) ? admin.permissions.map(String) : []
  const roleIds = Array.isArray(admin.roleIds) ? admin.roleIds.map(String) : []
  admin.roleIds = [...new Set([...roleIds, roleId])]
  const granted = (admin.roleIds as string[]).flatMap((id) => {
    const item = db.collections.roles.find((row) => row.id === id)
    return Array.isArray(item?.permissions) ? item.permissions.map(String) : []
  })
  admin.permissions = [...new Set([...before.filter((code) => code.startsWith('core.')), ...granted])]
  const membership = db.collections.memberships.find((row) => row.userId === admin.id && row.businessId === businessId)
  if (membership) {
    membership.role = role.id
    membership.scope = String(role.scopeType ?? 'SITE')
  }
  const after = Array.isArray(admin.permissions) ? admin.permissions.map(String) : []
  audit(db, actor, 'role.assign', 'tenantAdmins', admin, `Actor ${actor.userId} assigned ${roleId} to ${admin.id} in ${businessId}. Before ${before.join(', ')}. After ${after.join(', ')}.`)
  saveDb(db)
  return { ok: true, data: admin }
}

export function roomAmenities(actor: Actor, roomId: string): DemoRecord[] {
  const { db, context } = contextOf(actor)
  const ids = db.collections.amenityAssignments.filter((row) => row.roomId === roomId && row.businessId === context.businessId).map((row) => String(row.amenityId))
  return db.collections.amenities.filter((row) => ids.includes(row.id) && row.businessId === context.businessId)
}
