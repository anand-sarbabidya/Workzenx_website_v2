import type { Actor, ApiResult, CollectionName, DemoDb, DemoRecord, ListQuery } from '../../types/domain'
import type { ClockAction } from '../../store/attendance'
import * as api from '../../store/api'
import * as communications from '../../store/communications'
import * as connect from '../../store/connect'
import type { IntegrationDraft } from '../../store/connect'
import { getStorageError, loadDb } from '../../store/db'
import * as governance from '../../store/governance'
import { displayValue, labelFor, siteName } from '../../store/labels'
import * as operations from '../../store/operations'
import { scopeLabel } from '../../store/scope'
import * as security from '../../store/security'
import { cachedClock, cachedDb, cachedHistory, cachedList, cachedQueue, cachedRecord } from './cache'
import { contextVersion } from '../../store/context'

let editorVersion = 0
export function rememberEditorContext(): void {
  editorVersion = contextVersion()
}
function openedEditorVersion(): number {
  return editorVersion || contextVersion()
}
import { isOfflineMode, queueCleaning, queueClock, queueWorkAction } from '../../store/offline'
import { callApi } from './client'
import { laravelRequest } from './http'
import { mockApiEnabled } from './modes'

export { API_SCOPES, CONNECTORS } from '../../store/connect'
export type { IntegrationDraft } from '../../store/connect'
export { clearRetryKey, newIdempotencyKey, retryKey } from './client'
export { getQaMode, mockApiEnabled, setQaMode, subscribeQaMode } from './modes'
export { todayWorkDate } from '../../store/attendance'
export { clearOfflineQueue, isOfflineMode, pendingClock, pendingFor, readOfflineQueue, setOfflineMode, subscribeOffline, syncOfflineQueue } from '../../store/offline'
export type { OfflineItem } from '../../store/offline'
export type { ClockAction }
export type { QueueItem } from '../../store/governance'

async function mockOrHttp<T>(mock: () => ApiResult<T> | T | Promise<ApiResult<T>>, http: () => Promise<ApiResult<T>>, options?: { write?: boolean; list?: boolean }): Promise<ApiResult<T>> {
  if (!mockApiEnabled()) {
    const modeResult = await callApi(() => ({ ok: true as const, data: null as T }), options)
    if (!modeResult.ok) return modeResult
    return http()
  }
  return callApi(() => mock(), options)
}

export function listRecords(actor: Actor, collection: CollectionName, query: ListQuery = {}, sort: 'ops' | 'newest' = 'newest', searchFields: string[] = []) {
  const params = new URLSearchParams()
  if (query.page) params.set('page', String(query.page))
  if (query.pageSize) params.set('pageSize', String(query.pageSize))
  if (query.search) params.set('search', query.search)
  if (query.filters) params.set('filters', JSON.stringify(query.filters))
  if (query.sortField) params.set('sortField', query.sortField)
  if (query.sortDir) params.set('sortDir', query.sortDir)
  params.set('sort', sort)
  const suffix = params.toString() ? `?${params.toString()}` : ''
  return mockOrHttp(() => api.listRecords(actor, collection, query, sort, searchFields), () => laravelRequest<{ rows: DemoRecord[]; total: number }>(`/${collection}${suffix}`), { list: true })
}

export function listAll(actor: Actor, collection: CollectionName) {
  return mockOrHttp(() => ({ ok: true as const, data: api.listAll(actor, collection) }), () => laravelRequest<DemoRecord[]>(`/${collection}/all`), { list: true })
}

export function listForReport(actor: Actor, collection: CollectionName) {
  return mockOrHttp(() => {
    const scoped = api.listAll(actor, collection)
    if (scoped.length || actor.scope !== 'SYSTEM') return { ok: true as const, data: scoped }
    return { ok: true as const, data: loadDb().collections[collection] ?? [] }
  }, () => laravelRequest<DemoRecord[]>(`/reports/${collection}`), { list: true })
}

export type SearchHit = {
  collection: CollectionName
  id: string
  ref: string
  title: string
  path: string
}

const SEARCH_PATH: Partial<Record<CollectionName, (id: string, record: DemoRecord) => string>> = {
  employees: (id) => `/m/employees/${id}`,
  sites: (id) => `/m/sites/${id}`,
  locations: (_id, record) => record.siteId ? `/m/sites/${String(record.siteId)}` : '/m/sites',
  tasks: (id) => `/m/tasks/${id}`,
  rooms: (id) => `/m/rooms/${id}`,
  assets: (id) => `/m/assets/${id}`,
  serviceRequests: (id) => `/m/serviceRequests/${id}`,
  workOrders: (id) => `/m/workOrders/${id}`,
  meetings: (id) => `/m/meetings/${id}`,
  auditEvents: (id) => `/m/auditEvents/${id}`,
}

export function globalSearch(actor: Actor, query: string) {
  return mockOrHttp(() => {
    const needle = query.trim().toLowerCase()
    if (!needle) return { ok: true as const, data: [] as SearchHit[] }
    const hits: SearchHit[] = []
    ;(Object.keys(SEARCH_PATH) as CollectionName[]).forEach((collection) => {
      api.listAll(actor, collection).forEach((record) => {
        const haystack = `${record.ref} ${record.title} ${record.status}`.toLowerCase()
        if (!haystack.includes(needle)) return
        const pathFor = SEARCH_PATH[collection]
        if (!pathFor) return
        hits.push({ collection, id: record.id, ref: record.ref, title: record.title, path: pathFor(record.id, record) })
      })
    })
    return { ok: true as const, data: hits.slice(0, 20) }
  }, () => laravelRequest<SearchHit[]>(`/search?q=${encodeURIComponent(query)}`), { list: true })
}

export function listCached(actor: Actor, collection: CollectionName): DemoRecord[] {
  return cachedList(actor, collection)
}

export function getRecord(actor: Actor, collection: CollectionName, id: string) {
  return mockOrHttp(() => api.getRecord(actor, collection, id), () => laravelRequest<DemoRecord>(`/${collection}/${id}`))
}

export function getCachedRecord(actor: Actor, collection: CollectionName, id: string) {
  return cachedRecord(actor, collection, id)
}

export function optionsFor(actor: Actor, source: string, dependsOnValue?: string) {
  return mockOrHttp(() => api.optionsFor(actor, source, dependsOnValue), () => laravelRequest<Array<{ label: string; value: string; parentId?: string | null }>>(`/options/${source}`))
}

export function createRecord(actor: Actor, collection: CollectionName, permission: string, payload: Record<string, unknown>) {
  return mockOrHttp(() => api.createRecord(actor, collection, permission, payload), () => laravelRequest<DemoRecord>(`/${collection}`, { method: 'POST', body: payload }), { write: true })
}

export function updateRecord(actor: Actor, collection: CollectionName, id: string, permission: string, payload: Record<string, unknown>, expectedVersion: number) {
  return mockOrHttp(() => api.updateRecord(actor, collection, id, permission, { ...payload, contextVersion: payload.contextVersion ?? openedEditorVersion() }, expectedVersion), () => laravelRequest<DemoRecord>(`/${collection}/${id}`, { method: 'PUT', body: { ...payload, expectedVersion } }), { write: true })
}

export function transitionRecord(actor: Actor, collection: CollectionName, id: string, action: string, input: { comment?: string; checklist?: Record<string, boolean>; expectedVersion: number; approvedValue?: string }) {
  return mockOrHttp(() => api.transitionRecord(actor, collection, id, action, input), () => laravelRequest<DemoRecord>(`/${collection}/${id}/actions/${action}`, { method: 'POST', body: input }), { write: true })
}

export function executeClock(actor: Actor, action: ClockAction, input: { siteId?: string; latitude?: number; longitude?: number; idempotencyKey?: string }) {
  return mockOrHttp(() => (isOfflineMode() ? queueClock(actor, action, input) : api.executeClock(actor, action, input)), () => laravelRequest<DemoRecord>('/attendance/clock', { method: 'POST', body: { action, ...input }, idempotencyKey: input.idempotencyKey }), { write: true })
}

export function clockSnapshot(actor: Actor) {
  return mockOrHttp(() => ({ ok: true as const, data: api.clockSnapshot(actor) }), () => laravelRequest<ReturnType<typeof api.clockSnapshot>>('/attendance/clock'))
}

export function submitCorrection(actor: Actor, payload: Record<string, unknown>) {
  return mockOrHttp(() => api.submitCorrection(actor, payload), () => laravelRequest<DemoRecord>('/attendance/corrections', { method: 'POST', body: payload }), { write: true })
}

export function markNotificationRead(actor: Actor, id: string) {
  return mockOrHttp(() => api.markNotificationRead(actor, id), () => laravelRequest<DemoRecord>(`/notifications/${id}/read`, { method: 'POST' }), { write: true })
}

export function markNotificationUnread(actor: Actor, id: string) {
  return mockOrHttp(() => communications.markNotificationUnread(actor, id), () => laravelRequest<DemoRecord>(`/notifications/${id}/unread`, { method: 'POST' }), { write: true })
}

export function visibleAnnouncements(actor: Actor) {
  return mockOrHttp(() => ({ ok: true as const, data: communications.visibleAnnouncements(actor) }), () => laravelRequest<DemoRecord[]>('/announcements/visible'), { list: true })
}

export function saveAnnouncement(actor: Actor, input: Parameters<typeof communications.saveAnnouncement>[1]) {
  return mockOrHttp(() => communications.saveAnnouncement(actor, input), () => laravelRequest<DemoRecord>('/announcements', { method: 'POST', body: input }), { write: true })
}

export function publishAnnouncement(actor: Actor, id: string) {
  return mockOrHttp(() => communications.publishAnnouncement(actor, id), () => laravelRequest<DemoRecord>(`/announcements/${id}/publish`, { method: 'POST' }), { write: true })
}

export function saveTemplate(actor: Actor, input: Parameters<typeof communications.saveTemplate>[1]) {
  return mockOrHttp(() => communications.saveTemplate(actor, input), () => laravelRequest<DemoRecord>('/notification-templates', { method: 'POST', body: input }), { write: true })
}

export function savePreferences(actor: Actor, input: Parameters<typeof communications.savePreferences>[1]) {
  return mockOrHttp(() => communications.savePreferences(actor, input), () => laravelRequest<DemoRecord>('/notification-preferences', { method: 'PUT', body: input }), { write: true })
}

export function renderTemplate(body: string, values: Record<string, string>) {
  return communications.renderTemplate(body, values)
}

export function saveChecklistTemplate(actor: Actor, input: Parameters<typeof communications.saveChecklistTemplate>[1]) {
  return mockOrHttp(() => communications.saveChecklistTemplate(actor, input), () => laravelRequest<DemoRecord>('/checklist-templates', { method: 'POST', body: input }), { write: true })
}

export function checklistFor(appliesTo: string) {
  return communications.checklistFor(appliesTo)
}

export function saveApprovalRule(actor: Actor, input: Parameters<typeof communications.saveApprovalRule>[1]) {
  return mockOrHttp(() => communications.saveApprovalRule(actor, input), () => laravelRequest<DemoRecord>('/approval-rules', { method: 'POST', body: input }), { write: true })
}

export function readDb() {
  return callApi(() => {
    const data = loadDb()
    const error = getStorageError()
    if (error) return { ok: false as const, error: { status: 500 as const, message: error } }
    return { ok: true as const, data }
  })
}

export function readCachedDb() {
  return cachedDb()
}

export function clockCached(actor: Actor) {
  return cachedClock(actor)
}

export function queueCached(actor: Actor) {
  return cachedQueue(actor)
}

export function historyCached(actor: Actor) {
  return cachedHistory(actor)
}

export function labelsFor(db: DemoDb, collection: keyof DemoDb['collections'], id: unknown) {
  return labelFor(db, collection, id)
}

export function displayRecordValue(db: DemoDb, record: DemoRecord, field: string, value: unknown) {
  return displayValue(db, record, field, value)
}

export function siteLabel(db: DemoDb, siteId: unknown) {
  return siteName(db, siteId)
}

export function actorScopeLabel(actor: Actor, sites: DemoRecord[]) {
  return scopeLabel(actor, sites)
}

export function approvalQueue(actor: Actor) {
  return mockOrHttp(() => ({ ok: true as const, data: governance.approvalQueue(actor) }), () => laravelRequest<ReturnType<typeof governance.approvalQueue>>('/approvals/queue'), { list: true })
}

export function decisionHistory(actor: Actor) {
  return mockOrHttp(() => ({ ok: true as const, data: governance.decisionHistory(actor) }), () => laravelRequest<ReturnType<typeof governance.decisionHistory>>('/approvals/history'), { list: true })
}

export function decideQueueItem(actor: Actor, queueId: string, input: { decision: 'APPROVE' | 'REJECT'; comment?: string; attachments?: unknown }) {
  return mockOrHttp(() => governance.decideQueueItem(actor, queueId, input), () => laravelRequest<DemoRecord>(`/approvals/${encodeURIComponent(queueId)}/decide`, { method: 'POST', body: input }), { write: true })
}

export function reassignTask(actor: Actor, taskId: string, assigneeEmployeeId: string, expectedVersion: number) {
  return mockOrHttp(() => governance.reassignTask(actor, taskId, assigneeEmployeeId, expectedVersion), () => laravelRequest<DemoRecord>(`/tasks/${taskId}/reassign`, { method: 'POST', body: { assigneeEmployeeId, expectedVersion } }), { write: true })
}

export function roomConflictSync(locationId: string | undefined, startsAt: string | undefined, endsAt: string | undefined, ignoreId?: string) {
  return governance.roomConflict(locationId, startsAt, endsAt, ignoreId)
}

export function optionsCached(actor: Actor, source: string, dependsOnValue?: string) {
  return api.optionsFor(actor, source, dependsOnValue)
}

export function roomConflict(locationId: string | undefined, startsAt: string | undefined, endsAt: string | undefined, ignoreId?: string) {
  return mockOrHttp(() => ({ ok: true as const, data: governance.roomConflict(locationId, startsAt, endsAt, ignoreId) ?? null }), () => laravelRequest<DemoRecord | null>('/meetings/conflict', { method: 'POST', body: { locationId, startsAt, endsAt, ignoreId } }))
}

export function saveMeetingNotes(actor: Actor, meetingId: string, minutes: string, expectedVersion: number) {
  return mockOrHttp(() => governance.saveMeetingNotes(actor, meetingId, minutes, expectedVersion), () => laravelRequest<DemoRecord>(`/meetings/${meetingId}/notes`, { method: 'PUT', body: { minutes, expectedVersion } }), { write: true })
}

export function addActionItem(actor: Actor, meetingId: string, input: { title: string; assigneeEmployeeId: string; dueAt: string }, expectedVersion: number) {
  return mockOrHttp(() => governance.addActionItem(actor, meetingId, input, expectedVersion), () => laravelRequest<DemoRecord>(`/meetings/${meetingId}/actions`, { method: 'POST', body: { ...input, expectedVersion } }), { write: true })
}

export function convertActionItem(actor: Actor, meetingId: string, actionItemId: string, expectedVersion: number) {
  return mockOrHttp(() => governance.convertActionItem(actor, meetingId, actionItemId, expectedVersion), () => laravelRequest<DemoRecord>(`/meetings/${meetingId}/actions/${actionItemId}/convert`, { method: 'POST', body: { expectedVersion } }), { write: true })
}

export function assignRooms(actor: Actor, input: Parameters<typeof operations.assignRooms>[1]) {
  return mockOrHttp(() => operations.assignRooms(actor, input), () => laravelRequest<DemoRecord[]>('/housekeeping/assign', { method: 'POST', body: input }), { write: true })
}

export function saveCleaningDraft(actor: Actor, id: string, payload: Record<string, unknown>, expectedVersion: number) {
  return mockOrHttp(() => operations.saveCleaningDraft(actor, id, payload, expectedVersion), () => laravelRequest<DemoRecord>(`/housekeeping/${id}/draft`, { method: 'PUT', body: { ...payload, expectedVersion } }), { write: true })
}

export function submitCleaning(actor: Actor, id: string, payload: Record<string, unknown>, expectedVersion: number, idempotencyKey?: string) {
  return mockOrHttp(() => (isOfflineMode() ? queueCleaning(actor, id, payload, expectedVersion, idempotencyKey) : operations.submitCleaning(actor, id, payload, expectedVersion, idempotencyKey)), () => laravelRequest<DemoRecord>(`/housekeeping/${id}/submit`, { method: 'POST', body: { ...payload, expectedVersion }, idempotencyKey }), { write: true })
}

export function inspectRoom(actor: Actor, id: string, input: Parameters<typeof operations.inspectRoom>[2]) {
  return mockOrHttp(() => operations.inspectRoom(actor, id, input), () => laravelRequest<DemoRecord>(`/housekeeping/${id}/inspect`, { method: 'POST', body: input }), { write: true })
}

export function triageRequest(actor: Actor, id: string, input: Parameters<typeof operations.triageRequest>[2]) {
  return mockOrHttp(() => operations.triageRequest(actor, id, input), () => laravelRequest<DemoRecord>(`/service-requests/${id}/triage`, { method: 'POST', body: input }), { write: true })
}

export function assignWorkOrder(actor: Actor, id: string, input: Parameters<typeof operations.assignWorkOrder>[2]) {
  return mockOrHttp(() => operations.assignWorkOrder(actor, id, input), () => laravelRequest<DemoRecord>(`/work-orders/${id}/assign`, { method: 'POST', body: input }), { write: true })
}

export function saveWorkDraft(actor: Actor, id: string, payload: Record<string, unknown>, expectedVersion: number) {
  return mockOrHttp(() => operations.saveWorkDraft(actor, id, payload, expectedVersion), () => laravelRequest<DemoRecord>(`/work-orders/${id}/draft`, { method: 'PUT', body: { ...payload, expectedVersion } }), { write: true })
}

export function runWorkAction(actor: Actor, id: string, action: Parameters<typeof operations.runWorkAction>[2], payload: Record<string, unknown>, expectedVersion: number, idempotencyKey?: string) {
  return mockOrHttp(() => (isOfflineMode() ? queueWorkAction(actor, id, action, payload, expectedVersion, idempotencyKey) : operations.runWorkAction(actor, id, action, payload, expectedVersion, idempotencyKey)), () => laravelRequest<DemoRecord>(`/work-orders/${id}/actions/${action}`, { method: 'POST', body: { ...payload, expectedVersion }, idempotencyKey }), { write: true })
}

export function verifyWorkOrder(actor: Actor, id: string, input: Parameters<typeof operations.verifyWorkOrder>[2]) {
  return mockOrHttp(() => operations.verifyWorkOrder(actor, id, input), () => laravelRequest<DemoRecord>(`/work-orders/${id}/verify`, { method: 'POST', body: input }), { write: true })
}

export function lookupAsset(actor: Actor, code: string) {
  return mockOrHttp(() => operations.lookupAsset(actor, code), () => laravelRequest<Awaited<ReturnType<typeof operations.lookupAsset>> extends ApiResult<infer T> ? T : never>(`/assets/lookup?code=${encodeURIComponent(code)}`))
}

export function reportAssetIssue(actor: Actor, assetId: string, description: string) {
  return mockOrHttp(() => operations.reportAssetIssue(actor, assetId, description), () => laravelRequest<DemoRecord>(`/assets/${assetId}/issues`, { method: 'POST', body: { description } }), { write: true })
}

export function defaultCleanChecklist() {
  return operations.defaultCleanChecklist()
}

export function exportAuditCsv(actor: Actor, query: { search?: string; filters?: Record<string, unknown> }) {
  return mockOrHttp(() => security.exportAuditCsv(actor, query), () => laravelRequest<string>('/audit/export', { method: 'POST', body: query }))
}

export function downloadCsv(filename: string, csv: string) {
  security.downloadCsv(filename, csv)
}

export function saveIntegration(actor: Actor, draft: IntegrationDraft) {
  return mockOrHttp(() => connect.saveIntegration(actor, draft), () => laravelRequest<DemoRecord>('/integrations', { method: 'POST', body: draft }), { write: true })
}

export function testConnection(actor: Actor, integrationId: string) {
  return mockOrHttp(() => connect.testConnection(actor, integrationId), () => laravelRequest<DemoRecord>(`/integrations/${integrationId}/test-connection`, { method: 'POST' }), { write: true })
}

export function testSync(actor: Actor, integrationId: string) {
  return mockOrHttp(() => connect.testSync(actor, integrationId), () => laravelRequest<DemoRecord>(`/integrations/${integrationId}/test-sync`, { method: 'POST' }), { write: true })
}

export function activateIntegration(actor: Actor, integrationId: string) {
  return mockOrHttp(() => connect.activateIntegration(actor, integrationId), () => laravelRequest<DemoRecord>(`/integrations/${integrationId}/activate`, { method: 'POST' }), { write: true })
}

export function retryIntegrationEvent(actor: Actor, eventId: string, expectedVersion: number) {
  return mockOrHttp(() => connect.retryIntegrationEvent(actor, eventId, expectedVersion), () => laravelRequest<DemoRecord>(`/integration-events/${eventId}/retry`, { method: 'POST', body: { expectedVersion } }), { write: true })
}

export function saveWebhook(actor: Actor, input: Parameters<typeof connect.saveWebhook>[1]) {
  return mockOrHttp(() => connect.saveWebhook(actor, input), () => laravelRequest<{ record: DemoRecord; secret: string | null }>('/webhooks', { method: 'POST', body: input }), { write: true })
}

export function rotateWebhookSecret(actor: Actor, webhookId: string) {
  return mockOrHttp(() => connect.rotateWebhookSecret(actor, webhookId), () => laravelRequest<{ record: DemoRecord; secret: string }>(`/webhooks/${webhookId}/rotate`, { method: 'POST' }), { write: true })
}

export function createApiClient(actor: Actor, input: { name: string; scopes: string[] }) {
  return mockOrHttp(() => connect.createApiClient(actor, input), () => laravelRequest<{ record: DemoRecord; secret: string }>('/api-clients', { method: 'POST', body: input }), { write: true })
}

export function revokeApiClient(actor: Actor, clientId: string, expectedVersion: number) {
  return mockOrHttp(() => connect.revokeApiClient(actor, clientId, expectedVersion), () => laravelRequest<DemoRecord>(`/api-clients/${clientId}/revoke`, { method: 'POST', body: { expectedVersion } }), { write: true })
}

export function saveMapping(actor: Actor, input: Parameters<typeof connect.saveMapping>[1]) {
  return mockOrHttp(() => connect.saveMapping(actor, input), () => laravelRequest<DemoRecord>('/field-mappings', { method: 'POST', body: input }), { write: true })
}

export function saveSyncRule(actor: Actor, input: Parameters<typeof connect.saveSyncRule>[1]) {
  return mockOrHttp(() => connect.saveSyncRule(actor, input), () => laravelRequest<DemoRecord>('/sync-rules', { method: 'POST', body: input }), { write: true })
}

export {
  acceptInvitation,
  activateTenant,
  expireInvitationFixture,
  revokeInvitation,
  grantEntitlement,
  publishModule,
  readInvitation,
  registerCustomer,
  resendInvitation,
  restoreTenant,
  returnModuleToDraft,
  signInFirstAdmin,
  suspendTenant,
  withdrawEntitlement,
} from '../../store/onboarding'
export type { RegisterInput } from '../../store/onboarding'
export { currentScenario, getStorageError, restoreBackup } from '../../store/db'
export { evaluateReadiness, markWorkspaceReady, activateReadyWorkspace, managementSummary } from '../../store/readiness'

export type { ApiResult, DemoRecord }
