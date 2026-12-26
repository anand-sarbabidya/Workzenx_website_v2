import { Alert, App, Button, Card, Descriptions, Input, Segmented, Select, Skeleton, Space, Table, Typography, Upload } from 'antd'
import { InboxOutlined } from '@ant-design/icons'
import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { actorHas } from '../auth/actors'
import { StatusTag } from '../components/StatusTag'
import { useActor } from '../context/actorContext'
import { useNowIso } from '../hooks/useNow'
import { useQueryFilter } from '../hooks/useQueryFilter'
import { useApiResult } from '../hooks/useApi'
import { approvalQueue, decideQueueItem, decisionHistory, getRecord } from '../services/api'
import type { CollectionName, DemoRecord } from '../types/domain'
import type { ApiResult } from '../types/domain'
import { RecordList } from '../components/RecordList'
import { message } from '../ui/message'

export function ApprovalQueuePage() {
  const { actor, revision } = useActor()
  const [module, setModule] = useState<string>('ALL')
  const [search, setSearch] = useState('')
  const overdue = useQueryFilter('overdue')
  const now = useNowIso()
  const queue = useApiResult(() => approvalQueue(actor), [actor.id, revision])
  if (!actorHas(actor, 'approval.view') && !actorHas(actor, '*.approve')) {
    return <Alert type="warning" showIcon title="Access denied" description="You cannot open the approval queue." />
  }
  if (queue.loading) return <Skeleton active />
  if (queue.status === 403) return <Alert type="warning" showIcon title="Access denied" description={queue.error} />
  const all = queue.data ?? []
  const rows = all.filter((item) => (module === 'ALL' || item.module === module) && `${item.ref} ${item.title} ${item.module}`.toLowerCase().includes(search.toLowerCase()) && (!overdue.includes('1') || item.submittedAt.slice(0, 10) < now.slice(0, 10)))
  const modules = ['ALL', ...new Set(all.map((item) => item.module))]
  return (
    <Card title="My approvals" extra={<Link to="/approvals/history">Decision history</Link>}>
      <Space wrap style={{ marginBottom: 16 }}>
        <Input.Search placeholder="Search reference, title, or module" allowClear onSearch={setSearch} onChange={(event) => setSearch(event.target.value)} style={{ width: 280 }} />
        <Select value={module} onChange={setModule} style={{ width: 200 }} options={modules.map((item) => ({ label: item === 'ALL' ? 'All modules' : item, value: item }))} />
      </Space>
      <Table
        rowKey="id"
        dataSource={rows}
        pagination={false}
        scroll={{ x: true }}
        locale={{ emptyText: 'No requests are waiting for your decision.' }}
        columns={[
          { title: 'Ref', dataIndex: 'ref' },
          { title: 'Request', dataIndex: 'title' },
          { title: 'Module', dataIndex: 'module' },
          { title: 'Submitted', dataIndex: 'submittedAt', render: (value: string) => value.replace('T', ' ').slice(0, 16) },
          { title: 'Status', dataIndex: 'status', render: (value: string) => <StatusTag value={value} /> },
          { title: '', render: (_, row) => <Link to={`/approvals/${encodeURIComponent(row.id)}`}>Review</Link> },
        ]}
      />
    </Card>
  )
}

export function ApprovalDecisionPage() {
  const { id = '' } = useParams()
  const queueId = decodeURIComponent(id)
  const { actor, revision } = useActor()
  const { modal } = App.useApp()
  const navigate = useNavigate()
  const [decision, setDecision] = useState<'APPROVE' | 'REJECT'>('APPROVE')
  const [comment, setComment] = useState('')
  const [files, setFiles] = useState<Array<{ uid: string; name: string; size?: number }>>([])
  const [error, setError] = useState<string | null>(null)
  const queue = useApiResult(() => approvalQueue(actor), [actor.id, revision])
  const item = queue.data?.find((row) => row.id === queueId)
  const [source, setSource] = useState<ApiResult<DemoRecord> | null>(null)

  useEffect(() => {
    if (!item) return
    let cancelled = false
    const collection = item.sourceCollection !== 'approvals' ? item.sourceCollection : 'approvals'
    getRecord(actor, collection, item.sourceId).then((result) => {
      if (!cancelled) setSource(result)
    })
    return () => { cancelled = true }
  }, [actor, item])

  if (!actorHas(actor, '*.approve')) return <Alert type="warning" showIcon title="Access denied" description="You cannot decide approvals." />
  if (queue.loading) return <Skeleton active />
  if (!item) {
    return <Alert type="info" showIcon title="This request is not waiting for a decision." description={<Link to="/approvals/history">Open decision history</Link>} />
  }

  const commentRequired = decision === 'REJECT' || item.commentRequired

  return (
    <Space orientation="vertical" style={{ width: '100%' }} size="large">
      <Card title="Approval decision">
        <Descriptions bordered size="small" column={1}>
          <Descriptions.Item label="Request">{item.ref} · {item.title}</Descriptions.Item>
          <Descriptions.Item label="Module">{item.module}</Descriptions.Item>
          <Descriptions.Item label="Status"><StatusTag value={item.status} /></Descriptions.Item>
          <Descriptions.Item label="Source record"><Link to={item.previewPath}>Open source preview</Link></Descriptions.Item>
        </Descriptions>
        {item && source?.ok ? (
          <Typography.Paragraph style={{ marginTop: 16 }}>
            {source.data.ref} is currently {source.data.status}. {String(source.data.description ?? source.data.reason ?? source.data.title)}
          </Typography.Paragraph>
        ) : source && !source.ok ? <Alert style={{ marginTop: 16 }} type="warning" title={source.error.message} /> : null}
      </Card>
      <Card title="Decision">
        {error ? <Alert style={{ marginBottom: 16 }} type="error" title={error} /> : null}
        <Space orientation="vertical" style={{ width: '100%' }} size="middle">
          <div>
            <Typography.Text>Decision</Typography.Text>
            <div><Segmented value={decision} onChange={(value) => setDecision(value as 'APPROVE' | 'REJECT')} options={[{ label: 'Approve', value: 'APPROVE' }, { label: 'Reject', value: 'REJECT' }]} /></div>
          </div>
          <div>
            <Typography.Text>Comment{commentRequired ? ' (required)' : ''}</Typography.Text>
            <Input.TextArea rows={4} value={comment} onChange={(event) => setComment(event.target.value)} placeholder="Explain the decision." />
          </div>
          <Upload.Dragger
            multiple
            beforeUpload={() => false}
            fileList={files as never[]}
            onChange={(info) => setFiles(info.fileList.map((file) => ({ uid: file.uid, name: file.name, size: file.size })))}
          >
            <p className="ant-upload-drag-icon"><InboxOutlined /></p>
            <p className="ant-upload-text">Drop optional decision evidence</p>
          </Upload.Dragger>
          <Space>
            <Button type="primary" danger={decision === 'REJECT'} onClick={async () => {
              if (commentRequired && !comment.trim()) {
                setError('A comment is required for this decision.')
                return
              }
              if (decision === 'REJECT') {
                const confirmed = await new Promise<boolean>((resolve) => {
                  modal.confirm({
                    title: 'Reject this request?',
                    content: 'The source record will be marked rejected and the decision will appear in Decision history.',
                    okText: 'Reject request',
                    okButtonProps: { danger: true },
                    onOk: () => resolve(true),
                    onCancel: () => resolve(false),
                  })
                })
                if (!confirmed) return
              }
              const result = await decideQueueItem(actor, item.id, { decision, comment, attachments: files })
              if (!result.ok) {
                setError(result.error.fields?.comment ?? result.error.message)
                return
              }
              message.success(`${result.data.ref} ${result.data.status.toLowerCase()}`)
              navigate('/approvals/history')
            }}>Submit decision</Button>
            <Button onClick={() => navigate('/approvals')}>Back to queue</Button>
          </Space>
        </Space>
      </Card>
    </Space>
  )
}

export function DecisionHistoryPage() {
  const { actor, revision } = useActor()
  const [status, setStatus] = useState('ALL')
  const [module, setModule] = useState('ALL')
  const [search, setSearch] = useState('')
  const history = useApiResult(() => decisionHistory(actor), [actor.id, revision])
  if (!actorHas(actor, 'approval.view')) return <Alert type="warning" title="Access denied" />
  if (history.loading) return <Skeleton active />
  const rows = history.data ?? []
  const modules = ['ALL', ...new Set(rows.map((item) => String(item.module ?? 'Approval')))]
  const visible = rows.filter((item) => (status === 'ALL' || item.status === status) && (module === 'ALL' || item.module === module) && `${item.ref} ${item.title} ${item.decisionComment ?? ''}`.toLowerCase().includes(search.toLowerCase()))
  return (
    <Card title="Decision history">
      <Space wrap style={{ marginBottom: 16 }}>
        <Input.Search placeholder="Search decisions" allowClear onChange={(event) => setSearch(event.target.value)} style={{ width: 260 }} />
        <Select value={status} onChange={setStatus} style={{ width: 160 }} options={[{ label: 'All statuses', value: 'ALL' }, { label: 'Approved', value: 'APPROVED' }, { label: 'Rejected', value: 'REJECTED' }]} />
        <Select value={module} onChange={setModule} style={{ width: 180 }} options={modules.map((item) => ({ label: item === 'ALL' ? 'All modules' : item, value: item }))} />
      </Space>
      <RecordList
        dataSource={visible}
        emptyText={'No decisions match these filters.'}
        renderItem={(item) => {
          const collection = item.sourceCollection ? String(item.sourceCollection) as CollectionName : null
          const path = collection && item.sourceId ? (collection === 'attendanceCorrections' ? `/corrections/${item.sourceId}` : `/m/${collection}/${item.sourceId}`) : `/m/approvals/${item.id}`
          return (
            <RecordList.Item actions={[<Link key="open" to={path}>Open record</Link>]}>
              <RecordList.Item.Meta
                title={<Space><span>{item.ref} · {item.title}</span><StatusTag value={item.status} /></Space>}
                description={`${String(item.decisionActor ?? item.actorName ?? 'Approver')} · ${String(item.decidedAt ?? item.updatedAt).replace('T', ' ').slice(0, 16)} · ${String(item.decisionComment || 'No comment')}`}
              />
            </RecordList.Item>
          )
        }}
      />
    </Card>
  )
}
