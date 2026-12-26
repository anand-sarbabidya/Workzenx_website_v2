import type { Condition } from '../types/schema'

export function matchesCondition(condition: Condition | undefined, values: Record<string, unknown>): boolean {
  if (!condition) return true
  const current = values[condition.field]
  if ('equals' in condition) return current === condition.equals
  if ('in' in condition) return condition.in.includes(current as string | number | boolean)
  if ('truthy' in condition) return Boolean(current)
  if ('notEmpty' in condition) return current !== undefined && current !== null && current !== ''
  return true
}
