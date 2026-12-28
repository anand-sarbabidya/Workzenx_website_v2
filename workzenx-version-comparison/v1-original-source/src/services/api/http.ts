import type { ApiResult } from '../../types/domain'

type HttpOptions = {
  method?: string
  body?: unknown
  idempotencyKey?: string
}

export async function laravelRequest<T>(path: string, options: HttpOptions = {}): Promise<ApiResult<T>> {
  const base = String(import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '')
  if (!base) return { ok: false, error: { status: 403, message: 'VITE_API_BASE_URL is required when the mock API is disabled.' } }
  const headers: Record<string, string> = { Accept: 'application/json', 'Content-Type': 'application/json' }
  if (options.idempotencyKey) headers['Idempotency-Key'] = options.idempotencyKey
  const response = await fetch(`${base}/api/v1${path}`, {
    method: options.method ?? 'GET',
    headers,
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
  })
  const payload = await response.json().catch(() => ({})) as { message?: string; errors?: Record<string, string[]>; data?: T }
  if (response.status === 422) {
    const fields: Record<string, string> = {}
    Object.entries(payload.errors ?? {}).forEach(([key, messages]) => {
      fields[key] = messages[0] ?? 'Invalid value.'
    })
    return { ok: false, error: { status: 422, message: payload.message ?? 'Please correct the highlighted fields.', fields } }
  }
  if (response.status === 403) return { ok: false, error: { status: 403, message: payload.message ?? 'You do not have permission to perform this action.' } }
  if (response.status === 409) return { ok: false, error: { status: 409, message: payload.message ?? 'Record changed—refresh before retry' } }
  if (response.status === 404) return { ok: false, error: { status: 404, message: payload.message ?? 'Record not found.' } }
  if (!response.ok) return { ok: false, error: { status: 409, message: payload.message ?? 'The request could not be completed.' } }
  return { ok: true, data: (payload.data ?? payload) as T }
}
