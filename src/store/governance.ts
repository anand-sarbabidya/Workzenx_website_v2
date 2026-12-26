import { actorHas } from '../auth/actors'
import type { Actor, ApiResult, CollectionName, DemoDb, DemoRecord } from '../types/domain'
import { transitionRecord } from './api'
import { loadDb, newId, nowIso, saveDb } from './db'
import { matchingApprovalRule, publishNotification } from './communications'
import { inScope } from './scope'

export type QueueItem = {
  id: string
  ref: string
  title: string
  module: string
  status: string
  sourceCollection: CollectionName
  sourceId: string
  submittedAt: string
  siteId?: string | null
  commentRequired: boolean
  previewPath: string
}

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
    targetCollection: action.split('.')[0],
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

export function roomConflict(locationId: string | undefined, startsAt: string | undefined, endsAt: string | undefined, ignoreId?: string): DemoRecord | undefined {
  if (!locationId || !startsAt || !endsAt) return undefined
  return loadDb().collections.meetings.find((row) => row.id !== ignoreId && row.locationId === locationId && row.status !== 'CANCELLED' && String(row.startsAt) < endsAt && String(row.endsAt) > startsAt)
}

export function saveMeetingNotes(actor: Actor, meetingId: string, minutes: string, expectedVersion: number): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'meetings.meeting.create')) return fail(403, 'You cannot record minutes for this meeting.')
  const db = loadDb()
  const meeting = db.collections.meetings.find((row) => row.id === meetingId)
  if (!meeting) return fail(404, 'Meeting not found.')
  if (!inScope(actor, 'meetings', meeting)) return fail(403, 'This meeting is outside your scope.')
  if (meeting.version !== expectedVersion) return fail(409, 'This meeting changed. Refresh and try again.')
  if (!minutes.trim()) return fail(422, 'Enter the meeting minutes.', { minutes: 'Minutes are required.' })
  meeting.minutes = minutes.trim()
  meeting.updatedAt = nowIso()
  meeting.version += 1
  audit(db, actor, 'meetings.minutes', meeting, minutes.trim())
  saveDb(db)
  return { ok: true, data: meeting }
}

export function addActionItem(
  actor: Actor,
  meetingId: string,
  input: { title: string; assigneeEmployeeId: string; dueAt: string },
  expectedVersion: number,
): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'meetings.meeting.create')) return fail(403, 'You cannot add action items.')
  if (!input.title.trim()) return fail(422, 'Action item title is required.', { title: 'Enter a title.' })
  if (!input.assigneeEmployeeId) return fail(422, 'Select an assignee.', { assigneeEmployeeId: 'Assignee is required.' })
  if (!input.dueAt) return fail(422, 'Select a due date.', { dueAt: 'Due date is required.' })
  const db = loadDb()
  const meeting = db.collections.meetings.find((row) => row.id === meetingId)
  if (!meeting) return fail(404, 'Meeting not found.')
  if (!inScope(actor, 'meetings', meeting)) return fail(403, 'This meeting is outside your scope.')
  if (meeting.version !== expectedVersion) return fail(409, 'This meeting changed. Refresh and try again.')
  const assignee = db.collections.employees.find((row) => row.id === input.assigneeEmployeeId)
  if (!assignee || assignee.status !== 'ACTIVE') return fail(422, 'Select an active assignee.', { assigneeEmployeeId: 'Assignee must be active.' })
  const items = Array.isArray(meeting.actionItems) ? [...(meeting.actionItems as Array<Record<string, unknown>>)] : []
  items.push({
    id: newId('ai'),
    title: input.title.trim(),
    assigneeEmployeeId: input.assigneeEmployeeId,
    dueAt: input.dueAt,
    status: 'OPEN',
    taskId: null,
  })
  meeting.actionItems = items
  meeting.updatedAt = nowIso()
  meeting.version += 1
  audit(db, actor, 'meetings.action_item', meeting, input.title.trim())
  saveDb(db)
  return { ok: true, data: meeting }
}

export function convertActionItem(actor: Actor, meetingId: string, actionItemId: string, expectedVersion: number): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'tasks.task.create')) return fail(403, 'You cannot convert action items to tasks.')
  const db = loadDb()
  const meeting = db.collections.meetings.find((row) => row.id === meetingId)
  if (!meeting) return fail(404, 'Meeting not found.')
  if (!inScope(actor, 'meetings', meeting)) return fail(403, 'This meeting is outside your scope.')
  if (meeting.version !== expectedVersion) return fail(409, 'This meeting changed. Refresh and try again.')
  const items = Array.isArray(meeting.actionItems) ? (meeting.actionItems as Array<Record<string, unknown>>) : []
  const item = items.find((row) => row.id === actionItemId)
  if (!item) return fail(404, 'Action item not found.')
  if (item.taskId) return fail(409, 'This action item is already linked to a task.')
  const assignee = db.collections.employees.find((row) => row.id === item.assigneeEmployeeId)
  const task: DemoRecord = {
    id: newId('task'),
    companyId: actor.companyId,
    siteId: meeting.siteId,
    departmentId: assignee?.departmentId ?? meeting.departmentId,
    teamId: assignee?.teamId ?? meeting.teamId,
    createdAt: nowIso(),
    updatedAt: nowIso(),
    createdBy: actor.userId,
    version: 1,
    status: 'OPEN',
    ref: `TSK-${2400 + db.collections.tasks.length + 1}`,
    title: String(item.title),
    description: `Action item from ${meeting.ref}: ${meeting.title}`,
    priority: 'MEDIUM',
    assigneeEmployeeIds: [String(item.assigneeEmployeeId)],
    ownerEmployeeId: actor.employeeId,
    dueAt: item.dueAt,
    requiresVerification: false,
    meetingId: meeting.id,
    actionItemId: item.id,
    checklist: [],
  }
  db.collections.tasks.unshift(task)
  item.taskId = task.id
  item.status = 'CONVERTED'
  meeting.actionItems = items
  meeting.updatedAt = nowIso()
  meeting.version += 1
  audit(db, actor, 'meetings.convert_task', meeting, String(item.title), task.ref)
  audit(db, actor, 'tasks.create', task, undefined, `from ${meeting.ref}`)
  notify(db, String(item.assigneeEmployeeId), `Task assigned: ${task.ref}`, String(task.title), `/m/tasks/${task.id}`, 'tpl-task', { task_ref: task.ref, sla_due: String(task.dueAt ?? 'the due time on the task') })
  saveDb(db)
  return { ok: true, data: task }
}

export function reassignTask(actor: Actor, taskId: string, assigneeEmployeeId: string, expectedVersion: number): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'tasks.task.create')) return fail(403, 'You cannot reassign this task.')
  const db = loadDb()
  const task = db.collections.tasks.find((row) => row.id === taskId)
  if (!task) return fail(404, 'Task not found.')
  if (!inScope(actor, 'tasks', task)) return fail(403, 'This task is outside your site.')
  if (task.version !== expectedVersion) return fail(409, 'This task changed. Refresh and try again.')
  if (['DONE', 'CANCELLED'].includes(task.status)) return fail(409, 'A completed task cannot be reassigned.')
  const assignee = db.collections.employees.find((row) => row.id === assigneeEmployeeId)
  if (!assignee || assignee.status !== 'ACTIVE') return fail(422, 'Select an active employee.', { assigneeEmployeeId: 'Assignee must be active.' })
  if (actor.siteIds.length && assignee.siteId && !actor.siteIds.includes(String(assignee.siteId)) && actor.scope === 'SITE') {
    return fail(422, 'Assignee must belong to your site.')
  }
  const previous = Array.isArray(task.assigneeEmployeeIds) ? task.assigneeEmployeeIds.map(String).join(', ') : ''
  task.assigneeEmployeeIds = [assigneeEmployeeId]
  task.teamId = assignee.teamId ?? task.teamId
  task.departmentId = assignee.departmentId ?? task.departmentId
  task.updatedAt = nowIso()
  task.version += 1
  audit(db, actor, 'tasks.reassign', task, undefined, `${previous} → ${assigneeEmployeeId}`)
  notify(db, assigneeEmployeeId, `Task reassigned: ${task.ref}`, String(task.title), `/m/tasks/${task.id}`, 'tpl-task', { task_ref: task.ref, sla_due: String(task.dueAt ?? 'the due time on the task') })
  saveDb(db)
  return { ok: true, data: task }
}

function previewPath(collection: CollectionName, id: string): string {
  if (collection === 'attendanceCorrections') return `/corrections/${id}`
  if (collection === 'leaveRequests') return `/m/leaveRequests/${id}`
  if (collection === 'tasks') return `/m/tasks/${id}`
  if (collection === 'serviceRequests') return `/m/serviceRequests/${id}`
  if (collection === 'approvals') return `/m/approvals/${id}`
  return `/m/${collection}/${id}`
}

function leaveDays(row: DemoRecord): number {
  const start = Date.parse(String(row.startDate ?? ''))
  const end = Date.parse(String(row.endDate ?? row.startDate ?? ''))
  if (!Number.isFinite(start) || !Number.isFinite(end)) return 1
  return Math.max(1, Math.round((end - start) / 86400000) + 1)
}

export function approvalQueue(actor: Actor): QueueItem[] {
  if (!actorHas(actor, '*.approve') && !actorHas(actor, 'approval.view')) return []
  const db = loadDb()
  const items: QueueItem[] = []
  const linked = new Set<string>()

  db.collections.approvals
    .filter((row) => row.approverUserId === actor.userId && row.status === 'PENDING')
    .forEach((row) => {
      if (row.sourceCollection && row.sourceId) linked.add(`${row.sourceCollection}:${row.sourceId}`)
      items.push({
        id: `approvals:${row.id}`,
        ref: row.ref,
        title: row.title,
        module: String(row.module ?? 'Approval'),
        status: row.status,
        sourceCollection: (row.sourceCollection as CollectionName) || 'approvals',
        sourceId: String(row.sourceId || row.id),
        submittedAt: String(row.submittedAt ?? row.createdAt),
        siteId: row.siteId,
        commentRequired: true,
        previewPath: row.sourceCollection && row.sourceId ? previewPath(row.sourceCollection as CollectionName, String(row.sourceId)) : `/m/approvals/${row.id}`,
      })
    })

  const pushSource = (collection: CollectionName, row: DemoRecord, module: string, status: string) => {
    const key = `${collection}:${row.id}`
    if (linked.has(key)) return
    items.push({
      id: key,
      ref: row.ref,
      title: row.title,
      module,
      status,
      sourceCollection: collection,
      sourceId: row.id,
      submittedAt: String(row.occurredAt ?? row.updatedAt),
      siteId: row.siteId,
      commentRequired: false,
      previewPath: previewPath(collection, row.id),
    })
  }

  const user = db.collections.users.find((row) => row.id === actor.userId)
  const roles = Array.isArray(user?.roles) ? user.roles.map(String) : []
  const ruleAllows = (moduleAction: string, siteId: unknown, days = 0) => {
    const rule = matchingApprovalRule(moduleAction, siteId, days)
    if (!rule) return true
    return roles.includes(String(rule.approverRoleId)) || actorHas(actor, '*.approve')
  }
  db.collections.attendanceCorrections.filter((row) => row.status === 'PENDING' && inScope(actor, 'attendanceCorrections', row) && ruleAllows('ATTENDANCE_CORRECTION', row.siteId)).forEach((row) => pushSource('attendanceCorrections', row, 'Attendance', row.status))
  db.collections.leaveRequests.filter((row) => {
    const days = leaveDays(row)
    return row.status === 'PENDING' && inScope(actor, 'leaveRequests', row) && ruleAllows('LEAVE', row.siteId, days)
  }).forEach((row) => pushSource('leaveRequests', row, 'Leave', row.status))
  db.collections.tasks.filter((row) => row.status === 'PENDING_VERIFICATION' && inScope(actor, 'tasks', row) && ruleAllows('TASK_VERIFICATION', row.siteId)).forEach((row) => pushSource('tasks', row, 'Task verification', row.status))
  db.collections.serviceRequests.filter((row) => row.status === 'NEW' && inScope(actor, 'serviceRequests', row)).forEach((row) => pushSource('serviceRequests', row, 'Service request', row.status))

  return items.sort((a, b) => a.submittedAt.localeCompare(b.submittedAt))
}

export function decisionHistory(actor: Actor): DemoRecord[] {
  if (!actorHas(actor, 'approval.view') && !actorHas(actor, '*.approve')) return []
  const db = loadDb()
  return db.collections.approvals
    .filter((row) => row.approverUserId === actor.userId && row.status !== 'PENDING')
    .sort((a, b) => String(b.decidedAt ?? b.updatedAt).localeCompare(String(a.decidedAt ?? a.updatedAt)))
}

function recordDecision(db: DemoDb, actor: Actor, item: QueueItem, decision: 'APPROVE' | 'REJECT', comment: string, attachments: unknown): DemoRecord {
  const existing = item.id.startsWith('approvals:')
    ? db.collections.approvals.find((row) => row.id === item.id.slice('approvals:'.length))
    : db.collections.approvals.find((row) => row.sourceCollection === item.sourceCollection && row.sourceId === item.sourceId && row.approverUserId === actor.userId)
  const status = decision === 'APPROVE' ? 'APPROVED' : 'REJECTED'
  if (existing) {
    existing.status = status
    existing.decidedAt = nowIso()
    existing.decisionComment = comment
    existing.decisionActor = actor.name
    existing.attachments = attachments ?? existing.attachments ?? []
    existing.updatedAt = nowIso()
    existing.version += 1
    audit(db, actor, `approvals.${decision.toLowerCase()}`, existing, comment, `${item.ref} → ${status}`)
    return existing
  }
  const created: DemoRecord = {
    id: newId('apr'),
    companyId: actor.companyId,
    siteId: item.siteId ?? actor.siteIds[0] ?? null,
    createdAt: nowIso(),
    updatedAt: nowIso(),
    createdBy: actor.userId,
    version: 1,
    status,
    ref: `APR-${770 + db.collections.approvals.length + 1}`,
    title: item.title,
    module: item.module,
    approverUserId: actor.userId,
    sourceCollection: item.sourceCollection,
    sourceId: item.sourceId,
    submittedAt: item.submittedAt,
    decidedAt: nowIso(),
    decisionComment: comment,
    decisionActor: actor.name,
    attachments: attachments ?? [],
  }
  db.collections.approvals.unshift(created)
  audit(db, actor, `approvals.${decision.toLowerCase()}`, created, comment, `${item.ref} → ${status}`)
  return created
}

export function decideQueueItem(
  actor: Actor,
  queueId: string,
  input: { decision: 'APPROVE' | 'REJECT'; comment?: string; attachments?: unknown },
): ApiResult<DemoRecord> {
  if (!actorHas(actor, '*.approve')) return fail(403, 'You cannot decide this request.')
  if (input.decision === 'REJECT' && !input.comment?.trim()) return fail(422, 'A comment is required to reject.', { comment: 'Enter a comment.' })
  const item = approvalQueue(actor).find((row) => row.id === queueId)
  if (!item) return fail(404, 'This request is no longer waiting for your decision.')
  if (item.id.startsWith('approvals:') && !input.comment?.trim()) {
    return fail(422, 'A comment is required for this configured approval.', { comment: 'Enter a comment.' })
  }
  const db = loadDb()
  const source = item.sourceCollection === 'approvals'
    ? db.collections.approvals.find((row) => row.id === item.sourceId)
    : db.collections[item.sourceCollection]?.find((row) => row.id === item.sourceId)
  if (!source) return fail(404, 'The source record was not found.')

  if (item.sourceCollection === 'attendanceCorrections') {
    const result = transitionRecord(actor, 'attendanceCorrections', source.id, input.decision === 'APPROVE' ? 'approve' : 'reject', {
      comment: input.comment,
      approvedValue: input.decision === 'APPROVE' ? String(source.requestedOccurredAt ?? '') : undefined,
      expectedVersion: source.version,
    })
    if (!result.ok) return result
  } else if (item.sourceCollection === 'leaveRequests') {
    const result = transitionRecord(actor, 'leaveRequests', source.id, input.decision === 'APPROVE' ? 'approve' : 'reject', {
      comment: input.comment,
      expectedVersion: source.version,
    })
    if (!result.ok) return result
  } else if (item.sourceCollection === 'tasks') {
    const result = transitionRecord(actor, 'tasks', source.id, input.decision === 'APPROVE' ? 'verify' : 'rework', {
      comment: input.decision === 'REJECT' ? input.comment : input.comment || 'Verified',
      expectedVersion: source.version,
    })
    if (!result.ok) return result
  } else if (item.sourceCollection === 'serviceRequests') {
    if (!['NEW', 'TRIAGED', 'APPROVED'].includes(source.status)) return fail(409, `This request cannot be decided while it is ${source.status}.`)
    const dbNow = loadDb()
    const request = dbNow.collections.serviceRequests.find((row) => row.id === source.id)
    if (!request) return fail(404, 'The source record was not found.')
    if (request.version !== source.version) return fail(409, 'This record changed since you opened it. Refresh and try again.')
    const from = request.status
    request.status = input.decision === 'APPROVE' ? 'APPROVED' : 'REJECTED'
    request.updatedAt = nowIso()
    request.version += 1
    request.lastComment = input.comment ?? ''
    audit(dbNow, actor, `serviceRequests.${input.decision === 'APPROVE' ? 'approve' : 'reject'}`, request, input.comment, `${from} → ${request.status}`)
    saveDb(dbNow)
  } else if (item.sourceCollection === 'approvals' && source.sourceCollection && source.sourceId) {
    const nested = String(source.sourceCollection) as CollectionName
    const nestedRow = db.collections[nested]?.find((row) => row.id === source.sourceId)
    if (nestedRow && nested === 'leaveRequests' && nestedRow.status === 'PENDING') {
      const result = transitionRecord(actor, 'leaveRequests', nestedRow.id, input.decision === 'APPROVE' ? 'approve' : 'reject', {
        comment: input.comment,
        expectedVersion: nestedRow.version,
      })
      if (!result.ok) return result
    }
  }

  const next = loadDb()
  const decision = recordDecision(next, actor, item, input.decision, input.comment?.trim() ?? '', input.attachments)
  const requester = next.collections[item.sourceCollection]?.find((row) => row.id === item.sourceId)
  notify(next, String(requester?.employeeId ?? requester?.requesterEmployeeId ?? ''), `Decision ${decision.status.toLowerCase()}: ${item.ref}`, input.comment || item.title, item.previewPath)
  saveDb(next)
  return { ok: true, data: decision }
}
