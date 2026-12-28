import { actorHas } from '../auth/actors'
import type { Actor, ApiResult, DemoDb, DemoRecord } from '../types/domain'
import { loadDb, newId, nowIso, saveDb } from './db'

export const CONNECTORS = [
  { type: 'PMS', title: 'Property management', method: 'REST_API', auth: 'OAuth2' },
  { type: 'HRMS', title: 'HR system', method: 'REST_API', auth: 'API_KEY' },
  { type: 'PAYROLL', title: 'Payroll', method: 'SFTP', auth: 'BASIC' },
  { type: 'ERP', title: 'ERP', method: 'REST_API', auth: 'OAuth2' },
  { type: 'BIOMETRIC', title: 'Biometric clocks', method: 'PLUGIN', auth: 'API_KEY' },
  { type: 'BMS_IOT', title: 'Building systems', method: 'WEBHOOK', auth: 'API_KEY' },
  { type: 'CUSTOM', title: 'Custom connector', method: 'REST_API', auth: 'CUSTOM' },
] as const

export const API_SCOPES = [
  'tasks.read',
  'tasks.write',
  'attendance.write',
  'workforce.read',
  'rooms.read',
  'reservations.read',
  'approvals.read',
  'webhooks.manage',
]

export const WEBHOOK_EVENTS = ['task.completed', 'work_order.created', 'work_order.closed', 'attendance.corrected', 'meeting.scheduled']

function fail<T>(status: 403 | 404 | 409 | 422, message: string, fields?: Record<string, string>): ApiResult<T> {
  return { ok: false, error: { status, message, fields } }
}

function audit(db: DemoDb, actor: Actor, action: string, record: DemoRecord, delta?: string): void {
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
    delta: delta ?? JSON.stringify({ status: record.status }),
    before: '',
    after: JSON.stringify({ status: record.status, title: record.title }),
  })
}

function mask(secret: string): string {
  const tail = secret.slice(-4)
  return `••••${tail || 'saved'}`
}

function blockedUrl(url: string): boolean {
  try {
    const parsed = new URL(url)
    const host = parsed.hostname.toLowerCase()
    if (['localhost', '127.0.0.1', '0.0.0.0', '::1'].includes(host)) return true
    if (host.startsWith('10.') || host.startsWith('192.168.') || host.startsWith('169.254.')) return true
    if (/^172\.(1[6-9]|2\d|3[0-1])\./.test(host)) return true
    return false
  } catch {
    return true
  }
}

function needsBaseUrl(method: string): boolean {
  return ['REST_API', 'WEBHOOK', 'SFTP', 'OAUTH'].includes(method)
}

export type IntegrationDraft = {
  id?: string
  name: string
  integrationType: string
  connectionMethod: string
  baseUrl?: string
  authType: string
  credentials?: string
  scopes: string[]
  enabled?: boolean
}

export function saveIntegration(actor: Actor, draft: IntegrationDraft): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'connect.integration.configure')) return fail(403, 'You cannot configure integrations.')
  const fields: Record<string, string> = {}
  if (!draft.name.trim()) fields.name = 'Integration name is required.'
  if (!draft.integrationType) fields.integrationType = 'Choose a connector.'
  if (!draft.connectionMethod) fields.connectionMethod = 'Choose a connection method.'
  if (!draft.authType) fields.authType = 'Choose an authentication type.'
  if (!draft.scopes.length) fields.scopes = 'Select at least one scope.'
  if (needsBaseUrl(draft.connectionMethod)) {
    if (!draft.baseUrl?.trim()) fields.baseUrl = 'Base URL is required for this connection method.'
    else if (draft.connectionMethod !== 'SFTP' && !/^https:\/\/\S+$/i.test(draft.baseUrl)) fields.baseUrl = 'Enter an HTTPS base URL.'
    else if (blockedUrl(draft.baseUrl.replace(/^sftp:/, 'https:'))) fields.baseUrl = 'This host is not allowed.'
  }
  const db = loadDb()
  const existing = draft.id ? db.collections.integrations.find((row) => row.id === draft.id) : undefined
  if (!existing && !draft.credentials?.trim()) fields.credentials = 'Enter credentials. They are stored masked and are not shown again.'
  if (Object.keys(fields).length) return fail(422, 'Please correct the highlighted fields.', fields)
  if (draft.enabled && !(existing?.lastTestOk === true)) return fail(422, 'Test the connection successfully before enabling the integration.', { enabled: 'Enable only after a successful test.' })

  const record = existing ?? {
    id: newId('int'),
    companyId: actor.companyId,
    siteId: null,
    createdAt: nowIso(),
    updatedAt: nowIso(),
    createdBy: actor.userId,
    version: 1,
    status: 'DRAFT',
    ref: `INT-${db.collections.integrations.length + 10}`,
    title: draft.name.trim(),
  }
  record.title = draft.name.trim()
  record.integrationType = draft.integrationType
  record.connectionMethod = draft.connectionMethod
  record.baseUrl = draft.baseUrl ?? ''
  record.authType = draft.authType
  record.scopes = draft.scopes
  if (draft.credentials?.trim()) {
    record.credentialSet = true
    record.credentialMask = mask(draft.credentials.trim())
    record.lastTestOk = false
  }
  record.enabled = Boolean(draft.enabled && record.lastTestOk)
  if (record.enabled) record.status = 'HEALTHY'
  else if (record.status === 'HEALTHY') record.status = 'DISABLED'
  record.updatedAt = nowIso()
  record.version = Number(record.version ?? 1) + (existing ? 1 : 0)
  if (!existing) db.collections.integrations.unshift(record)
  audit(db, actor, existing ? 'integrations.update' : 'integrations.create', record, JSON.stringify({ credentialMask: record.credentialMask, enabled: record.enabled }))
  saveDb(db)
  return { ok: true, data: record }
}

export async function testConnection(actor: Actor, integrationId: string): Promise<ApiResult<DemoRecord>> {
  if (!actorHas(actor, 'connect.integration.configure')) return fail(403, 'You cannot test this connection.')
  await new Promise((resolve) => window.setTimeout(resolve, 700))
  const db = loadDb()
  const record = db.collections.integrations.find((row) => row.id === integrationId)
  if (!record) return fail(404, 'Integration not found.')
  const stalePayroll = (record.integrationType === 'PAYROLL' || String(record.baseUrl ?? '').includes('payroll.harborline')) && record.credentialMask === '••••pay9'
  const ok = Boolean(record.credentialSet) && !stalePayroll && (record.connectionMethod === 'PLUGIN' || Boolean(record.baseUrl))
  record.lastTestOk = ok
  record.lastTestAt = nowIso()
  record.lastTestMessage = ok ? 'Connection succeeded. Credentials were accepted.' : stalePayroll ? 'Payroll bridge rejected the saved credentials.' : 'Connection failed. Check the base URL and credentials.'
  record.status = ok ? (record.enabled ? 'HEALTHY' : 'WARNING') : 'ERROR'
  if (!ok) record.enabled = false
  record.updatedAt = nowIso()
  record.version += 1
  audit(db, actor, 'integrations.test', record, JSON.stringify({ lastTestOk: ok, message: record.lastTestMessage }))
  saveDb(db)
  return ok ? { ok: true, data: record } : fail(422, String(record.lastTestMessage))
}

export async function testSync(actor: Actor, integrationId: string): Promise<ApiResult<DemoRecord>> {
  if (!actorHas(actor, 'connect.integration.configure')) return fail(403, 'You cannot run a test sync.')
  await new Promise((resolve) => window.setTimeout(resolve, 700))
  const db = loadDb()
  const record = db.collections.integrations.find((row) => row.id === integrationId)
  if (!record) return fail(404, 'Integration not found.')
  if (record.lastTestOk !== true) return fail(409, 'Test the connection successfully before a test sync.')
  const ok = record.lastTestOk === true
  record.lastSyncOk = ok
  record.lastSyncAt = nowIso()
  record.status = ok ? (record.enabled ? 'HEALTHY' : 'WARNING') : 'ERROR'
  record.updatedAt = nowIso()
  record.version += 1
  const event: DemoRecord = {
    id: newId('evt'),
    companyId: actor.companyId,
    siteId: actor.siteIds[0] ?? null,
    createdAt: nowIso(),
    updatedAt: nowIso(),
    createdBy: actor.userId,
    version: 1,
    status: ok ? 'DELIVERED' : 'FAILED',
    ref: `EVT-${900 + db.collections.integrationEvents.length + 1}`,
    title: `${record.title} test sync`,
    integrationId: record.id,
    direction: 'INBOUND',
    detail: ok ? 'Test sync completed and sample records were accepted.' : 'Test sync failed.',
    attempts: 1,
    occurredAt: nowIso(),
  }
  db.collections.integrationEvents.unshift(event)
  audit(db, actor, 'integrations.test_sync', record, JSON.stringify({ event: event.ref, status: event.status }))
  saveDb(db)
  return ok ? { ok: true, data: record } : fail(422, 'Test sync failed.')
}

export function activateIntegration(actor: Actor, integrationId: string): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'connect.integration.configure')) return fail(403, 'You cannot activate this integration.')
  const db = loadDb()
  const record = db.collections.integrations.find((row) => row.id === integrationId)
  if (!record) return fail(404, 'Integration not found.')
  if (record.lastTestOk !== true) return fail(422, 'Test the connection successfully before enabling the integration.', { enabled: 'Enable only after a successful test.' })
  if (record.lastSyncOk !== true) return fail(422, 'Run a successful test sync before activation.')
  record.enabled = true
  record.status = 'HEALTHY'
  record.updatedAt = nowIso()
  record.version += 1
  audit(db, actor, 'integrations.activate', record)
  saveDb(db)
  return { ok: true, data: record }
}

export function retryIntegrationEvent(actor: Actor, eventId: string, expectedVersion: number): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'connect.event.view') && !actorHas(actor, 'connect.integration.configure')) return fail(403, 'You cannot retry this event.')
  const db = loadDb()
  const event = db.collections.integrationEvents.find((row) => row.id === eventId)
  if (!event) return fail(404, 'Event not found.')
  if (event.version !== expectedVersion) return fail(409, 'This event changed. Refresh and try again.')
  if (!['FAILED', 'DEAD_LETTER'].includes(event.status)) return fail(409, `Retry is not valid while the event is ${event.status}.`)
  const integration = db.collections.integrations.find((row) => row.id === event.integrationId)
  const from = event.status
  const delivered = integration?.status !== 'ERROR' && integration?.lastTestOk !== false
  event.status = delivered ? 'DELIVERED' : 'RETRYING'
  event.attempts = Number(event.attempts ?? 0) + 1
  event.updatedAt = nowIso()
  event.version += 1
  event.occurredAt = nowIso()
  event.detail = delivered ? 'Retry succeeded and the event was delivered.' : 'Retry accepted. Delivery is still retrying because the connector is unhealthy.'
  audit(db, actor, 'integrationEvents.retry', event, JSON.stringify({ from, to: event.status }))
  saveDb(db)
  return { ok: true, data: event }
}

function httpsAllowed(url: string): string | null {
  if (!/^https:\/\/\S+$/i.test(url)) return 'Enter an HTTPS webhook URL.'
  if (blockedUrl(url)) return 'This webhook host is not allowed.'
  return null
}

export function saveWebhook(
  actor: Actor,
  input: { id?: string; url: string; events: string[]; isActive: boolean; retryPolicy?: string },
): ApiResult<{ record: DemoRecord; secret: string | null }> {
  if (!actorHas(actor, 'connect.webhook.manage')) return fail(403, 'You cannot manage webhooks.')
  const urlError = httpsAllowed(input.url)
  if (urlError) return fail(422, urlError, { url: urlError })
  if (!input.events.length) return fail(422, 'Select at least one event.', { events: 'Select at least one event.' })
  const db = loadDb()
  const existing = input.id ? db.collections.webhooks.find((row) => row.id === input.id) : undefined
  const secret = existing ? null : `whsec_${newId('sec').replace('sec-', '')}`
  const record = existing ?? {
    id: newId('wh'),
    companyId: actor.companyId,
    siteId: null,
    createdAt: nowIso(),
    updatedAt: nowIso(),
    createdBy: actor.userId,
    version: 1,
    status: input.isActive ? 'ACTIVE' : 'INACTIVE',
    ref: `WH-${String(db.collections.webhooks.length + 1).padStart(2, '0')}`,
    title: input.url,
  }
  record.url = input.url
  record.title = input.url
  record.events = input.events
  record.isActive = input.isActive
  record.retryPolicy = input.retryPolicy || 'EXPONENTIAL'
  record.status = input.isActive ? 'ACTIVE' : 'INACTIVE'
  if (secret) {
    record.signingSecretHint = mask(secret)
    record.secretHash = mask(secret)
  }
  record.updatedAt = nowIso()
  record.version = existing ? record.version + 1 : 1
  if (!existing) db.collections.webhooks.unshift(record)
  audit(db, actor, existing ? 'webhooks.update' : 'webhooks.create', record, JSON.stringify({ events: input.events, secretShown: Boolean(secret) }))
  saveDb(db)
  return { ok: true, data: { record, secret } }
}

export function rotateWebhookSecret(actor: Actor, webhookId: string): ApiResult<{ record: DemoRecord; secret: string }> {
  if (!actorHas(actor, 'connect.webhook.manage')) return fail(403, 'You cannot rotate this secret.')
  const db = loadDb()
  const record = db.collections.webhooks.find((row) => row.id === webhookId)
  if (!record) return fail(404, 'Webhook not found.')
  const secret = `whsec_${newId('sec').replace('sec-', '')}`
  record.signingSecretHint = mask(secret)
  record.secretHash = mask(secret)
  record.updatedAt = nowIso()
  record.version += 1
  audit(db, actor, 'webhooks.rotate', record)
  saveDb(db)
  return { ok: true, data: { record, secret } }
}

export function createApiClient(actor: Actor, input: { name: string; scopes: string[] }): ApiResult<{ record: DemoRecord; secret: string }> {
  if (!actorHas(actor, 'connect.integration.configure')) return fail(403, 'You cannot create API clients.')
  if (!input.name.trim()) return fail(422, 'Client name is required.', { name: 'Enter a client name.' })
  if (!input.scopes.length) return fail(422, 'Select at least one scope.', { scopes: 'Select least-privilege scopes.' })
  const db = loadDb()
  const secret = `wzsec_${newId('key').replace('key-', '')}`
  const record: DemoRecord = {
    id: newId('cli'),
    companyId: actor.companyId,
    siteId: null,
    createdAt: nowIso(),
    updatedAt: nowIso(),
    createdBy: actor.userId,
    version: 1,
    status: 'ACTIVE',
    ref: `CLI-${String(db.collections.apiClients.length + 1).padStart(2, '0')}`,
    title: input.name.trim(),
    clientId: `wz_${newId('id').replace('id-', '').slice(0, 10)}`,
    scopes: input.scopes,
    callsToday: 0,
    credentialMask: mask(secret),
    lastUsedAt: null,
  }
  db.collections.apiClients.unshift(record)
  audit(db, actor, 'apiClients.create', record, JSON.stringify({ clientId: record.clientId, scopes: input.scopes }))
  saveDb(db)
  return { ok: true, data: { record, secret } }
}

export function revokeApiClient(actor: Actor, clientId: string, expectedVersion: number): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'connect.integration.configure')) return fail(403, 'You cannot revoke this client.')
  const db = loadDb()
  const record = db.collections.apiClients.find((row) => row.id === clientId)
  if (!record) return fail(404, 'API client not found.')
  if (record.version !== expectedVersion) return fail(409, 'This client changed. Refresh and try again.')
  if (record.status !== 'ACTIVE') return fail(409, 'Only an active client can be revoked.')
  record.status = 'REVOKED'
  record.updatedAt = nowIso()
  record.version += 1
  audit(db, actor, 'apiClients.revoke', record)
  saveDb(db)
  return { ok: true, data: record }
}

export function saveMapping(actor: Actor, input: { id?: string; integrationId: string; title: string; sourceField: string; targetField: string; transform: string }): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'connect.integration.configure')) return fail(403, 'You cannot edit mappings.')
  if (!input.integrationId || !input.sourceField.trim() || !input.targetField.trim()) return fail(422, 'Integration, source field, and target field are required.')
  const db = loadDb()
  const existing = input.id ? db.collections.fieldMappings.find((row) => row.id === input.id) : undefined
  const record = existing ?? {
    id: newId('map'),
    companyId: actor.companyId,
    siteId: null,
    createdAt: nowIso(),
    updatedAt: nowIso(),
    createdBy: actor.userId,
    version: 1,
    status: 'ACTIVE',
    ref: `MAP-${String(db.collections.fieldMappings.length + 1).padStart(2, '0')}`,
    title: input.title || `${input.sourceField} to ${input.targetField}`,
  }
  record.integrationId = input.integrationId
  record.title = input.title || `${input.sourceField} to ${input.targetField}`
  record.sourceField = input.sourceField.trim()
  record.targetField = input.targetField.trim()
  record.transform = input.transform || 'DIRECT'
  record.updatedAt = nowIso()
  record.version = existing ? record.version + 1 : 1
  if (!existing) db.collections.fieldMappings.unshift(record)
  audit(db, actor, existing ? 'fieldMappings.update' : 'fieldMappings.create', record)
  saveDb(db)
  return { ok: true, data: record }
}

export function saveSyncRule(actor: Actor, input: { id?: string; integrationId: string; title: string; direction: string; schedule: string; enabled: boolean }): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'connect.integration.configure')) return fail(403, 'You cannot edit sync rules.')
  if (!input.integrationId || !input.title.trim()) return fail(422, 'Integration and rule name are required.')
  const db = loadDb()
  const existing = input.id ? db.collections.syncRules.find((row) => row.id === input.id) : undefined
  const record = existing ?? {
    id: newId('rule'),
    companyId: actor.companyId,
    siteId: null,
    createdAt: nowIso(),
    updatedAt: nowIso(),
    createdBy: actor.userId,
    version: 1,
    status: input.enabled ? 'ACTIVE' : 'INACTIVE',
    ref: `RULE-${String(db.collections.syncRules.length + 1).padStart(2, '0')}`,
    title: input.title.trim(),
  }
  record.integrationId = input.integrationId
  record.title = input.title.trim()
  record.direction = input.direction
  record.schedule = input.schedule
  record.enabled = input.enabled
  record.status = input.enabled ? 'ACTIVE' : 'INACTIVE'
  record.updatedAt = nowIso()
  record.version = existing ? record.version + 1 : 1
  if (!existing) db.collections.syncRules.unshift(record)
  audit(db, actor, existing ? 'syncRules.update' : 'syncRules.create', record)
  saveDb(db)
  return { ok: true, data: record }
}
