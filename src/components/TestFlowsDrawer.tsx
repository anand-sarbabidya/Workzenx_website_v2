import { Button, Drawer, Space, Tag, Typography } from 'antd'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useActor } from '../context/actorContext'
import { DEMO_FLOWS, ensureBaseline, readManualChecks, READINESS_FLOWS, writeManualChecks, type FlowBaseline } from '../demo/flows'
import { readJourney, writeJourney } from '../demo/journey'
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
    <Drawer open={open} onClose={onClose} title="Test flows" size={460} destroyOnHidden keyboard focusable={{ trap: true }}>
      <Typography.Paragraph type="secondary">The original five flows still accept a personal check. The four readiness scenarios complete only from a saved record or audit event. A checkbox, Next, actor switch, or this drawer cannot pass those steps.</Typography.Paragraph>
      <Typography.Paragraph>Preview actor uses the Actor menu. Actual activation uses Sign in after the invitation is accepted.</Typography.Paragraph>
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
      {READINESS_FLOWS.map((flow) => (
        <section key={flow.id} className="flow-block">
          <Typography.Title level={5}>{flow.title}</Typography.Title>
          {flow.steps.map((step, index) => {
            const auto = db ? step.done(db, baseline ?? ensureBaseline(db)) : false
            return (
              <div key={step.id} className="flow-step">
                <Space wrap>
                  <Tag>{index + 1}</Tag>
                  <Tag color="cyan">{step.actorLabel}</Tag>
                  <Tag color={auto ? 'green' : 'default'}>{auto ? 'Saved outcome' : 'Open'}</Tag>
                </Space>
                <Typography.Paragraph>Actor: {step.actorLabel}. Page: {step.page}. Action: {step.action}.</Typography.Paragraph>
                <Typography.Paragraph>{step.instruction}</Typography.Paragraph>
                <Typography.Paragraph type="secondary">Expected: {step.expected} Observed: {auto ? 'Saved outcome found' : 'Not yet saved'}. Recovery: {step.recovery}</Typography.Paragraph>
                {manual[step.id] ? <Typography.Paragraph type="secondary">Personal note saved. It does not complete this step.</Typography.Paragraph> : null}
                <Space wrap>
                  <Button size="small" onClick={() => { navigate(step.path); onClose() }}>Open screen</Button>
                  <Button size="small" onClick={() => {
                    const journey = readJourney()
                    writeJourney({ ...journey, mode: 'guided', scenario: flow.id, step: index, paused: false })
                    navigate(step.path)
                    onClose()
                  }}>Resume</Button>
                  <Button size="small" onClick={() => mark(step.id)}>{manual[step.id] ? 'Clear note' : 'Save note'}</Button>
                </Space>
              </div>
            )
          })}
        </section>
      ))}
    </Drawer>
  )
}
