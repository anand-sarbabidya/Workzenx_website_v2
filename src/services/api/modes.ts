export type QaMode = 'none' | 'latency' | 'empty' | 'forbidden' | 'conflict'

const KEY = 'workzenx.qa.mode'
const listeners = new Set<() => void>()

export function getQaMode(): QaMode {
  const value = sessionStorage.getItem(KEY)
  if (value === 'latency' || value === 'empty' || value === 'forbidden' || value === 'conflict') return value
  return 'none'
}

export function setQaMode(mode: QaMode): void {
  if (mode === 'none') sessionStorage.removeItem(KEY)
  else sessionStorage.setItem(KEY, mode)
  listeners.forEach((listener) => listener())
}

export function subscribeQaMode(listener: () => void): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function mockApiEnabled(): boolean {
  return import.meta.env.VITE_USE_MOCK_API !== 'false'
}
