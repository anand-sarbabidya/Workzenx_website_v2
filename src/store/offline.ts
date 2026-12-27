import type { Actor, ApiResult, DemoRecord } from '../types/domain'
import { actorHas, getActor } from '../auth/actors'
import { operationalActor } from './invitations'
import { allowedClockActions, clockState, eventsFor, todayWorkDate, type ClockAction } from './attendance'
import { executeClock } from './api'
import { clockDecision } from './eligibility'
import { loadDb, nowIso } from './db'
import { resolveWorkContext } from './context'
import { runWorkAction, submitCleaning } from './operations'

export type OfflineKind = 'clock' | 'cleaning' | 'work'

export type OfflineItem = {
  id: string
  kind: OfflineKind
  actorId: string
  userId: string
  businessId: string | null
  contextVersion: number
  targetId: string
  label: string
  idempotencyKey: string
  payload: Record<string, unknown>
  expectedVersion?: number
  createdAt: string
  status: 'PENDING' | 'CONFLICT' | 'FAILED'
  error?: string
}

const MODE_KEY = 'workzenx.offline.mode'
const QUEUE_KEY = 'workzenx.offline.queue'
const listeners = new Set<() => void>()

function emit(): void {
  listeners.forEach((listener) => listener())
}

export function subscribeOffline(listener: () => void): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function isOfflineMode(): boolean {
  return localStorage.getItem(MODE_KEY) === '1'
}

export function setOfflineMode(enabled: boolean): void {
  localStorage.setItem(MODE_KEY, enabled ? '1' : '0')
  emit()
}

export function readOfflineQueue(): OfflineItem[] {
  const raw = localStorage.getItem(QUEUE_KEY)
  if (!raw) return []
  try {
    const parsed = JSON.parse(raw) as OfflineItem[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function writeQueue(items: OfflineItem[]): void {
  localStorage.setItem(QUEUE_KEY, JSON.stringify(items))
  emit()
}

export function clearOfflineQueue(): void {
  localStorage.removeItem(QUEUE_KEY)
  emit()
}

export function pendingFor(targetId: string): OfflineItem | undefined {
  return readOfflineQueue().find((item) => item.targetId === targetId && item.status !== 'FAILED')
}

export function pendingClock(actor: Actor): OfflineItem | undefined {
  return readOfflineQueue().find((item) => item.kind === 'clock' && item.userId === actor.userId && item.status === 'PENDING')
}

function fail<T>(status: 403 | 409 | 422, message: string): ApiResult<T> {
  return { ok: false, error: { status, message } }
}

function actorForQueue(userId: string, actorId: string): Actor {
  return operationalActor(userId) ?? getActor(actorId as Actor['id'])
}

function enqueue(item: Omit<OfflineItem, 'id' | 'createdAt' | 'status' | 'businessId' | 'contextVersion'> & Partial<Pick<OfflineItem, 'businessId' | 'contextVersion'>>): ApiResult<DemoRecord> {
  const queue = readOfflineQueue()
  if (queue.some((row) => row.targetId === item.targetId && row.kind === item.kind && row.status !== 'FAILED')) {
    return fail(409, 'This action is already waiting to sync.')
  }
  const queuedActor = actorForQueue(item.userId, item.actorId)
  const queuedContext = resolveWorkContext(queuedActor)
  const next: OfflineItem = {
    ...item,
    businessId: item.businessId ?? queuedContext.businessId,
    contextVersion: item.contextVersion || queuedContext.contextVersion,
    id: `off-${crypto.randomUUID()}`,
    createdAt: nowIso(),
    status: 'PENDING',
  }
  writeQueue([next, ...queue])
  const db = loadDb()
  const record = item.kind === 'clock'
    ? db.collections.attendanceRecords.find((row) => row.id === item.targetId) ?? db.collections.employees.find((row) => row.id === item.targetId)
    : item.kind === 'cleaning'
      ? db.collections.housekeepingAssignments.find((row) => row.id === item.targetId)
      : db.collections.workOrders.find((row) => row.id === item.targetId)
  if (!record) return fail(422, 'The record for this offline action was not found.')
  return { ok: true, data: record }
}

export function queueClock(actor: Actor, action: ClockAction, input: { siteId?: string; latitude?: number; longitude?: number; idempotencyKey?: string }): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'attendance.clock.execute')) return fail(403, 'You do not have permission to clock attendance.')
  const access = clockDecision(actor)
  if (!access.allowed) return fail(403, access.message)
  if (!actor.employeeId) return fail(403, 'Clock actions need a linked employee.')
  const db = loadDb()
  const employee = db.collections.employees.find((row) => row.id === actor.employeeId)
  if (!employee) return fail(422, 'Employee record not found.')
  const siteId = input.siteId || String(employee.siteId || actor.siteIds[0] || '')
  if (!siteId || !actor.siteIds.includes(siteId)) return fail(422, 'Select a permitted work site.')
  const state = clockState(eventsFor(db, actor.employeeId, todayWorkDate()))
  if (!allowedClockActions(state).includes(action)) {
    return fail(409, `Action ${action.replaceAll('_', ' ')} is not valid while attendance is ${state}.`)
  }
  const record = db.collections.attendanceRecords.find((row) => row.employeeId === actor.employeeId && row.workDate === todayWorkDate())
  const targetId = record?.id ?? actor.employeeId
  return enqueue({
    kind: 'clock',
    actorId: actor.id,
    userId: actor.userId,
    targetId,
    label: action.replaceAll('_', ' '),
    idempotencyKey: input.idempotencyKey || `clock:${crypto.randomUUID()}`,
    payload: { action, siteId: input.siteId, latitude: input.latitude, longitude: input.longitude },
  })
}

export function queueCleaning(actor: Actor, id: string, payload: Record<string, unknown>, expectedVersion: number, idempotencyKey?: string): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'housekeeping.cleaning.execute')) return fail(403, 'You cannot submit this cleaning job.')
  const assignment = loadDb().collections.housekeepingAssignments.find((row) => row.id === id)
  if (!assignment) return fail(422, 'Assignment not found.')
  if (assignment.status !== 'IN_PROGRESS') return fail(409, 'Submit inspection is only valid while cleaning is in progress.')
  if (payload.issueFound === true) {
    if (!String(payload.issueCategory ?? '').trim()) return fail(422, 'Select an issue category.')
    if (!String(payload.issueDescription ?? '').trim()) return fail(422, 'Describe the issue.')
  }
  const responses = (payload.checklistResponses ?? assignment.checklistResponses ?? {}) as Record<string, boolean>
  const items = Array.isArray(assignment.checklist) ? assignment.checklist as Array<{ id: string; required: boolean }> : []
  if (items.some((item) => item.required && !responses[item.id])) return fail(422, 'Complete every required checklist item before this action.')
  const photoItems = Array.isArray(assignment.checklist) ? assignment.checklist as Array<{ photoRequired?: boolean }> : []
  const photos = Array.isArray(payload.evidence) ? payload.evidence : Array.isArray(assignment.attachments) ? assignment.attachments : []
  if (photoItems.some((item) => item.photoRequired) && photos.length === 0) return fail(422, 'A photo is required by the frozen checklist before submission.')
  return enqueue({
    kind: 'cleaning',
    actorId: actor.id,
    userId: actor.userId,
    targetId: id,
    label: `Submit ${assignment.ref}`,
    idempotencyKey: idempotencyKey || `clean:${crypto.randomUUID()}`,
    payload,
    expectedVersion,
  })
}

export function queueWorkAction(
  actor: Actor,
  id: string,
  action: 'accept' | 'arrive' | 'start' | 'hold' | 'resume' | 'submit_complete',
  payload: Record<string, unknown>,
  expectedVersion: number,
  idempotencyKey?: string,
): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'facility.work_order.execute')) return fail(403, 'You cannot execute this work order.')
  const workOrder = loadDb().collections.workOrders.find((row) => row.id === id)
  if (!workOrder) return fail(422, 'Work order not found.')
  const expectedStatus = { accept: 'ASSIGNED', arrive: 'ACCEPTED', start: 'ARRIVED', hold: 'IN_PROGRESS', resume: 'ON_HOLD', submit_complete: 'IN_PROGRESS' }[action]
  if (workOrder.status !== expectedStatus) return fail(409, `Cannot ${action.replaceAll('_', ' ')} a work order that is ${workOrder.status}.`)
  if (action === 'hold' && !String(payload.holdReason ?? '').trim()) return fail(422, 'Enter a hold reason.')
  if (action === 'submit_complete') {
    if (!String(payload.resolution ?? '').trim()) return fail(422, 'Resolution is required to complete the work.')
    const responses = (payload.checklistResponses ?? workOrder.checklistResponses ?? {}) as Record<string, boolean>
    const items = Array.isArray(workOrder.checklist) ? workOrder.checklist as Array<{ id: string; required: boolean }> : []
    if (items.some((item) => item.required && !responses[item.id])) return fail(422, 'Complete every required checklist item.')
  }
  return enqueue({
    kind: 'work',
    actorId: actor.id,
    userId: actor.userId,
    targetId: id,
    label: `${action.replaceAll('_', ' ')} ${workOrder.ref}`,
    idempotencyKey: idempotencyKey || `work:${crypto.randomUUID()}`,
    payload: { ...payload, action },
    expectedVersion,
  })
}

export function syncOfflineQueue(): { synced: number; conflicts: number; failed: number } {
  const queue = readOfflineQueue()
  let synced = 0
  let conflicts = 0
  let failed = 0
  const remaining: OfflineItem[] = []
  for (const item of [...queue].reverse()) {
    const actor = actorForQueue(item.userId, item.actorId)
    const current = resolveWorkContext(actor)
    if (item.businessId && current.businessId && item.businessId !== current.businessId) {
      failed += 1
      remaining.unshift({ ...item, status: 'FAILED', error: 'This queued action belongs to another business and was not moved.' })
      continue
    }
    let result: ApiResult<DemoRecord>
    if (item.kind === 'clock') {
      result = executeClock(actor, item.payload.action as ClockAction, {
        siteId: typeof item.payload.siteId === 'string' ? item.payload.siteId : undefined,
        latitude: typeof item.payload.latitude === 'number' ? item.payload.latitude : undefined,
        longitude: typeof item.payload.longitude === 'number' ? item.payload.longitude : undefined,
        idempotencyKey: item.idempotencyKey,
      })
    } else if (item.kind === 'cleaning') {
      result = submitCleaning(actor, item.targetId, item.payload, item.expectedVersion ?? 0, item.idempotencyKey)
    } else {
      const action = item.payload.action
      if (action !== 'accept' && action !== 'arrive' && action !== 'start' && action !== 'hold' && action !== 'resume' && action !== 'submit_complete') {
        result = fail(422, 'Unknown work-order action.')
      } else {
        result = runWorkAction(actor, item.targetId, action, item.payload, item.expectedVersion ?? 0, item.idempotencyKey)
      }
    }
    if (result.ok) {
      synced += 1
      continue
    }
    if (result.error.status === 409) {
      conflicts += 1
      remaining.unshift({ ...item, status: 'CONFLICT', error: result.error.message })
    } else {
      failed += 1
      remaining.unshift({ ...item, status: 'FAILED', error: result.error.message })
    }
  }
  writeQueue(remaining)
  return { synced, conflicts, failed }
}
