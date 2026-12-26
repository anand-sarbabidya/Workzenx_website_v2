import { Button, Modal, Space, Switch, Typography } from 'antd'
import { useEffect, useState } from 'react'
import { getQaMode, setQaMode, subscribeQaMode, type QaMode } from '../services/api/modes'

const OPTIONS: Array<{ mode: QaMode; label: string }> = [
  { mode: 'latency', label: '500ms latency' },
  { mode: 'empty', label: 'Empty state' },
  { mode: 'forbidden', label: '403 Forbidden' },
  { mode: 'conflict', label: '409 Conflict' },
]

export function QaToolbar() {
  const [open, setOpen] = useState(false)
  const [mode, setMode] = useState<QaMode>(getQaMode())
  const [conflictOpen, setConflictOpen] = useState(false)

  useEffect(() => subscribeQaMode(() => setMode(getQaMode())), [])
  useEffect(() => {
    const open = () => setConflictOpen(true)
    window.addEventListener('workzenx:conflict', open)
    return () => window.removeEventListener('workzenx:conflict', open)
  }, [])

  const choose = (next: QaMode, checked: boolean) => {
    const value = checked ? next : 'none'
    setQaMode(value)
    setMode(value)
    if (value === 'conflict') setConflictOpen(true)
  }

  return (
    <div className="qa-toolbar">
      <Button size="small" onClick={() => setOpen((value) => !value)}>{open ? 'Hide QA tools' : 'Dev / QA'}</Button>
      {open ? (
        <Space wrap>
          {OPTIONS.map((option) => (
            <Space key={option.mode} size={6}>
              <Switch size="small" checked={mode === option.mode} onChange={(checked) => choose(option.mode, checked)} />
              <Typography.Text>{option.label}</Typography.Text>
            </Space>
          ))}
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
      >
        A simulated concurrency conflict is active. Operational writes return 409 until you refresh or turn the simulation off.
      </Modal>
    </div>
  )
}
