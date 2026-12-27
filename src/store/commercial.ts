import { actorHas } from '../auth/actors'
import type { Actor, ApiResult, DemoDb, DemoRecord } from '../types/domain'
import { resolveWorkContext } from './context'
import { loadDb, newId, nowIso, saveDb } from './db'
import { moduleIsActive } from './eligibility'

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

function pushHistory(record: DemoRecord, action: string, detail: string): void {
  const history = Array.isArray(record.history) ? [...record.history] : []
  history.unshift({ at: nowIso(), action, detail })
  record.history = history
}

function scope(actor: Actor) {
  const db = loadDb()
  const context = resolveWorkContext(actor, db)
  const property = db.collections.properties.find((row) => row.businessId === context.businessId && row.status === 'ACTIVE') ?? null
  return { db, context, property }
}

function dateOk(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const [year, month, day] = value.split('-').map(Number)
  const date = new Date(Date.UTC(year, month - 1, day))
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day
}

function overlaps(aFrom: string, aTo: string, bFrom: string, bTo: string): boolean {
  return aFrom <= bTo && bFrom <= aTo
}

function addDays(iso: string, days: number): string {
  const date = new Date(`${iso}T00:00:00Z`)
  date.setUTCDate(date.getUTCDate() + days)
  return date.toISOString().slice(0, 10)
}

function base(actor: Actor, property: DemoRecord, ref: string, title: string, status: string): DemoRecord {
  return {
    id: newId('com'),
    companyId: property.companyId,
    businessId: property.businessId,
    siteId: property.siteId,
    propertyId: property.id,
    createdAt: nowIso(),
    updatedAt: nowIso(),
    createdBy: actor.userId,
    version: 1,
    status,
    ref,
    title,
    history: [],
  }
}

function requireModule(actor: Actor, moduleId: string, permission: string, label: string): ApiResult<never> | null {
  if (!actorHas(actor, permission)) return fail(403, `${label} needs ${permission}.`)
  const { db, context } = scope(actor)
  if (!moduleIsActive(db, actor, moduleId, context.businessId)) return fail(409, `${label} needs ${moduleId} active.`)
  return null
}

export function listCommercial(actor: Actor, collection: 'ratePlans' | 'rateSchedules' | 'ratePackages' | 'sellLimits' | 'stayRestrictions' | 'reservationPolicies' | 'groupPolicies' | 'propertyPolicies' | 'configurationExceptions'): DemoRecord[] {
  const { db, context } = scope(actor)
  if (!context.businessId) return []
  return db.collections[collection].filter((row) => row.businessId === context.businessId)
}

export function saveRatePlan(actor: Actor, input: {
  id?: string
  code: string
  name: string
  sellFrom: string
  sellTo: string
  roomTypeIds: string[]
  expectedVersion?: number
}): ApiResult<DemoRecord> {
  const denied = requireModule(actor, 'MOD-003', 'rates.configure', 'Rate plans')
  if (denied) return denied
  const { db, context, property } = scope(actor)
  if (!property) return fail(409, 'An active property is required.')
  const code = input.code.trim().toUpperCase()
  const name = input.name.trim()
  if (!code) return fail(422, 'Rate plan code is required.', { code: 'Rate plan code is required.' })
  if (!name) return fail(422, 'Rate plan name is required.', { name: 'Rate plan name is required.' })
  if (!dateOk(input.sellFrom) || !dateOk(input.sellTo)) return fail(422, 'Sell dates must be valid dates.', { sellFrom: 'Enter a valid sell-from date.', sellTo: 'Enter a valid sell-to date.' })
  if (input.sellTo < input.sellFrom) return fail(422, 'Sell to must be on or after sell from.', { sellTo: 'Sell to must be on or after sell from.' })
  if (!input.roomTypeIds.length) return fail(422, 'Select at least one eligible room type.', { roomTypeIds: 'Select at least one eligible room type.' })
  const types = input.roomTypeIds.map((id) => db.collections.roomTypes.find((row) => row.id === id))
  if (types.some((row) => !row || row.businessId !== context.businessId || row.status !== 'ACTIVE')) {
    return fail(422, 'Eligible room types must be active room types on this property.', { roomTypeIds: 'Eligible room types must be active room types on this property.' })
  }
  const duplicate = db.collections.ratePlans.find((row) => row.propertyId === property.id && String(row.ref) === code && row.id !== input.id)
  if (duplicate) return fail(409, 'Rate plan code must be unique in this property.', { code: 'Rate plan code must be unique in this property.' })
  if (input.id) {
    const current = db.collections.ratePlans.find((row) => row.id === input.id && row.businessId === context.businessId)
    if (!current) return fail(404, 'Rate plan not found.')
    if (input.expectedVersion != null && current.version !== input.expectedVersion) return fail(409, 'This rate plan changed since you opened it. Refresh and try again.')
    current.title = name
    current.sellFrom = input.sellFrom
    current.sellTo = input.sellTo
    current.roomTypeIds = input.roomTypeIds
    current.version = Number(current.version) + 1
    current.updatedAt = nowIso()
    pushHistory(current, 'ratePlan.edit', `${code} updated.`)
    audit(db, actor, 'ratePlan.edit', 'ratePlans', current, 'Rate plan updated.')
    saveDb(db)
    return { ok: true, data: current }
  }
  const record = base(actor, property, code, name, 'DRAFT')
  record.sellFrom = input.sellFrom
  record.sellTo = input.sellTo
  record.roomTypeIds = input.roomTypeIds
  record.currency = property.currency
  pushHistory(record, 'ratePlan.create', `${code} saved as Draft.`)
  db.collections.ratePlans.unshift(record)
  audit(db, actor, 'ratePlan.create', 'ratePlans', record, 'Rate plan saved as Draft.')
  saveDb(db)
  return { ok: true, data: record }
}

export function saveRateSchedule(actor: Actor, input: {
  id?: string
  ratePlanId: string
  roomTypeId: string
  stayFrom: string
  stayTo: string
  amount: number
  expectedVersion?: number
}): ApiResult<DemoRecord> {
  const denied = requireModule(actor, 'MOD-003', 'rates.configure', 'Pricing')
  if (denied) return denied
  const { db, context, property } = scope(actor)
  if (!property) return fail(409, 'An active property is required.')
  const existing = input.id ? db.collections.rateSchedules.find((row) => row.id === input.id && row.businessId === context.businessId) : null
  const planId = input.ratePlanId || (existing ? String(existing.ratePlanId) : '')
  const plan = db.collections.ratePlans.find((row) => row.id === planId && row.businessId === context.businessId)
  if (!plan) return fail(404, 'Rate plan not found.')
  if (plan.status === 'INACTIVE') return fail(409, 'An inactive rate plan cannot receive a new price.')
  const roomType = db.collections.roomTypes.find((row) => row.id === input.roomTypeId)
  if (!roomType || roomType.businessId !== context.businessId) return fail(422, 'The room type belongs to another property.', { roomTypeId: 'The room type belongs to another property.' })
  const eligible = Array.isArray(plan.roomTypeIds) ? plan.roomTypeIds.map(String) : []
  if (!eligible.includes(roomType.id) || roomType.status !== 'ACTIVE') return fail(422, 'Select an eligible active room type on this plan.', { roomTypeId: 'Select an eligible active room type on this plan.' })
  if (!dateOk(input.stayFrom) || !dateOk(input.stayTo) || input.stayTo < input.stayFrom) return fail(422, 'Stay dates must be ordered valid dates.', { stayTo: 'Stay to must be on or after stay from.' })
  if (input.stayFrom < String(plan.sellFrom) || input.stayTo > String(plan.sellTo)) return fail(422, 'Stay dates must sit inside the sell window.', { stayFrom: 'Stay dates must sit inside the sell window.' })
  if (typeof input.amount !== 'number' || !Number.isFinite(input.amount) || input.amount < 0) return fail(422, 'Nightly amount must be zero or greater.', { amount: 'Nightly amount must be zero or greater.' })
  const siblings = db.collections.rateSchedules.filter((row) => row.ratePlanId === plan.id && row.roomTypeId === roomType.id && row.id !== input.id && row.status !== 'INACTIVE')
  if (siblings.some((row) => String(row.stayFrom) === input.stayFrom && String(row.stayTo) === input.stayTo)) {
    return fail(409, 'That stay range is already priced for this room type.', { stayFrom: 'That stay range is already priced for this room type.' })
  }
  const overlap = siblings.filter((row) => overlaps(input.stayFrom, input.stayTo, String(row.stayFrom), String(row.stayTo)))
  const stamp = nowIso()
  if (input.id) {
    const current = db.collections.rateSchedules.find((row) => row.id === input.id && row.businessId === context.businessId)
    if (!current) return fail(404, 'Pricing schedule not found.')
    if (input.expectedVersion != null && current.version !== input.expectedVersion) return fail(409, 'This schedule changed since you opened it. The previous price remains.')
    current.stayFrom = input.stayFrom
    current.stayTo = input.stayTo
    current.roomTypeId = roomType.id
    current.amount = input.amount
    current.currency = property.currency
    current.overlap = overlap.length > 0
    current.version = Number(current.version) + 1
    current.updatedAt = stamp
    pushHistory(current, 'rateSchedule.edit', `${String(roomType.ref)} ${input.amount} ${String(property.currency)} for ${input.stayFrom} to ${input.stayTo}.`)
    overlap.forEach((row) => { row.overlap = true })
    audit(db, actor, 'rateSchedule.edit', 'rateSchedules', current, 'Pricing schedule updated.')
    saveDb(db)
    return { ok: true, data: current }
  }
  const record = base(actor, property, `${String(plan.ref)}-${String(roomType.ref)}`, `${String(plan.ref)} ${String(roomType.ref)}`, 'ACTIVE')
  record.ratePlanId = plan.id
  record.roomTypeId = roomType.id
  record.stayFrom = input.stayFrom
  record.stayTo = input.stayTo
  record.amount = input.amount
  record.currency = property.currency
  record.overlap = overlap.length > 0
  overlap.forEach((row) => { row.overlap = true })
  pushHistory(record, 'rateSchedule.create', `${String(roomType.ref)} ${input.amount} ${String(property.currency)}.`)
  db.collections.rateSchedules.unshift(record)
  audit(db, actor, 'rateSchedule.create', 'rateSchedules', record, overlap.length ? 'Pricing saved and flagged as an overlapping schedule. Proposed resolution rule.' : 'Pricing schedule saved.')
  saveDb(db)
  return { ok: true, data: record }
}

export function setRatePlanState(actor: Actor, planId: string, status: 'ACTIVE' | 'INACTIVE', expectedVersion?: number): ApiResult<DemoRecord> {
  const denied = requireModule(actor, 'MOD-003', 'rates.configure', 'Rate plans')
  if (denied) return denied
  const { db, context } = scope(actor)
  const plan = db.collections.ratePlans.find((row) => row.id === planId && row.businessId === context.businessId)
  if (!plan) return fail(404, 'Rate plan not found.')
  if (expectedVersion != null && plan.version !== expectedVersion) return fail(409, 'This rate plan changed since you opened it.')
  if (status === 'ACTIVE') {
    const eligible = Array.isArray(plan.roomTypeIds) ? plan.roomTypeIds.map(String) : []
    const missing = eligible.filter((typeId) => !db.collections.rateSchedules.some((row) => row.ratePlanId === plan.id && row.roomTypeId === typeId && row.status !== 'INACTIVE'))
    if (missing.length) return fail(409, 'Activation needs a pricing schedule for every eligible room type.')
    if (db.collections.rateSchedules.some((row) => row.ratePlanId === plan.id && row.overlap)) return fail(409, 'Resolve overlapping pricing schedules before activation.')
  }
  plan.status = status
  plan.version = Number(plan.version) + 1
  plan.updatedAt = nowIso()
  pushHistory(plan, status === 'ACTIVE' ? 'ratePlan.activate' : 'ratePlan.deactivate', status === 'ACTIVE' ? 'Rate plan activated.' : 'Future selection stopped. History remains.')
  audit(db, actor, status === 'ACTIVE' ? 'ratePlan.activate' : 'ratePlan.deactivate', 'ratePlans', plan, status === 'ACTIVE' ? 'Rate plan activated.' : 'Rate plan deactivated.')
  saveDb(db)
  return { ok: true, data: plan }
}

export function attachPackage(actor: Actor, input: {
  ratePlanId: string
  code: string
  name: string
  inclusion: string
  supplement: number
  chargeBasis: string
}): ApiResult<DemoRecord> {
  const denied = requireModule(actor, 'MOD-003', 'rates.configure', 'Packages')
  if (denied) return denied
  const { db, context, property } = scope(actor)
  if (!property) return fail(409, 'An active property is required.')
  const plan = db.collections.ratePlans.find((row) => row.id === input.ratePlanId && row.businessId === context.businessId)
  if (!plan) return fail(404, 'Rate plan not found.')
  if (plan.status !== 'ACTIVE') return fail(409, `Attach a package only to an active rate plan. ${String(plan.ref)} is ${String(plan.status)}.`)
  const code = input.code.trim().toUpperCase()
  const name = input.name.trim()
  const inclusion = input.inclusion.trim()
  if (!code || !name || !inclusion) return fail(422, 'Package code, name, and inclusion are required.')
  if (!['Per stay', 'Per night', 'Per adult per night'].includes(input.chargeBasis)) return fail(422, 'Choose a proposed charge basis.')
  if (typeof input.supplement !== 'number' || input.supplement < 0) return fail(422, 'Supplement must be zero or greater.', { supplement: 'Supplement must be zero or greater.' })
  const duplicate = db.collections.ratePackages.find((row) => row.propertyId === property.id && String(row.ref) === code)
  if (duplicate) return fail(409, 'Package code must be unique in this property.')
  const record = base(actor, property, code, name, 'ACTIVE')
  record.ratePlanId = plan.id
  record.inclusion = inclusion
  record.supplement = input.supplement
  record.chargeBasis = input.chargeBasis
  record.currency = property.currency
  pushHistory(record, 'package.attach', `${code} attached to ${String(plan.ref)}.`)
  pushHistory(plan, 'package.attach', `${code} attached.`)
  db.collections.ratePackages.unshift(record)
  audit(db, actor, 'package.attach', 'ratePackages', record, `Package attached to ${String(plan.ref)} only.`)
  saveDb(db)
  return { ok: true, data: record }
}

function exceptionKey(businessId: string, roomTypeId: string, date: string): string {
  return `${businessId}:${roomTypeId}:${date}:sell-limit`
}

export function saveSellLimit(actor: Actor, input: { roomTypeId: string; date: string; limit: number; reason?: string }): ApiResult<DemoRecord> {
  const denied = requireModule(actor, 'MOD-003', 'rooms.configure', 'Sell limits')
  if (denied) return denied
  const { db, context, property } = scope(actor)
  if (!property || !context.businessId) return fail(409, 'An active property is required.')
  const roomType = db.collections.roomTypes.find((row) => row.id === input.roomTypeId)
  if (!roomType || roomType.businessId !== context.businessId || roomType.status !== 'ACTIVE') {
    recordLimitException(db, actor, property, input, 'Room type is missing or inactive.')
    return fail(422, 'Select an active room type on this property.', { roomTypeId: 'Select an active room type on this property.' })
  }
  if (!dateOk(input.date)) return fail(422, 'Enter a valid date.', { date: 'Enter a valid date.' })
  const current = db.collections.sellLimits.find((row) => row.businessId === context.businessId && row.roomTypeId === roomType.id && row.date === input.date)
  if (!Number.isInteger(input.limit) || input.limit < 0) {
    recordLimitException(db, actor, property, { ...input, roomTypeId: roomType.id }, `Rejected sell limit ${String(input.limit)}.`)
    return fail(422, 'Sell limit must be a whole number of zero or greater.', { limit: 'Sell limit must be a whole number of zero or greater.' })
  }
  if (current && !String(input.reason ?? '').trim()) return fail(422, 'Enter a reason when changing a saved sell limit.', { reason: 'Enter a reason when changing a saved sell limit.' })
  const record = current ?? base(actor, property, `${String(roomType.ref)}-${input.date}`, `${String(roomType.ref)} ${input.date}`, 'ACTIVE')
  record.roomTypeId = roomType.id
  record.date = input.date
  record.limit = input.limit
  record.reason = String(input.reason ?? '').trim()
  record.version = current ? Number(current.version) + 1 : 1
  record.updatedAt = nowIso()
  pushHistory(record, 'sellLimit.save', `Sell limit ${input.limit}. ${record.reason || 'No reason entered.'}`)
  if (!current) db.collections.sellLimits.unshift(record)
  audit(db, actor, 'sellLimit.save', 'sellLimits', record, `Sell limit saved for ${String(roomType.ref)} on ${input.date}.`)
  saveDb(db)
  return { ok: true, data: record }
}

function recordLimitException(db: DemoDb, actor: Actor, property: DemoRecord, input: { roomTypeId: string; date: string; limit: number }, detail: string): void {
  const key = exceptionKey(String(property.businessId), input.roomTypeId, input.date)
  const open = db.collections.configurationExceptions.find((row) => row.fingerprint === key && row.status === 'OPEN')
  if (open) {
    open.attemptedValue = input.limit
    open.updatedAt = nowIso()
    saveDb(db)
    return
  }
  const record = base(actor, property, `EX-${db.collections.configurationExceptions.length + 1}`, 'Sell limit rejected', 'OPEN')
  record.fingerprint = key
  record.recordKind = 'sellLimit'
  record.roomTypeId = input.roomTypeId
  record.date = input.date
  record.attemptedValue = input.limit
  record.detail = detail
  pushHistory(record, 'exception.open', detail)
  db.collections.configurationExceptions.unshift(record)
  audit(db, actor, 'exception.open', 'configurationExceptions', record, detail)
  saveDb(db)
}

export function resolveException(actor: Actor, exceptionId: string): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'rooms.configure') && !actorHas(actor, 'property.configure')) return fail(403, 'Resolving an exception needs configuration authority.')
  const { db, context } = scope(actor)
  const exception = db.collections.configurationExceptions.find((row) => row.id === exceptionId && row.businessId === context.businessId)
  if (!exception) return fail(404, 'Exception not found.')
  if (exception.status !== 'OPEN') return fail(409, 'This exception is already resolved.')
  const limit = db.collections.sellLimits.find((row) => row.businessId === context.businessId && row.roomTypeId === exception.roomTypeId && row.date === exception.date)
  if (!limit || !Number.isInteger(limit.limit) || Number(limit.limit) < 0) return fail(409, 'Resolve is refused while the related sell limit is still invalid.')
  exception.status = 'RESOLVED'
  exception.version = Number(exception.version) + 1
  exception.updatedAt = nowIso()
  pushHistory(exception, 'exception.resolve', 'Resolved after the sell limit was valid.')
  audit(db, actor, 'exception.resolve', 'configurationExceptions', exception, 'Configuration exception resolved.')
  saveDb(db)
  return { ok: true, data: exception }
}

export function saveRestriction(actor: Actor, input: {
  id?: string
  ratePlanId: string
  roomTypeId: string
  date: string
  kind: string
  value?: number | null
}): ApiResult<DemoRecord> {
  const denied = requireModule(actor, 'MOD-003', 'rooms.configure', 'Restrictions')
  if (denied) return denied
  const { db, context, property } = scope(actor)
  if (!property) return fail(409, 'An active property is required.')
  const plan = db.collections.ratePlans.find((row) => row.id === input.ratePlanId && row.businessId === context.businessId)
  if (!plan || plan.status !== 'ACTIVE') return fail(422, 'Select an active rate plan on this property.', { ratePlanId: 'Select an active rate plan on this property.' })
  const roomType = db.collections.roomTypes.find((row) => row.id === input.roomTypeId && row.businessId === context.businessId && row.status === 'ACTIVE')
  if (!roomType) return fail(422, 'Select an active room type on this property.', { roomTypeId: 'Select an active room type on this property.' })
  if (!dateOk(input.date)) return fail(422, 'Enter a valid date.', { date: 'Enter a valid date.' })
  const kinds = ['Minimum stay', 'Maximum stay', 'Closed to arrival', 'Closed to departure', 'Stop sell']
  if (!kinds.includes(input.kind)) return fail(422, 'Choose a restriction.', { kind: 'Choose a restriction.' })
  if ((input.kind === 'Minimum stay' || input.kind === 'Maximum stay') && (!Number.isInteger(input.value) || Number(input.value) < 1)) {
    return fail(422, 'Nights must be a whole number of 1 or greater.', { value: 'Nights must be a whole number of 1 or greater.' })
  }
  const current = input.id
    ? db.collections.stayRestrictions.find((row) => row.id === input.id && row.businessId === context.businessId)
    : db.collections.stayRestrictions.find((row) => row.businessId === context.businessId && row.ratePlanId === plan.id && row.roomTypeId === roomType.id && row.date === input.date && row.kind === input.kind && row.status === 'ACTIVE')
  const record = current ?? base(actor, property, `${String(plan.ref)}-${input.kind}-${input.date}`, `${input.kind} ${input.date}`, 'ACTIVE')
  record.ratePlanId = plan.id
  record.roomTypeId = roomType.id
  record.date = input.date
  record.kind = input.kind
  record.value = input.kind === 'Minimum stay' || input.kind === 'Maximum stay' ? input.value : null
  record.status = 'ACTIVE'
  record.version = current ? Number(current.version) + 1 : 1
  record.updatedAt = nowIso()
  pushHistory(record, current ? 'restriction.edit' : 'restriction.save', `${input.kind}${record.value ? ` ${record.value}` : ''} on ${input.date}.`)
  if (!current) db.collections.stayRestrictions.unshift(record)
  audit(db, actor, current ? 'restriction.edit' : 'restriction.save', 'stayRestrictions', record, 'Restriction saved.')
  saveDb(db)
  return { ok: true, data: record }
}

export function clearRestriction(actor: Actor, restrictionId: string): ApiResult<DemoRecord> {
  const denied = requireModule(actor, 'MOD-003', 'rooms.configure', 'Restrictions')
  if (denied) return denied
  const { db, context } = scope(actor)
  const record = db.collections.stayRestrictions.find((row) => row.id === restrictionId && row.businessId === context.businessId)
  if (!record) return fail(404, 'Restriction not found.')
  record.status = 'CLEARED'
  record.version = Number(record.version) + 1
  record.updatedAt = nowIso()
  pushHistory(record, 'restriction.clear', 'Restriction cleared. History remains.')
  audit(db, actor, 'restriction.clear', 'stayRestrictions', record, 'Restriction cleared.')
  saveDb(db)
  return { ok: true, data: record }
}

export function availabilityPreview(actor: Actor, roomTypeId: string, date: string) {
  const { db, context } = scope(actor)
  const roomType = db.collections.roomTypes.find((row) => row.id === roomTypeId && row.businessId === context.businessId)
  const physical = db.collections.rooms.filter((row) => row.businessId === context.businessId && row.roomTypeId === roomTypeId && row.status !== 'INACTIVE').length
  const limit = db.collections.sellLimits.find((row) => row.businessId === context.businessId && row.roomTypeId === roomTypeId && row.date === date)
  const restrictions = db.collections.stayRestrictions.filter((row) => row.businessId === context.businessId && row.roomTypeId === roomTypeId && row.date === date && row.status === 'ACTIVE')
  const available = limit ? Math.min(physical, Number(limit.limit)) : null
  return {
    roomType: roomType ? String(roomType.ref) : 'Unknown',
    date,
    physical,
    sellLimit: limit ? Number(limit.limit) : null,
    restrictions,
    available,
    explanation: limit
      ? `Preview assumption: available inventory is the lower of ${physical} physical rooms and sell limit ${String(limit.limit)}. Physical rooms are not treated as clean or assignable. Reservation occupancy is not subtracted here.`
      : 'Available inventory is Unknown. No sell limit is set, and physical rooms do not prove the stay can be sold or that a room is clean.',
  }
}

export function saveReservationPolicy(actor: Actor, input: {
  reinstatementAllowed: boolean
  cutoffHours: number | null
  changeableFields: string[]
  guaranteeRequired: boolean
  noShowCharge: boolean
  expectedVersion?: number
}): ApiResult<DemoRecord> {
  const denied = requireModule(actor, 'MOD-003', 'reservations.policy.configure', 'Reservation policies')
  if (denied) return denied
  const { db, property } = scope(actor)
  if (!property) return fail(409, 'An active property is required.')
  if (input.reinstatementAllowed && (!Number.isInteger(input.cutoffHours) || Number(input.cutoffHours) < 1)) {
    return fail(422, 'Reinstatement cutoff hours are required when reinstatement is allowed.', { cutoffHours: 'Reinstatement cutoff hours are required when reinstatement is allowed.' })
  }
  if (!input.changeableFields.length) return fail(422, 'Select at least one changeable field.', { changeableFields: 'Select at least one changeable field.' })
  const current = db.collections.reservationPolicies.find((row) => row.businessId === property.businessId)
  if (current && input.expectedVersion != null && current.version !== input.expectedVersion) return fail(409, 'This policy changed since you opened it. The previous policy remains.')
  const record = current ?? base(actor, property, 'RES-POL', 'Reservation policy', 'ACTIVE')
  record.reinstatementAllowed = input.reinstatementAllowed
  record.cutoffHours = input.reinstatementAllowed ? input.cutoffHours : null
  record.changeableFields = input.changeableFields
  record.guaranteeRequired = input.guaranteeRequired
  record.noShowCharge = input.noShowCharge
  record.version = current ? Number(current.version) + 1 : 1
  record.updatedAt = nowIso()
  pushHistory(record, 'reservationPolicy.save', `Cutoff ${String(record.cutoffHours ?? 'none')}. Guarantee ${input.guaranteeRequired ? 'on' : 'off'}.`)
  if (!current) db.collections.reservationPolicies.unshift(record)
  audit(db, actor, 'reservationPolicy.save', 'reservationPolicies', record, 'Reservation policy saved. No payment was processed.')
  saveDb(db)
  return { ok: true, data: record }
}

export function saveGroupPolicy(actor: Actor, input: {
  respectSellLimit: boolean
  overbookingAllowed: boolean
  extraRooms: number | null
  note: string
  expectedVersion?: number
}): ApiResult<DemoRecord> {
  const denied = requireModule(actor, 'MOD-003', 'reservations.policy.configure', 'Group inventory policy')
  if (denied) return denied
  const { db, property } = scope(actor)
  if (!property) return fail(409, 'An active property is required.')
  if (input.overbookingAllowed && (input.extraRooms == null || !Number.isInteger(input.extraRooms) || input.extraRooms < 0)) {
    return fail(422, 'Extra rooms are required when overbooking is allowed.', { extraRooms: 'Extra rooms are required when overbooking is allowed.' })
  }
  const current = db.collections.groupPolicies.find((row) => row.businessId === property.businessId)
  if (current && input.expectedVersion != null && current.version !== input.expectedVersion) return fail(409, 'This policy changed since you opened it. The previous policy remains.')
  const record = current ?? base(actor, property, 'GRP-POL', 'Group inventory policy', 'ACTIVE')
  record.respectSellLimit = input.respectSellLimit
  record.overbookingAllowed = input.overbookingAllowed
  record.extraRooms = input.overbookingAllowed ? input.extraRooms : 0
  record.note = input.note.trim()
  record.version = current ? Number(current.version) + 1 : 1
  record.updatedAt = nowIso()
  pushHistory(record, 'groupPolicy.save', `Respect sell limit ${input.respectSellLimit ? 'on' : 'off'}. Overbooking ${input.overbookingAllowed ? 'on' : 'off'}.`)
  if (!current) db.collections.groupPolicies.unshift(record)
  audit(db, actor, 'groupPolicy.save', 'groupPolicies', record, 'Group inventory policy saved. No block was created.')
  saveDb(db)
  return { ok: true, data: record }
}

export function previewGroupRequest(actor: Actor, roomTypeId: string, date: string, rooms: number) {
  const { db, context } = scope(actor)
  const policy = db.collections.groupPolicies.find((row) => row.businessId === context.businessId)
  const preview = availabilityPreview(actor, roomTypeId, date)
  const allowance = policy?.overbookingAllowed ? Number(policy.extraRooms ?? 0) : 0
  const ceiling = preview.sellLimit == null ? null : preview.sellLimit + allowance
  const refused = Boolean(policy?.respectSellLimit && ceiling != null && rooms > ceiling)
  return {
    refused,
    ceiling,
    explanation: !policy
      ? 'No group policy is saved. A later block cannot be judged yet.'
      : refused
        ? `${rooms} rooms exceed the sell limit of ${String(preview.sellLimit)} while overbooking is off. The request is refused. No block is created.`
        : `${rooms} rooms are within the configured limit. This preview does not create a block.`,
  }
}

export function savePropertyPolicy(actor: Actor, input: {
  inspectionRequired: boolean
  notReadyArrival: string
  outOfServiceSellable: boolean
  outOfOrderSellable: boolean
  earlyCheckInAllowed: boolean
  earlyCheckInHour: string
  checkInTime: string
  checkOutTime: string
  unsettledFolioBlocksCheckout: boolean
  expectedVersion?: number
}): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'property.configure')) return fail(403, 'Property policies need property.configure.')
  const { db, property } = scope(actor)
  if (!property) return fail(409, 'An active property is required.')
  if (!['Queue arrival', 'Block check-in'].includes(input.notReadyArrival)) return fail(422, 'Choose Queue arrival or Block check-in.', { notReadyArrival: 'Choose Queue arrival or Block check-in.' })
  if (!/^\d{2}:\d{2}$/.test(input.checkInTime) || !/^\d{2}:\d{2}$/.test(input.checkOutTime)) return fail(422, 'Enter check-in and checkout times.', { checkInTime: 'Enter check-in and checkout times.' })
  if (input.earlyCheckInAllowed && !/^\d{2}:\d{2}$/.test(input.earlyCheckInHour)) return fail(422, 'Early check-in hour is required when early check-in is allowed.', { earlyCheckInHour: 'Early check-in hour is required when early check-in is allowed.' })
  const current = db.collections.propertyPolicies.find((row) => row.businessId === property.businessId)
  if (current && input.expectedVersion != null && current.version !== input.expectedVersion) return fail(409, 'This policy changed since you opened it. The previous policy remains.')
  const roomsBefore = db.collections.rooms.filter((row) => row.businessId === property.businessId).map((row) => `${row.id}:${row.status}:${row.housekeepingCondition}`).join('|')
  const record = current ?? base(actor, property, 'PROP-POL', 'Property policy', 'ACTIVE')
  record.inspectionRequired = input.inspectionRequired
  record.notReadyArrival = input.notReadyArrival
  record.outOfServiceSellable = input.outOfServiceSellable
  record.outOfOrderSellable = input.outOfOrderSellable
  record.earlyCheckInAllowed = input.earlyCheckInAllowed
  record.earlyCheckInHour = input.earlyCheckInAllowed ? input.earlyCheckInHour : ''
  record.checkInTime = input.checkInTime
  record.checkOutTime = input.checkOutTime
  record.unsettledFolioBlocksCheckout = input.unsettledFolioBlocksCheckout
  record.version = current ? Number(current.version) + 1 : 1
  record.updatedAt = nowIso()
  pushHistory(record, 'propertyPolicy.save', `Check-in ${input.checkInTime}. Checkout ${input.checkOutTime}.`)
  if (!current) db.collections.propertyPolicies.unshift(record)
  const roomsAfter = db.collections.rooms.filter((row) => row.businessId === property.businessId).map((row) => `${row.id}:${row.status}:${row.housekeepingCondition}`).join('|')
  if (roomsBefore !== roomsAfter) return fail(409, 'Saving a property policy must not change a live room.')
  audit(db, actor, 'propertyPolicy.save', 'propertyPolicies', record, 'Property policy saved. No room state or charge changed.')
  saveDb(db)
  return { ok: true, data: record }
}

export function priceFor(actor: Actor, ratePlanId: string, roomTypeId: string, date: string) {
  const { db, context } = scope(actor)
  const plan = db.collections.ratePlans.find((row) => row.id === ratePlanId && row.businessId === context.businessId)
  const matches = db.collections.rateSchedules.filter((row) => row.businessId === context.businessId && row.ratePlanId === ratePlanId && row.roomTypeId === roomTypeId && row.status !== 'INACTIVE' && String(row.stayFrom) <= date && String(row.stayTo) >= date)
  return { plan, schedule: matches.length === 1 ? matches[0] : null, ambiguous: matches.length > 1, matches }
}

export function applyScopedRate(actor: Actor, input: {
  ratePlanId: string
  roomTypeIds: string[]
  start: string
  end: string
  amount: number
}): ApiResult<DemoRecord[]> {
  const denied = requireModule(actor, 'MOD-003', 'rates.configure', 'Pricing')
  if (denied) return denied
  if (!dateOk(input.start) || !dateOk(input.end) || input.end < input.start) return fail(422, 'Choose an ordered date range.')
  if (!input.roomTypeIds.length) return fail(422, 'Select at least one room type.')
  const planned: Array<{ roomTypeId: string; date: string; scheduleId?: string; version?: number }> = []
  for (const roomTypeId of input.roomTypeIds) {
    let cursor = input.start
    while (cursor <= input.end) {
      const found = priceFor(actor, input.ratePlanId, roomTypeId, cursor)
      if (found.ambiguous) return fail(409, 'This date has overlapping schedules. Edit the source schedule.')
      const schedule = found.schedule
      if (schedule && !(String(schedule.stayFrom) === cursor && String(schedule.stayTo) === cursor)) {
        return fail(409, 'This day sits inside a longer schedule. Splitting that schedule is not applied here. Edit the source schedule.')
      }
      planned.push({ roomTypeId, date: cursor, scheduleId: schedule?.id, version: schedule?.version })
      cursor = addDays(cursor, 1)
    }
  }
  const saved: DemoRecord[] = []
  for (const item of planned) {
    if (!item.scheduleId) {
      const created = saveRateSchedule(actor, { ratePlanId: input.ratePlanId, roomTypeId: item.roomTypeId, stayFrom: item.date, stayTo: item.date, amount: input.amount })
      if (!created.ok) return created
      saved.push(created.data)
    } else {
      const updated = saveRateSchedule(actor, { id: item.scheduleId, ratePlanId: input.ratePlanId, roomTypeId: item.roomTypeId, stayFrom: item.date, stayTo: item.date, amount: input.amount, expectedVersion: item.version })
      if (!updated.ok) return updated
      saved.push(updated.data)
    }
  }
  return { ok: true, data: saved }
}

export function openExceptionCount(actor: Actor): number {
  return listCommercial(actor, 'configurationExceptions').filter((row) => row.status === 'OPEN').length
}

export function calendarCell(actor: Actor, ratePlanId: string, roomTypeId: string, date: string) {
  const { db, context, property } = scope(actor)
  const priced = priceFor(actor, ratePlanId, roomTypeId, date)
  const restrictions = db.collections.stayRestrictions.filter((row) => row.businessId === context.businessId && row.ratePlanId === ratePlanId && row.roomTypeId === roomTypeId && row.date === date && row.status === 'ACTIVE')
  const limit = db.collections.sellLimits.find((row) => row.businessId === context.businessId && row.roomTypeId === roomTypeId && row.date === date)
  const packages = db.collections.ratePackages.filter((row) => row.businessId === context.businessId && row.ratePlanId === ratePlanId && row.status === 'ACTIVE')
  const exception = db.collections.configurationExceptions.find((row) => row.businessId === context.businessId && row.roomTypeId === roomTypeId && row.date === date && row.status === 'OPEN')
  const amount = priced.schedule ? Number(priced.schedule.amount) : null
  const stopSell = restrictions.some((row) => row.kind === 'Stop sell')
  const unavailable = stopSell || (limit != null && Number(limit.limit) === 0)
  const priceState = priced.ambiguous ? 'Ambiguous' : priced.schedule == null ? 'No price' : amount === 0 ? 'Zero price' : 'Priced'
  const markers = [
    priceState,
    restrictions.length ? 'Restricted' : null,
    unavailable ? 'Unavailable' : null,
    packages.length ? 'Package' : null,
  ].filter(Boolean)
  return {
    propertyId: property?.id ?? null,
    currency: String(property?.currency ?? priced.schedule?.currency ?? ''),
    amount,
    priceState,
    restricted: restrictions.length > 0,
    unavailable,
    sellable: 'Sellability is not inferred from the displayed price.',
    restrictions,
    packages,
    sellLimit: limit ? Number(limit.limit) : null,
    schedule: priced.schedule,
    ambiguous: priced.ambiguous,
    exception,
    markers,
    lastChange: priced.schedule ? String(priced.schedule.updatedAt) : limit ? String(limit.updatedAt) : null,
  }
}
