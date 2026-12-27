import { actorHas } from '../auth/actors'
import type { Actor, ApiResult, DemoDb, DemoRecord } from '../types/domain'
import { resolveWorkContext } from './context'
import { loadDb, newId, nowIso, saveDb } from './db'
import { moduleIsActive } from './eligibility'
import { assignConfigurationRole } from './hotel'

export const HARBOR_FIXTURE = 'AUTHORIZED_HARBOR_TEST'

const STATUS_SEED = [
  { code: 'VD', label: 'Vacant dirty', meaning: 'Vacant dirty' },
  { code: 'VC', label: 'Vacant clean', meaning: 'Vacant clean' },
  { code: 'OD', label: 'Occupied dirty', meaning: 'Occupied dirty' },
  { code: 'OC', label: 'Occupied clean', meaning: 'Occupied clean' },
  { code: 'OOO', label: 'Out of order', meaning: 'Out of order' },
  { code: 'OOS', label: 'Out of service', meaning: 'Out of service' },
]

const MEANINGS = STATUS_SEED.map((row) => row.meaning)

export const KING_CHECKLIST_ITEMS = [
  { id: 'king-1', label: 'Strip bed', required: true, order: 1, photoRequired: false },
  { id: 'king-2', label: 'Replace linen', required: true, order: 2, photoRequired: false },
  { id: 'king-3', label: 'Clean bathroom', required: true, order: 3, photoRequired: false },
  { id: 'king-4', label: 'Restock amenities', required: true, order: 4, photoRequired: false },
  { id: 'king-5', label: 'Vacuum floor', required: true, order: 5, photoRequired: false },
  { id: 'king-6', label: 'Check minibar', required: true, order: 6, photoRequired: false },
]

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
    module: 'housekeeping',
    targetCollection: collection,
    targetId: record.id,
    occurredAt: nowIso(),
    comment,
  })
  const history = Array.isArray(record.history) ? [...record.history] : []
  history.unshift({ at: nowIso(), action, detail: comment })
  record.history = history
}

function contextOf(actor: Actor) {
  const db = loadDb()
  const context = resolveWorkContext(actor, db)
  return { db, context }
}

function propertyOf(db: DemoDb, businessId: string | null) {
  return db.collections.properties.find((row) => row.businessId === businessId && row.status === 'ACTIVE')
    ?? db.collections.properties.find((row) => row.businessId === businessId)
    ?? null
}

function baseRecord(actor: Actor, db: DemoDb, prefix: string, ref: string, title: string, businessId: string, siteId: string | null): DemoRecord {
  void db
  return {
    id: newId(prefix),
    companyId: actor.companyId,
    businessId,
    siteId,
    createdAt: nowIso(),
    updatedAt: nowIso(),
    createdBy: actor.userId,
    version: 1,
    status: 'ACTIVE',
    ref,
    title,
  }
}

export function fixtureActive(db: DemoDb = loadDb()): boolean {
  return db.collections.workspaces.some((row) => row.operationsFixture === HARBOR_FIXTURE)
}

export function workspaceBlocksOperations(db: DemoDb, businessId: string | null): string | null {
  if (!businessId) return null
  const workspace = db.collections.workspaces.find((row) => row.businessId === businessId)
  if (!workspace) return null
  if (workspace.operationsFixture === HARBOR_FIXTURE) return null
  const state = String(workspace.state ?? workspace.status ?? '')
  if (state === 'CONFIGURING' || state === 'DRAFT') {
    return 'Operations stay blocked while this workspace is Configuring. Load the labeled Harbor operations fixture only after configuration, or use the Harborline demo for the original staffed loop.'
  }
  return null
}

export function activeRestriction(db: DemoDb, roomId: string): DemoRecord | undefined {
  return db.collections.roomRestrictions.find((row) => row.roomId === roomId && row.status === 'ACTIVE')
}

export function roomBlocks(db: DemoDb, room: DemoRecord): string[] {
  const blocks: string[] = []
  if (['DND', 'OOO', 'OOS', 'INACTIVE'].includes(room.status)) blocks.push(`${room.title} is ${room.status}.`)
  const hold = activeRestriction(db, room.id)
  if (hold) blocks.push(`Assignment blocked by ${String(hold.ownerName ?? 'the restriction owner')}: ${String(hold.reason)}.`)
  return blocks
}

function requireHousekeeping(actor: Actor, businessId: string | null): ApiResult<never> | null {
  const db = loadDb()
  if (!moduleIsActive(db, actor, 'MOD-006', businessId)) return fail(409, 'MOD-006 must be active before housekeeping configuration.')
  if (!actorHas(actor, 'housekeeping.configure')) return fail(403, 'Housekeeping configuration needs housekeeping.configure.')
  return null
}

function requireFolio(actor: Actor, businessId: string | null): ApiResult<never> | null {
  const db = loadDb()
  if (!moduleIsActive(db, actor, 'MOD-005', businessId)) return fail(409, 'MOD-005 must be active before charge types.')
  if (!actorHas(actor, 'folio.configure')) return fail(403, 'Charge types need folio.configure.')
  return null
}

export function listScoped(actor: Actor, collection: 'housekeepingStatuses' | 'cleaningSchedules' | 'housekeepingPriorities' | 'roomRestrictions' | 'housekeepingEligibility' | 'chargeTypes' | 'checklistTemplates'): DemoRecord[] {
  const { db, context } = contextOf(actor)
  if (!context.businessId) return []
  return db.collections[collection].filter((row) => row.businessId === context.businessId || (!row.businessId && actor.companyId === 'co-harborline'))
}

export function extendConfigurationGrant(actor: Actor, permission: 'housekeeping.configure' | 'folio.configure'): ApiResult<string[]> {
  if (actor.id !== 'first_admin' || !actorHas(actor, 'core.role.manage')) return fail(403, 'Only the first administrator can extend the configuration grant.')
  const { db, context } = contextOf(actor)
  if (!context.businessId) return fail(409, 'Select a business.')
  const moduleId = permission === 'housekeeping.configure' ? 'MOD-006' : 'MOD-005'
  if (!moduleIsActive(db, actor, moduleId, context.businessId)) return fail(422, `${permission} cannot be added while ${moduleId} is inactive.`)
  const role = db.collections.roles.find((row) => row.businessId === context.businessId && row.status === 'ACTIVE' && Array.isArray(row.permissions) && row.permissions.map(String).includes('property.configure'))
  if (!role) return fail(409, 'Save and assign the hotel configuration role before extending it.')
  const current = Array.isArray(role.permissions) ? role.permissions.map(String) : []
  if (current.includes(permission)) {
    assignConfigurationRole(actor, role.id, context.businessId)
    return { ok: true, data: current }
  }
  role.permissions = [...current, permission]
  role.version = Number(role.version) + 1
  role.updatedAt = nowIso()
  audit(db, actor, 'role.extend', 'roles', role, `Added ${permission} after ${moduleId} became active. Other grants were kept.`)
  saveDb(db)
  const assigned = assignConfigurationRole(actor, role.id, context.businessId)
  if (!assigned.ok) return assigned
  return { ok: true, data: role.permissions as string[] }
}

export function saveHousekeepingStatus(actor: Actor, input: { id?: string; code: string; label: string; meaning: string; active: boolean; expectedVersion?: number }): ApiResult<DemoRecord> {
  const { db, context } = contextOf(actor)
  const denied = requireHousekeeping(actor, context.businessId)
  if (denied) return denied
  const property = propertyOf(db, context.businessId)
  if (!property || !context.businessId) return fail(409, 'An active property is required.')
  const code = input.code.trim().toUpperCase()
  const label = input.label.trim()
  if (!code) return fail(422, 'Status code is required.', { code: 'Status code is required.' })
  if (!label) return fail(422, 'Status label is required.', { label: 'Status label is required.' })
  if (!MEANINGS.includes(input.meaning)) return fail(422, 'Select a status meaning.', { meaning: 'Select a status meaning.' })
  const duplicate = db.collections.housekeepingStatuses.find((row) => row.propertyId === property.id && String(row.ref) === code && row.id !== input.id)
  if (duplicate) return fail(409, 'Status code must be unique in this property.', { code: 'Status code must be unique in this property.' })
  if (input.id) {
    const current = db.collections.housekeepingStatuses.find((row) => row.id === input.id && row.businessId === context.businessId)
    if (!current) return fail(404, 'Status code not found.')
    if (input.expectedVersion != null && current.version !== input.expectedVersion) return fail(409, 'This status changed since you opened it.')
    if (!input.active) {
      const referenced = db.collections.rooms.some((row) => row.businessId === context.businessId && String(row.housekeepingCode ?? '') === String(current.ref))
      if (referenced && current.status === 'ACTIVE') {
        current.status = 'INACTIVE'
        current.activeFlag = false
        current.version = Number(current.version) + 1
        current.updatedAt = nowIso()
        audit(db, actor, 'housekeepingStatus.deactivate', 'housekeepingStatuses', current, 'Inactive code cannot be newly selected. Historical room status stays readable.')
        saveDb(db)
        return { ok: true, data: current }
      }
    }
    const beforeRooms = db.collections.rooms.filter((row) => row.businessId === context.businessId).map((row) => `${row.id}:${row.status}:${row.housekeepingCondition}`)
    current.ref = code
    current.title = label
    current.meaning = input.meaning
    current.status = input.active ? 'ACTIVE' : 'INACTIVE'
    current.activeFlag = input.active
    current.version = Number(current.version) + 1
    current.updatedAt = nowIso()
    const afterRooms = db.collections.rooms.filter((row) => row.businessId === context.businessId).map((row) => `${row.id}:${row.status}:${row.housekeepingCondition}`)
    if (beforeRooms.join('|') !== afterRooms.join('|')) return fail(409, 'Saving a status label must not clean or release a room.')
    audit(db, actor, 'housekeepingStatus.edit', 'housekeepingStatuses', current, 'Label saved. Room cleanliness and release were not changed.')
    saveDb(db)
    return { ok: true, data: current }
  }
  const record = baseRecord(actor, db, 'hks', code, label, context.businessId, String(property.siteId ?? ''))
  record.propertyId = property.id
  record.meaning = input.meaning
  record.status = input.active ? 'ACTIVE' : 'INACTIVE'
  record.activeFlag = input.active
  db.collections.housekeepingStatuses.unshift(record)
  audit(db, actor, 'housekeepingStatus.create', 'housekeepingStatuses', record, 'Status code saved. No operational job was created.')
  saveDb(db)
  return { ok: true, data: record }
}

export function seedHousekeepingDemo(actor: Actor): ApiResult<{ statuses: number; jobs: number }> {
  const jobsBefore = loadDb().collections.housekeepingAssignments.length
  for (const row of STATUS_SEED) {
    const exists = loadDb().collections.housekeepingStatuses.some((item) => item.businessId === resolveWorkContext(actor).businessId && item.ref === row.code)
    if (exists) continue
    const saved = saveHousekeepingStatus(actor, { ...row, active: true })
    if (!saved.ok) return saved
  }
  const scheduleExists = loadDb().collections.cleaningSchedules.some((row) => row.businessId === resolveWorkContext(actor).businessId && row.title === 'Departure clean')
  if (!scheduleExists) {
    const schedule = saveCleaningSchedule(actor, { name: 'Departure clean', trigger: 'Departure', active: true })
    if (!schedule.ok) return schedule
  }
  for (const row of [
    { code: 'ARRIVAL', label: 'Arrival', sortOrder: 1 },
    { code: 'DEPARTURE', label: 'Departure', sortOrder: 2 },
    { code: 'STAYOVER', label: 'Stayover', sortOrder: 3 },
  ]) {
    const exists = loadDb().collections.housekeepingPriorities.some((item) => item.businessId === resolveWorkContext(actor).businessId && item.ref === row.code)
    if (exists) continue
    const saved = saveHousekeepingPriority(actor, { ...row, active: true })
    if (!saved.ok) return saved
  }
  return { ok: true, data: { statuses: STATUS_SEED.length, jobs: loadDb().collections.housekeepingAssignments.length - jobsBefore } }
}

export function saveCleaningSchedule(actor: Actor, input: { id?: string; name: string; trigger: string; roomTypeId?: string; active: boolean; expectedVersion?: number }): ApiResult<DemoRecord> {
  const { db, context } = contextOf(actor)
  const denied = requireHousekeeping(actor, context.businessId)
  if (denied) return denied
  const property = propertyOf(db, context.businessId)
  if (!property || !context.businessId) return fail(409, 'An active property is required.')
  const name = input.name.trim()
  if (!name) return fail(422, 'Schedule name is required.', { name: 'Schedule name is required.' })
  if (!['Departure', 'Stayover'].includes(input.trigger)) return fail(422, 'Trigger must be Departure or Stayover.', { trigger: 'Select Departure or Stayover.' })
  if (input.roomTypeId) {
    const roomType = db.collections.roomTypes.find((row) => row.id === input.roomTypeId && row.businessId === context.businessId && row.status === 'ACTIVE')
    if (!roomType) return fail(422, 'Select an active room type.', { roomTypeId: 'Select an active room type.' })
  }
  const jobsBefore = db.collections.housekeepingAssignments.length
  if (input.id) {
    const current = db.collections.cleaningSchedules.find((row) => row.id === input.id && row.businessId === context.businessId)
    if (!current) return fail(404, 'Schedule not found.')
    if (input.expectedVersion != null && current.version !== input.expectedVersion) return fail(409, 'This schedule changed since you opened it.')
    current.title = name
    current.trigger = input.trigger
    current.roomTypeId = input.roomTypeId ?? null
    current.status = input.active ? 'ACTIVE' : 'INACTIVE'
    current.version = Number(current.version) + 1
    current.updatedAt = nowIso()
    audit(db, actor, 'cleaningSchedule.edit', 'cleaningSchedules', current, 'Schedule saved. No operational job was created.')
    saveDb(db)
    if (loadDb().collections.housekeepingAssignments.length !== jobsBefore) return fail(409, 'Saving a schedule must not create a job.')
    return { ok: true, data: current }
  }
  const record = baseRecord(actor, db, 'sch', `SCH-${db.collections.cleaningSchedules.length + 1}`, name, context.businessId, String(property.siteId ?? ''))
  record.propertyId = property.id
  record.trigger = input.trigger
  record.roomTypeId = input.roomTypeId ?? null
  record.status = input.active ? 'ACTIVE' : 'INACTIVE'
  db.collections.cleaningSchedules.unshift(record)
  audit(db, actor, 'cleaningSchedule.create', 'cleaningSchedules', record, 'Schedule saved. No operational job was created.')
  saveDb(db)
  return { ok: true, data: record }
}

export function saveHousekeepingPriority(actor: Actor, input: { id?: string; code: string; label: string; sortOrder: number; active?: boolean; expectedVersion?: number }): ApiResult<DemoRecord> {
  const { db, context } = contextOf(actor)
  const denied = requireHousekeeping(actor, context.businessId)
  if (denied) return denied
  const property = propertyOf(db, context.businessId)
  if (!property || !context.businessId) return fail(409, 'An active property is required.')
  const code = input.code.trim().toUpperCase()
  const label = input.label.trim()
  if (!code || !label) return fail(422, 'Priority code and label are required.')
  if (!Number.isInteger(input.sortOrder)) return fail(422, 'Board order must be a whole number.', { sortOrder: 'Board order must be a whole number.' })
  const duplicate = db.collections.housekeepingPriorities.find((row) => row.propertyId === property.id && row.ref === code && row.id !== input.id)
  if (duplicate) return fail(409, 'Priority code must be unique in this property.')
  if (input.id) {
    const current = db.collections.housekeepingPriorities.find((row) => row.id === input.id && row.businessId === context.businessId)
    if (!current) return fail(404, 'Priority not found.')
    current.ref = code
    current.title = label
    current.sortOrder = input.sortOrder
    current.status = input.active === false ? 'INACTIVE' : 'ACTIVE'
    current.version = Number(current.version) + 1
    current.updatedAt = nowIso()
    audit(db, actor, 'housekeepingPriority.edit', 'housekeepingPriorities', current, 'Priority saved. No job was created.')
    saveDb(db)
    return { ok: true, data: current }
  }
  const record = baseRecord(actor, db, 'pri', code, label, context.businessId, String(property.siteId ?? ''))
  record.propertyId = property.id
  record.sortOrder = input.sortOrder
  db.collections.housekeepingPriorities.unshift(record)
  audit(db, actor, 'housekeepingPriority.create', 'housekeepingPriorities', record, 'Priority saved. No job was created.')
  saveDb(db)
  return { ok: true, data: record }
}

export function setConfigActive(actor: Actor, collection: 'housekeepingStatuses' | 'cleaningSchedules' | 'housekeepingPriorities' | 'chargeTypes' | 'checklistTemplates', id: string, active: boolean, expectedVersion: number): ApiResult<DemoRecord> {
  const { db, context } = contextOf(actor)
  const current = db.collections[collection].find((row) => row.id === id)
  if (!current || (current.businessId && current.businessId !== context.businessId)) return fail(404, 'Record not found in this business.')
  if (current.version !== expectedVersion) return fail(409, 'This record changed since you opened it.')
  if (collection === 'chargeTypes') {
    const denied = requireFolio(actor, context.businessId)
    if (denied) return denied
  } else if (collection === 'checklistTemplates') {
    if (!actorHas(actor, 'housekeeping.configure') && !actorHas(actor, 'checklist.template.manage')) return fail(403, 'Checklist changes need housekeeping.configure.')
  } else {
    const denied = requireHousekeeping(actor, context.businessId)
    if (denied) return denied
  }
  current.status = active ? 'ACTIVE' : 'INACTIVE'
  current.activeFlag = active
  current.version = Number(current.version) + 1
  current.updatedAt = nowIso()
  audit(db, actor, active ? `${collection}.reactivate` : `${collection}.deactivate`, collection, current, active ? 'Reactivated.' : 'Deactivated. Historical references stay readable.')
  saveDb(db)
  return { ok: true, data: current }
}

export type ChecklistItemInput = { id: string; label: string; required: boolean; order: number; photoRequired: boolean }

export function saveHotelChecklist(actor: Actor, input: { id?: string; name: string; roomTypeId: string; items: ChecklistItemInput[]; expectedVersion?: number }): ApiResult<DemoRecord> {
  const { db, context } = contextOf(actor)
  const denied = requireHousekeeping(actor, context.businessId)
  if (denied) return denied
  if (!context.businessId) return fail(409, 'Select a business.')
  const name = input.name.trim()
  if (!name) return fail(422, 'Checklist name is required.', { name: 'Checklist name is required.' })
  const roomType = db.collections.roomTypes.find((row) => row.id === input.roomTypeId && row.businessId === context.businessId)
  if (!roomType || roomType.status !== 'ACTIVE') return fail(422, 'Select an active room type.', { roomTypeId: 'Select an active room type.' })
  if (!input.items.length) return fail(422, 'Add at least one checklist item.', { items: 'Add an item.' })
  if (input.items.some((item) => !item.label.trim())) return fail(422, 'A required item cannot be blank.', { items: 'A required item cannot be blank.' })
  const orders = input.items.map((item) => item.order)
  if (new Set(orders).size !== orders.length) return fail(422, 'Item order must be unique.', { items: 'Item order must be unique.' })
  if (input.items.some((item) => !Number.isInteger(item.order) || item.order < 1)) return fail(422, 'Item order must be a positive whole number.')
  const items = [...input.items].sort((a, b) => a.order - b.order).map((item) => ({
    id: item.id || newId('cli'),
    label: item.label.trim(),
    required: item.required,
    order: item.order,
    photoRequired: item.photoRequired === true,
  }))
  if (input.id) {
    const current = db.collections.checklistTemplates.find((row) => row.id === input.id && row.businessId === context.businessId)
    if (!current) return fail(404, 'Checklist not found.')
    if (input.expectedVersion != null && current.version !== input.expectedVersion) return fail(409, 'This checklist changed since you opened it.')
    current.title = name
    current.roomTypeId = roomType.id
    current.roomTypeCode = roomType.ref
    current.items = items
    current.checklistVersion = Number(current.checklistVersion ?? 1) + 1
    current.version = Number(current.version) + 1
    current.updatedAt = nowIso()
    audit(db, actor, 'checklist.update', 'checklistTemplates', current, `Version ${current.checklistVersion} saved. Running jobs keep the frozen version.`)
    saveDb(db)
    return { ok: true, data: current }
  }
  const record = baseRecord(actor, db, 'chk', `CHK-${db.collections.checklistTemplates.length + 1}`, name, context.businessId, null)
  record.appliesTo = 'HOUSEKEEPING_CLEANING'
  record.roomTypeId = roomType.id
  record.roomTypeCode = roomType.ref
  record.items = items
  record.checklistVersion = 1
  db.collections.checklistTemplates.unshift(record)
  audit(db, actor, 'checklist.create', 'checklistTemplates', record, 'Checklist saved. No cleaning job was submitted.')
  saveDb(db)
  return { ok: true, data: record }
}

export function checklistForRoom(db: DemoDb, room: DemoRecord): { items: Array<{ id: string; label: string; required: boolean; photoRequired?: boolean }>; templateId: string | null; version: number } {
  const hotel = db.collections.checklistTemplates.find((row) => row.businessId === room.businessId && row.roomTypeId === room.roomTypeId && row.status === 'ACTIVE' && row.appliesTo === 'HOUSEKEEPING_CLEANING')
  if (hotel && Array.isArray(hotel.items)) {
    return {
      items: (hotel.items as Array<{ id: string; label: string; required: boolean; photoRequired?: boolean }>).map((item) => ({ ...item })),
      templateId: hotel.id,
      version: Number(hotel.checklistVersion ?? hotel.version ?? 1),
    }
  }
  const legacy = db.collections.checklistTemplates.find((row) => row.appliesTo === 'HOUSEKEEPING_CLEANING' && row.status === 'ACTIVE' && !row.roomTypeId)
  if (legacy && Array.isArray(legacy.items)) {
    return { items: (legacy.items as Array<{ id: string; label: string; required: boolean }>).map((item) => ({ ...item })), templateId: legacy.id, version: Number(legacy.version) }
  }
  return { items: [], templateId: null, version: 0 }
}

export function ensureHousekeepingDepartment(actor: Actor): DemoRecord | null {
  const { db, context } = contextOf(actor)
  if (!context.businessId) return null
  const existing = db.collections.departments.find((row) => row.businessId === context.businessId && String(row.title).toLowerCase() === 'housekeeping')
  if (existing) return existing
  const site = db.collections.sites.find((row) => row.businessId === context.businessId)
  const record = baseRecord(actor, db, 'dept', 'DEPT-HK', 'Housekeeping', context.businessId, site?.id ?? null)
  record.note = 'Created from the person department text. MBD department versus property stays Open.'
  db.collections.departments.unshift(record)
  saveDb(db)
  return record
}

export function saveEligibility(actor: Actor, input: { employeeId: string; eligible: boolean; department?: string; expectedVersion?: number }): ApiResult<DemoRecord> {
  const { db, context } = contextOf(actor)
  const denied = requireHousekeeping(actor, context.businessId)
  if (denied) return denied
  const property = propertyOf(db, context.businessId)
  if (!property || !context.businessId) return fail(409, 'An active property is required.')
  const person = db.collections.employees.find((row) => row.id === input.employeeId)
  if (!person || person.businessId !== context.businessId) return fail(403, 'This person is outside the current business.')
  if (person.propertyId !== property.id) return fail(422, 'Harbor eligibility accepts only an active person on this property.', { employeeId: 'This person is not on the Harbor property.' })
  if (input.eligible && person.status !== 'ACTIVE') return fail(422, 'An inactive person cannot be marked eligible.', { employeeId: 'The person is inactive.' })
  const department = (input.department ?? String(person.departmentName ?? 'Housekeeping')).trim()
  if (!department) return fail(422, 'Department is required.', { department: 'Department is required.' })
  ensureHousekeepingDepartment(actor)
  const live = loadDb()
  const existing = live.collections.housekeepingEligibility.find((row) => row.employeeId === person.id && row.businessId === context.businessId)
  if (existing) {
    if (input.expectedVersion != null && existing.version !== input.expectedVersion) return fail(409, 'This eligibility row changed since you opened it.')
    existing.eligible = input.eligible
    existing.status = input.eligible ? 'ACTIVE' : 'INACTIVE'
    existing.departmentName = department
    existing.propertyId = property.id
    existing.version = Number(existing.version) + 1
    existing.updatedAt = nowIso()
    audit(live, actor, input.eligible ? 'eligibility.grant' : 'eligibility.remove', 'housekeepingEligibility', existing, input.eligible ? 'Eligible for future assignment.' : 'Removed eligibility. Existing assignments stay in history.')
    saveDb(live)
    return { ok: true, data: existing }
  }
  const record = baseRecord(actor, live, 'elig', String(person.ref), String(person.title), context.businessId, String(property.siteId ?? ''))
  record.employeeId = person.id
  record.departmentName = department
  record.propertyId = property.id
  record.eligible = input.eligible
  record.status = input.eligible ? 'ACTIVE' : 'INACTIVE'
  live.collections.housekeepingEligibility.unshift(record)
  audit(live, actor, 'eligibility.grant', 'housekeepingEligibility', record, 'Eligibility saved after scope and property checks.')
  saveDb(live)
  return { ok: true, data: record }
}

export function eligibilityReason(db: DemoDb, businessId: string | null, employeeId: string): string | null {
  const rows = db.collections.housekeepingEligibility.filter((row) => row.businessId === businessId)
  if (!rows.length) return null
  const person = db.collections.employees.find((row) => row.id === employeeId)
  if (!person || person.status !== 'ACTIVE') return 'The attendant is inactive.'
  const row = rows.find((item) => item.employeeId === employeeId)
  if (!row || row.eligible !== true || row.status !== 'ACTIVE') return 'This attendant is not eligible for assignment.'
  return null
}

export function applyRestriction(actor: Actor, input: { roomId: string; reason: string; workOrderId?: string }): ApiResult<DemoRecord> {
  const { db, context } = contextOf(actor)
  const room = db.collections.rooms.find((row) => row.id === input.roomId)
  if (!room || (context.businessId && room.businessId !== context.businessId && actor.id === 'first_admin')) return fail(404, 'Room not found in this business.')
  const reason = input.reason.trim()
  if (!reason) return fail(422, 'Reason is required.', { reason: 'Reason is required.' })
  const maintenance = moduleIsActive(db, actor, 'MOD-027', context.businessId)
  if (maintenance) {
    if (!actorHas(actor, 'facility.work_order.execute') && !actorHas(actor, 'housekeeping.configure') && !actorHas(actor, 'rooms.configure')) {
      return fail(403, 'A work-order restriction needs facility.work_order.execute.')
    }
    if (!input.workOrderId) return fail(422, 'Select a work order for this property.', { workOrderId: 'Work order is required while MOD-027 is active.' })
    const workOrder = db.collections.workOrders.find((row) => row.id === input.workOrderId)
    if (!workOrder || workOrder.businessId !== room.businessId || (workOrder.siteId && room.siteId && workOrder.siteId !== room.siteId)) {
      return fail(422, 'The work order must belong to this property.', { workOrderId: 'The work order must belong to this property.' })
    }
  } else if (!actorHas(actor, 'rooms.configure') && !actorHas(actor, 'property.configure') && !actorHas(actor, 'housekeeping.configure') && !actorHas(actor, 'housekeeping.assignment.assign')) {
    return fail(403, 'A local hold needs configuration or assignment authority.')
  }
  if (activeRestriction(db, room.id)) return fail(409, 'This room already has an active restriction.')
  const record = baseRecord(actor, db, 'rst', `RST-${db.collections.roomRestrictions.length + 1}`, `Restriction ${room.ref}`, String(room.businessId ?? context.businessId), room.siteId ? String(room.siteId) : null)
  record.roomId = room.id
  record.reason = reason
  record.workOrderId = maintenance ? input.workOrderId ?? null : null
  record.ownerName = actor.name
  record.ownerId = actor.userId
  record.appliedAt = nowIso()
  record.localHold = !maintenance
  db.collections.roomRestrictions.unshift(record)
  room.assignmentBlocked = true
  room.updatedAt = nowIso()
  room.version = Number(room.version) + 1
  audit(db, actor, 'restriction.apply', 'roomRestrictions', record, reason)
  saveDb(db)
  return { ok: true, data: record }
}

export function clearRestriction(actor: Actor, id: string, expectedVersion: number): ApiResult<DemoRecord> {
  const { db, context } = contextOf(actor)
  const current = db.collections.roomRestrictions.find((row) => row.id === id)
  if (!current) return fail(404, 'Restriction not found.')
  if (context.businessId && current.businessId !== context.businessId && actor.id === 'first_admin') return fail(403, 'This restriction is outside the current business.')
  if (!actorHas(actor, 'rooms.configure') && !actorHas(actor, 'property.configure') && !actorHas(actor, 'housekeeping.configure') && !actorHas(actor, 'housekeeping.assignment.assign')) {
    return fail(403, 'Clearing a restriction needs configuration or assignment authority.')
  }
  if (current.version !== expectedVersion) return fail(409, 'This restriction changed since you opened it.')
  if (current.status !== 'ACTIVE') return fail(409, 'This restriction is already cleared.')
  current.status = 'CLEARED'
  current.clearedAt = nowIso()
  current.clearedBy = actor.name
  current.version = Number(current.version) + 1
  current.updatedAt = nowIso()
  const room = db.collections.rooms.find((row) => row.id === current.roomId)
  if (room) {
    const remaining = roomBlocks(db, { ...room, status: room.status === 'OOO' ? 'OOO' : room.status })
    room.assignmentBlocked = remaining.length > 0
    room.updatedAt = nowIso()
    room.version = Number(room.version) + 1
  }
  audit(db, actor, 'restriction.clear', 'roomRestrictions', current, 'Restriction cleared. Remaining blocks were re-evaluated.')
  saveDb(db)
  return { ok: true, data: current }
}

export function saveChargeType(actor: Actor, input: { id?: string; code: string; name: string; defaultAmount: string; active: boolean; expectedVersion?: number }): ApiResult<DemoRecord> {
  const { db, context } = contextOf(actor)
  const denied = requireFolio(actor, context.businessId)
  if (denied) return denied
  const property = propertyOf(db, context.businessId)
  if (!property || !context.businessId) return fail(409, 'An active property is required.')
  const code = input.code.trim().toUpperCase()
  const name = input.name.trim()
  if (!code) return fail(422, 'Charge type code is required.', { code: 'Charge type code is required.' })
  if (!name) return fail(422, 'Charge type name is required.', { name: 'Charge type name is required.' })
  const raw = input.defaultAmount.trim()
  let amount: number | null = null
  if (raw !== '') {
    amount = Number(raw)
    if (!Number.isFinite(amount) || amount < 0) return fail(422, 'Default amount must be 0 or greater.', { defaultAmount: 'Default amount must be 0 or greater.' })
  }
  const duplicate = db.collections.chargeTypes.find((row) => row.propertyId === property.id && row.ref === code && row.id !== input.id)
  if (duplicate) return fail(409, 'Charge type code must be unique in this property.', { code: 'Charge type code must be unique in this property.' })
  if (input.id) {
    const current = db.collections.chargeTypes.find((row) => row.id === input.id && row.businessId === context.businessId)
    if (!current) return fail(404, 'Charge type not found.')
    if (input.expectedVersion != null && current.version !== input.expectedVersion) return fail(409, 'This charge type changed since you opened it.')
    current.ref = code
    current.title = name
    current.defaultAmount = amount
    current.amountBlank = raw === ''
    current.currency = property.currency ?? 'BDT'
    current.status = input.active ? 'ACTIVE' : 'INACTIVE'
    current.version = Number(current.version) + 1
    current.updatedAt = nowIso()
    audit(db, actor, 'chargeType.edit', 'chargeTypes', current, 'Charge type saved. Tax, posting, and billing stay out of scope.')
    saveDb(db)
    return { ok: true, data: current }
  }
  const record = baseRecord(actor, db, 'chg', code, name, context.businessId, String(property.siteId ?? ''))
  record.propertyId = property.id
  record.defaultAmount = amount
  record.amountBlank = raw === ''
  record.currency = property.currency ?? 'BDT'
  record.status = input.active ? 'ACTIVE' : 'INACTIVE'
  db.collections.chargeTypes.unshift(record)
  audit(db, actor, 'chargeType.create', 'chargeTypes', record, 'Charge type saved. No folio posting was created.')
  saveDb(db)
  return { ok: true, data: record }
}

export function hotelReadiness(actor: Actor) {
  const { db, context } = contextOf(actor)
  const business = db.collections.businesses.find((row) => row.id === context.businessId)
  const property = propertyOf(db, context.businessId)
  const rooms = db.collections.rooms.filter((row) => row.businessId === context.businessId && row.activeFlag !== false && row.status !== 'INACTIVE')
  const types = db.collections.roomTypes.filter((row) => row.businessId === context.businessId && row.status === 'ACTIVE')
  const reservations = Boolean(business && moduleIsActive(db, actor, 'MOD-003', business.id))
  const housekeeping = Boolean(business && moduleIsActive(db, actor, 'MOD-006', business.id))
  const folio = Boolean(business && moduleIsActive(db, actor, 'MOD-005', business.id))
  const policy = db.collections.propertyPolicies.find((row) => row.businessId === context.businessId)
  const inspectionRequired = policy ? policy.inspectionRequired !== false : true
  const checks = [
    { id: 'property', label: 'Property', ok: property?.status === 'ACTIVE', route: '/hotel/properties' },
    { id: 'rooms-module', label: 'Rooms module', ok: !business || moduleIsActive(db, actor, 'MOD-002', business.id), route: '/solution' },
    { id: 'room-type', label: 'Room type', ok: types.length > 0, route: '/hotel/room-types' },
    { id: 'capacity', label: 'Capacity', ok: types.length > 0 && types.every((type) => db.collections.occupancyCapacities.some((row) => row.roomTypeId === type.id)), route: '/hotel/room-types' },
    { id: 'physical-room', label: 'Physical room', ok: rooms.length > 0, route: '/hotel/rooms' },
    ...(reservations ? [
      { id: 'rate-plan', label: 'Rate plan', ok: db.collections.ratePlans.some((row) => row.businessId === context.businessId && row.status === 'ACTIVE'), route: '/hotel/rate-plans' },
      { id: 'availability', label: 'Availability', ok: db.collections.sellLimits.some((row) => row.businessId === context.businessId) || rooms.length > 0, route: '/hotel/availability' },
      { id: 'reservation-policy', label: 'Reservation policy', ok: db.collections.reservationPolicies.some((row) => row.businessId === context.businessId), route: '/hotel/reservation-policies' },
      { id: 'group-policy', label: 'Group policy', ok: db.collections.groupPolicies.some((row) => row.businessId === context.businessId), route: '/hotel/group-policy' },
      { id: 'reservation-role', label: 'Reservation role', ok: db.collections.roles.some((row) => row.businessId === context.businessId && Array.isArray(row.permissions) && row.permissions.map(String).includes('reservations.manage')), route: '/m/roles' },
    ] : []),
    ...(housekeeping ? [
      { id: 'housekeeping', label: 'Housekeeping codes and departure schedule', ok: db.collections.housekeepingStatuses.some((row) => row.businessId === context.businessId && row.status === 'ACTIVE') && db.collections.cleaningSchedules.some((row) => row.businessId === context.businessId && row.trigger === 'Departure' && row.status === 'ACTIVE'), route: '/hk/configuration' },
      ...(inspectionRequired ? [{ id: 'checklist', label: 'Checklist', ok: db.collections.checklistTemplates.some((row) => row.businessId === context.businessId && row.status === 'ACTIVE' && row.roomTypeId), route: '/hk/checklists' }] : []),
      { id: 'personnel', label: 'Personnel', ok: db.collections.housekeepingEligibility.some((row) => row.businessId === context.businessId && row.eligible === true && row.status === 'ACTIVE'), route: '/hk/personnel' },
    ] : []),
    ...(folio ? [{ id: 'charge-type', label: 'Charge type', ok: db.collections.chargeTypes.some((row) => row.businessId === context.businessId && row.status === 'ACTIVE'), route: '/folio/charge-types' }] : []),
    { id: 'exceptions', label: 'Exceptions', ok: !db.collections.configurationExceptions.some((row) => row.businessId === context.businessId && row.status === 'OPEN'), route: '/hotel/exceptions' },
    { id: 'business-date', label: 'Business date', ok: Boolean(property?.businessDate), route: '/hotel/business-date' },
  ]
  return { checks, ready: checks.every((check) => check.ok), property, workspace: db.collections.workspaces.find((row) => row.businessId === context.businessId), folio, housekeeping }
}

export function markHotelReady(actor: Actor): ApiResult<{ ready: boolean }> {
  if (!actorHas(actor, 'core.tenant.configure') && !actorHas(actor, 'property.configure')) return fail(403, 'Hotel readiness needs configuration authority.')
  const result = hotelReadiness(actor)
  if (!result.ready) return fail(422, 'Hotel readiness checks have not passed.')
  const { db, context } = contextOf(actor)
  const property = propertyOf(db, context.businessId)
  if (!property) return fail(409, 'Property is missing.')
  property.hotelReady = true
  property.hotelReadyAt = nowIso()
  property.updatedAt = nowIso()
  audit(db, actor, 'hotel.ready', 'properties', property, 'Marked ready to receive reservations. The workspace was not activated.')
  saveDb(db)
  return { ok: true, data: { ready: true } }
}

export function loadHarborOperationsFixture(actor: Actor): ApiResult<DemoRecord> {
  if (actor.id !== 'first_admin') return fail(403, 'The labeled Harbor operations fixture is loaded by the first administrator.')
  const { db, context } = contextOf(actor)
  if (db.scenario !== 'harbor' || context.businessId !== 'bus-2001') return fail(409, 'The Harbor operations fixture belongs to the Harbor scenario.')
  if (!moduleIsActive(db, actor, 'MOD-006', 'bus-2001')) return fail(409, 'MOD-006 must be active before the operations fixture.')
  const eligible = db.collections.housekeepingEligibility.some((row) => row.businessId === 'bus-2001' && row.eligible === true)
  if (!eligible) return fail(409, 'Mark at least one Harbor attendant eligible before the operations fixture.')
  const room = db.collections.rooms.find((row) => row.businessId === 'bus-2001' && row.ref === '204')
  if (!room) return fail(409, 'Room 204 is required for the labeled departure-clean fixture.')
  const workspace = db.collections.workspaces.find((row) => row.businessId === 'bus-2001')
  if (!workspace) return fail(404, 'Workspace not found.')
  workspace.operationsFixture = HARBOR_FIXTURE
  workspace.fixtureNote = 'Labeled Harbor operations fixture. Hotel readiness was not marked and Batch 18 activation was not completed. Workspace state stays Configuring.'
  room.status = 'DIRTY'
  room.housekeepingCondition = 'Vacant dirty'
  room.occupancy = 'VACANT'
  room.housekeepingCode = 'VD'
  room.updatedAt = nowIso()
  room.version = Number(room.version) + 1
  let staff = db.collections.employees.find((row) => row.id === 'emp-06')
  if (!staff) {
    staff = baseRecord(actor, db, 'emp', 'EMP-FIXTURE', 'Mina Akter', 'bus-2001', 'site-hbr')
    staff.id = 'emp-06'
    staff.employeeNo = 'EMP-FIXTURE'
    staff.departmentName = 'Housekeeping'
    staff.propertyId = room.propertyId ?? 'prp-hbr'
    staff.personKind = 'MINIMUM'
    staff.fixtureAttendant = true
    db.collections.employees.unshift(staff)
  }
  const existing = db.collections.housekeepingEligibility.find((row) => row.employeeId === 'emp-06' && row.businessId === 'bus-2001')
  if (!existing) {
    const record = baseRecord(actor, db, 'elig', 'EMP-FIXTURE', 'Mina Akter', 'bus-2001', 'site-hbr')
    record.employeeId = 'emp-06'
    record.departmentName = 'Housekeeping'
    record.propertyId = room.propertyId ?? 'prp-hbr'
    record.eligible = true
    record.fixtureAttendant = true
    db.collections.housekeepingEligibility.unshift(record)
  }
  audit(db, actor, 'fixture.load', 'workspaces', workspace, String(workspace.fixtureNote))
  saveDb(db)
  return { ok: true, data: workspace }
}

export function previewRoleAccess(_actor: Actor, roleId: string, businessId: string) {
  const db = loadDb()
  const role = db.collections.roles.find((row) => row.id === roleId && row.businessId === businessId)
  if (!role) return [{ permission: 'role', result: 'Refused', reason: 'Role not found.' }]
  const permissions = Array.isArray(role.permissions) ? role.permissions.map(String) : []
  const laila = db.collections.users.find((row) => String(row.title).toLowerCase().includes('laila') || String(row.ref) === 'EMP-221')
  return [
    { permission: 'invitation', result: 'Refused', reason: laila ? 'Preview uses the saved role only. An invitation is not an effective grant.' : 'Laila Noor has no account before invitation. This preview does not claim she has access.' },
    ...permissions.map((permission) => ({ permission, result: 'Role would allow', reason: `Saved role ${role.title} includes ${permission} at ${String(role.scopeType)}.` })),
  ]
}
