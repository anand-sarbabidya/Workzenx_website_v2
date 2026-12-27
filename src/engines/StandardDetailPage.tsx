import { Alert, App, Button, Card, Descriptions, Empty, Form, Input, Modal, Popconfirm, Skeleton, Space, Tabs, Timeline, Typography, Upload } from 'antd'
import dayjs from 'dayjs'
import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { actorHas } from '../auth/actors'
import { ForbiddenView } from '../components/ForbiddenView'
import { PendingSyncTag } from '../components/PendingSyncTag'
import { StatusTag } from '../components/StatusTag'
import { useActor } from '../context/actorContext'
import { WORKFLOWS } from '../metadata/workflows'
import { displayRecordValue, getRecord, readDb, siteLabel, transitionRecord } from '../services/api'
import { commandFor, evaluateAccess } from '../store/eligibility'
import type { CollectionName, DemoDb, DemoRecord } from '../types/domain'

type Props = {
  collection: CollectionName
  id: string
  editPath?: string
  editPermission?: string
}

const HIDDEN = new Set(['id', 'activity', 'workflowHistory', 'attachments', 'related', 'version', 'companyId', 'checklist', 'agendaItems', 'actionItems', 'minutes', 'credentials', 'signingSecret', 'clientSecret', 'secretHash'])

export function StandardDetailPage({ collection, id, editPath, editPermission }: Props) {
  const { actor, revision } = useActor()
  const { modal } = App.useApp()
  const navigate = useNavigate()
  const [actionKey, setActionKey] = useState<string | null>(null)
  const [comment, setComment] = useState('')
  const [checklist, setChecklist] = useState<Record<string, boolean>>({})
  const [actionError, setActionError] = useState<string | null>(null)
  const [conflict, setConflict] = useState<string | null>(null)
  const [db, setDb] = useState<DemoDb | null>(null)
  const [result, setResult] = useState<Awaited<ReturnType<typeof getRecord>> | null>(null)

  useEffect(() => {
    let cancelled = false
    Promise.all([getRecord(actor, collection, id), readDb()]).then(([next, snapshot]) => {
      if (cancelled) return
      setResult(next)
      if (snapshot.ok) setDb(snapshot.data)
    })
    return () => { cancelled = true }
  }, [actor, collection, id, revision])

  const record = result?.ok ? result.data : null
  const actions = useMemo(() => {
    if (!record) return []
    return (WORKFLOWS[collection] ?? []).filter((action) => {
      if (!action.from.includes(record.status) || !actorHas(actor, action.permission)) return false
      const request = commandFor(action.permission)
      if (request.kind !== 'command' || collection === 'moduleConfigs') return true
      return evaluateAccess(actor, request).allowed
    })
  }, [actor, collection, record])

  if (!result) return <Skeleton active />
  if (!result.ok && result.error.status === 403) {
    return <ForbiddenView detail={result.error.message} />
  }
  if (!result.ok) {
    return <Alert type="error" showIcon title={result.error.message} />
  }
  if (!record || !db) return <Skeleton active />

  const sla = record.slaDueAt ?? record.dueAt ?? record.endsAt
  const canEdit = Boolean(editPath && editPermission && actorHas(actor, editPermission) && collection !== 'auditEvents')
  const showTechnical = actor.id === 'system_super_admin' || actor.id === 'company_admin' || actor.id === 'integration_admin' || actor.id === 'security_admin'
  const activity = Array.isArray(record.activity) ? (record.activity as Array<{ id: string; at: string; actorName: string; action: string; comment?: string }>) : []
  const history = Array.isArray(record.workflowHistory) ? (record.workflowHistory as Array<{ id: string; at: string; actorName: string; action: string; from: string; to: string; comment?: string }>) : []
  const attachments = Array.isArray(record.attachments) ? (record.attachments as Array<{ id: string; name: string; scanStatus: string }>) : []
  const related = relatedLinks(db, record)

  return (
    <div className="record-detail">
      <div className="print-only">
        <Typography.Text strong>WorkzenX</Typography.Text>
        <Typography.Paragraph type="secondary">One Platform. Every Operation. · {record.ref} · {record.title}</Typography.Paragraph>
      </div>
      <div className="detail-hero">
        <div>
          <Typography.Text type="secondary">{record.ref}</Typography.Text>
          <Typography.Title level={3} style={{ margin: '4px 0' }}>{record.title}</Typography.Title>
          <Space wrap>
            <StatusTag value={record.status} />
            <PendingSyncTag targetId={record.id} />
            <Typography.Text>{siteLabel(db, record.siteId)}</Typography.Text>
            {record.workspaceState || record.state ? <Typography.Text>Workspace {String(record.workspaceState ?? record.state)}</Typography.Text> : null}
            {record.readiness ? <Typography.Text>Readiness {String(record.readiness)}</Typography.Text> : null}
            {sla ? <Typography.Text type={dayjs(String(sla)).isBefore(dayjs()) ? 'danger' : undefined}>Due {dayjs(String(sla)).format('DD MMM YYYY HH:mm')}</Typography.Text> : null}
          </Space>
        </div>
        <Space wrap className="no-print">
          <Button onClick={() => window.print()}>Print</Button>
          {canEdit ? <Button onClick={() => navigate(editPath!)}>Edit</Button> : null}
          {actions.map((action) => {
            const openAction = () => { setActionKey(action.key); setComment(''); setChecklist((record.checklistResponses as Record<string, boolean>) ?? {}); setActionError(null) }
            const button = (
              <Button key={action.key} danger={action.danger} type={action.danger ? 'default' : 'primary'} onClick={action.danger ? undefined : openAction}>
                {action.key === 'complete' && record.requiresVerification ? 'Submit for verification' : action.label}
              </Button>
            )
            if (!action.danger) return button
            return (
              <Popconfirm
                key={action.key}
                placement="bottomRight"
                title={`${action.label}?`}
                description="This action is recorded and cannot be undone from this screen."
                okText={action.label}
                okButtonProps={{ danger: true }}
                onConfirm={openAction}
              >
                {button}
              </Popconfirm>
            )
          })}
        </Space>
      </div>
      {conflict ? <Alert type="warning" showIcon title="Record changed" description={conflict} style={{ marginBottom: 12 }} /> : null}
      <Tabs
        items={[
          {
            key: 'overview',
            label: 'Overview',
            children: (
              <Descriptions bordered size="small" column={{ xs: 1, md: 2 }}>
                {Object.entries(record)
                  .filter(([key]) => !HIDDEN.has(key) && key !== 'title')
                  .map(([key, value]) => (
                    <Descriptions.Item key={key} label={labelize(key)}>
                      {key === 'status' ? <StatusTag value={String(value)} /> : key === 'delta' || key === 'before' || key === 'after' ? <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{formatJson(value)}</pre> : displayRecordValue(db, record, key, value)}
                    </Descriptions.Item>
                  ))}
              </Descriptions>
            ),
          },
          {
            key: 'activity',
            label: 'Activity',
            children: activity.length ? (
              <Timeline
                items={activity.map((item) => ({
                  children: (
                    <div>
                      <strong>{item.actorName}</strong> · {item.action}
                      <div>{dayjs(item.at).format('DD MMM YYYY HH:mm')}</div>
                      {item.comment ? <Typography.Paragraph>{item.comment}</Typography.Paragraph> : null}
                    </div>
                  ),
                }))}
              />
            ) : <Empty description="No activity recorded yet. Workflow actions append to this timeline." />,
          },
          {
            key: 'attachments',
            label: 'Attachments',
            children: attachments.length ? (
              <Space orientation="vertical">
                {attachments.map((file) => (
                  <Card key={file.id} size="small">{file.name} · scan {file.scanStatus}</Card>
                ))}
              </Space>
            ) : (
              <Empty description="No attachments on this record.">
                {canEdit ? <Upload beforeUpload={() => false}><Button>Add evidence</Button></Upload> : null}
              </Empty>
            ),
          },
          {
            key: 'related',
            label: 'Related records',
            children: related.length ? (
              <Space orientation="vertical">
                {related.map((item) => (
                  <Link key={`${item.collection}-${item.id}`} to={`/m/${item.collection}/${item.id}`}>{item.label}</Link>
                ))}
              </Space>
            ) : <Empty description="No linked records." />,
          },
          {
            key: 'workflow',
            label: 'Workflow history',
            children: history.length ? (
              <Timeline
                items={history.map((item) => ({
                  children: `${item.actorName} · ${item.action}: ${item.from} → ${item.to}${item.comment ? ` · ${item.comment}` : ''}`,
                }))}
              />
            ) : <Empty description="No state changes yet." />,
          },
          ...(showTechnical ? [{
            key: 'tech',
            label: 'Technical metadata',
            children: (
              <Descriptions bordered size="small" column={1}>
                <Descriptions.Item label="Internal id">{record.id}</Descriptions.Item>
                <Descriptions.Item label="Version">{record.version}</Descriptions.Item>
                <Descriptions.Item label="Created by">{displayRecordValue(db, record, 'createdBy', record.createdBy)}</Descriptions.Item>
                <Descriptions.Item label="Company">{displayRecordValue(db, record, 'companyId', record.companyId)}</Descriptions.Item>
                <Descriptions.Item label="Request trace">{String(record.requestId ?? '—')}</Descriptions.Item>
                <Descriptions.Item label="Updated">{dayjs(record.updatedAt).format('DD MMM YYYY HH:mm')}</Descriptions.Item>
              </Descriptions>
            ),
          }] : []),
        ]}
      />
      <Modal
        open={Boolean(actionKey)}
        title={actions.find((item) => item.key === actionKey)?.label}
        onCancel={() => setActionKey(null)}
        onOk={async () => {
          if (!actionKey || !record) return
          const action = actions.find((item) => item.key === actionKey)
          if (action?.danger) {
            const confirmed = await new Promise<boolean>((resolve) => {
              modal.confirm({
                title: `${action.label}?`,
                content: 'Confirm this irreversible action before it is saved.',
                okText: action.label,
                okButtonProps: { danger: true },
                onOk: () => resolve(true),
                onCancel: () => resolve(false),
              })
            })
            if (!confirmed) return
          }
          const outcome = await transitionRecord(actor, collection, record.id, actionKey, {
            comment,
            checklist,
            expectedVersion: record.version,
          })
          if (!outcome.ok) {
            if (outcome.error.status === 409) setConflict(outcome.error.message)
            setActionError(outcome.error.message)
            return
          }
          setActionKey(null)
        }}
      >
        {actionError ? <Alert type="error" showIcon title={actionError} style={{ marginBottom: 12 }} /> : null}
        <Form layout="vertical">
          <Form.Item label="Comment" required={actions.find((item) => item.key === actionKey)?.commentRequired}>
            <Input.TextArea rows={3} value={comment} onChange={(event) => setComment(event.target.value)} />
          </Form.Item>
          {actions.find((item) => item.key === actionKey)?.checklistRequired && Array.isArray(record.checklist) && record.checklist.length ? (
            <Form.Item label="Checklist" required>
              <Space orientation="vertical">
                {(record.checklist as Array<{ id: string; label: string; required: boolean }>).map((item) => (
                  <label key={item.id}>
                    <input
                      type="checkbox"
                      checked={Boolean(checklist[item.id])}
                      onChange={(event) => setChecklist((current) => ({ ...current, [item.id]: event.target.checked }))}
                    />{' '}
                    {item.label}{item.required ? ' *' : ''}
                  </label>
                ))}
              </Space>
            </Form.Item>
          ) : null}
          {collection === 'tasks' && actionKey === 'complete' ? (
            <Typography.Paragraph type="secondary">Add comments if the next person needs context. Evidence already saved on the task stays attached.</Typography.Paragraph>
          ) : null}
        </Form>
      </Modal>
    </div>
  )
}

function formatJson(value: unknown): string {
  if (value == null || value === '') return '—'
  if (typeof value === 'string') {
    try {
      return JSON.stringify(JSON.parse(value), null, 2)
    } catch {
      return value
    }
  }
  return JSON.stringify(value, null, 2)
}

function labelize(key: string): string {
  const cleaned = key.replace(/Ids$/, 's').replace(/Id$/, '')
  return cleaned.replace(/([A-Z])/g, ' $1').replace(/^./, (char) => char.toUpperCase()).trim()
}

function relatedLinks(db: DemoDb, record: DemoRecord): Array<{ collection: string; id: string; label: string }> {
  const links: Array<{ collection: string; id: string; label: string }> = []
  const pairs: Array<[string, CollectionName]> = [
    ['employeeId', 'employees'],
    ['assigneeEmployeeId', 'employees'],
    ['requesterEmployeeId', 'employees'],
    ['assetId', 'assets'],
    ['roomId', 'rooms'],
    ['requestId', 'serviceRequests'],
    ['workOrderId', 'workOrders'],
    ['siteId', 'sites'],
    ['planId', 'plans'],
    ['integrationId', 'integrations'],
  ]
  pairs.forEach(([field, collection]) => {
    const id = record[field]
    if (!id || field === 'requestId' && collection === 'serviceRequests' && !String(record.ref).startsWith('WO') && !String(record.ref).startsWith('AUD')) return
    const target = db.collections[collection]?.find((item) => item.id === id)
    if (target) links.push({ collection, id: String(id), label: `${target.ref} · ${target.title}` })
  })
  return links
}
