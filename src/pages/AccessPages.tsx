import { Alert, Button, Card, Checkbox, Collapse, Drawer, Input, Modal, Select, Space, Switch, Table, Tag, Typography } from 'antd'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { actorHas } from '../auth/actors'
import { SchemaList } from '../engines/SchemaList'
import { useActor } from '../context/actorContext'
import { LISTS } from '../metadata/lists'
import { resolveWorkContext } from '../store/context'
import { loadDb } from '../store/db'
import { changeModuleState, changeSubmoduleState, dependencyOrder, moduleHealth } from '../store/activation'
import { ReadinessCenter } from './ReadinessCenter'
import { moduleIsActive } from '../store/eligibility'
import { assignRole, grantFirstAdminSetup, previewAccess, saveRoleGrant } from '../store/grants'
import { previewRoleAccess } from '../store/housekeepingConfig'
import { assignConfigurationRole } from '../store/hotel'
import { cancelOperationalInvite, createOperationalUser, expireOperationalInvite, resendOperationalInvite, restoreOperationalUser, revokeOperationalInvite, sendOperationalInvite, suspendOperationalUser } from '../store/invitations'
import { createRecord, readOfflineQueue } from '../services/api'
import { message } from '../ui/message'

const COLUMNS = ['View', 'Create', 'Change', 'Approve', 'Configure'] as const

const MATRIX: Array<{ module: string; cells: Partial<Record<(typeof COLUMNS)[number], string>> }> = [
  { module: 'Attendance', cells: { View: 'attendance.record.view', Create: 'attendance.clock.execute', Change: 'attendance.employee.manage', Approve: 'attendance.correction.approve', Configure: 'attendance.policy.manage' } },
  { module: 'Attendance corrections', cells: { Create: 'attendance.correction.create' } },
  { module: 'Property', cells: { Configure: 'property.configure' } },
  { module: 'Rooms', cells: { Configure: 'rooms.configure' } },
  { module: 'Rates', cells: { Configure: 'rates.configure' } },
  { module: 'Reservation policy', cells: { Configure: 'reservations.policy.configure' } },
  { module: 'Housekeeping configuration', cells: { Configure: 'housekeeping.configure' } },
  { module: 'Folio', cells: { Configure: 'folio.configure' } },
  { module: 'Reservations', cells: { Create: 'reservations.manage' } },
  { module: 'Front desk', cells: { Create: 'frontdesk.checkin' } },
  { module: 'Housekeeping assignment', cells: { Change: 'housekeeping.assignment.assign', Approve: 'housekeeping.inspection.verify' } },
  { module: 'Housekeeping cleaning', cells: { Create: 'housekeeping.cleaning.execute' } },
]

const SETUP_ROUTE: Record<string, string> = {
  'MOD-048': '/m/users',
  'MOD-049': '/organization',
  'MOD-050': '/organization',
  'MOD-057': '/modules/health',
  'MOD-031': '/solution',
  'MOD-001': '/solution',
  'MOD-029': '/m/employees',
}

function blockerRoute(blocker: string): string {
  const id = Object.keys(SETUP_ROUTE).find((key) => blocker.includes(key))
  return id ? SETUP_ROUTE[id] : '/solution'
}

export function ModuleHealthPage() {
  const { actor, revision } = useActor()
  void revision
  const [filter, setFilter] = useState('all')
  const [selected, setSelected] = useState<string | null>(null)
  const all = moduleHealth(actor)
  const rows = all.filter((row) => filter === 'all' || row.state === filter)
  const current = all.find((row) => row.id === selected)
  const canConfigure = actorHas(actor, 'core.module.configure') || actorHas(actor, 'core.tenant.configure')
  return (
    <div>
      <Typography.Title level={3}>Module health</Typography.Title>
      {!canConfigure ? <Alert type="info" showIcon title="Current state only" description="This account can see module state. The company administrator or platform administrator owns activation." style={{ marginBottom: 16 }} /> : null}
      <Select aria-label="Health filter" value={filter} onChange={setFilter} style={{ width: 220, marginBottom: 16 }} options={['all', 'active', 'inactive', 'blocked', 'pending-change'].map((value) => ({ value, label: value }))} />
      {rows.length === 0 ? <Typography.Paragraph>No modules match this filter.</Typography.Paragraph> : null}
      <Table rowKey="id" dataSource={rows} pagination={false} columns={[
        { title: 'Module', dataIndex: 'id' },
        { title: 'Name', dataIndex: 'name' },
        { title: 'State', dataIndex: 'state', render: (value: string) => <Tag>{value}</Tag> },
        { title: 'Unsatisfied rule', render: (_, row) => row.blockers[0] ?? 'None' },
        { title: 'Inspect', render: (_, row) => <Button onClick={() => setSelected(row.id)}>Open</Button> },
      ]} />
      <Drawer title={current ? `${current.id} dependencies` : 'Dependencies'} open={Boolean(current)} onClose={() => setSelected(null)}>
        {current ? (
          <div>
            <p>Mandatory: {current.required.join(', ') || 'None'}</p>
            <p>Optional: {current.optional.join(', ') || 'None'}</p>
            <p>Conditional: {current.id === 'MOD-031' ? 'SUB-0046 is required for clock-in. SUB-0047 is not required for clock-in.' : current.id === 'MOD-006' ? 'Housekeeping can follow MOD-001 without waiting for front desk.' : 'None'}</p>
            <p>Prerequisite chain: {[...current.required, current.id].join(' → ')}</p>
            <p>Text list:</p>
            <ul>
              {(current.blockers.length ? current.blockers : ['No unsatisfied rule.']).map((item) => <li key={item}>{item}</li>)}
            </ul>
            {current.blockers[0] ? (
              <p>{canConfigure ? <Link to={blockerRoute(current.blockers[0])}>Open setup</Link> : `Owner: ${current.owner}`}</p>
            ) : null}
          </div>
        ) : null}
      </Drawer>
    </div>
  )
}

export function RolesAccessPage() {
  const { actor, revision } = useActor()
  void revision
  const db = loadDb()
  const businessId = resolveWorkContext(actor, db).businessId ?? ''
  const [name, setName] = useState('Attendance clerk')
  const [permissions, setPermissions] = useState<string[]>(['attendance.clock.execute'])
  const [scope, setScope] = useState('OWN')
  const [siteTarget, setSiteTarget] = useState<string>()
  const [departmentTarget, setDepartmentTarget] = useState<string>()
  const [previewRole, setPreviewRole] = useState<string>()
  const [editingRole, setEditingRole] = useState<string>()
  const [query, setQuery] = useState('')
  const [previewUser, setPreviewUser] = useState<string | null>(null)
  const [confirmSave, setConfirmSave] = useState(false)
  if (!actorHas(actor, 'core.role.manage')) return <Alert type="warning" showIcon title="Access denied" description="Roles are managed with role authority." />
  const preview = previewUser ? previewAccess(actor, previewUser, businessId) : []
  const rows = MATRIX.filter((row) => row.module.toLowerCase().includes(query.trim().toLowerCase()) || Object.values(row.cells).some((code) => code?.includes(query.trim())))
  const toggle = (code: string, checked: boolean) => setPermissions(checked ? [...permissions, code] : permissions.filter((item) => item !== code))
  return (
    <div>
      <Typography.Title level={3}>Roles and permissions</Typography.Title>
      <Typography.Paragraph>Preview never switches identity and never changes a grant. Intended invitation roles stay separate from effective grants.</Typography.Paragraph>
      <Card title="Role editor" style={{ marginBottom: 16 }}>
        <Space orientation="vertical" style={{ width: '100%' }}>
          <Input aria-label="Role name" value={name} onChange={(event) => setName(event.target.value)} />
          <Select aria-label="Role business" value={businessId || undefined} options={db.collections.businesses.filter((row) => row.companyId === actor.companyId).map((row) => ({ value: row.id, label: String(row.title) }))} style={{ width: '100%' }} />
          <Select aria-label="Role scope" value={scope} onChange={setScope} options={['OWN', 'ASSIGNED', 'TEAM', 'DEPARTMENT', 'SITE', 'COMPANY'].map((value) => ({ value, label: value }))} />
          <Select aria-label="Edit role" allowClear placeholder="Create a new role" value={editingRole} onChange={(value) => {
            setEditingRole(value)
            const role = db.collections.roles.find((row) => row.id === value)
            if (!role) return
            setName(String(role.title))
            setPermissions(Array.isArray(role.permissions) ? role.permissions.map(String) : [])
            setScope(String(role.scopeType ?? 'OWN'))
            setSiteTarget(Array.isArray(role.scopeIds) ? String(role.scopeIds[0] ?? '') : undefined)
            setDepartmentTarget(Array.isArray(role.scopeIds) ? String(role.scopeIds[0] ?? '') : undefined)
          }} options={db.collections.roles.filter((row) => row.businessId === businessId).map((row) => ({ value: row.id, label: String(row.title) }))} style={{ width: '100%' }} />
          {scope === 'SITE' ? <Select aria-label="Site target" value={siteTarget} onChange={setSiteTarget} options={db.collections.sites.filter((row) => row.businessId === businessId).map((row) => ({ value: row.id, label: `${row.ref} · ${row.title}` }))} style={{ width: '100%' }} /> : null}
          {scope === 'DEPARTMENT' ? <Select aria-label="Department target" value={departmentTarget} onChange={setDepartmentTarget} options={db.collections.departments.filter((row) => row.businessId === businessId).map((row) => ({ value: row.id, label: String(row.title) }))} style={{ width: '100%' }} /> : null}
          {scope === 'DEPARTMENT' && !db.collections.departments.some((row) => row.businessId === businessId) ? <Typography.Text>No department record exists yet. MBD department versus property stays Open.</Typography.Text> : null}
          <Input aria-label="Search module or action" placeholder="Search module or action" value={query} onChange={(event) => setQuery(event.target.value)} />
          <div className="permission-matrix">
            <Table
              rowKey="module"
              pagination={false}
              dataSource={rows}
              columns={[
                { title: 'Module', dataIndex: 'module' },
                ...COLUMNS.map((column) => ({
                  title: column,
                  render: (_: unknown, row: (typeof MATRIX)[number]) => {
                    const code = row.cells[column]
                    if (!code) return <span>Unavailable</span>
                    return <Checkbox checked={permissions.includes(code)} onChange={(event) => toggle(code, event.target.checked)}>{code}</Checkbox>
                  },
                })),
              ]}
            />
          </div>
          <div className="permission-accordions">
            <Collapse items={rows.map((row) => ({
              key: row.module,
              label: row.module,
              children: COLUMNS.map((column) => {
                const code = row.cells[column]
                if (!code) return <p key={column}>{column}: Unavailable</p>
                return <Checkbox key={code} checked={permissions.includes(code)} onChange={(event) => toggle(code, event.target.checked)}>{column}: {code}</Checkbox>
              }),
            }))} />
          </div>
          <Typography.Text>Modified grants: {permissions.join(', ') || 'None'}. Scope {scope}. Business {businessId || 'None'}.</Typography.Text>
          <Button type="primary" onClick={() => setConfirmSave(true)}>Save role</Button>
          {actor.id === 'first_admin' ? <Button onClick={() => {
            const roleId = editingRole ?? db.collections.roles.find((row) => row.businessId === businessId && (row.title === name || row.status === 'ACTIVE'))?.id
            if (!roleId) {
              message.error('Save the role before assigning it.')
              return
            }
            const result = assignConfigurationRole(actor, roleId, businessId)
            if (!result.ok) message.error(result.error.message)
            else message.success('Role assigned to Nadia. Audit stores actor and target.')
          }}>Assign to Nadia</Button> : null}
          {actor.id === 'first_admin' ? <Button onClick={() => {
            const result = grantFirstAdminSetup(actor, businessId)
            if (!result.ok) message.error(result.error.message)
            else message.success(`Setup allowlist saved: ${result.data.join(', ')}`)
          }}>Apply setup allowlist</Button> : null}
        </Space>
      </Card>
      <Modal
        open={confirmSave}
        title="Save this role?"
        okText="Save"
        cancelText="Cancel"
        onCancel={() => setConfirmSave(false)}
        onOk={() => {
          const current = db.collections.roles.find((row) => row.id === editingRole)
          const result = saveRoleGrant(actor, { id: editingRole, name, businessId, permissions, scope, scopeIds: scope === 'SITE' && siteTarget ? [siteTarget] : scope === 'DEPARTMENT' && departmentTarget ? [departmentTarget] : [], expectedVersion: current?.version })
          setConfirmSave(false)
          if (!result.ok) message.error(result.error.message)
          else {
            message.success('Role saved')
            if (result.data.id) setEditingRole(result.data.id)
          }
        }}
      >
        Modified grants: {permissions.join(', ') || 'None'}. Target scope {scope}.
      </Modal>
      <SchemaList schema={LISTS.roles} collection="roles" createPath="/m/roles/new" createPermission="core.role.manage" />
      <Typography.Title level={5}>Preview saved role</Typography.Title>
      <Select aria-label="Preview role" allowClear style={{ width: 280 }} onChange={setPreviewRole} options={db.collections.roles.filter((row) => row.businessId === businessId).map((row) => ({ value: row.id, label: String(row.title) }))} />
      {previewRole ? previewRoleAccess(actor, previewRole, businessId).map((row) => <p key={row.permission}>{row.permission}: {row.result}. {row.reason}</p>) : null}
      <Typography.Title level={5}>Preview as user</Typography.Title>
      <Select aria-label="Preview user" style={{ width: 280 }} onChange={setPreviewUser} options={db.collections.users.filter((row) => row.companyId === actor.companyId).map((row) => ({ value: row.id, label: String(row.title) }))} />
      <Typography.Paragraph type="secondary">Laila Noor cannot be previewed as a user before invitation. A saved role preview does not claim she has access.</Typography.Paragraph>
      <Drawer title="Effective access" open={Boolean(previewUser)} onClose={() => setPreviewUser(null)}>
        {preview.map((row) => <p key={row.permission}>{row.permission}: {row.result}. {row.reason}</p>)}
        <p>A refused action names the missing grant. Company Admin can configure modules and still lack attendance.clock.execute.</p>
        {previewUser ? <p>Invitation intent is not shown as an effective grant.</p> : null}
      </Drawer>
    </div>
  )
}

export function AttendanceSetupPage() {
  const { actor, revision } = useActor()
  void revision
  const db = loadDb()
  const businessId = resolveWorkContext(actor, db).businessId
  const hrActive = Boolean(businessId && moduleIsActive(db, actor, 'MOD-029', businessId))
  const existing = db.collections.employees.filter((row) => row.businessId === businessId && row.status === 'ACTIVE')
  const [requireLocation, setRequireLocation] = useState(false)
  const [allowCorrection, setAllowCorrection] = useState(true)
  const [sequence, setSequence] = useState('CLOCK_IN then CLOCK_OUT')
  const [timezone, setTimezone] = useState('Asia/Dhaka')
  const [identifier, setIdentifier] = useState('EMP-104')
  const [displayName, setDisplayName] = useState('Mina Akter')
  const [selectedEmployee, setSelectedEmployee] = useState<string | undefined>(existing[0]?.id)
  if (!actorHas(actor, 'attendance.policy.manage') && !actorHas(actor, 'attendance.employee.manage')) {
    return <Alert type="warning" showIcon title="Access denied" description="Attendance setup needs the attendance administrator grant. Setup authority alone is not enough." />
  }
  return (
    <div>
      <Typography.Title level={3}>Attendance setup</Typography.Title>
      <Card title="Attendance policy" style={{ marginBottom: 16 }}>
        <Space orientation="vertical">
          <span>Require location <Switch aria-label="Require location" checked={requireLocation} onChange={setRequireLocation} /></span>
          <span>Allow correction <Switch aria-label="Allow correction" checked={allowCorrection} onChange={setAllowCorrection} /></span>
          <Input aria-label="Expected sequence rules" value={sequence} onChange={(event) => setSequence(event.target.value)} />
          <Select aria-label="Site timezone" value={timezone} onChange={setTimezone} options={[{ value: 'Asia/Dhaka', label: 'Asia/Dhaka' }]} />
          <Button type="primary" disabled={!actorHas(actor, 'attendance.policy.manage')} onClick={async () => {
            const site = db.collections.sites.find((row) => row.businessId === businessId)
            if (site?.timezone && String(site.timezone) !== timezone) {
              message.error('Site timezone must match the site.')
              return
            }
            const result = await createRecord(actor, 'attendancePolicies', 'attendance.policy.manage', {
              title: 'Attendance policy',
              requireLocation,
              allowCorrection,
              sequenceRules: sequence,
              timezone,
              siteId: site?.id ?? null,
              businessId,
              status: 'ACTIVE',
            })
            if (!result.ok) message.error(result.error.message)
            else message.success('Attendance policy saved. Later clock events use the new policy.')
          }}>Save policy</Button>
        </Space>
      </Card>
      <Card title="Minimum employee">
        {hrActive ? (
          <Select aria-label="Existing employee" style={{ width: '100%', marginBottom: 8 }} value={selectedEmployee} onChange={setSelectedEmployee} options={existing.map((row) => ({ value: row.id, label: `${row.employeeNo ?? row.ref} · ${row.title}` }))} />
        ) : null}
        <Input aria-label="Employee identifier" value={identifier} onChange={(event) => setIdentifier(event.target.value)} />
        <Input aria-label="Employee display name" value={displayName} onChange={(event) => setDisplayName(event.target.value)} style={{ marginTop: 8 }} />
        <Button style={{ marginTop: 8 }} disabled={!actorHas(actor, 'attendance.employee.manage')} onClick={async () => {
          if (hrActive && selectedEmployee) {
            const chosen = db.collections.employees.find((row) => row.id === selectedEmployee)
            message.success(`${chosen?.title ?? 'Employee'} is already active in this business.`)
            return
          }
          if (existing.length && !hrActive) {
            message.success(`${existing[0].title} is already active in this business.`)
            return
          }
          const duplicate = db.collections.employees.some((row) => String(row.employeeNo).toUpperCase() === identifier.trim().toUpperCase())
          if (duplicate) {
            message.error('Employee identifier must be unique in this business.')
            return
          }
          const result = await createRecord(actor, 'employees', 'attendance.employee.manage', {
            employeeNo: identifier,
            title: displayName,
            firstName: displayName.split(' ')[0],
            lastName: displayName.split(' ').slice(1).join(' ') || displayName,
            businessId,
            status: 'ACTIVE',
          })
          if (!result.ok) message.error(result.error.message)
          else message.success('Employee saved. No login was created.')
        }}>Save employee</Button>
        <Table
          style={{ marginTop: 16 }}
          rowKey="id"
          pagination={false}
          dataSource={db.collections.employees.filter((row) => row.businessId === businessId)}
          locale={{ emptyText: 'No attendance employee is saved for this business.' }}
          columns={[
            { title: 'Identifier', render: (_, row) => String(row.employeeNo ?? row.ref) },
            { title: 'Display name', dataIndex: 'title' },
            { title: 'Business', render: () => businessId },
            { title: 'Active', render: (_, row) => row.status },
          ]}
        />
      </Card>
    </div>
  )
}

export function ReadinessPage() {
  return <ReadinessCenter />
}

export function OperationalUsersPage() {
  const { actor, revision } = useActor()
  void revision
  const db = loadDb()
  const businessId = resolveWorkContext(actor, db).businessId ?? ''
  const draftKey = `workzenx.inviteDraft.${businessId}`
  const draft = (() => {
    try { return JSON.parse(sessionStorage.getItem(draftKey) || '') as { email?: string; displayName?: string; employeeId?: string; roleId?: string; scope?: string; siteId?: string } }
    catch { return {} }
  })()
  const [email, setEmail] = useState(draft.email || 'mina.akter@northline.example')
  const [displayName, setDisplayName] = useState(draft.displayName || '')
  const [employeeId, setEmployeeId] = useState<string | undefined>(draft.employeeId)
  const [roleId, setRoleId] = useState<string | undefined>(draft.roleId)
  const [scope, setScope] = useState(draft.scope || 'OWN')
  const [siteId, setSiteId] = useState<string | undefined>(draft.siteId)
  const remember = (next: { email?: string; displayName?: string; employeeId?: string; roleId?: string; scope?: string; siteId?: string }) => {
    sessionStorage.setItem(draftKey, JSON.stringify({ email, displayName, employeeId, roleId, scope, siteId, ...next }))
  }
  if (!actorHas(actor, 'core.user.create') && !actorHas(actor, 'core.user.manage')) return <Alert type="warning" showIcon title="Access denied" description="User setup needs user authority." />
  const users = db.collections.users.filter((row) => row.companyId === actor.companyId)
  const employees = db.collections.employees.filter((row) => row.businessId === businessId)
  return (
    <div>
      <Typography.Title level={3}>Operational users</Typography.Title>
      <Typography.Paragraph>Invitation creates membership. Acceptance activates the account. Assignment enables the role. The same controls apply to Mina and Laila.</Typography.Paragraph>
      <Space wrap style={{ marginBottom: 16 }}>
        <Input aria-label="Display name" placeholder="Display name" value={displayName} onChange={(event) => { setDisplayName(event.target.value); remember({ displayName: event.target.value }) }} />
        <Input aria-label="User email" value={email} onChange={(event) => { setEmail(event.target.value); remember({ email: event.target.value }) }} />
        <Button onClick={() => { setEmail('laila.begum@northline.example'); remember({ email: 'laila.begum@northline.example' }) }}>Use Laila email</Button>
        <Button onClick={() => {
          const person = employees.find((row) => String(row.employeeNo ?? row.ref) === 'EMP-221')
          const site = db.collections.sites.find((row) => row.businessId === businessId && (row.ref === 'HBR' || row.siteCode === 'HBR'))?.id
          const role = db.collections.roles.find((row) => row.businessId === businessId && row.title === 'Reservation clerk')?.id
          setDisplayName('Laila Noor')
          setEmail('l.noor@harbor.example')
          setEmployeeId(person?.id)
          setScope('SITE')
          setSiteId(site)
          setRoleId(role)
          remember({ displayName: 'Laila Noor', email: 'l.noor@harbor.example', employeeId: person?.id, scope: 'SITE', siteId: site, roleId: role })
          if (!person) message.error('Save EMP-221 Laila Noor before creating the account.')
        }}>Use Harbor Laila</Button>
        <Select aria-label="Linked employee" style={{ width: 240 }} value={employeeId} onChange={(value) => { setEmployeeId(value); remember({ employeeId: value }) }} options={employees.map((row) => ({ value: row.id, label: `${String(row.employeeNo ?? row.ref)} ${String(row.title)}` }))} />
        <Button onClick={() => {
          const employee = employees.find((row) => row.id === employeeId) ?? employees[0]
          if (!employee) {
            message.error('Save an employee before creating the account.')
            return
          }
          const result = createOperationalUser(actor, { email, displayName: displayName.trim() || String(employee.title), employeeId: employee.id, businessId })
          if (!result.ok) message.error(result.error.message)
          else message.success('Account Created. No membership yet.')
        }}>Create user</Button>
        <Select aria-label="Intended role" style={{ width: 220 }} value={roleId} onChange={(value) => { setRoleId(value); remember({ roleId: value }) }} options={db.collections.roles.filter((row) => row.businessId === businessId || row.companyId === actor.companyId).map((row) => ({ value: row.id, label: String(row.title) }))} />
        <Select aria-label="Invitation scope" style={{ width: 140 }} value={scope} onChange={(value) => { setScope(value); remember({ scope: value }) }} options={[{ value: 'OWN', label: 'OWN' }, { value: 'SITE', label: 'SITE' }, { value: 'SYSTEM', label: 'SYSTEM' }]} />
        <Select aria-label="Scope site" style={{ width: 180 }} value={siteId} onChange={(value) => { setSiteId(value); remember({ siteId: value }) }} options={db.collections.sites.filter((row) => row.businessId === businessId).map((row) => ({ value: row.id, label: `${String(row.ref)} ${String(row.title)}` }))} />
      </Space>
      {users.length === 0 ? <Typography.Paragraph>No operational users yet.</Typography.Paragraph> : null}
      {users.map((user) => (
        <Card key={user.id} title={`${user.title} · ${user.status}`} style={{ marginBottom: 8 }}>
          <p>Membership: {db.collections.memberships.some((row) => row.userId === user.id && row.businessId === businessId) ? 'Present' : 'None'}. Effective grant: {user.grantEffective === true ? 'Yes' : 'No'}. Intended role: {String(db.collections.roles.find((row) => row.id === user.intendedRoleId)?.title ?? user.intendedRoleId ?? 'None')}.</p>
          <Space wrap>
            <Button onClick={() => {
              const role = db.collections.roles.find((row) => row.id === roleId) ?? db.collections.roles.find((row) => row.companyId === actor.companyId && Array.isArray(row.permissions) && row.permissions.includes('attendance.clock.execute'))
              if (!role) {
                message.error('Save an intended role first.')
                return
              }
              const result = sendOperationalInvite(actor, user.id, businessId, role.id, scope, siteId ? [siteId] : [])
              if (!result.ok) message.error(result.error.message)
              else message.success(`Invitation sent. Link /invite/${String(result.data.inviteToken)}`)
            }}>Send invitation</Button>
            <Button onClick={() => { const result = resendOperationalInvite(actor, user.id); if (!result.ok) message.error(result.error.message); else message.success('Invitation resent. The previous link no longer applies after the new token is stored.') }}>Resend</Button>
            <Button onClick={() => { const result = cancelOperationalInvite(actor, user.id); if (!result.ok) message.error(result.error.message) }}>Cancel invitation</Button>
            <Button onClick={() => { const result = revokeOperationalInvite(actor, user.id); if (!result.ok) message.error(result.error.message); else message.success('Invitation revoked. The previous link no longer applies.') }}>Revoke invitation</Button>
            <Button onClick={() => { const result = expireOperationalInvite(actor, user.id); if (!result.ok) message.error(result.error.message) }}>Apply expiry fixture</Button>
            <Button onClick={() => {
              const intended = String(user.intendedRoleId ?? '')
              Modal.confirm({
                title: 'Assign role?',
                content: `Confirm ${String(user.title)} receives the intended role. The current account version is ${String(user.version)}.`,
                okText: 'Confirm',
                onOk: () => {
                  const result = assignRole(actor, user.id, intended, businessId, user.version)
                  if (!result.ok) message.error(result.error.message)
                  else message.success('Role grant is effective.')
                },
              })
            }}>Assign role</Button>
            <Button onClick={() => { const result = suspendOperationalUser(actor, user.id); if (!result.ok) message.error(result.error.message) }}>Suspend</Button>
            <Button onClick={() => { const result = restoreOperationalUser(actor, user.id); if (!result.ok) message.error(result.error.message) }}>Restore</Button>
          </Space>
          {user.inviteToken && user.status === 'INVITED' ? <p><Link to={`/invite/${String(user.inviteToken)}`}>Open simulated operational invitation</Link></p> : null}
        </Card>
      ))}
    </div>
  )
}

export function BuilderActivationPanel({ businessId, selectedIds = [] }: { businessId: string; selectedIds?: string[] }) {
  const { actor, revision } = useActor()
  void revision
  const [pending, setPending] = useState<{ id: string; next: 'ACTIVE' | 'INACTIVE'; label: string } | null>(null)
  const health = moduleHealth(actor, businessId).filter((row) => selectedIds.length === 0 || selectedIds.includes(row.id) || row.required.some((id) => selectedIds.includes(id)) || selectedIds.some((id) => row.id.startsWith('SUB-') && id.startsWith('MOD-')))
  const order = useMemo(() => dependencyOrder(health.filter((row) => row.id.startsWith('MOD-')).map((row) => row.id)), [health])
  const business = loadDb().collections.businesses.find((row) => row.id === businessId)
  const queued = readOfflineQueue().filter((item) => item.kind === 'clock' && item.status === 'PENDING').length
  return (
    <Card title="Activation" style={{ marginTop: 16 }}>
      <Typography.Paragraph>Activation uses the saved selection. A failed activation keeps the previous set. Dependencies are never purchased here.</Typography.Paragraph>
      <Typography.Paragraph>Dependency order: {order.cycle.length ? `Cycle ${order.cycle.join(', ')}` : order.order.join(' → ') || 'None'}</Typography.Paragraph>
      {health.map((row) => (
        <Card key={row.id} size="small" style={{ marginBottom: 8 }} title={`${row.id} · ${row.name} · ${row.state}`}>
          <p>Required: {row.required.join(', ') || 'None'}. Optional: {row.optional.join(', ') || 'None'}.</p>
          <p>Missing: {row.blockers.join(' ') || 'None'}. Owner: {row.owner}.</p>
          {row.blockers[0] ? <Link to={blockerRoute(row.blockers[0])}>Open setup</Link> : null}
          <Space wrap style={{ marginTop: 8 }}>
            <Button onClick={() => setPending({ id: row.id, next: 'ACTIVE', label: 'Activate' })}>Activate</Button>
            <Button onClick={() => setPending({ id: row.id, next: 'INACTIVE', label: 'Deactivate' })}>Deactivate</Button>
            <Button onClick={() => setPending({ id: row.id, next: 'ACTIVE', label: 'Reactivate' })}>Reactivate</Button>
          </Space>
        </Card>
      ))}
      <Modal
        open={Boolean(pending)}
        title={pending ? `${pending.label} ${pending.id}?` : 'Confirm'}
        okText={pending?.next === 'INACTIVE' ? 'Confirm deactivation' : 'Confirm'}
        cancelText="Cancel"
        onCancel={() => setPending(null)}
        onOk={() => {
          if (!pending) return
          const result = pending.id.startsWith('SUB-') ? changeSubmoduleState(actor, pending.id, pending.next, businessId) : changeModuleState(actor, pending.id, pending.next, businessId)
          setPending(null)
          if (!result.ok) message.error(result.error.message)
          else message.success(`${pending.id} is ${pending.next === 'ACTIVE' ? 'Active' : 'Inactive'}.`)
        }}
      >
        {pending?.id === 'MOD-031' && pending.next === 'INACTIVE' ? (
          <div>
            <p>Business: {String(business?.title ?? businessId)}</p>
            <p>Affected submodules: SUB-0046 and SUB-0047 stop new actions.</p>
            <p>Actions that stop: clock in, clock out, and corrections.</p>
            <p>Outstanding sync items: {queued}</p>
            <p>Authorized attendance history stays readable.</p>
          </div>
        ) : <p>The previous activation set stays in place if this change fails.</p>}
      </Modal>
    </Card>
  )
}
