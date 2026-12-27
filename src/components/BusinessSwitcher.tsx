import { Button, Drawer, Input, Modal, Select, Space, Typography } from 'antd'
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useActor } from '../context/actorContext'
import { allowedBusinesses, editorDirty, resolveWorkContext, selectBusiness } from '../store/context'
import { loadDb } from '../store/db'
import { message } from '../ui/message'

export function BusinessSwitcher({ mobile }: { mobile?: boolean }) {
  const { actor, revision } = useActor()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [pending, setPending] = useState<string | null>(null)
  const [chosen, setChosen] = useState<string | null>(null)
  void revision
  const db = loadDb()
  const context = resolveWorkContext(actor, db)
  const choices = allowedBusinesses(actor, db)
  const current = choices.find((row) => row.id === context.businessId)
  const tenant = db.collections.tenants.find((row) => row.id === context.tenantId)
  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return choices.filter((row) => !needle || String(row.title).toLowerCase().includes(needle) || String(row.ref).toLowerCase().includes(needle))
  }, [choices, query])

  if (actor.scope === 'SYSTEM') return null

  const label = current
    ? `${tenant?.title ?? 'Tenant'} · ${current.title} · ${String(current.workspaceState ?? current.status)}`
    : `${tenant?.title ?? 'Tenant'} · No business selected`

  const apply = (businessId: string) => {
    const business = choices.find((row) => row.id === businessId)
    if (!business) {
      message.error('This business is not available to the current account.')
      return
    }
    const finish = () => {
      setPending(businessId)
      const result = selectBusiness(actor, businessId)
      setPending(null)
      setOpen(false)
      if (!result.ok) {
        message.error(result.message)
        return
      }
      message.success(`Now working in ${business.title}`)
      if (String(business.workspaceState) === 'NOT_STARTED') navigate(`/businesses/${business.id}/setup`)
      else navigate(`/businesses/${business.id}`)
    }
    if (editorDirty()) {
      Modal.confirm({
        title: 'Discard unsaved edits?',
        content: 'Switching business discards only the unsaved editor changes.',
        okText: 'Discard and switch',
        cancelText: 'Keep editing',
        onOk: finish,
      })
      return
    }
    finish()
  }

  if (!choices.length) {
    const guidance = actor.id === 'first_admin' || actor.id === 'company_admin'
      ? 'No business yet. Open company setup to create the first business.'
      : 'No active business membership. Request access from the company administrator.'
    return <Typography.Text className="business-slot">{guidance}</Typography.Text>
  }

  if (mobile) {
    return (
      <>
        <Button onClick={() => setOpen(true)} aria-label="Current business" style={{ position: 'relative', zIndex: 2 }}>{current ? String(current.title) : 'Select business'}</Button>
        <Drawer title="Select business" placement="bottom" height="100%" open={open} onClose={() => setOpen(false)}>
          <Input.Search aria-label="Search businesses" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search businesses" />
          <Space orientation="vertical" style={{ width: '100%', marginTop: 12 }}>
            {filtered.map((row) => (
              <Button key={row.id} block type={chosen === row.id ? 'primary' : 'default'} onClick={() => setChosen(row.id)}>
                {row.title} · {String(row.workspaceState ?? row.status)}
              </Button>
            ))}
            <Button type="primary" disabled={!chosen || Boolean(pending)} onClick={() => chosen && apply(chosen)}>Select</Button>
          </Space>
        </Drawer>
      </>
    )
  }

  return (
    <div className="business-slot" aria-label="Current business">
      <Typography.Text className="topbar-label">{pending ? 'Switching…' : label}</Typography.Text>
      <Select
        showSearch
        aria-label="Switch business"
        style={{ minWidth: 200, width: 220 }}
        value={context.businessId ?? undefined}
        placeholder="Select business"
        optionFilterProp="label"
        options={choices.map((row) => ({ value: row.id, label: `${row.title} · ${row.ref}` }))}
        onChange={(value) => apply(value)}
        disabled={Boolean(pending)}
      />
    </div>
  )
}
