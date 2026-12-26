import { describe, expect, it } from 'vitest'
import { priorityColor, statusColor } from '../components/statusColors'

describe('shared status and priority colors', () => {
  it('maps operational statuses to the shared badge colors', () => {
    expect(statusColor('READY')).toBe('green')
    expect(statusColor('PASS')).toBe('green')
    expect(statusColor('COMPLETED')).toBe('green')
    expect(statusColor('ACTIVE')).toBe('green')
    expect(statusColor('HEALTHY')).toBe('green')
    expect(statusColor('IN_PROGRESS')).toBe('blue')
    expect(statusColor('ASSIGNED')).toBe('blue')
    expect(statusColor('RETRYING')).toBe('blue')
    expect(statusColor('PENDING')).toBe('gold')
    expect(statusColor('HOLD')).toBe('gold')
    expect(statusColor('WARNING')).toBe('gold')
    expect(statusColor('OVERDUE')).toBe('red')
    expect(statusColor('REWORK')).toBe('red')
    expect(statusColor('FAILED')).toBe('red')
    expect(statusColor('CRITICAL')).toBe('red')
    expect(statusColor('DEAD_LETTER')).toBe('red')
    expect(statusColor('DND')).toBe('default')
    expect(statusColor('OOO')).toBe('default')
    expect(statusColor('ARCHIVED')).toBe('default')
    expect(priorityColor('CRITICAL')).toBe('red')
    expect(priorityColor('HIGH')).toBe('orange')
    expect(priorityColor('MEDIUM')).toBe('gold')
  })
})
