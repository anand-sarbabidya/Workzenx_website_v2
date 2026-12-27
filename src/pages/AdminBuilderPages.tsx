import { Alert, Button, Card, Empty, Form, Input, InputNumber, Select, Space, Switch, Table, Typography } from 'antd'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { actorHas } from '../auth/actors'
import { StatusTag } from '../components/StatusTag'
import { useActor } from '../context/actorContext'
import { useLiveQuery } from '../hooks/useLiveQuery'
import { listAll, readDb, saveApprovalRule, saveChecklistTemplate, transitionRecord } from '../services/api'
import { message } from '../ui/message'

export function ApprovalRulesBuilderPage() {
  const { actor, revision } = useActor()
  const query = useLiveQuery(() => listAll(actor, 'approvalRules'), [actor.id, revision])
  const refs = useLiveQuery(() => readDb(), [revision])
  const [moduleAction, setModuleAction] = useState('LEAVE')
  if (!actorHas(actor, 'approval.rule.manage')) return <Alert type="warning" showIcon title="Access denied" description="Approval rules are managed by the Company Admin." action={<Link to="/">Back to dashboard</Link>} />
  if (query.loading || refs.loading) return <Card loading />
  if (query.data && !query.data.ok) return <Alert type="warning" title="Access denied" description={query.data.error.message} />
  const rows = query.data?.ok ? query.data.data : []
  const db = refs.data?.ok ? refs.data.data : null
  return (
    <Space orientation="vertical" size="large" style={{ width: '100%' }}>
      <Typography.Title level={3}>Approval rules</Typography.Title>
      <Typography.Paragraph type="secondary">Map a module action to the role that must decide it. Leave rules apply only when the request is longer than the day threshold.</Typography.Paragraph>
      <Card title="Add rule">
        <Form
          layout="vertical"
          initialValues={{ moduleAction: 'LEAVE', thresholdDays: 3 }}
          onValuesChange={(changed) => { if (changed.moduleAction) setModuleAction(String(changed.moduleAction)) }}
          onFinish={async (values) => {
            const result = await saveApprovalRule(actor, { ...values, thresholdDays: Number(values.thresholdDays ?? 0) })
            if (!result.ok) message.error(result.error.message)
            else message.success(`${result.data.ref} saved`)
          }}
        >
          <Form.Item name="title" label="Rule name" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="moduleAction" label="Module action" rules={[{ required: true }]}>
            <Select options={[
              { label: 'Attendance correction', value: 'ATTENDANCE_CORRECTION' },
              { label: 'Leave', value: 'LEAVE' },
              { label: 'Task verification', value: 'TASK_VERIFICATION' },
            ]} />
          </Form.Item>
          <Form.Item name="approverRoleId" label="Approver role" rules={[{ required: true }]}>
            <Select options={(db?.collections.roles ?? []).map((row) => ({ value: row.id, label: `${row.ref} · ${row.title}` }))} />
          </Form.Item>
          {moduleAction === 'LEAVE' ? <Form.Item name="thresholdDays" label="Longer than (days)" rules={[{ required: true }]}><InputNumber min={1} style={{ width: '100%' }} /></Form.Item> : null}
          <Form.Item name="siteId" label="Site"><Select allowClear options={(db?.collections.sites ?? []).map((row) => ({ value: row.id, label: `${row.ref} · ${row.title}` }))} /></Form.Item>
          <Button type="primary" htmlType="submit">Save rule</Button>
        </Form>
      </Card>
      {rows.length === 0 ? <Empty description="No approval rules yet." /> : (
        <Table
          rowKey="id"
          dataSource={rows}
          scroll={{ x: true }}
          columns={[
            { title: 'Ref', dataIndex: 'ref' },
            { title: 'Rule', dataIndex: 'title' },
            { title: 'Action', dataIndex: 'moduleAction', render: (value: string) => value === 'LEAVE' ? 'Leave' : value === 'TASK_VERIFICATION' ? 'Task verification' : value === 'ATTENDANCE_CORRECTION' ? 'Attendance correction' : String(value ?? '') },
            { title: 'Approver', dataIndex: 'approverRoleId', render: (value: string) => {
              const role = db?.collections.roles.find((row) => row.id === value)
              return role ? `${role.ref} · ${role.title}` : 'Role removed'
            } },
            { title: 'Threshold', dataIndex: 'thresholdDays', render: (value: number, row) => row.moduleAction === 'LEAVE' ? `${value} days` : 'On submit' },
            { title: 'Status', dataIndex: 'status', render: (value: string) => <StatusTag value={value} /> },
            { title: 'Workflow', render: (_, row) => row.status === 'ACTIVE' ? (
              <Button onClick={async () => {
                const result = await transitionRecord(actor, 'approvalRules', row.id, 'disable', { expectedVersion: row.version, comment: 'Disabled from the approval rules builder.' })
                if (!result.ok) message.error(result.error.message)
              }}>Disable</Button>
            ) : (
              <Button type="primary" onClick={async () => {
                const result = await transitionRecord(actor, 'approvalRules', row.id, 'enable', { expectedVersion: row.version })
                if (!result.ok) message.error(result.error.message)
              }}>Enable</Button>
            ) },
          ]}
        />
      )}
    </Space>
  )
}

export function ChecklistTemplateBuilderPage() {
  const { actor, revision } = useActor()
  const query = useLiveQuery(() => listAll(actor, 'checklistTemplates'), [actor.id, revision])
  const [items, setItems] = useState([{ id: 'i1', label: '', required: true, order: 1, photoRequired: false }])
  const [editing, setEditing] = useState<string | undefined>()
  const [form] = Form.useForm()
  if (!actorHas(actor, 'checklist.template.manage') && !actorHas(actor, 'housekeeping.configure')) return <Alert type="warning" showIcon title="Access denied" description="Checklist templates are managed by the Company Admin." />
  if (query.loading) return <Card loading />
  if (query.data && !query.data.ok) return <Alert type="warning" title="Access denied" description={query.data.error.message} />
  const rows = query.data?.ok ? query.data.data : []
  return (
    <Space orientation="vertical" size="large" style={{ width: '100%' }}>
      <Typography.Title level={3}>Checklist templates</Typography.Title>
      <Typography.Paragraph type="secondary">Reusable checklists for tasks, housekeeping cleaning, housekeeping inspection, and facility work orders.</Typography.Paragraph>
      <Card title={editing ? 'Edit checklist' : 'Save checklist'}>
        <Form
          form={form}
          layout="vertical"
          initialValues={{ appliesTo: 'TASK' }}
          onFinish={async (values) => {
            const result = await saveChecklistTemplate(actor, { id: editing, title: values.title, appliesTo: values.appliesTo, items })
            if (!result.ok) message.error(result.error.message)
            else {
              message.success(`${result.data.ref} saved`)
              setEditing(undefined)
              form.resetFields()
              setItems([{ id: 'i1', label: '', required: true, order: 1, photoRequired: false }])
            }
          }}
        >
          <Form.Item name="title" label="Checklist name" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="appliesTo" label="Used by" rules={[{ required: true }]}>
            <Select options={[
              { label: 'Tasks', value: 'TASK' },
              { label: 'Housekeeping cleaning', value: 'HOUSEKEEPING_CLEANING' },
              { label: 'Housekeeping inspection', value: 'HOUSEKEEPING_INSPECTION' },
              { label: 'Facility work orders', value: 'WORK_ORDER' },
            ]} />
          </Form.Item>
          {items.map((item, index) => (
            <Space key={item.id} align="start" style={{ display: 'flex', marginBottom: 8 }} wrap>
              <Input placeholder="Item label" value={item.label} onChange={(event) => setItems((current) => current.map((row, rowIndex) => rowIndex === index ? { ...row, label: event.target.value } : row))} />
              <Switch checked={item.required} onChange={(checked) => setItems((current) => current.map((row, rowIndex) => rowIndex === index ? { ...row, required: checked } : row))} />
              <Typography.Text>Required</Typography.Text>
              <InputNumber aria-label={`Checklist order ${index + 1}`} value={item.order} onChange={(value) => setItems((current) => current.map((row, rowIndex) => rowIndex === index ? { ...row, order: Number(value ?? index + 1) } : row))} />
              <Switch aria-label={`Photo required ${index + 1}`} checked={item.photoRequired} onChange={(checked) => setItems((current) => current.map((row, rowIndex) => rowIndex === index ? { ...row, photoRequired: checked } : row))} />
              <Button onClick={() => setItems((current) => {
                const next = [...current]
                if (index === 0) return current
                const swap = next[index - 1]
                next[index - 1] = next[index]
                next[index] = swap
                return next.map((row, order) => ({ ...row, order: order + 1 }))
              })}>Move up</Button>
              <Button onClick={() => setItems((current) => current.filter((_, rowIndex) => rowIndex !== index).map((row, order) => ({ ...row, order: order + 1 })))}>Remove</Button>
            </Space>
          ))}
          <Space>
            <Button onClick={() => setItems((current) => [...current, { id: `i${current.length + 1}`, label: '', required: true, order: current.length + 1, photoRequired: false }])}>Add item</Button>
            <Button type="primary" htmlType="submit">Save checklist</Button>
          </Space>
        </Form>
      </Card>
      {rows.length === 0 ? <Empty description="No checklist templates yet." /> : rows.map((row) => (
        <Card key={row.id} title={`${row.ref} · ${row.title}`} extra={<Space><StatusTag value={row.status} /><Button size="small" onClick={() => {
          setEditing(row.id)
          form.setFieldsValue({ title: row.title, appliesTo: row.appliesTo })
          setItems(Array.isArray(row.items) ? (row.items as Array<{ id: string; label: string; required: boolean; order?: number; photoRequired?: boolean }>).map((item, index) => ({ id: item.id, label: item.label, required: item.required, order: item.order ?? index + 1, photoRequired: item.photoRequired === true })) : [{ id: 'i1', label: '', required: true, order: 1, photoRequired: false }])
        }}>Edit</Button></Space>}>
          <Typography.Text type="secondary">{String(row.appliesTo).replaceAll('_', ' ')}</Typography.Text>
          <ul>
            {(Array.isArray(row.items) ? row.items as Array<{ id: string; label: string; required: boolean }> : []).map((item) => (
              <li key={item.id}>{item.label}{item.required ? ' · required' : ''}</li>
            ))}
          </ul>
        </Card>
      ))}
    </Space>
  )
}
