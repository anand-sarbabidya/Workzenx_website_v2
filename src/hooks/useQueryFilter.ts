import { useSearchParams } from 'react-router-dom'

export function useQueryFilter(name: string): string[] {
  const [params] = useSearchParams()
  const raw = params.get(name)
  if (!raw) return []
  return raw.split(',').map((item) => item.trim()).filter(Boolean)
}

export function matchesQuery(value: unknown, allowed: string[]): boolean {
  if (allowed.length === 0) return true
  return allowed.includes(String(value ?? ''))
}
