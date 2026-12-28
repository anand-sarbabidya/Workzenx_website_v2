import { Alert, Button, Card, Form, Input, Modal, Popconfirm, Select, Space, Steps, Switch, Table, Typography } from 'antd'
import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { actorHas } from '../auth/actors'
import { StatusTag } from '../components/StatusTag'
import { useActor } from '../context/actorContext'
import { SchemaForm } from '../engines/SchemaForm'
import { SchemaList } from '../engines/SchemaList'
import { StandardDetailPage } from '../engines/StandardDetailPage'
import { FORMS } from '../metadata/forms'
import { LISTS } from '../metadata/lists'
import { getCachedRecord, listCached } from '../services/api'
import {
  API_SCOPES,
  CONNECTORS,
  activateIntegration,
  createApiClient,
  revokeApiClient,
  rotateWebhookSecret,
  saveIntegration,
  saveMapping,
  saveSyncRule,
  saveWebhook,
  testConnection,
  testSync,
} from '../services/api'
import { readCachedDb } from '../services/api'
import { todayWorkDate } from '../services/api'
import { labelsFor } from '../services/api'
import { message } from '../ui/message'

const METHODS = ['PLUGIN', 'REST_API', 'WEBHOOK', 'SFTP', 'OAUTH'].map((value) => ({ label: value, value }))
const AUTH = ['OAuth2', 'OAUTH2', 'API_KEY', 'BASIC', 'CUSTOM'].map((value) => ({ label: value === 'OAUTH2' ? 'OAuth2' : value, value }))

function denied(text: string) {
  return <Alert type="warning" showIcon title="Access denied" description={text} />
}

export function ConnectedAppsPage() {
  const { actor } = useActor()
  if (!actorHas(actor, 'connect.integration.view')) return denied('You cannot view connected apps.')
  return (
    <Space orientation="vertical" style={{ width: '100%' }} size="large">
      <SchemaList schema={LISTS.integrations} collection="integrations" createPath="/connect/apps/new" createPermission="connect.integration.configure" />
    </Space>
  )
}

export function IntegrationWizardPage() {
  const { id } = useParams()
  const { actor, revision } = useActor()
  const navigate = useNavigate()
  const existing = id && id !== 'new' ? getCachedRecord(actor, 'integrations', id) : null
  const [step, setStep] = useState(existing?.ok ? 1 : 0)
  const [draftId, setDraftId] = useState(existing?.ok ? existing.data.id : '')
  const [testing, setTesting] = useState(false)
  const [form] = Form.useForm()
  void revision
  const current = draftId ? readCachedDb().collections.integrations.find((row) => row.id === draftId) : undefined

  if (!actorHas(actor, 'connect.integration.configure')) return denied('You cannot configure integrations.')
  if (existing && !existing.ok) return <Alert type="error" title={existing.error.message} />

  const initial = existing?.ok ? existing.data : current

  return (
    <Card title={initial ? `Configure ${initial.title}` : 'Configure integration'}>
      <Steps
        current={step}
        style={{ marginBottom: 24 }}
        items={['Choose connector', 'Configure', 'Test connection', 'Mappings', 'Test sync', 'Activate'].map((title) => ({ title }))}
      />
      {step === 0 ? (
        <Space wrap>
          {CONNECTORS.map((connector) => (
            <Card key={connector.type} hoverable style={{ width: 220 }} onClick={() => {
              form.setFieldsValue({ integrationType: connector.type, connectionMethod: connector.method, authType: connector.auth, name: connector.title })
              setStep(1)
            }}>
              <Typography.Text strong>{connector.type}</Typography.Text>
              <div>{connector.title}</div>
            </Card>
          ))}
        </Space>
      ) : null}
      {step === 1 ? (
        <Form
          form={form}
          layout="vertical"
          initialValues={{
            name: initial?.title,
            integrationType: initial?.integrationType,
            connectionMethod: initial?.connectionMethod ?? 'REST_API',
            baseUrl: initial?.baseUrl,
            authType: initial?.authType ?? 'API_KEY',
            scopes: initial?.scopes ?? [],
            credentials: '',
          }}
          onFinish={async (values) => {
            const saved = await saveIntegration(actor, {
              id: draftId || undefined,
              name: String(values.name ?? ''),
              integrationType: String(values.integrationType ?? ''),
              connectionMethod: String(values.connectionMethod ?? ''),
              baseUrl: values.baseUrl ? String(values.baseUrl) : '',
              authType: String(values.authType ?? ''),
              credentials: values.credentials ? String(values.credentials) : '',
              scopes: Array.isArray(values.scopes) ? values.scopes.map(String) : [],
              enabled: false,
            })
            if (!saved.ok) {
              message.error(saved.error.fields ? Object.values(saved.error.fields)[0] : saved.error.message)
              return
            }
            setDraftId(saved.data.id)
            message.success(`${saved.data.ref} saved. Credentials are stored masked.`)
            setStep(2)
          }}
        >
          <Form.Item name="name" label="Integration name" rules={[{ required: true, message: 'Integration name is required.' }]}><Input /></Form.Item>
          <Form.Item name="integrationType" label="System type" rules={[{ required: true }]}><Select options={CONNECTORS.map((item) => ({ label: item.type, value: item.type }))} /></Form.Item>
          <Form.Item name="connectionMethod" label="Connection method" rules={[{ required: true }]}><Select options={METHODS} /></Form.Item>
          <Form.Item noStyle shouldUpdate={(prev, next) => prev.connectionMethod !== next.connectionMethod}>
            {() => ['REST_API', 'WEBHOOK', 'SFTP', 'OAUTH'].includes(String(form.getFieldValue('connectionMethod'))) ? (
              <Form.Item name="baseUrl" label="Base URL" rules={[{ required: true, message: 'Base URL is required for this connection method.' }]}><Input placeholder="https://api.example.com" /></Form.Item>
            ) : null}
          </Form.Item>
          <Form.Item name="authType" label="Authentication" rules={[{ required: true }]}><Select options={AUTH} /></Form.Item>
          <Form.Item name="credentials" label="Credentials" extra={initial?.credentialMask ? `Saved credential ${String(initial.credentialMask)}. Leave blank to keep it.` : 'Stored masked. The plaintext is not shown again.'}>
            <Input.Password autoComplete="new-password" />
          </Form.Item>
          <Form.Item name="scopes" label="Scopes" rules={[{ required: true, message: 'Select at least one scope.' }]}>
            <Select mode="multiple" options={API_SCOPES.map((value) => ({ label: value, value }))} />
          </Form.Item>
          <Space>
            <Button onClick={() => setStep(0)}>Back</Button>
            <Button type="primary" htmlType="submit">Save and continue</Button>
          </Space>
        </Form>
      ) : null}
      {step === 2 ? (
        <Space orientation="vertical">
          <Typography.Paragraph>Test connection contacts the connector and updates the health badge. The enabled switch stays off until this succeeds.</Typography.Paragraph>
          {current ? <StatusTag value={current.status} /> : null}
          {current?.lastTestMessage ? <Alert type={current.lastTestOk ? 'success' : 'error'} title={String(current.lastTestMessage)} /> : null}
          <Space>
            <Button onClick={() => setStep(1)}>Back</Button>
            <Button type="primary" loading={testing} onClick={async () => {
              if (!draftId) return
              setTesting(true)
              const result = await testConnection(actor, draftId)
              setTesting(false)
              if (!result.ok) message.error(result.error.message)
              else {
                message.success('Connection test succeeded')
                setStep(3)
              }
            }}>Test connection</Button>
          </Space>
        </Space>
      ) : null}
      {step === 3 ? (
        <MappingEditor integrationId={draftId} onBack={() => setStep(2)} onNext={() => setStep(4)} />
      ) : null}
      {step === 4 ? (
        <Space orientation="vertical">
          <Typography.Paragraph>Test sync writes an event log row and updates last sync.</Typography.Paragraph>
          {current?.lastSyncAt ? <Typography.Text>Last sync {String(current.lastSyncAt)}</Typography.Text> : null}
          <Space>
            <Button onClick={() => setStep(3)}>Back</Button>
            <Button type="primary" loading={testing} onClick={async () => {
              if (!draftId) return
              setTesting(true)
              const result = await testSync(actor, draftId)
              setTesting(false)
              if (!result.ok) message.error(result.error.message)
              else {
                message.success('Test sync delivered')
                setStep(5)
              }
            }}>Test sync</Button>
          </Space>
        </Space>
      ) : null}
      {step === 5 ? (
        <Space orientation="vertical">
          <Space>
            <Typography.Text>Enabled</Typography.Text>
            <Switch checked={Boolean(current?.enabled)} disabled={current?.lastTestOk !== true} onChange={async (checked) => {
              if (!draftId) return
              if (!checked) return
              const result = await activateIntegration(actor, draftId)
              if (!result.ok) message.error(result.error.message)
              else message.success(`${result.data.ref} is active`)
            }} />
          </Space>
          <Typography.Paragraph type="secondary">The switch stays disabled until Test connection succeeds. Activation also requires a successful test sync.</Typography.Paragraph>
          <Button type="primary" onClick={() => navigate(draftId ? `/connect/apps/${draftId}` : '/connect/apps')}>Open integration</Button>
        </Space>
      ) : null}
    </Card>
  )
}

function MappingEditor({ integrationId, onBack, onNext, showNav = true }: { integrationId: string; onBack?: () => void; onNext?: () => void; showNav?: boolean }) {
  const { actor, revision } = useActor()
  void revision
  const rows = listCached(actor, 'fieldMappings').filter((row) => row.integrationId === integrationId)
  const [sourceField, setSourceField] = useState('')
  const [targetField, setTargetField] = useState('')
  const [transform, setTransform] = useState('DIRECT')
  const canEdit = actorHas(actor, 'connect.integration.configure')
  return (
    <Space orientation="vertical" style={{ width: '100%' }}>
      <Table
        rowKey="id"
        pagination={false}
        dataSource={rows}
        locale={{ emptyText: 'No mappings yet. Add the first field mapping.' }}
        columns={[
          { title: 'Source', dataIndex: 'sourceField' },
          { title: 'Target', dataIndex: 'targetField' },
          {
            title: 'Transform',
            dataIndex: 'transform',
            render: (value: string, row) => canEdit ? (
              <Select
                value={String(value || 'DIRECT')}
                style={{ width: 140 }}
                options={['DIRECT', 'UPPERCASE', 'LOWERCASE', 'TRIM'].map((item) => ({ label: item, value: item }))}
                onChange={async (next) => {
                  const saved = await saveMapping(actor, {
                    id: row.id,
                    integrationId,
                    title: row.title,
                    sourceField: String(row.sourceField),
                    targetField: String(row.targetField),
                    transform: next,
                  })
                  if (!saved.ok) message.error(saved.error.message)
                }}
              />
            ) : String(value || 'DIRECT'),
          },
        ]}
      />
      {canEdit ? (
        <Space wrap>
          <Input placeholder="Source field" value={sourceField} onChange={(event) => setSourceField(event.target.value)} />
          <Input placeholder="Target field" value={targetField} onChange={(event) => setTargetField(event.target.value)} />
          <Select value={transform} style={{ width: 140 }} options={['DIRECT', 'UPPERCASE', 'LOWERCASE', 'TRIM'].map((item) => ({ label: item, value: item }))} onChange={setTransform} />
          <Button onClick={async () => {
            const saved = await saveMapping(actor, { integrationId, title: `${sourceField} to ${targetField}`, sourceField, targetField, transform })
            if (!saved.ok) message.error(saved.error.message)
            else {
              setSourceField('')
              setTargetField('')
            }
          }}>Add mapping</Button>
        </Space>
      ) : null}
      {showNav ? (
        <Space>
          <Button onClick={onBack}>Back</Button>
          <Button type="primary" onClick={onNext}>Continue</Button>
        </Space>
      ) : null}
    </Space>
  )
}

export function IntegrationDetailPage() {
  const { id = '' } = useParams()
  const { actor } = useActor()
  const [testing, setTesting] = useState(false)
  if (!actorHas(actor, 'connect.integration.view') && !actorHas(actor, 'platform.integration.monitor')) return denied('You cannot open this integration.')
  return (
    <Space orientation="vertical" style={{ width: '100%' }} size="large">
      <StandardDetailPage collection="integrations" id={id} />
      {actorHas(actor, 'connect.integration.configure') ? (
        <Space>
          <Link to={`/connect/apps/${id}/edit`}><Button>Open wizard</Button></Link>
          <Button loading={testing} onClick={async () => {
            setTesting(true)
            const result = await testConnection(actor, id)
            setTesting(false)
            if (!result.ok) message.error(result.error.message)
            else message.success('Connection test succeeded')
          }}>Test connection</Button>
        </Space>
      ) : null}
    </Space>
  )
}

export function ApiClientsPage() {
  const { actor, revision } = useActor()
  const [name, setName] = useState('')
  const [scopes, setScopes] = useState<string[]>([])
  const [secret, setSecret] = useState<string | null>(null)
  void revision
  const clients = listCached(actor, 'apiClients')
  if (!actorHas(actor, 'connect.integration.view')) return denied('You cannot view API clients.')
  return (
    <Space orientation="vertical" style={{ width: '100%' }} size="large">
      <Card title="Create API client">
        <Space wrap>
          <Input placeholder="Client name" value={name} onChange={(event) => setName(event.target.value)} style={{ width: 240 }} />
          <Select mode="multiple" placeholder="Least-privilege scopes" style={{ minWidth: 280 }} value={scopes} onChange={setScopes} options={API_SCOPES.map((value) => ({ label: value, value }))} />
          <Button type="primary" disabled={!actorHas(actor, 'connect.integration.configure')} onClick={async () => {
            const created = await createApiClient(actor, { name, scopes })
            if (!created.ok) {
              message.error(created.error.message)
              return
            }
            setSecret(created.data.secret)
            setName('')
            setScopes([])
          }}>Create client</Button>
        </Space>
      </Card>
      <Card title="API clients and scopes">
        <Table
          rowKey="id"
          dataSource={clients}
          pagination={false}
          columns={[
            { title: 'Client', render: (_, row) => <Link to={`/m/apiClients/${row.id}`}>{row.ref} · {row.title}</Link> },
            { title: 'Client ID', dataIndex: 'clientId' },
            { title: 'Scopes', render: (_, row) => Array.isArray(row.scopes) ? row.scopes.join(', ') : '—' },
            { title: 'Secret', dataIndex: 'credentialMask' },
            { title: 'Status', dataIndex: 'status', render: (value: string) => <StatusTag value={value} /> },
            { title: '', render: (_, row) => row.status === 'ACTIVE' ? (
              <Popconfirm
                title="Revoke this API client?"
                description="Calls using this client will stop. The secret cannot be restored."
                okText="Revoke client"
                okButtonProps={{ danger: true }}
                onConfirm={async () => {
                  const result = await revokeApiClient(actor, row.id, row.version)
                  if (!result.ok) message.error(result.error.message)
                  else message.success(`${result.data.ref} revoked`)
                }}
              >
                <Button danger>Revoke</Button>
              </Popconfirm>
            ) : null },
          ]}
        />
      </Card>
      <Modal open={Boolean(secret)} title="Copy the client secret now" onOk={() => setSecret(null)} onCancel={() => setSecret(null)} okText="I have copied the secret" destroyOnHidden>
        <Typography.Paragraph>This secret is shown once. Later screens only show a mask.</Typography.Paragraph>
        <Typography.Text code>{secret}</Typography.Text>
      </Modal>
    </Space>
  )
}

export function WebhooksPage() {
  const { actor } = useActor()
  if (!actorHas(actor, 'connect.webhook.manage')) return denied('You cannot manage webhooks.')
  return <SchemaList schema={LISTS.webhooks} collection="webhooks" createPath="/connect/webhooks/new" createPermission="connect.webhook.manage" />
}

export function WebhookCreatePage() {
  const { actor } = useActor()
  const navigate = useNavigate()
  const [secret, setSecret] = useState<string | null>(null)
  const [createdId, setCreatedId] = useState('')
  if (!actorHas(actor, 'connect.webhook.manage')) return denied('You cannot manage webhooks.')
  return (
    <Card>
      <Typography.Title level={3}>Webhook endpoint</Typography.Title>
      <SchemaForm
        schema={FORMS.webhook}
        initialValues={{ isActive: true, retryPolicy: 'EXPONENTIAL', events: [] }}
        submitLabel="Create webhook"
        onCancel={() => navigate('/connect/webhooks')}
        onSubmit={async (values) => {
          const saved = await saveWebhook(actor, {
            url: String(values.url ?? ''),
            events: Array.isArray(values.events) ? values.events.map(String) : [],
            isActive: values.isActive !== false,
            retryPolicy: values.retryPolicy ? String(values.retryPolicy) : 'EXPONENTIAL',
          })
          if (!saved.ok) return saved.error.fields ?? { form: saved.error.message }
          setCreatedId(saved.data.record.id)
          setSecret(saved.data.secret)
        }}
      />
      <Modal open={Boolean(secret)} title="Signing secret" onOk={() => { setSecret(null); navigate(`/connect/webhooks/${createdId}`) }} onCancel={() => { setSecret(null); navigate(`/connect/webhooks/${createdId}`) }} okText="I have copied the secret" destroyOnHidden>
        <Typography.Paragraph>This signing secret is shown once. Store it now. Later views only show a mask.</Typography.Paragraph>
        <Typography.Text code>{secret}</Typography.Text>
      </Modal>
    </Card>
  )
}

export function WebhookEditPage() {
  const { id = '' } = useParams()
  const { actor } = useActor()
  const navigate = useNavigate()
  const current = getCachedRecord(actor, 'webhooks', id)
  if (!actorHas(actor, 'connect.webhook.manage')) return denied('You cannot manage webhooks.')
  if (!current.ok) return <Alert type="error" title={current.error.message} />
  return (
    <Card>
      <Typography.Title level={3}>Edit {current.data.ref}</Typography.Title>
      <Typography.Paragraph type="secondary">Signing secret {String(current.data.signingSecretHint ?? 'masked')}. Rotate it from the webhook record if the callback owner needs a new secret.</Typography.Paragraph>
      <SchemaForm
        schema={FORMS.webhook}
        initialValues={{ url: current.data.url, events: current.data.events, isActive: current.data.isActive !== false, retryPolicy: current.data.retryPolicy ?? 'EXPONENTIAL' }}
        submitLabel="Save webhook"
        onCancel={() => navigate(`/connect/webhooks/${id}`)}
        onSubmit={async (values) => {
          const saved = await saveWebhook(actor, {
            id,
            url: String(values.url ?? ''),
            events: Array.isArray(values.events) ? values.events.map(String) : [],
            isActive: values.isActive !== false,
            retryPolicy: values.retryPolicy ? String(values.retryPolicy) : 'EXPONENTIAL',
          })
          if (!saved.ok) return saved.error.fields ?? { form: saved.error.message }
          message.success(`${saved.data.record.ref} saved`)
          navigate(`/connect/webhooks/${id}`)
        }}
      />
    </Card>
  )
}

export function WebhookDetailPage() {
  const { id = '' } = useParams()
  const { actor } = useActor()
  const [secret, setSecret] = useState<string | null>(null)
  return (
    <Space orientation="vertical" style={{ width: '100%' }}>
      <StandardDetailPage collection="webhooks" id={id} editPath={`/connect/webhooks/${id}/edit`} editPermission="connect.webhook.manage" />
      {actorHas(actor, 'connect.webhook.manage') ? <Button onClick={async () => {
        const rotated = await rotateWebhookSecret(actor, id)
        if (!rotated.ok) message.error(rotated.error.message)
        else setSecret(rotated.data.secret)
      }}>Rotate signing secret</Button> : null}
      <Modal open={Boolean(secret)} title="New signing secret" onOk={() => setSecret(null)} onCancel={() => setSecret(null)} destroyOnHidden>
        <Typography.Paragraph>The previous secret no longer signs deliveries. This value is shown once.</Typography.Paragraph>
        <Typography.Text code>{secret}</Typography.Text>
      </Modal>
    </Space>
  )
}

export function MappingsPage() {
  const { actor, revision } = useActor()
  void revision
  const integrations = listCached(actor, 'integrations')
  const [integrationId, setIntegrationId] = useState(integrations[0]?.id ?? '')
  if (!actorHas(actor, 'connect.integration.view')) return denied('You cannot view mappings.')
  return (
    <Space orientation="vertical" style={{ width: '100%' }} size="large">
      <Card title="Mappings" extra={<Select style={{ width: 260 }} value={integrationId} onChange={setIntegrationId} options={integrations.map((item) => ({ label: `${item.ref} · ${item.title}`, value: item.id }))} />}>
        <MappingEditor integrationId={integrationId} showNav={false} />
      </Card>
      <SchemaList schema={LISTS.fieldMappings} collection="fieldMappings" />
    </Space>
  )
}

export function SyncRulesPage() {
  const { actor, revision } = useActor()
  void revision
  const integrations = listCached(actor, 'integrations')
  const rules = listCached(actor, 'syncRules')
  const [title, setTitle] = useState('')
  const [integrationId, setIntegrationId] = useState(integrations[0]?.id ?? '')
  const [direction, setDirection] = useState('INBOUND')
  const [schedule, setSchedule] = useState('EVERY_15_MIN')
  const canEdit = actorHas(actor, 'connect.integration.configure')
  if (!actorHas(actor, 'connect.integration.view')) return denied('You cannot view sync rules.')
  return (
    <Space orientation="vertical" style={{ width: '100%' }} size="large">
      {canEdit ? (
        <Card title="Add sync rule">
          <Space wrap>
            <Input placeholder="Rule name" value={title} onChange={(event) => setTitle(event.target.value)} />
            <Select style={{ width: 240 }} value={integrationId} onChange={setIntegrationId} options={integrations.map((item) => ({ label: item.title, value: item.id }))} />
            <Select style={{ width: 160 }} value={direction} onChange={setDirection} options={[{ label: 'Inbound', value: 'INBOUND' }, { label: 'Outbound', value: 'OUTBOUND' }]} />
            <Select style={{ width: 180 }} value={schedule} onChange={setSchedule} options={[
              { label: 'Every 5 minutes', value: 'EVERY_5_MIN' },
              { label: 'Every 15 minutes', value: 'EVERY_15_MIN' },
              { label: 'Hourly', value: 'HOURLY' },
              { label: 'Daily at 02:00', value: 'DAILY_02' },
            ]} />
            <Button type="primary" onClick={async () => {
              const saved = await saveSyncRule(actor, { integrationId, title, direction, schedule, enabled: true })
              if (!saved.ok) message.error(saved.error.message)
              else setTitle('')
            }}>Save rule</Button>
          </Space>
        </Card>
      ) : null}
      <Card title="Sync rules">
        <Table
          rowKey="id"
          pagination={false}
          dataSource={rules}
          locale={{ emptyText: 'No sync rules yet.' }}
          columns={[
            { title: 'Rule', dataIndex: 'title' },
            { title: 'Integration', render: (_, row) => labelsFor(readCachedDb(), 'integrations', row.integrationId) },
            {
              title: 'Direction',
              dataIndex: 'direction',
              render: (value: string, row) => canEdit ? (
                <Select
                  value={String(value || 'INBOUND')}
                  style={{ width: 140 }}
                  options={[{ label: 'Inbound', value: 'INBOUND' }, { label: 'Outbound', value: 'OUTBOUND' }]}
                  onChange={async (next) => {
                    const saved = await saveSyncRule(actor, { id: row.id, integrationId: String(row.integrationId), title: row.title, direction: next, schedule: String(row.schedule ?? 'EVERY_15_MIN'), enabled: row.enabled === true })
                    if (!saved.ok) message.error(saved.error.message)
                  }}
                />
              ) : String(value || 'INBOUND'),
            },
            {
              title: 'Schedule',
              dataIndex: 'schedule',
              render: (value: string, row) => canEdit ? (
                <Select
                  value={String(value || 'EVERY_15_MIN')}
                  style={{ width: 170 }}
                  options={[
                    { label: 'Every 5 minutes', value: 'EVERY_5_MIN' },
                    { label: 'Every 15 minutes', value: 'EVERY_15_MIN' },
                    { label: 'Hourly', value: 'HOURLY' },
                    { label: 'Daily at 02:00', value: 'DAILY_02' },
                  ]}
                  onChange={async (next) => {
                    const saved = await saveSyncRule(actor, { id: row.id, integrationId: String(row.integrationId), title: row.title, direction: String(row.direction ?? 'INBOUND'), schedule: next, enabled: row.enabled === true })
                    if (!saved.ok) message.error(saved.error.message)
                  }}
                />
              ) : String(value || '—'),
            },
            { title: 'Status', dataIndex: 'status', render: (value: string) => <StatusTag value={value} /> },
            { title: '', render: (_, row) => canEdit ? <Button onClick={async () => {
              const saved = await saveSyncRule(actor, { id: row.id, integrationId: String(row.integrationId), title: row.title, direction: String(row.direction ?? 'INBOUND'), schedule: String(row.schedule ?? 'EVERY_15_MIN'), enabled: row.enabled !== true })
              if (!saved.ok) message.error(saved.error.message)
            }}>{row.enabled === true ? 'Disable' : 'Enable'}</Button> : null },
          ]}
        />
      </Card>
      <SchemaList schema={LISTS.syncRules} collection="syncRules" />
    </Space>
  )
}

export function EventLogsPage() {
  const { actor } = useActor()
  if (!actorHas(actor, 'connect.event.view')) return denied('You cannot view event logs.')
  return <SchemaList schema={{ ...LISTS.integrationEvents, title: 'Event logs and retry queue' }} collection="integrationEvents" />
}

export function EventDetailPage() {
  const { id = '' } = useParams()
  return <StandardDetailPage collection="integrationEvents" id={id} />
}

export function ApiUsagePage() {
  const { actor, revision } = useActor()
  void revision
  const clients = listCached(actor, 'apiClients')
  const events = listCached(actor, 'integrationEvents')
  const rows = useMemo(() => clients.map((client) => ({ id: client.id, title: client.title, calls: Number(client.callsToday ?? 0), status: client.status })), [clients])
  if (!actorHas(actor, 'connect.integration.view')) return denied('You cannot view API usage.')
  return (
    <Card title="API usage">
      <Typography.Paragraph>Calls today are counted from API clients. Integration events today: {events.filter((item) => todayWorkDate(new Date(String(item.occurredAt ?? item.updatedAt))) === todayWorkDate()).length}.</Typography.Paragraph>
      <Table rowKey="id" pagination={false} dataSource={rows} columns={[
        { title: 'Client', dataIndex: 'title' },
        { title: 'Calls today', dataIndex: 'calls' },
        { title: 'Status', dataIndex: 'status', render: (value: string) => <StatusTag value={value} /> },
      ]} />
    </Card>
  )
}
