import { actorHas } from '../auth/actors'
import type { Actor, ApiResult, DemoDb, DemoRecord } from '../types/domain'
import { loadDb, newId, nowIso, saveDb } from './db'
import { inScope } from './scope'

function fail<T>(status: 403 | 404 | 409 | 422, message: string, fields?: Record<string, string>): ApiResult<T> {
  return { ok: false, error: { status, message, fields } }
}

function audit(db: DemoDb, actor: Actor, action: string, record: DemoRecord): void {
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
    module: 'communications',
    targetCollection: action.split('.')[0],
    targetId: record.id,
    occurredAt: nowIso(),
    requestId: newId('req'),
    delta: JSON.stringify({ status: record.status, title: record.title }),
    before: '',
    after: JSON.stringify({ status: record.status }),
  })
}

export function renderTemplate(body: string, values: Record<string, string>): string {
  return body.replace(/\{\{\s*([a-z0-9_]+)\s*\}\}/gi, (_, key: string) => values[key] ?? '')
}

function preferenceFor(db: DemoDb, userId: string | null | undefined, employeeId: string | null | undefined): DemoRecord | undefined {
  return db.collections.notificationPreferences.find((row) => row.userId === userId || (employeeId && row.employeeId === employeeId))
}

export function publishNotification(
  db: DemoDb,
  recipientEmployeeId: string | null | undefined,
  title: string,
  body: string,
  path: string,
  templateKey?: string,
  values: Record<string, string> = {},
): void {
  if (!recipientEmployeeId) return
  const employee = db.collections.employees.find((row) => row.id === recipientEmployeeId)
  const user = db.collections.users.find((row) => row.employeeId === recipientEmployeeId)
  const preference = preferenceFor(db, user?.id, recipientEmployeeId)
  const template = templateKey ? db.collections.notificationTemplates.find((row) => row.id === templateKey || row.ref === templateKey) : undefined
  const rendered = template ? renderTemplate(String(template.body ?? body), {
    employee_name: employee?.title ?? 'Colleague',
    room_no: '',
    sla_due: '',
    task_ref: title,
    work_order_ref: title,
    result: '',
    ...values,
  }) : body
  const channels = [
    preference?.inApp !== false ? 'IN_APP' : null,
    preference?.email === true ? 'EMAIL' : null,
    preference?.push === true ? 'PUSH' : null,
  ].filter((item): item is string => Boolean(item))
  const notification: DemoRecord = {
    id: newId('ntf'),
    companyId: employee?.companyId ?? 'co-harborline',
    siteId: employee?.siteId ?? null,
    departmentId: employee?.departmentId ?? null,
    teamId: employee?.teamId ?? null,
    createdAt: nowIso(),
    updatedAt: nowIso(),
    createdBy: 'system',
    version: 1,
    status: channels.includes('IN_APP') ? 'UNREAD' : 'READ',
    ref: `NTF-${db.collections.notifications.length + 1}`,
    title,
    body: rendered || body,
    path,
    recipientEmployeeId,
    recipientUserId: user?.id ?? null,
    employeeId: recipientEmployeeId,
    occurredAt: nowIso(),
  }
  if (channels.includes('IN_APP') || channels.length === 0) db.collections.notifications.unshift(notification)
  const deliveryChannels = channels.length ? channels : ['IN_APP']
  deliveryChannels.forEach((channel) => {
    db.collections.deliveryLogs.unshift({
      id: newId('dlv'),
      companyId: notification.companyId,
      siteId: notification.siteId,
      createdAt: nowIso(),
      updatedAt: nowIso(),
      createdBy: 'system',
      version: 1,
      status: 'DELIVERED',
      ref: `DLV-${db.collections.deliveryLogs.length + 1}`,
      title,
      channel,
      recipientName: employee?.title ?? recipientEmployeeId,
      recipientEmployeeId,
      templateRef: template?.ref ?? '',
      templateId: template?.id ?? null,
      path,
      occurredAt: nowIso(),
    })
  })
}

export function markNotificationUnread(actor: Actor, id: string): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'inbox.view')) return fail(403, 'You cannot open the inbox.')
  const db = loadDb()
  const record = db.collections.notifications.find((row) => row.id === id)
  if (!record) return fail(404, 'Notification not found.')
  if (!inScope(actor, 'notifications', record)) return fail(403, 'This notification is outside your inbox.')
  record.status = 'UNREAD'
  record.updatedAt = nowIso()
  record.version += 1
  saveDb(db)
  return { ok: true, data: record }
}

export function saveAnnouncement(actor: Actor, input: { id?: string; title: string; body: string; audience: string; targetSiteId?: string; targetDepartmentId?: string; targetRoleId?: string }): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'communications.announcement.manage')) return fail(403, 'You cannot manage announcements.')
  const fields: Record<string, string> = {}
  if (!input.title.trim()) fields.title = 'Announcement title is required.'
  if (!input.body.trim()) fields.body = 'Announcement body is required.'
  if (!['ALL', 'SITE', 'DEPARTMENT', 'ROLE'].includes(input.audience)) fields.audience = 'Choose an audience.'
  if (input.audience === 'SITE' && !input.targetSiteId) fields.targetSiteId = 'Select a site.'
  if (input.audience === 'DEPARTMENT' && !input.targetDepartmentId) fields.targetDepartmentId = 'Select a department.'
  if (input.audience === 'ROLE' && !input.targetRoleId) fields.targetRoleId = 'Select a role.'
  if (Object.keys(fields).length) return fail(422, 'Please correct the highlighted fields.', fields)
  const db = loadDb()
  const existing = input.id ? db.collections.announcements.find((row) => row.id === input.id) : undefined
  if (input.id && !existing) return fail(404, 'Announcement not found.')
  const record = existing ?? {
    id: newId('ann'),
    companyId: actor.companyId,
    siteId: input.targetSiteId ?? null,
    createdAt: nowIso(),
    updatedAt: nowIso(),
    createdBy: actor.userId,
    version: 1,
    status: 'DRAFT',
    ref: `ANN-${String(db.collections.announcements.length + 1).padStart(2, '0')}`,
    title: input.title.trim(),
  }
  record.title = input.title.trim()
  record.body = input.body.trim()
  record.audience = input.audience
  record.targetSiteId = input.targetSiteId ?? null
  record.targetDepartmentId = input.targetDepartmentId ?? null
  record.targetRoleId = input.targetRoleId ?? null
  record.siteId = input.targetSiteId ?? record.siteId ?? null
  record.updatedAt = nowIso()
  record.version = existing ? record.version + 1 : 1
  if (!existing) db.collections.announcements.unshift(record)
  audit(db, actor, existing ? 'announcements.update' : 'announcements.create', record)
  saveDb(db)
  return { ok: true, data: record }
}

export function publishAnnouncement(actor: Actor, id: string): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'communications.announcement.manage')) return fail(403, 'You cannot publish announcements.')
  const db = loadDb()
  const record = db.collections.announcements.find((row) => row.id === id)
  if (!record) return fail(404, 'Announcement not found.')
  if (record.status === 'PUBLISHED') return fail(409, 'This announcement is already published.')
  record.status = 'PUBLISHED'
  record.publishedAt = nowIso()
  record.updatedAt = nowIso()
  record.version += 1
  const recipients = db.collections.employees.filter((employee) => announcementMatches(record, employee, db))
  recipients.forEach((employee) => publishNotification(db, employee.id, record.title, String(record.body ?? ''), '/communications/announcements'))
  audit(db, actor, 'announcements.publish', record)
  saveDb(db)
  return { ok: true, data: record }
}

function announcementMatches(record: DemoRecord, employee: DemoRecord, db: DemoDb): boolean {
  if (record.audience === 'ALL') return employee.status === 'ACTIVE'
  if (record.audience === 'SITE') return employee.siteId === record.targetSiteId
  if (record.audience === 'DEPARTMENT') return employee.departmentId === record.targetDepartmentId
  if (record.audience === 'ROLE') {
    const user = db.collections.users.find((row) => row.employeeId === employee.id)
    const roles = Array.isArray(user?.roles) ? user.roles.map(String) : []
    return roles.includes(String(record.targetRoleId))
  }
  return false
}

export function visibleAnnouncements(actor: Actor): DemoRecord[] {
  const db = loadDb()
  const employee = actor.employeeId ? db.collections.employees.find((row) => row.id === actor.employeeId) : undefined
  const user = db.collections.users.find((row) => row.id === actor.userId)
  return db.collections.announcements.filter((row) => {
    if (row.status !== 'PUBLISHED' && !actorHas(actor, 'communications.announcement.manage')) return false
    if (actorHas(actor, 'communications.announcement.manage')) return true
    if (!employee) return row.audience === 'ALL'
    if (row.audience === 'ALL') return true
    if (row.audience === 'SITE') return row.targetSiteId === employee.siteId
    if (row.audience === 'DEPARTMENT') return row.targetDepartmentId === employee.departmentId
    if (row.audience === 'ROLE') {
      const roles = Array.isArray(user?.roles) ? user.roles.map(String) : []
      return roles.includes(String(row.targetRoleId))
    }
    return false
  })
}

export function saveTemplate(actor: Actor, input: { id?: string; title: string; channel: string; subject: string; body: string }): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'communications.template.manage')) return fail(403, 'You cannot manage templates.')
  if (!input.title.trim() || !input.body.trim()) return fail(422, 'Template name and body are required.', { title: 'Enter a template name.', body: 'Enter the template body.' })
  const unknown = [...input.body.matchAll(/\{\{\s*([a-z0-9_]+)\s*\}\}/gi)].map((match) => match[1]).filter((key) => !['employee_name', 'room_no', 'sla_due', 'task_ref', 'work_order_ref', 'result'].includes(key))
  if (unknown.length) return fail(422, 'Use only the supported placeholders.', { body: `Unknown placeholder {{${unknown[0]}}}.` })
  const db = loadDb()
  const existing = input.id ? db.collections.notificationTemplates.find((row) => row.id === input.id) : undefined
  const record = existing ?? {
    id: newId('tpl'),
    companyId: actor.companyId,
    siteId: null,
    createdAt: nowIso(),
    updatedAt: nowIso(),
    createdBy: actor.userId,
    version: 1,
    status: 'ACTIVE',
    ref: `TPL-${String(db.collections.notificationTemplates.length + 1).padStart(2, '0')}`,
    title: input.title.trim(),
  }
  record.title = input.title.trim()
  record.channel = input.channel || 'IN_APP'
  record.subject = String(input.subject ?? '').trim()
  record.body = input.body.trim()
  record.updatedAt = nowIso()
  record.version = existing ? record.version + 1 : 1
  if (!existing) db.collections.notificationTemplates.unshift(record)
  audit(db, actor, existing ? 'notificationTemplates.update' : 'notificationTemplates.create', record)
  saveDb(db)
  return { ok: true, data: record }
}

export function savePreferences(actor: Actor, input: { inApp: boolean; email: boolean; push: boolean }): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'inbox.view') && !actorHas(actor, 'communications.preferences.manage')) return fail(403, 'You cannot update notification preferences.')
  if (!input.inApp && !input.email && !input.push) return fail(422, 'Keep at least one channel enabled.', { inApp: 'Select at least one channel.' })
  const db = loadDb()
  const existing = db.collections.notificationPreferences.find((row) => row.userId === actor.userId)
  const record = existing ?? {
    id: newId('pref'),
    companyId: actor.companyId,
    siteId: actor.siteIds[0] ?? null,
    createdAt: nowIso(),
    updatedAt: nowIso(),
    createdBy: actor.userId,
    version: 1,
    status: 'ACTIVE',
    ref: `PREF-${db.collections.notificationPreferences.length + 1}`,
    title: `${actor.name} notification preferences`,
    userId: actor.userId,
    employeeId: actor.employeeId,
  }
  record.inApp = input.inApp
  record.email = input.email
  record.push = input.push
  record.updatedAt = nowIso()
  record.version = existing ? record.version + 1 : 1
  if (!existing) db.collections.notificationPreferences.unshift(record)
  audit(db, actor, 'notificationPreferences.update', record)
  saveDb(db)
  return { ok: true, data: record }
}

export function saveChecklistTemplate(actor: Actor, input: { id?: string; title: string; appliesTo: string; roomTypeId?: string; items: Array<{ id: string; label: string; required: boolean; order?: number; photoRequired?: boolean }> }): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'checklist.template.manage')) return fail(403, 'You cannot manage checklist templates.')
  if (!input.title.trim()) return fail(422, 'Checklist name is required.', { title: 'Enter a checklist name.' })
  if (!['TASK', 'HOUSEKEEPING_CLEANING', 'HOUSEKEEPING_INSPECTION', 'WORK_ORDER'].includes(input.appliesTo)) return fail(422, 'Choose where this checklist is used.', { appliesTo: 'Select a module.' })
  if (input.items.some((item) => item.required && !item.label.trim() && 'order' in item)) {
    return fail(422, 'A required item cannot be blank.', { items: 'A required item cannot be blank.' })
  }
  const ordered = input.items.filter((item) => item.label.trim())
  const orders = ordered.map((item, index) => Number((item as { order?: number }).order ?? index + 1))
  if (new Set(orders).size !== orders.length) return fail(422, 'Item order must be unique.', { items: 'Item order must be unique.' })
  const items = ordered
  if (!items.length) return fail(422, 'Add at least one checklist item.', { items: 'Add an item.' })
  const db = loadDb()
  const existing = input.id ? db.collections.checklistTemplates.find((row) => row.id === input.id) : undefined
  const record = existing ?? {
    id: newId('chk'),
    companyId: actor.companyId,
    siteId: null,
    createdAt: nowIso(),
    updatedAt: nowIso(),
    createdBy: actor.userId,
    version: 1,
    status: 'ACTIVE',
    ref: `CHK-${String(db.collections.checklistTemplates.length + 1).padStart(2, '0')}`,
    title: input.title.trim(),
  }
  record.title = input.title.trim()
  record.appliesTo = input.appliesTo
  record.items = items.map((item, index) => ({ id: item.id || `i${index + 1}`, label: item.label.trim(), required: item.required !== false, order: item.order ?? index + 1, photoRequired: item.photoRequired === true }))
  if (input.roomTypeId) record.roomTypeId = input.roomTypeId
  record.checklistVersion = existing ? Number(record.checklistVersion ?? record.version ?? 1) + 1 : 1
  record.updatedAt = nowIso()
  record.version = existing ? record.version + 1 : 1
  if (!existing) db.collections.checklistTemplates.unshift(record)
  audit(db, actor, existing ? 'checklistTemplates.update' : 'checklistTemplates.create', record)
  saveDb(db)
  return { ok: true, data: record }
}

export function checklistFor(appliesTo: string): Array<{ id: string; label: string; required: boolean }> {
  const db = loadDb()
  const template = db.collections.checklistTemplates.find((row) => row.appliesTo === appliesTo && row.status === 'ACTIVE')
  if (!template || !Array.isArray(template.items)) return []
  return (template.items as Array<{ id: string; label: string; required: boolean }>).map((item) => ({ ...item }))
}

export function saveApprovalRule(actor: Actor, input: { id?: string; title: string; moduleAction: string; approverRoleId: string; thresholdDays: number; siteId?: string }): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'approval.rule.manage')) return fail(403, 'You cannot manage approval rules.')
  const fields: Record<string, string> = {}
  if (!input.title.trim()) fields.title = 'Rule name is required.'
  if (!['LEAVE', 'ATTENDANCE_CORRECTION', 'TASK_VERIFICATION'].includes(input.moduleAction)) fields.moduleAction = 'Choose the module action.'
  if (!input.approverRoleId) fields.approverRoleId = 'Select the approver role.'
  if (input.moduleAction === 'LEAVE' && (!Number.isFinite(input.thresholdDays) || input.thresholdDays < 1)) fields.thresholdDays = 'Leave rules need a day threshold of at least 1.'
  if (Object.keys(fields).length) return fail(422, 'Please correct the highlighted fields.', fields)
  const db = loadDb()
  const existing = input.id ? db.collections.approvalRules.find((row) => row.id === input.id) : undefined
  const record = existing ?? {
    id: newId('ar'),
    companyId: actor.companyId,
    siteId: input.siteId ?? null,
    createdAt: nowIso(),
    updatedAt: nowIso(),
    createdBy: actor.userId,
    version: 1,
    status: 'ACTIVE',
    ref: `AR-${String(db.collections.approvalRules.length + 1).padStart(2, '0')}`,
    title: input.title.trim(),
  }
  record.title = input.title.trim()
  record.moduleAction = input.moduleAction
  record.module = input.moduleAction === 'LEAVE' ? 'Leave' : input.moduleAction === 'TASK_VERIFICATION' ? 'Tasks' : 'Attendance'
  record.thresholdDays = input.moduleAction === 'LEAVE' ? input.thresholdDays : 0
  record.trigger = input.moduleAction === 'LEAVE' ? `Leave request longer than ${input.thresholdDays} days` : record.module === 'Tasks' ? 'Task submitted for verification' : 'Attendance correction submitted'
  record.approverRoleId = input.approverRoleId
  record.siteId = input.siteId ?? null
  record.updatedAt = nowIso()
  record.version = existing ? record.version + 1 : 1
  if (!existing) db.collections.approvalRules.unshift(record)
  audit(db, actor, existing ? 'approvalRules.update' : 'approvalRules.create', record)
  saveDb(db)
  return { ok: true, data: record }
}

export function matchingApprovalRule(moduleAction: string, siteId: unknown, days = 0): DemoRecord | undefined {
  const db = loadDb()
  return db.collections.approvalRules.find((row) => {
    if (row.status !== 'ACTIVE' || row.moduleAction !== moduleAction) return false
    if (row.siteId && siteId && row.siteId !== siteId) return false
    if (moduleAction === 'LEAVE' && days <= Number(row.thresholdDays ?? 0)) return false
    return true
  })
}
