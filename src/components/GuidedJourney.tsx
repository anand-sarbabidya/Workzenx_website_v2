import { Button, Drawer, Space, Typography } from 'antd'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useActor } from '../context/actorContext'
import { READINESS_FLOWS } from '../demo/flows'
import { readJourney, writeJourney } from '../demo/journey'
import { loadDb, loadSession } from '../store/db'

const EMPTY_BASELINE = { capturedAt: '', corrections: {}, assignments: {}, requests: {}, workOrders: {}, meetings: {}, tasks: [], approvals: {}, auditExports: [] }

export function GuidedJourney() {
  const { actor, revision } = useActor()
  void revision
  const [open, setOpen] = useState(false)
  const [tick, setTick] = useState(0)
  void tick
  let journey = readJourney()
  const flow = READINESS_FLOWS.find((row) => row.id === journey.scenario) ?? READINESS_FLOWS[0]
  const db = loadDb()
  const current = flow.steps[Math.min(journey.step, flow.steps.length - 1)]
  const complete = current ? current.done(db, EMPTY_BASELINE) : false
  if (journey.mode === 'guided' && !journey.paused && complete && journey.step < flow.steps.length - 1) {
    journey = { ...journey, step: journey.step + 1 }
    writeJourney(journey)
  }
  const step = flow.steps[Math.min(journey.step, flow.steps.length - 1)]
  const session = loadSession()
  const narrow = typeof window !== 'undefined' && window.innerWidth <= 390
  if (journey.mode !== 'guided' || !step) return null
  const body = (
    <div>
      <Typography.Paragraph>{journey.paused ? 'Paused' : 'Guided journey'} · {session ? 'Signed-in account' : 'Preview actor'} · {actor.name}</Typography.Paragraph>
      <Typography.Paragraph>{step.instruction}</Typography.Paragraph>
      <Typography.Paragraph>Action: {step.action}. Expected: {step.expected}</Typography.Paragraph>
      <Typography.Paragraph>Observed: {step.done(db, EMPTY_BASELINE) ? 'Saved outcome found' : 'Waiting for the saved event'}.</Typography.Paragraph>
      {journey.recordId ? <Typography.Paragraph>Current record: {journey.recordId}</Typography.Paragraph> : null}
      <Space wrap>
        <Link to={step.path} onClick={() => { if (narrow) setOpen(false) }}>Open actual page</Link>
        <Button size="small" onClick={() => {
          writeJourney({ ...journey, paused: !journey.paused })
          setTick((value) => value + 1)
        }}>{journey.paused ? 'Resume' : 'Pause'}</Button>
      </Space>
      <Typography.Paragraph type="secondary">This panel does not change records. A step advances only after the saved outcome exists.</Typography.Paragraph>
    </div>
  )
  if (narrow) {
    return (
      <>
        <Button className="journey-launch" onClick={() => setOpen(true)}>Guided journey</Button>
        <Drawer title="Guided journey" placement="bottom" open={open} onClose={() => setOpen(false)} size={320}>{body}</Drawer>
      </>
    )
  }
  return <aside className="journey-panel">{body}</aside>
}
