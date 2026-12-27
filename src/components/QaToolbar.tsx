import { Button, Modal, Space, Switch, Typography } from 'antd'
import { useEffect, useState } from 'react'
import { getQaMode, isOfflineMode, readOfflineQueue, setOfflineMode, setQaMode, subscribeOffline, subscribeQaMode, syncOfflineQueue } from '../services/api'
import type { QaMode } from '../services/api/modes'
import { message } from '../ui/message'

const OPTIONS: Array<{ mode: QaMode; label: string }> = [
  { mode: 'latency', label: '500ms latency' },
  { mode: 'empty', label: 'Empty state' },
  { mode: 'forbidden', label: '403 Forbidden' },
  { mode: 'conflict', label: '409 Conflict' },
]

export function QaToolbar() {
  const [open, setOpen] = useState(false)
  const [mode, setMode] = useState<QaMode>(getQaMode())
  const [offline, setOffline] = useState(isOfflineMode())
  const [queued, setQueued] = useState(readOfflineQueue().length)
  const [conflictOpen, setConflictOpen] = useState(false)

  useEffect(() => subscribeQaMode(() => setMode(getQaMode())), [])
  useEffect(() => subscribeOffline(() => {
    setOffline(isOfflineMode())
    setQueued(readOfflineQueue().length)
  }), [])
  useEffect(() => {
    const openConflict = () => setConflictOpen(true)
    window.addEventListener('workzenx:conflict', openConflict)
    return () => window.removeEventListener('workzenx:conflict', openConflict)
  }, [])

  const choose = (next: QaMode, checked: boolean) => {
    const value = checked ? next : 'none'
    setQaMode(value)
    setMode(value)
    if (value === 'conflict') setConflictOpen(true)
  }

  const sync = () => {
    const result = syncOfflineQueue()
    if (result.conflicts || result.failed) {
      const reason = readOfflineQueue().find((item) => item.status === 'FAILED' || item.status === 'CONFLICT')?.error
      message.warning(`Synced ${result.synced}. ${result.conflicts} conflict${result.conflicts === 1 ? '' : 's'} and ${result.failed} failed action${result.failed === 1 ? '' : 's'} stayed in the queue.${reason ? ` ${reason}` : ''}`)
      return
    }
    message.success(result.synced ? `Synced ${result.synced} queued action${result.synced === 1 ? '' : 's'}.` : 'Nothing is waiting to sync.')
  }

  return (
    <div className="qa-toolbar">
      <Button size="small" onClick={() => setOpen((value) => !value)}>{open ? 'Hide QA tools' : 'Dev / QA'}</Button>
      {open ? (
        <Space wrap>
          {OPTIONS.map((option) => (
            <Space key={option.mode} size={6}>
              <Switch size="small" checked={mode === option.mode} onChange={(checked) => choose(option.mode, checked)} aria-label={option.label} />
              <Typography.Text>{option.label}</Typography.Text>
            </Space>
          ))}
          <Space size={6}>
            <Switch
              size="small"
              checked={offline}
              aria-label="Offline Mode"
              onChange={(checked) => {
                setOfflineMode(checked)
                setOffline(checked)
                if (!checked && readOfflineQueue().length) sync()
              }}
            />
            <Typography.Text>Offline Mode</Typography.Text>
          </Space>
          {!offline && queued ? <Button size="small" onClick={sync}>Sync Now</Button> : null}
        </Space>
      ) : null}
      <Modal
        open={conflictOpen}
        title="Record changed—refresh before retry"
        okText="Refresh"
        onOk={() => {
          setConflictOpen(false)
          window.location.reload()
        }}
        onCancel={() => setConflictOpen(false)}
        keyboard
        focusable={{ trap: true }}
      >
        A simulated concurrency conflict is active. Operational writes return 409 until you refresh or turn the simulation off.
      </Modal>
    </div>
  )
}
