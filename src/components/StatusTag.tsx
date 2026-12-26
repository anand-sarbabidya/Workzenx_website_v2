import { Tag } from 'antd'

const COLORS: Record<string, string> = {
  ACTIVE: 'green',
  HEALTHY: 'green',
  ENABLED: 'green',
  PUBLISHED: 'green',
  READY: 'green',
  DONE: 'green',
  CLOSED: 'green',
  APPROVED: 'green',
  SUCCESS: 'green',
  INVITED: 'blue',
  CREATED: 'default',
  PROVISIONING: 'blue',
  PENDING: 'gold',
  NEW: 'gold',
  OPEN: 'gold',
  ASSIGNED: 'blue',
  IN_PROGRESS: 'processing',
  CLEANING: 'processing',
  WARNING: 'orange',
  DEGRADED: 'orange',
  ON_HOLD: 'orange',
  OVERDUE: 'red',
  ERROR: 'red',
  FAILED: 'red',
  SUSPENDED: 'red',
  REJECTED: 'red',
  INACTIVE: 'default',
  DISABLED: 'default',
  RETIRED: 'default',
  CRITICAL: 'red',
}

export function StatusTag({ value }: { value: string }) {
  return <Tag color={COLORS[value] ?? 'default'}>{value.replaceAll('_', ' ')}</Tag>
}
