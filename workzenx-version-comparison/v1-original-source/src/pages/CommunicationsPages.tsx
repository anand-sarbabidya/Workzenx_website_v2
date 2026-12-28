import { Alert, Button, Card, Checkbox, Empty, Form, Input, Select, Space, Table, Tag, Typography } from 'antd'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { actorHas } from '../auth/actors'
import { StatusTag } from '../components/StatusTag'
import { useActor } from '../context/actorContext'
import { useQueryFilter } from '../hooks/useQueryFilter'
import { useLiveQuery } from '../hooks/useLiveQuery'
import {
  listAll,
  markNotificationRead,
  markNotificationUnread,
  publishAnnouncement,
  readDb,
  renderTemplate,
  saveAnnouncement,
  savePreferences,
  labelsFor,
  saveTemplate,
  visibleAnnouncements,
} from '../services/api'
import type { DemoDb, DemoRecord } from '../types/domain'
import { message } from '../ui/message'

function audienceLabel(row: DemoRecord, db: DemoDb | null): string {
  if (row.audience === 'ALL') return 'Everyone'
  if (!db) return 'Audience'
  if (row.audience === 'SITE') return labelsFor(db, 'sites', row.targetSiteId)
  if (row.audience === 'DEPARTMENT') return labelsFor(db, 'departments', row.targetDepartmentId)
  if (row.audience === 'ROLE') return labelsFor(db, 'roles', row.targetRoleId)
  return 'Audience'
}

function Forbidden({ text }: { text: string }) {
  return <Alert type="warning" showIcon title="Access denied" description={text} action={<Link to="/">Back to dashboard</Link>} />
}

export function InboxPage() {
  const { actor, revision } = useActor()
  const navigate = useNavigate()
  const statuses = useQueryFilter('status')
  const query = useLiveQuery(() => listAll(actor, 'notifications'), [actor.id, revision])
  if (!actorHas(actor, 'inbox.view')) return <Forbidden text="Inbox is not available for this actor." />
  if (query.loading) return <Card loading />
  if (query.data && !query.data.ok) return <Forbidden text={query.data.error.message} />
  const rows = (query.data?.ok ? query.data.data : []).filter((row) => statuses.length === 0 || statuses.includes(row.status))
  return (
    <div>
      <Typography.Title level={3}>Inbox</Typography.Title>
      <Typography.Paragraph type="secondary">Operational events for your role. Open a row to go to the source record.</Typography.Paragraph>
      {rows.length === 0 ? <Empty description="No notifications in your inbox." /> : (
        <Space orientation="vertical" style={{ width: '100%' }}>
          {rows.map((row) => (
            <Card key={row.id} size="small" title={<Space>{row.title} <StatusTag value={row.status} /></Space>}>
              <Typography.Paragraph>{String(row.body ?? '')}</Typography.Paragraph>
              <Space wrap>
                <Button type="link" onClick={() => navigate(String(row.path || '/'))}>Open source</Button>
                {row.status === 'UNREAD' ? (
                  <Button size="small" onClick={async () => {
                    const result = await markNotificationRead(actor, row.id)
                    if (!result.ok) message.error(result.error.message)
                  }}>Mark read</Button>
                ) : (
                  <Button size="small" onClick={async () => {
                    const result = await markNotificationUnread(actor, row.id)
                    if (!result.ok) message.error(result.error.message)
                  }}>Mark unread</Button>
                )}
              </Space>
            </Card>
          ))}
        </Space>
      )}
    </div>
  )
}

export function AnnouncementsPage() {
  const { actor, revision } = useActor()
  const canManage = actorHas(actor, 'communications.announcement.manage')
  const query = useLiveQuery(() => visibleAnnouncements(actor), [actor.id, revision])
  const refs = useLiveQuery(() => readDb(), [revision])
  const [form] = Form.useForm()
  const audience = Form.useWatch('audience', form)
  if (!actorHas(actor, 'inbox.view') && !canManage) return <Forbidden text="Announcements are not available for this actor." />
  if (query.loading || refs.loading) return <Card loading />
  if (query.data && !query.data.ok) return <Forbidden text={query.data.error.message} />
  const rows = query.data?.ok ? query.data.data : []
  const db = refs.data?.ok ? refs.data.data : null
  return (
    <Space orientation="vertical" size="large" style={{ width: '100%' }}>
      <Typography.Title level={3}>Announcements</Typography.Title>
      {canManage ? (
        <Card title="Create announcement">
          <Form
            form={form}
            layout="vertical"
            initialValues={{ audience: 'ALL' }}
            onFinish={async (values) => {
              const result = await saveAnnouncement(actor, values)
              if (!result.ok) {
                message.error(result.error.message)
                return
              }
              message.success(`${result.data.ref} saved as draft`)
              form.resetFields()
            }}
          >
            <Form.Item name="title" label="Title" rules={[{ required: true, message: 'Enter a title.' }]}><Input /></Form.Item>
            <Form.Item name="body" label="Message" rules={[{ required: true, message: 'Enter the announcement.' }]}><Input.TextArea rows={3} /></Form.Item>
            <Form.Item name="audience" label="Audience" rules={[{ required: true }]}>
              <Select options={[{ label: 'Everyone', value: 'ALL' }, { label: 'One site', value: 'SITE' }, { label: 'One department', value: 'DEPARTMENT' }, { label: 'One role', value: 'ROLE' }]} />
            </Form.Item>
            {audience === 'SITE' ? <Form.Item name="targetSiteId" label="Site" rules={[{ required: true }]}><Select options={(db?.collections.sites ?? []).map((row) => ({ value: row.id, label: `${row.ref} · ${row.title}` }))} /></Form.Item> : null}
            {audience === 'DEPARTMENT' ? <Form.Item name="targetDepartmentId" label="Department" rules={[{ required: true }]}><Select options={(db?.collections.departments ?? []).map((row) => ({ value: row.id, label: `${row.ref} · ${row.title}` }))} /></Form.Item> : null}
            {audience === 'ROLE' ? <Form.Item name="targetRoleId" label="Role" rules={[{ required: true }]}><Select options={(db?.collections.roles ?? []).map((row) => ({ value: row.id, label: `${row.ref} · ${row.title}` }))} /></Form.Item> : null}
            <Button type="primary" htmlType="submit">Save draft</Button>
          </Form>
        </Card>
      ) : null}
      {rows.length === 0 ? <Empty description="No announcements match your audience." /> : rows.map((row) => (
        <Card key={row.id} title={<Space>{row.title} <StatusTag value={row.status} /></Space>} extra={canManage && row.status !== 'PUBLISHED' ? (
          <Button type="primary" onClick={async () => {
            const result = await publishAnnouncement(actor, row.id)
            if (!result.ok) message.error(result.error.message)
            else message.success(`${row.ref} published`)
          }}>Publish</Button>
        ) : null}>
          <Typography.Paragraph>{String(row.body ?? '')}</Typography.Paragraph>
          <Tag>{audienceLabel(row, db)}</Tag>
        </Card>
      ))}
    </Space>
  )
}

export function TemplatesPage() {
  const { actor, revision } = useActor()
  const query = useLiveQuery(() => listAll(actor, 'notificationTemplates'), [actor.id, revision])
  const [preview, setPreview] = useState('')
  const [editing, setEditing] = useState<string | undefined>()
  const [form] = Form.useForm()
  if (!actorHas(actor, 'communications.template.manage')) return <Forbidden text="Templates are managed by the Company Admin." />
  if (query.loading) return <Card loading />
  if (query.data && !query.data.ok) return <Forbidden text={query.data.error.message} />
  const rows = query.data?.ok ? query.data.data : []
  return (
    <Space orientation="vertical" size="large" style={{ width: '100%' }}>
      <Typography.Title level={3}>Notification templates</Typography.Title>
      <Card title={editing ? 'Edit template' : 'Save template'}>
        <Form
          form={form}
          layout="vertical"
          initialValues={{ channel: 'IN_APP', subject: '', body: 'Hello {{employee_name}}, room {{room_no}} is due {{sla_due}}.' }}
          onFinish={async (values) => {
            const result = await saveTemplate(actor, { ...values, id: editing })
            if (!result.ok) message.error(result.error.message)
            else {
              message.success(`${result.data.ref} saved`)
              setEditing(undefined)
              form.resetFields()
            }
          }}
        >
          <Form.Item name="title" label="Template name" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="channel" label="Channel"><Select options={[{ label: 'In-app', value: 'IN_APP' }, { label: 'Email', value: 'EMAIL' }, { label: 'Push', value: 'PUSH' }]} /></Form.Item>
          <Form.Item name="subject" label="Subject"><Input /></Form.Item>
          <Form.Item name="body" label="Body" extra="Placeholders: {{employee_name}}, {{room_no}}, {{sla_due}}, {{task_ref}}, {{work_order_ref}}, {{result}}" rules={[{ required: true }]}><Input.TextArea rows={3} /></Form.Item>
          <Space>
            <Button type="primary" htmlType="submit">Save template</Button>
            <Button onClick={() => setPreview(renderTemplate(String(form.getFieldValue('body') || ''), { employee_name: 'Rafiul Islam', room_no: '812', sla_due: '16:00', task_ref: 'TSK-2401', work_order_ref: 'WO-5522', result: 'ready' }))}>Preview with sample values</Button>
          </Space>
        </Form>
        {preview ? <Alert style={{ marginTop: 12 }} type="info" title={preview} /> : null}
      </Card>
      <Table
        rowKey="id"
        dataSource={rows}
        pagination={false}
        scroll={{ x: true }}
        locale={{ emptyText: 'No templates yet.' }}
        columns={[
          { title: 'Ref', dataIndex: 'ref' },
          { title: 'Template', dataIndex: 'title' },
          { title: 'Channel', dataIndex: 'channel' },
          { title: 'Body', dataIndex: 'body' },
          { title: 'Status', dataIndex: 'status', render: (value: string) => <StatusTag value={value} /> },
          { title: 'Edit', render: (_, row) => (
            <Button size="small" onClick={() => {
              setEditing(row.id)
              form.setFieldsValue({ title: row.title, channel: row.channel, subject: row.subject, body: row.body })
            }}>Edit</Button>
          ) },
        ]}
      />
    </Space>
  )
}

export function DeliveryLogsPage() {
  const { actor, revision } = useActor()
  const [channel, setChannel] = useState('ALL')
  const [search, setSearch] = useState('')
  const query = useLiveQuery(() => listAll(actor, 'deliveryLogs'), [actor.id, revision])
  if (!actorHas(actor, 'communications.delivery.view')) return <Forbidden text="Delivery logs are available to the Company Admin." />
  if (query.loading) return <Card loading />
  if (query.data && !query.data.ok) return <Forbidden text={query.data.error.message} />
  const needle = search.trim().toLowerCase()
  const rows = (query.data?.ok ? query.data.data : []).filter((row) => (channel === 'ALL' || row.channel === channel) && (!needle || `${row.ref} ${row.title} ${row.recipientName} ${row.templateRef}`.toLowerCase().includes(needle)))
  return (
    <div>
      <Typography.Title level={3}>Delivery logs</Typography.Title>
      <Space wrap style={{ marginBottom: 16 }}>
        <Input.Search allowClear placeholder="Search recipient, notification, or template" value={search} onChange={(event) => setSearch(event.target.value)} style={{ width: 320 }} />
        <Select value={channel} onChange={setChannel} style={{ width: 200 }} options={[{ label: 'All channels', value: 'ALL' }, { label: 'In-app', value: 'IN_APP' }, { label: 'Email', value: 'EMAIL' }, { label: 'Push', value: 'PUSH' }]} />
      </Space>
      <Table
        rowKey="id"
        dataSource={rows}
        scroll={{ x: true }}
        locale={{ emptyText: 'No deliveries match this filter.' }}
        columns={[
          { title: 'Ref', dataIndex: 'ref' },
          { title: 'Notification', dataIndex: 'title' },
          { title: 'Recipient', dataIndex: 'recipientName' },
          { title: 'Channel', dataIndex: 'channel' },
          { title: 'Template', dataIndex: 'templateRef', render: (value: string) => value || 'Direct' },
          { title: 'Status', dataIndex: 'status', render: (value: string) => <StatusTag value={value} /> },
        ]}
      />
    </div>
  )
}

export function PreferencesPage() {
  const { actor, revision } = useActor()
  const query = useLiveQuery(() => listAll(actor, 'notificationPreferences'), [actor.id, revision])
  const mine = query.data?.ok ? query.data.data.find((row) => row.userId === actor.userId) : undefined
  const loaded = { inApp: mine?.inApp !== false, email: mine?.email === true, push: mine?.push === true }
  const [draft, setDraft] = useState<{ inApp: boolean; email: boolean; push: boolean } | null>(null)
  const [draftUser, setDraftUser] = useState(actor.userId)
  if (draftUser !== actor.userId) {
    setDraftUser(actor.userId)
    setDraft(null)
  }
  const values = draft ?? loaded
  if (!actorHas(actor, 'inbox.view') && !actorHas(actor, 'communications.preferences.manage')) return <Forbidden text="Notification preferences are not available for this actor." />
  if (query.loading) return <Card loading />
  if (query.data && !query.data.ok) return <Forbidden text={query.data.error.message} />
  return (
    <Card title="Notification preferences">
      <Typography.Paragraph type="secondary">Choose how WorkzenX reaches you. At least one channel stays on.</Typography.Paragraph>
      <Space orientation="vertical">
        <Checkbox checked={values.inApp} onChange={(event) => setDraft({ ...values, inApp: event.target.checked })}>In-app</Checkbox>
        <Checkbox checked={values.email} onChange={(event) => setDraft({ ...values, email: event.target.checked })}>Email</Checkbox>
        <Checkbox checked={values.push} onChange={(event) => setDraft({ ...values, push: event.target.checked })}>Push</Checkbox>
        <Button type="primary" onClick={async () => {
          const result = await savePreferences(actor, values)
          if (!result.ok) message.error(result.error.message)
          else message.success('Preferences saved')
        }}>Save preferences</Button>
      </Space>
    </Card>
  )
}
