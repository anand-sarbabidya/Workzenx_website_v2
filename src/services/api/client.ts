import type { ApiResult } from '../../types/domain'
import { getQaMode, mockApiEnabled } from './modes'

export type CallOptions = {
  write?: boolean
  list?: boolean
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, ms))
}

export async function callApi<T>(run: () => ApiResult<T> | T | Promise<ApiResult<T> | T>, options: CallOptions = {}): Promise<ApiResult<T>> {
  const mode = getQaMode()
  if (mode === 'latency') await delay(500)
  if (mode === 'forbidden') {
    return { ok: false, error: { status: 403, message: 'This workspace is forbidden for the current QA simulation.' } }
  }
  if (mode === 'conflict' && options.write) {
    window.dispatchEvent(new CustomEvent('workzenx:conflict'))
    return { ok: false, error: { status: 409, message: 'Record changed—refresh before retry' } }
  }
  if (!mockApiEnabled()) {
    return httpCall<T>(run, options)
  }
  const result = await run()
  const normalized: ApiResult<T> = result && typeof result === 'object' && 'ok' in (result as object)
    ? result as ApiResult<T>
    : { ok: true, data: result as T }
  if (mode === 'empty' && normalized.ok && options.list) {
    const data = normalized.data as { rows?: unknown[]; total?: number } | unknown[]
    if (Array.isArray(data)) return { ok: true, data: [] as T }
    if (data && typeof data === 'object' && Array.isArray(data.rows)) {
      return { ok: true, data: { ...data, rows: [], total: 0 } as T }
    }
  }
  if (!normalized.ok && normalized.error.status === 409) {
    window.dispatchEvent(new CustomEvent('workzenx:conflict'))
  }
  return normalized
}

const retryKeys = new Map<string, string>()

export function retryKey(action: string): string {
  const existing = retryKeys.get(action)
  if (existing) return existing
  const key = newIdempotencyKey(action)
  retryKeys.set(action, key)
  return key
}

export function clearRetryKey(action: string): void {
  retryKeys.delete(action)
}

async function httpCall<T>(_run: () => ApiResult<T> | T | Promise<ApiResult<T> | T>, _options: CallOptions): Promise<ApiResult<T>> {
  const base = import.meta.env.VITE_API_BASE_URL
  if (!base) {
    return { ok: false, error: { status: 403, message: 'Set VITE_API_BASE_URL before switching the mock API off.' } }
  }
  return { ok: false, error: { status: 403, message: 'The Laravel adapter is configured by VITE_API_BASE_URL and uses the same method names as the mock adapter.' } }
}

export function newIdempotencyKey(action: string): string {
  return `${action}:${crypto.randomUUID()}`
}
