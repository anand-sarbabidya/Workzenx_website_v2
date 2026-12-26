import { Button, Drawer, Space, Tag, Typography } from 'antd'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useActor } from '../context/actorContext'
import { DEMO_FLOWS, ensureBaseline, readManualChecks, writeManualChecks, type FlowBaseline } from '../demo/flows'
import { readDb } from '../services/api'
import type { ActorId, DemoDb } from '../types/domain'

export function TestFlowsDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { actor, setActorId, revision } = useActor()
  const navigate = useNavigate()
  const [db, setDb] = useState<DemoDb | null>(null)
  const [baseline, setBaseline] = useState<FlowBaseline | null>(null)
  const [manual, setManual] = useState<Record<string, boolean>>(readManualChecks)

  useEffect(() => {
    if (!open) return
    readDb().then((result) => {
      if (!result.ok) return
      setDb(result.data)
      setBaseline(ensureBaseline(result.data))
      setManual(readManualChecks())
    })
  }, [open, revision, actor.id])

  const mark = (id: string) => {
    const next = { ...manual, [id]: !manual[id] }
    setManual(next)
    writeManualChecks(next)
  }

  const go = (actorId: ActorId, path: string) => {
    setActorId(actorId)
    navigate(path)
    onClose()
  }

  return (
    <Drawer open={open} onClose={onClose} title="Test flows" size={420} destroyOnHidden keyboard focusable={{ trap: true }}>
      <Typography.Paragraph type="secondary">Each step names the actor, the screen, and whether the demo data changed after this drawer was first opened. Mark a step yourself after you finish it.</Typography.Paragraph>
      {DEMO_FLOWS.map((flow) => (
        <section key={flow.id} className="flow-block">
          <Typography.Title level={5}>{flow.title}</Typography.Title>
          {flow.steps.map((step, index) => {
            const auto = db && baseline ? step.done(db, baseline) : false
            const checked = auto || Boolean(manual[step.id])
            return (
              <div key={step.id} className="flow-step">
                <Space wrap>
                  <Tag>{index + 1}</Tag>
                  <Tag color="cyan">{step.actorLabel}</Tag>
                  <Tag color={checked ? 'green' : 'default'}>{auto ? 'Auto checked' : manual[step.id] ? 'Checked' : 'Open'}</Tag>
                </Space>
                <Typography.Paragraph>{step.instruction}</Typography.Paragraph>
                <Space wrap>
                  <Button size="small" type="primary" onClick={() => go(step.actorId, step.path)}>Switch to actor</Button>
                  <Button size="small" onClick={() => { navigate(step.path); onClose() }}>Open screen</Button>
                  <Button size="small" onClick={() => mark(step.id)}>{manual[step.id] ? 'Clear check' : 'Check'}</Button>
                </Space>
              </div>
            )
          })}
        </section>
      ))}
    </Drawer>
  )
}
