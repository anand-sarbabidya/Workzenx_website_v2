import { actorHas } from '../auth/actors'
import type { Actor, ApiResult, DemoDb, DemoRecord } from '../types/domain'
import { transitionRecord } from './api'
import { checklistFor, publishNotification } from './communications'
import { loadDb, newId, nowIso, rememberIdempotency, replayIdempotency, saveDb } from './db'
import { checklistForRoom, eligibilityReason, roomBlocks, workspaceBlocksOperations } from './housekeepingConfig'

function replayOperation<T>(key: string | undefined, fingerprint: string) {
  return replayIdempotency<T>(key, fingerprint)
}
import { inScope } from './scope'

function fail<T>(status: 403 | 404 | 409 | 422, message: string, fields?: Record<string, string>): ApiResult<T> {
  return { ok: false, error: { status, message, fields } }
}

function audit(db: DemoDb, actor: Actor, action: string, record: DemoRecord, comment?: string, delta?: string): void {
  db.collections.auditEvents.unshift({
    id: newId('aud'),
    companyId: record.companyId,
    siteId: record.siteId ?? null,
    createdAt: nowIso(),
    updatedAt: nowIso(),
    createdBy: actor.userId,
    version: 1,
    status: 'RECORDED',
    ref: `AUD-${Math.floor(Math.random() * 9000 + 1000)}`,
    title: `${action} · ${record.ref}`,
    actorName: actor.name,
    action,
    module: action.split('.')[0],
    targetId: record.id,
    occurredAt: nowIso(),
    requestId: newId('req'),
    comment: comment ?? '',
    delta: delta ?? '',
  })
  const activity = Array.isArray(record.activity) ? [...(record.activity as unknown[])] : []
  activity.unshift({ id: newId('act'), at: nowIso(), actorId: actor.userId, actorName: actor.name, action, comment, delta })
  record.activity = activity
}

function notify(db: DemoDb, employeeId: string | null | undefined, title: string, body: string, path: string, templateKey?: string, values?: Record<string, string>): void {
  publishNotification(db, employeeId, title, body, path, templateKey, values)
}

function qtyInvalid(rows: unknown, minimum: number): boolean {
  if (!Array.isArray(rows)) return false
  return rows.some((row) => {
    const qty = Number((row as { qty?: unknown }).qty)
    return !Number.isFinite(qty) || qty < minimum
  })
}

export function assignRooms(
  actor: Actor,
  input: {
    serviceDate: string
    roomIds: string[]
    serviceType: string
    employeeId?: string
    teamId?: string
    priority: string
    expectedStartAt?: string
    notes?: string
  },
): ApiResult<DemoRecord[]> {
  if (!actorHas(actor, 'housekeeping.assignment.assign')) return fail(403, 'You cannot assign rooms.')
  if (!input.serviceDate) return fail(422, 'Select a service date.', { serviceDate: 'Service date is required.' })
  if (!input.roomIds.length) return fail(422, 'Select at least one eligible room.', { roomIds: 'Select rooms.' })
  if (!input.employeeId && !input.teamId) return fail(422, 'Assign a housekeeper or a team.', { employeeId: 'Employee or team is required.' })
  const db = loadDb()
  const created: DemoRecord[] = []
  for (const roomId of input.roomIds) {
    const room = db.collections.rooms.find((row) => row.id === roomId)
    if (!room || !inScope(actor, 'rooms', room)) return fail(403, 'A selected room is outside your site.')
    const blockedWorkspace = workspaceBlocksOperations(db, room.businessId ? String(room.businessId) : null)
    if (blockedWorkspace) return fail(409, blockedWorkspace)
    const blocks = roomBlocks(db, room)
    if (blocks.length) return fail(422, blocks[0])
    const open = db.collections.housekeepingAssignments.find((row) => row.roomId === roomId && !['READY', 'CANCELLED'].includes(row.status) && row.serviceDate === input.serviceDate)
    if (open) return fail(409, `${room.title} already has an open assignment for this date.`)
    const employee = input.employeeId ? db.collections.employees.find((row) => row.id === input.employeeId) : undefined
    if (input.employeeId && (!employee || employee.status !== 'ACTIVE')) return fail(422, 'Select an active housekeeper.', { employeeId: 'Housekeeper must be active.' })
    if (input.employeeId) {
      const reason = eligibilityReason(db, room.businessId ? String(room.businessId) : null, input.employeeId)
      if (reason) return fail(422, reason, { employeeId: reason })
    }
    const assignment: DemoRecord = {
      id: newId('hk'),
      companyId: actor.companyId,
      businessId: room.businessId ?? null,
      siteId: room.siteId,
      departmentId: actor.departmentId,
      teamId: input.teamId || employee?.teamId || actor.teamId,
      createdAt: nowIso(),
      updatedAt: nowIso(),
      createdBy: actor.userId,
      version: 1,
      status: 'ASSIGNED',
      ref: `HK-${String(room.ref)}-${db.collections.housekeepingAssignments.length + 1}`,
      title: `${input.serviceType.replaceAll('_', ' ')} ${room.title}`,
      roomId,
      assigneeEmployeeId: input.employeeId ?? null,
      serviceType: input.serviceType,
      priority: input.priority || 'MEDIUM',
      serviceDate: input.serviceDate,
      expectedStartAt: input.expectedStartAt ?? null,
      notes: input.notes ?? '',
      slaDueAt: input.expectedStartAt ?? `${input.serviceDate}T10:00:00.000Z`,
      checklist: (() => {
        const frozen = checklistForRoom(db, room)
        return frozen.items.length ? frozen.items : (checklistFor('HOUSEKEEPING_CLEANING').length ? checklistFor('HOUSEKEEPING_CLEANING') : defaultCleanChecklist())
      })(),
      inspectionChecklist: checklistFor('HOUSEKEEPING_INSPECTION'),
      checklistTemplateId: checklistForRoom(db, room).templateId ?? loadDb().collections.checklistTemplates.find((row) => row.appliesTo === 'HOUSEKEEPING_CLEANING' && row.status === 'ACTIVE' && !row.roomTypeId)?.id ?? null,
      checklistVersion: checklistForRoom(db, room).version || null,
    }
    db.collections.housekeepingAssignments.unshift(assignment)
    room.status = 'ASSIGNED'
    room.updatedAt = nowIso()
    room.version += 1
    audit(db, actor, 'housekeeping.assign', assignment, input.notes, `room ${room.ref} → ASSIGNED`)
    notify(db, input.employeeId, `Room assigned: ${room.title}`, String(assignment.title), `/hk/rooms/${assignment.id}`)
    created.push(assignment)
  }
  saveDb(db)
  return { ok: true, data: created }
}

export function saveCleaningDraft(actor: Actor, id: string, payload: Record<string, unknown>, expectedVersion: number): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'housekeeping.cleaning.execute')) return fail(403, 'You cannot update this cleaning job.')
  const db = loadDb()
  const assignment = db.collections.housekeepingAssignments.find((row) => row.id === id)
  if (!assignment) return fail(404, 'Assignment not found.')
  if (!inScope(actor, 'housekeepingAssignments', assignment)) return fail(403, 'This room is not assigned to you.')
  if (assignment.version !== expectedVersion) return fail(409, 'This assignment changed. Refresh and try again.')
  if (!['ACCEPTED', 'IN_PROGRESS', 'REWORK'].includes(assignment.status)) return fail(409, 'Cleaning details can be saved after the room is accepted.')
  if (qtyInvalid(payload.linenUsage, 0)) return fail(422, 'Linen quantity cannot be negative.', { linenUsage: 'Quantity must be 0 or more.' })
  if (qtyInvalid(payload.amenityUsage, 0)) return fail(422, 'Amenity quantity cannot be negative.', { amenityUsage: 'Quantity must be 0 or more.' })
  Object.assign(assignment, {
    checklistResponses: payload.checklistResponses ?? assignment.checklistResponses,
    linenUsage: payload.linenUsage ?? assignment.linenUsage ?? [],
    amenityUsage: payload.amenityUsage ?? assignment.amenityUsage ?? [],
    minibarNotes: payload.minibarNotes ?? assignment.minibarNotes ?? '',
    issueFound: payload.issueFound === true,
    issueCategory: payload.issueCategory ?? assignment.issueCategory ?? '',
    issueDescription: payload.issueDescription ?? assignment.issueDescription ?? '',
    notes: payload.notes ?? assignment.notes ?? '',
    attachments: payload.evidence ?? assignment.attachments ?? [],
    updatedAt: nowIso(),
    version: assignment.version + 1,
  })
  audit(db, actor, 'housekeeping.cleaning.save', assignment)
  saveDb(db)
  return { ok: true, data: assignment }
}

export function submitCleaning(actor: Actor, id: string, payload: Record<string, unknown>, expectedVersion: number, idempotencyKey?: string): ApiResult<DemoRecord> {
  const replay = replayOperation<DemoRecord>(idempotencyKey, `${actor.userId}:clean:${id}:${expectedVersion}`)
  if (replay) return replay
  const current = loadDb().collections.housekeepingAssignments.find((row) => row.id === id)
  if (!current) return fail(404, 'Assignment not found.')
  if (current.status !== 'IN_PROGRESS') return fail(409, 'Submit inspection is only valid while cleaning is in progress.')
  if (payload.issueFound === true) {
    if (!String(payload.issueCategory ?? '').trim()) return fail(422, 'Select an issue category.', { issueCategory: 'Required when an issue is found.' })
    if (!String(payload.issueDescription ?? '').trim()) return fail(422, 'Describe the issue.', { issueDescription: 'Required when an issue is found.' })
  }
  const saved = saveCleaningDraft(actor, id, payload, expectedVersion)
  if (!saved.ok) return saved
  const assignment = saved.data
  if (assignment.issueFound === true) {
    if (!String(assignment.issueCategory ?? '').trim()) return fail(422, 'Select an issue category.', { issueCategory: 'Required when an issue is found.' })
    if (!String(assignment.issueDescription ?? '').trim()) return fail(422, 'Describe the issue.', { issueDescription: 'Required when an issue is found.' })
  }
  const checklist = (assignment.checklistResponses as Record<string, boolean>) ?? {}
  const frozenItems = Array.isArray(assignment.checklist) ? assignment.checklist as Array<{ id: string; photoRequired?: boolean }> : []
  const photos = Array.isArray(assignment.attachments) ? assignment.attachments : []
  if (frozenItems.some((item) => item.photoRequired) && photos.length === 0) {
    return fail(422, 'A photo is required by the frozen checklist before submission.', { evidence: 'Add the required photo.' })
  }
  const transitioned = transitionRecord(actor, 'housekeepingAssignments', id, 'submit_inspection', {
    checklist,
    comment: String(assignment.notes ?? ''),
    expectedVersion: assignment.version,
  })
  if (!transitioned.ok) return transitioned
  applyConsumableUsage(actor, transitioned.data)
  if (assignment.issueFound === true && !transitioned.data.serviceRequestId) {
    const db = loadDb()
    const current = db.collections.housekeepingAssignments.find((row) => row.id === id)
    const room = db.collections.rooms.find((row) => row.id === current?.roomId)
    const existing = current ? db.collections.serviceRequests.find((row) => row.assignmentId === current.id) : undefined
    if (current && existing) {
      current.serviceRequestId = existing.id
      saveDb(db)
      const reused = { ok: true as const, data: current }
      rememberIdempotency(idempotencyKey, `${actor.userId}:clean:${id}:${expectedVersion}`, reused)
      return reused
    }
    if (current) {
      const request: DemoRecord = {
        id: newId('sr'),
        companyId: actor.companyId,
        businessId: current.businessId ?? room?.businessId ?? null,
        siteId: current.siteId,
        departmentId: current.siteId === 'site-hrc' ? 'dept-fac-hrc' : 'dept-fac',
        teamId: null,
        createdAt: nowIso(),
        updatedAt: nowIso(),
        createdBy: actor.userId,
        version: 1,
        status: 'NEW',
        ref: `SR-${1180 + db.collections.serviceRequests.length + 1}`,
        title: `${String(current.issueCategory)} issue in ${room?.title ?? 'room'}`,
        description: String(current.issueDescription),
        category: String(current.issueCategory),
        categoryId: String(current.issueCategory),
        priority: current.priority ?? 'HIGH',
        locationId: room?.locationId ?? null,
        requesterEmployeeId: actor.employeeId,
        assignmentId: current.id,
        roomId: current.roomId,
        slaDueAt: new Date(Date.now() + 8 * 3600000).toISOString(),
        occurredAt: nowIso(),
      }
      db.collections.serviceRequests.unshift(request)
      current.serviceRequestId = request.id
      audit(db, actor, 'facility.request.create', request, String(current.issueDescription), `from ${current.ref}`)
      notify(db, 'emp-09', `New service request: ${request.ref}`, String(request.title), `/fac/triage/${request.id}`)
      saveDb(db)
      const created = { ok: true as const, data: current }
      rememberIdempotency(idempotencyKey, `${actor.userId}:clean:${id}:${expectedVersion}`, created)
      return created
    }
  }
  if (transitioned.ok) rememberIdempotency(idempotencyKey, `${actor.userId}:clean:${id}:${expectedVersion}`, transitioned)
  return transitioned
}

function applyConsumableUsage(actor: Actor, assignment: DemoRecord): void {
  const db = loadDb()
  const rows = [
    ...(Array.isArray(assignment.linenUsage) ? assignment.linenUsage as Array<{ item?: string; qty?: number }> : []),
    ...(Array.isArray(assignment.amenityUsage) ? assignment.amenityUsage as Array<{ item?: string; qty?: number }> : []),
  ]
  rows.forEach((row) => {
    const stock = db.collections.consumables.find((item) => item.siteId === assignment.siteId && String(item.title).toLowerCase() === String(row.item ?? '').toLowerCase())
    if (!stock) return
    stock.quantity = Math.max(0, Number(stock.quantity ?? 0) - Number(row.qty ?? 0))
    stock.updatedAt = nowIso()
    stock.version += 1
  })
  if (rows.length) {
    audit(db, actor, 'housekeeping.consumable.use', assignment, undefined, 'Stock reduced from cleaning usage')
    saveDb(db)
  }
}

export function inspectRoom(
  actor: Actor,
  id: string,
  input: { result: 'PASS' | 'FAIL' | 'REWORK'; score?: number; checklist?: Record<string, boolean>; notes?: string; evidence?: unknown; expectedVersion: number },
): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'housekeeping.inspection.verify')) return fail(403, 'You cannot inspect rooms.')
  if (input.score != null && (input.score < 0 || input.score > 100)) return fail(422, 'Score must be between 0 and 100.', { score: 'Use 0 to 100.' })
  if ((input.result === 'FAIL' || input.result === 'REWORK') && !input.notes?.trim()) {
    return fail(422, 'Notes are required for fail or rework.', { notes: 'Enter inspection notes.' })
  }
  const action = input.result === 'PASS' ? 'pass' : input.result === 'FAIL' ? 'fail' : 'rework'
  const db = loadDb()
  const assignment = db.collections.housekeepingAssignments.find((row) => row.id === id)
  if (!assignment) return fail(404, 'Assignment not found.')
  assignment.inspectionResult = input.result
  assignment.inspectionScore = input.score ?? null
  assignment.inspectionChecklist = input.checklist ?? {}
  assignment.inspectionNotes = input.notes ?? ''
  if (input.evidence) assignment.inspectionEvidence = input.evidence
  saveDb(db)
  const result = transitionRecord(actor, 'housekeepingAssignments', id, action, {
    comment: input.notes,
    expectedVersion: input.expectedVersion,
  })
  if (result.ok) {
    const next = loadDb()
    const room = next.collections.rooms.find((row) => row.id === result.data.roomId)
    const released = room?.status === 'READY'
    notify(next, String(result.data.assigneeEmployeeId ?? ''), input.result === 'PASS' ? `${released ? 'Room ready' : 'Inspection passed'}: ${result.data.ref}` : `Rework: ${result.data.ref}`, input.notes || String(result.data.title), `/hk/rooms/${result.data.id}`, 'tpl-room', {
      room_no: String(room?.ref ?? result.data.title),
      result: input.result === 'PASS' ? (released ? 'ready' : 'inspection passed') : 'returned for rework',
    })
    saveDb(next)
  }
  return result
}

export function triageRequest(
  actor: Actor,
  id: string,
  input: { categoryId: string; priority: string; slaPolicyId?: string; teamId?: string; decision: 'APPROVE' | 'REJECT' | 'CONVERT'; reason?: string; expectedVersion: number },
): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'facility.request.manage')) return fail(403, 'You cannot triage service requests.')
  if (!input.categoryId || !input.priority) return fail(422, 'Confirm category and priority.')
  if (input.decision === 'REJECT' && !input.reason?.trim()) return fail(422, 'A reason is required to reject.', { reason: 'Enter a reason.' })
  const db = loadDb()
  const request = db.collections.serviceRequests.find((row) => row.id === id)
  if (!request) return fail(404, 'Request not found.')
  if (!inScope(actor, 'serviceRequests', request)) return fail(403, 'This request is outside your scope.')
  if (request.version !== input.expectedVersion) return fail(409, 'This request changed. Refresh and try again.')
  request.category = input.categoryId
  request.categoryId = input.categoryId
  request.priority = input.priority
  request.slaPolicyId = input.slaPolicyId ?? null
  request.teamId = input.teamId ?? request.teamId
  const policy = db.collections.slaPolicies.find((row) => row.id === input.slaPolicyId)
  if (policy) request.slaDueAt = new Date(Date.now() + Number(policy.resolutionHours ?? 8) * 3600000).toISOString()
  saveDb(db)
  if (input.decision === 'APPROVE') {
    return transitionRecord(actor, 'serviceRequests', id, 'triage', { comment: input.reason, expectedVersion: request.version })
  }
  if (input.decision === 'REJECT') {
    return transitionRecord(actor, 'serviceRequests', id, 'reject', { comment: input.reason, expectedVersion: request.version })
  }
  const converted = transitionRecord(actor, 'serviceRequests', id, 'convert', { comment: input.reason, expectedVersion: request.version })
  if (converted.ok && converted.data.workOrderId) {
    const next = loadDb()
    const wo = next.collections.workOrders.find((row) => row.id === converted.data.workOrderId)
    if (wo) {
      wo.teamId = input.teamId ?? wo.teamId
      wo.priority = input.priority
      wo.status = 'OPEN'
      saveDb(next)
    }
  }
  return converted
}

export function assignWorkOrder(
  actor: Actor,
  id: string,
  input: { employeeId?: string; teamId?: string; plannedStartAt?: string; plannedEndAt?: string; expectedVersion: number },
): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'facility.work_order.assign')) return fail(403, 'You cannot assign work orders.')
  if (!input.employeeId && !input.teamId) return fail(422, 'Assign a technician or a team.', { employeeId: 'Employee or team is required.' })
  if (input.plannedStartAt && !Number.isFinite(Date.parse(input.plannedStartAt))) {
    return fail(422, 'Enter a valid planned start.', { plannedStartAt: 'Enter a valid planned start.' })
  }
  if (input.plannedEndAt && !Number.isFinite(Date.parse(input.plannedEndAt))) {
    return fail(422, 'Enter a valid planned end.', { plannedEndAt: 'Enter a valid planned end.' })
  }
  const db = loadDb()
  const wo = db.collections.workOrders.find((row) => row.id === id)
  if (!wo) return fail(404, 'Work order not found.')
  const plannedStartAt = input.plannedStartAt ?? (typeof wo.plannedStartAt === 'string' ? wo.plannedStartAt : undefined)
  const plannedEndAt = input.plannedEndAt ?? (typeof wo.plannedEndAt === 'string' ? wo.plannedEndAt : undefined)
  if (plannedStartAt && plannedEndAt && plannedEndAt < plannedStartAt) {
    return fail(422, 'Planned end must be on or after planned start.', { plannedEndAt: 'End must be after start.' })
  }
  if (!inScope(actor, 'workOrders', wo)) return fail(403, 'This work order is outside your scope.')
  if (wo.version !== input.expectedVersion) return fail(409, 'This work order changed. Refresh and try again.')
  if (!['OPEN', 'ASSIGNED'].includes(wo.status)) return fail(409, `Cannot assign a work order that is ${wo.status}.`)
  const employee = input.employeeId ? db.collections.employees.find((row) => row.id === input.employeeId) : undefined
  if (input.employeeId && (!employee || employee.status !== 'ACTIVE')) return fail(422, 'Select an active technician.')
  const from = wo.status
  wo.assigneeEmployeeId = input.employeeId ?? wo.assigneeEmployeeId ?? null
  wo.teamId = input.teamId || employee?.teamId || wo.teamId
  wo.plannedStartAt = input.plannedStartAt ?? wo.plannedStartAt ?? null
  wo.plannedEndAt = input.plannedEndAt ?? wo.plannedEndAt ?? null
  wo.status = 'ASSIGNED'
  wo.updatedAt = nowIso()
  wo.version += 1
  const history = Array.isArray(wo.workflowHistory) ? [...(wo.workflowHistory as unknown[])] : []
  history.unshift({ id: newId('wf'), at: nowIso(), actorName: actor.name, action: 'Assign', from, to: 'ASSIGNED' })
  wo.workflowHistory = history
  audit(db, actor, 'workOrders.assign', wo, undefined, `${from} → ASSIGNED`)
  notify(db, input.employeeId, `Work order dispatched: ${wo.ref}`, String(wo.title), `/fac/work/${wo.id}`, 'tpl-wo', {
    work_order_ref: wo.ref,
    sla_due: String(wo.slaDueAt ?? 'the SLA time on the work order'),
  })
  saveDb(db)
  return { ok: true, data: wo }
}

export function saveWorkDraft(actor: Actor, id: string, payload: Record<string, unknown>, expectedVersion: number): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'facility.work_order.execute')) return fail(403, 'You cannot update this work order.')
  const db = loadDb()
  const wo = db.collections.workOrders.find((row) => row.id === id)
  if (!wo) return fail(404, 'Work order not found.')
  if (!inScope(actor, 'workOrders', wo)) return fail(403, 'This work order is not assigned to you.')
  if (wo.version !== expectedVersion) return fail(409, 'This work order changed. Refresh and try again.')
  if (qtyInvalid(payload.parts, 1) && Array.isArray(payload.parts) && payload.parts.length) {
    const bad = (payload.parts as Array<{ qty?: unknown }>).some((row) => !(Number(row.qty) > 0))
    if (bad) return fail(422, 'Each part quantity must be greater than 0.', { parts: 'Quantity must be greater than 0.' })
  }
  wo.checklistResponses = payload.checklistResponses ?? wo.checklistResponses
  wo.parts = payload.parts ?? wo.parts ?? []
  wo.timeLogs = payload.timeLogs ?? wo.timeLogs ?? []
  wo.resolution = payload.resolution ?? wo.resolution ?? ''
  wo.holdReason = payload.holdReason ?? wo.holdReason ?? ''
  wo.meterReading = payload.meterReading ?? wo.meterReading ?? null
  wo.attachments = payload.photos ?? wo.attachments ?? []
  wo.updatedAt = nowIso()
  wo.version += 1
  if (payload.meterReading != null && wo.assetId) {
    const asset = db.collections.assets.find((row) => row.id === wo.assetId)
    if (asset && Number(payload.meterReading) < Number(asset.meterReading ?? 0)) {
      return fail(422, 'Meter reading cannot be lower than the last recorded value.', { meterReading: 'Reading must not go backwards.' })
    }
    if (asset) {
      asset.meterReading = Number(payload.meterReading)
      asset.updatedAt = nowIso()
    }
  }
  audit(db, actor, 'workOrders.save', wo)
  saveDb(db)
  return { ok: true, data: wo }
}

export function runWorkAction(
  actor: Actor,
  id: string,
  action: 'accept' | 'arrive' | 'start' | 'hold' | 'resume' | 'submit_complete',
  payload: Record<string, unknown>,
  expectedVersion: number,
  idempotencyKey?: string,
): ApiResult<DemoRecord> {
  const fingerprint = `${actor.userId}:wo:${id}:${action}:${expectedVersion}`
  const replay = replayOperation<DemoRecord>(idempotencyKey, fingerprint)
  if (replay) return replay
  if (action !== 'accept' && action !== 'arrive') {
    const saved = saveWorkDraft(actor, id, payload, expectedVersion)
    if (!saved.ok) return saved
    expectedVersion = saved.data.version
  }
  if (action === 'hold' && !String(payload.holdReason ?? '').trim()) return fail(422, 'Enter a hold reason.', { holdReason: 'Hold reason is required.' })
  if (action === 'submit_complete') {
    if (!String(payload.resolution ?? '').trim()) return fail(422, 'Resolution is required to complete the work.', { resolution: 'Describe the work performed.' })
    const db = loadDb()
    const wo = db.collections.workOrders.find((row) => row.id === id)
    const items = Array.isArray(wo?.checklist) ? wo?.checklist as Array<{ id: string; required: boolean }> : []
    const responses = (payload.checklistResponses as Record<string, boolean>) ?? {}
    if (items.some((item) => item.required && !responses[item.id])) return fail(422, 'Complete every required checklist item.', { checklist: 'Required items are incomplete.' })
  }
  const result = transitionRecord(actor, 'workOrders', id, action, {
    comment: action === 'hold' ? String(payload.holdReason) : action === 'submit_complete' ? String(payload.resolution) : undefined,
    checklist: (payload.checklistResponses as Record<string, boolean>) ?? {},
    expectedVersion,
  })
  if (result.ok) rememberIdempotency(idempotencyKey, fingerprint, result)
  return result
}

export function verifyWorkOrder(
  actor: Actor,
  id: string,
  input: { result: 'PASS' | 'REWORK'; notes?: string; expectedVersion: number },
): ApiResult<DemoRecord> {
  if (input.result === 'REWORK' && !input.notes?.trim()) return fail(422, 'Verification notes are required for rework.', { notes: 'Enter notes.' })
  return transitionRecord(actor, 'workOrders', id, input.result === 'PASS' ? 'pass' : 'rework', {
    comment: input.notes,
    expectedVersion: input.expectedVersion,
  })
}

export function lookupAsset(actor: Actor, code: string): ApiResult<{ asset: DemoRecord; history: DemoRecord[]; workOrders: DemoRecord[] }> {
  if (!actorHas(actor, 'assets.asset.view')) return fail(403, 'You cannot look up assets.')
  const needle = code.trim().toUpperCase()
  if (!needle) return fail(422, 'Enter or scan an asset code.', { manualCode: 'Asset code is required.' })
  const db = loadDb()
  const asset = db.collections.assets.find((row) => String(row.publicCode).toUpperCase() === needle || String(row.ref).toUpperCase() === needle)
  if (!asset) return fail(404, 'No asset matches that code.')
  if (!inScope(actor, 'assets', asset)) return fail(403, 'This asset is outside your site.')
  return {
    ok: true,
    data: {
      asset,
      workOrders: db.collections.workOrders.filter((row) => row.assetId === asset.id),
      history: db.collections.auditEvents.filter((row) => row.targetId === asset.id || String(row.title).includes(String(asset.ref))),
    },
  }
}

export function reportAssetIssue(actor: Actor, assetId: string, description: string): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'facility.request.create')) return fail(403, 'You cannot report an asset issue.')
  if (!description.trim()) return fail(422, 'Describe the issue.', { description: 'Description is required.' })
  const db = loadDb()
  const asset = db.collections.assets.find((row) => row.id === assetId)
  if (!asset || !inScope(actor, 'assets', asset)) return fail(404, 'Asset not found.')
  const request: DemoRecord = {
    id: newId('sr'),
    companyId: actor.companyId,
    businessId: asset.businessId ?? null,
    siteId: asset.siteId,
    departmentId: asset.siteId === 'site-hrc' ? 'dept-fac-hrc' : 'dept-fac',
    createdAt: nowIso(),
    updatedAt: nowIso(),
    createdBy: actor.userId,
    version: 1,
    status: 'NEW',
    ref: `SR-${1180 + db.collections.serviceRequests.length + 1}`,
    title: `Issue reported on ${asset.title}`,
    description,
    category: String(asset.category ?? 'General'),
    categoryId: String(asset.category ?? 'General'),
    priority: 'HIGH',
    assetId: asset.id,
    locationId: asset.locationId ?? null,
    requesterEmployeeId: actor.employeeId,
    slaDueAt: new Date(Date.now() + 8 * 3600000).toISOString(),
    occurredAt: nowIso(),
  }
  db.collections.serviceRequests.unshift(request)
  audit(db, actor, 'facility.request.create', request, description)
  notify(db, 'emp-09', `New service request: ${request.ref}`, String(request.title), `/fac/triage/${request.id}`)
  saveDb(db)
  return { ok: true, data: request }
}

export function defaultCleanChecklist(): Array<{ id: string; label: string; required: boolean }> {
  return [
    { id: 'c1', label: 'Strip and remake the bed', required: true },
    { id: 'c2', label: 'Sanitize the bathroom', required: true },
    { id: 'c3', label: 'Restock amenities and linen', required: true },
    { id: 'c4', label: 'Check minibar and report damage', required: false },
  ]
}
