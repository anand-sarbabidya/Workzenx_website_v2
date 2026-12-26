import { Tag } from 'antd'

const GREEN = new Set(['READY', 'PASS', 'COMPLETED', 'ACTIVE', 'HEALTHY', 'DONE', 'PRESENT', 'CLOSED', 'APPROVED', 'SUCCESS', 'PUBLISHED', 'ENABLED', 'RETURNED', 'RESOLVED', 'LOGGED', 'IN_SERVICE', 'DELIVERED'])
const BLUE = new Set(['IN_PROGRESS', 'ASSIGNED', 'RETRYING', 'CLEANING', 'ACCEPTED', 'ARRIVED', 'INVITED', 'PROVISIONING', 'ON_LEAVE', 'SCHEDULED', 'STORED', 'CONVERTED', 'TRIAGED'])
const AMBER = new Set(['PENDING', 'HOLD', 'ON_HOLD', 'WARNING', 'PENDING_VERIFICATION', 'PENDING_INSPECTION', 'UNREAD', 'NEW', 'OPEN', 'LATE', 'DEGRADED', 'FOUND', 'CLAIMED', 'DUE', 'DIRTY'])
const RED = new Set(['OVERDUE', 'REWORK', 'FAILED', 'CRITICAL', 'DEAD_LETTER', 'ABSENT', 'MISSING_CHECKOUT', 'ERROR', 'SUSPENDED', 'REJECTED', 'OUT_OF_SERVICE', 'REVOKED'])
const NEUTRAL = new Set(['DND', 'OOO', 'ARCHIVED', 'INACTIVE', 'DISABLED', 'RETIRED', 'DISPOSED', 'WIPED', 'DRAFT', 'READ', 'CREATED', 'CANCELLED'])

export function statusColor(value: string): string {
  if (GREEN.has(value)) return 'green'
  if (BLUE.has(value)) return 'blue'
  if (AMBER.has(value)) return 'gold'
  if (RED.has(value)) return 'red'
  if (NEUTRAL.has(value)) return 'default'
  return 'default'
}

export function priorityColor(value: string): string {
  if (value === 'CRITICAL') return 'red'
  if (value === 'HIGH') return 'orange'
  if (value === 'MEDIUM') return 'gold'
  if (value === 'LOW') return 'default'
  return statusColor(value)
}

export function StatusTag({ value }: { value: string }) {
  return <Tag color={statusColor(value)}>{value.replaceAll('_', ' ')}</Tag>
}

export function PriorityTag({ value }: { value: string }) {
  return <Tag color={priorityColor(value)}>{value.replaceAll('_', ' ')}</Tag>
}
