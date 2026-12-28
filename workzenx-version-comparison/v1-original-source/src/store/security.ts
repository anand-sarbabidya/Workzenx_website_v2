import { actorHas } from '../auth/actors'
import type { Actor, ApiResult, DemoRecord } from '../types/domain'
import { listRecords } from './api'
import { loadDb, newId, nowIso, saveDb } from './db'

function fail<T>(status: 403 | 404 | 409 | 422, message: string): ApiResult<T> {
  return { ok: false, error: { status, message } }
}

function audit(actor: Actor, action: string, record: DemoRecord, delta: string): void {
  const db = loadDb()
  db.collections.auditEvents.unshift({
    id: newId('aud'),
    companyId: actor.companyId,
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
    module: 'security',
    targetCollection: action.split('.')[0],
    targetId: record.id,
    occurredAt: nowIso(),
    requestId: newId('req'),
    delta,
    before: '',
    after: JSON.stringify({ status: record.status }),
  })
  saveDb(db)
}

export function revokeSession(actor: Actor, sessionId: string, expectedVersion: number): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'security.view')) return fail(403, 'You cannot revoke sessions.')
  const db = loadDb()
  const record = db.collections.sessions.find((row) => row.id === sessionId)
  if (!record) return fail(404, 'Session not found.')
  if (record.version !== expectedVersion) return fail(409, 'This session changed. Refresh and try again.')
  if (record.status !== 'ACTIVE') return fail(409, 'Only an active session can be revoked.')
  record.status = 'REVOKED'
  record.updatedAt = nowIso()
  record.version += 1
  saveDb(db)
  audit(actor, 'sessions.revoke', record, JSON.stringify({ from: 'ACTIVE', to: 'REVOKED' }))
  return { ok: true, data: record }
}

export function wipeDevice(actor: Actor, deviceId: string, expectedVersion: number): ApiResult<DemoRecord> {
  if (!actorHas(actor, 'security.view')) return fail(403, 'You cannot wipe devices.')
  const db = loadDb()
  const record = db.collections.devices.find((row) => row.id === deviceId)
  if (!record) return fail(404, 'Device not found.')
  if (record.version !== expectedVersion) return fail(409, 'This device changed. Refresh and try again.')
  if (record.status === 'WIPED') return fail(409, 'This device is already wiped.')
  const from = record.status
  record.status = 'WIPED'
  record.updatedAt = nowIso()
  record.version += 1
  saveDb(db)
  audit(actor, 'devices.wipe', record, JSON.stringify({ from, to: 'WIPED' }))
  return { ok: true, data: record }
}

export function exportAuditCsv(actor: Actor, query: { search?: string; filters?: Record<string, unknown> }): ApiResult<string> {
  if (!actorHas(actor, 'audit.export')) return fail(403, 'You cannot export the audit trail.')
  const result = listRecords(actor, 'auditEvents', { search: query.search, filters: query.filters, page: 1, pageSize: 5000 }, 'newest', ['ref', 'title', 'actorName', 'action', 'requestId', 'module', 'targetId'])
  if (!result.ok) return result
  const header = ['ref', 'occurredAt', 'actorName', 'action', 'module', 'targetCollection', 'targetId', 'siteId', 'requestId', 'title', 'delta']
  const lines = [header.join(',')]
  result.data.rows.forEach((row) => {
    lines.push(header.map((key) => csvCell(row[key])).join(','))
  })
  const db = loadDb()
  const marker: DemoRecord = {
    id: newId('aud'),
    companyId: actor.companyId,
    siteId: actor.siteIds[0] ?? null,
    createdAt: nowIso(),
    updatedAt: nowIso(),
    createdBy: actor.userId,
    version: 1,
    status: 'RECORDED',
    ref: `AUD-${Math.floor(Math.random() * 9000 + 1000)}`,
    title: 'audit.export · filtered rows',
    actorName: actor.name,
    action: 'audit.export',
    module: 'auditEvents',
    targetCollection: 'auditEvents',
    targetId: 'export',
    occurredAt: nowIso(),
    requestId: newId('req'),
    delta: JSON.stringify({ rows: result.data.rows.length }),
  }
  db.collections.auditEvents.unshift(marker)
  saveDb(db)
  return { ok: true, data: lines.join('\n') }
}

function csvCell(value: unknown): string {
  const text = value == null ? '' : String(value)
  if (/[",\n]/.test(text)) return `"${text.replaceAll('"', '""')}"`
  return text
}

export function downloadCsv(filename: string, csv: string): void {
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}
