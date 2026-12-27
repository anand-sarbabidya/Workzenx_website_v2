import { Alert, Button, Card, Drawer, Progress, Space, Table, Tag, Typography } from 'antd'
import { useEffect, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { actorHas } from '../auth/actors'
import { useActor } from '../context/actorContext'
import { recordReadinessView } from '../demo/journey'
import { resolveWorkContext } from '../store/context'
import { currentScenario, loadDb } from '../store/db'
import { activateReadyWorkspace, evaluateReadiness, managementSummary, markWorkspaceReady, type ReadinessCheck } from '../store/readiness'
import { message } from '../ui/message'
import { Modal } from 'antd'

export function ReadinessCenter({ hotelEntry }: { hotelEntry?: boolean }) {
  const { actor, revision } = useActor()
  void revision
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const [evaluating, setEvaluating] = useState(false)
  const [evidenceOpen, setEvidenceOpen] = useState(false)
  const [summaryOpen, setSummaryOpen] = useState(false)
  const businessId = resolveWorkContext(actor).businessId ?? undefined
  const evaluation = evaluateReadiness(actor, businessId)
  const failedOnly = params.get('filter') === 'failed'
  const focus = params.get('focus')
  const [narrow, setNarrow] = useState(() => typeof window !== 'undefined' && window.innerWidth <= 390)
  const checks = [...evaluation.checks.filter((row) => !failedOnly || row.result === 'fail')].sort((left, right) => Number(right.result === 'fail') - Number(left.result === 'fail'))
  const firstFix = evaluation.checks.find((row) => row.result === 'fail')
  const canFix = firstFix ? actorHas(actor, firstFix.ownerPermission) || actorHas(actor, 'core.tenant.configure') : false

  useEffect(() => {
    const onResize = () => setNarrow(window.innerWidth <= 390)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    if (businessId) recordReadinessView(currentScenario(), businessId)
  }, [businessId])

  useEffect(() => {
    if (!focus) return
    document.getElementById(`check-${focus}`)?.scrollIntoView({ block: 'center' })
  }, [focus, evaluation.evaluatedAt])

  const recheck = () => {
    setEvaluating(true)
    window.setTimeout(() => setEvaluating(false), 150)
  }

  const openFix = (check: ReadinessCheck) => {
    if (!actorHas(actor, check.ownerPermission) && !actorHas(actor, 'core.tenant.configure')) {
      message.warning(`${check.owner} must correct this. You can return to readiness.`)
      return
    }
    const returnTo = hotelEntry ? '/hotel/readiness' : '/readiness'
    const route = check.route.includes('return=')
      ? check.route.replace(/return=[^&]*/, `return=${encodeURIComponent(returnTo)}`)
      : check.route
    navigate(route)
  }

  const primary = () => {
    if (evaluating) return null
    if (evaluation.workspaceState === 'Active') return null
    if (evaluation.ready && evaluation.workspaceState !== 'Ready') {
      return (
        <Button type="primary" onClick={() => {
          Modal.confirm({
            title: 'Mark ready?',
            content: `${evaluation.businessTitle}. Active modules: ${evaluation.activeModules.join(', ') || 'none'}. This records readiness and does not create a reservation.`,
            okText: 'Mark ready',
            onOk: () => {
              const saved = markWorkspaceReady(actor, businessId)
              if (!saved.ok) message.error(saved.error.message)
              else message.success('Marked ready. Activation is a separate decision.')
            },
          })
        }}>Mark ready</Button>
      )
    }
    if (evaluation.workspaceState === 'Ready') {
      return (
        <Button type="primary" onClick={() => {
          Modal.confirm({
            title: 'Activate workspace?',
            content: `${evaluation.businessTitle}. Activation rechecks readiness and refuses a stale result. No reservation is created.`,
            okText: 'Activate workspace',
            onOk: () => {
              const saved = activateReadyWorkspace(actor, businessId, evaluation.fingerprint)
              if (!saved.ok) message.error(saved.error.message)
              else message.success('Workspace is Active.')
            },
          })
        }}>Activate workspace</Button>
      )
    }
    if (!firstFix) return null
    if (!canFix) {
      return <Alert type="warning" showIcon title={`${firstFix.owner} must correct ${firstFix.label}`} action={<Link to={hotelEntry ? '/hotel/readiness' : '/readiness'}>Back to readiness</Link>} />
    }
    return <Button type="primary" onClick={() => openFix(firstFix)}>{firstFix.id === 'capacity' ? `Fix ${firstFix.sourceRecord?.ref ?? 'capacity'} capacity` : `Fix ${firstFix.label}`}</Button>
  }

  const summary = managementSummary(actor, businessId)
  const db = loadDb()

  return (
    <div className="readiness-center">
      <Typography.Title level={3}>{hotelEntry ? 'Hotel readiness' : 'Workspace readiness'}</Typography.Title>
      <Typography.Paragraph>{evaluation.businessTitle} · Workspace {evaluation.workspaceState}. Checks are recalculated from the selected business. A single ready flag is not reused.</Typography.Paragraph>
      {evaluating ? <Alert type="info" showIcon title="Rechecking current records" description="The previous result is hidden until this evaluation finishes." style={{ marginBottom: 12 }} /> : null}
      {evaluation.stale && evaluation.workspaceState !== 'Active' ? <Alert type="warning" showIcon title="Readiness is stale" description="A saved record changed after the last mark. Mark ready again before activation." style={{ marginBottom: 12 }} /> : null}
      {evaluation.postActivationIssue ? <Alert type="warning" showIcon title={`Configuration changed after activation: ${evaluation.postActivationIssue}`} description={evaluation.proposal ?? ''} style={{ marginBottom: 12 }} /> : null}
      {!evaluating ? (
        <>
          <Progress percent={evaluation.applicable ? Math.round((evaluation.passed / evaluation.applicable) * 100) : 0} format={() => `${evaluation.passed}/${evaluation.applicable} passed`} />
          <Space wrap style={{ margin: '12px 0' }}>
            <Tag color="green">Passed {evaluation.passed}</Tag>
            <Tag color="red">Failed {evaluation.failed}</Tag>
            <Tag>Not applicable {evaluation.notApplicable}</Tag>
            <Typography.Text type="secondary">Skipped {evaluation.notApplicable}</Typography.Text>
          </Space>
        </>
      ) : null}
      <Space wrap style={{ marginBottom: 12 }}>
        <Button onClick={() => {
          const next = new URLSearchParams(params)
          if (failedOnly) next.delete('filter')
          else next.set('filter', 'failed')
          setParams(next)
        }}>{failedOnly ? 'Show all checks' : 'Failed only'}</Button>
        <Button onClick={recheck}>Recheck</Button>
        <Button onClick={() => setSummaryOpen(true)}>Management summary</Button>
        <Button onClick={() => setEvidenceOpen(true)}>Developer evidence</Button>
      </Space>
      {!evaluating ? (
        <Table
          rowKey="id"
          pagination={false}
          dataSource={narrow ? checks.filter((row) => row.result === 'fail').concat(checks.filter((row) => row.result !== 'fail')) : checks}
          rowClassName={(row) => row.id === focus ? 'row-selected' : ''}
          onRow={(row) => ({ id: `check-${row.id}` })}
          columns={[
            { title: 'Check', dataIndex: 'label' },
            { title: 'Group', dataIndex: 'group' },
            { title: 'Result', render: (_, row) => row.result === 'pass' ? 'Passed' : row.result === 'fail' ? 'Failed' : 'Not applicable' },
            { title: 'Evidence', dataIndex: 'evidence' },
            { title: 'Owner', dataIndex: 'owner' },
            { title: 'Last evaluation', render: (_, row) => new Date(row.evaluatedAt).toLocaleString('en-GB', { timeZone: 'Asia/Dhaka' }) },
            { title: 'Next action', render: (_, row) => row.result !== 'fail' ? 'None' : actorHas(actor, row.ownerPermission) || actorHas(actor, 'core.tenant.configure') ? <Button size="small" onClick={() => openFix(row)}>Open record</Button> : <span>Needs {row.owner}</span> },
          ]}
        />
      ) : null}
      <div className="readiness-actions">{primary()}</div>
      {evaluation.history.length ? (
        <Card title="Readiness history" style={{ marginTop: 16 }}>
          {evaluation.history.map((row) => <Typography.Paragraph key={`${row.at}-${row.action}`}>{row.action}: {row.detail}</Typography.Paragraph>)}
        </Card>
      ) : null}
      <Drawer title="Management summary" open={summaryOpen} onClose={() => setSummaryOpen(false)}>
        <p><Link to="/businesses">{evaluation.businessTitle}</Link></p>
        <p>Selected modules: {evaluation.selectedModules.join(', ') || 'None'}</p>
        <p>Active modules: {evaluation.activeModules.map((id) => <Link key={id} to="/modules/health">{id} </Link>)}</p>
        <p><Link to={hotelEntry ? '/hotel/readiness?filter=failed' : '/readiness?filter=failed'}>Passed checks {evaluation.passed}</Link></p>
        <p><Link to={hotelEntry ? '/hotel/readiness?filter=failed' : '/readiness?filter=failed'}>Remaining blockers {evaluation.failed}</Link></p>
        <p><Link to="/users/operational">Invitations {summary.invitations}</Link></p>
        <p>{summary.firstAccessName ? <Link to="/users/operational">First authorized access: {summary.firstAccessName}</Link> : 'No authorized operational access yet.'}</p>
        <Typography.Paragraph type="secondary">Reservation creation stays outside this handoff. No live booking or purchase is implied.</Typography.Paragraph>
      </Drawer>
      <Drawer title="Developer evidence" open={evidenceOpen} onClose={() => setEvidenceOpen(false)}>
        <Typography.Paragraph>Fingerprint {evaluation.fingerprint.slice(0, 80)}…</Typography.Paragraph>
        <Typography.Paragraph>Audit events: {db.collections.auditEvents.filter((row) => row.businessId === evaluation.businessId && (row.action === 'readiness.mark' || row.action === 'workspace.activate')).length}</Typography.Paragraph>
        {evaluation.checks.map((row) => <Typography.Paragraph key={row.id}>{row.id}: {row.sourceRecord ? `${row.sourceRecord.collection} ${row.sourceRecord.ref}` : 'No source record'}. {row.blockingReason || row.evidence}</Typography.Paragraph>)}
      </Drawer>
    </div>
  )
}
