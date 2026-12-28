import { Tag } from 'antd'
import { useEffect, useState } from 'react'
import { pendingFor, subscribeOffline } from '../services/api'

export function PendingSyncTag({ targetId }: { targetId: string }) {
  const [, setTick] = useState(0)
  useEffect(() => subscribeOffline(() => setTick((value) => value + 1)), [])
  const pending = pendingFor(targetId)
  if (!pending) return null
  return <Tag color={pending.status === 'CONFLICT' ? 'red' : 'gold'}>{pending.status === 'CONFLICT' ? 'Sync conflict' : 'Pending Sync'}</Tag>
}
