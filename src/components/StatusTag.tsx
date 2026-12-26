import { Tag } from 'antd'
import { priorityColor, statusColor } from './statusColors'

export function StatusTag({ value }: { value: string }) {
  return <Tag color={statusColor(value)}>{value.replaceAll('_', ' ')}</Tag>
}

export function PriorityTag({ value }: { value: string }) {
  return <Tag color={priorityColor(value)}>{value.replaceAll('_', ' ')}</Tag>
}
