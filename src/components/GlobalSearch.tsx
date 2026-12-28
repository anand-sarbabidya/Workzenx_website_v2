import { SearchOutlined } from '@ant-design/icons'
import { Empty, Input, Modal, Typography } from 'antd'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useActor } from '../context/actorContext'
import { globalSearch, type SearchHit } from '../services/api'

export function GlobalSearch({ compact }: { compact: boolean }) {
  const { actor, revision } = useActor()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [result, setResult] = useState<{ key: string; hits: SearchHit[] }>({ key: '', hits: [] })
  const searchKey = open ? `${actor.id}|${revision}|${query}` : ''
  const hits = result.key === searchKey ? result.hits : []
  const loading = open && result.key !== searchKey

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    if (!open) return
    let cancelled = false
    globalSearch(actor, query).then((found) => {
      if (cancelled) return
      setResult({ key: searchKey, hits: found.ok ? found.data : [] })
    })
    return () => { cancelled = true }
  }, [actor, open, query, revision, searchKey])

  const go = (hit: SearchHit) => {
    setOpen(false)
    setQuery('')
    navigate(hit.path)
  }

  return (
    <>
      {/* Open on click or key press only: closing the modal returns focus here. */}
      <span className="global-search-trigger" onClick={() => setOpen(true)}>
        <Input
          readOnly
          className="no-print global-search"
          aria-label="Search records"
          aria-haspopup="dialog"
          prefix={<SearchOutlined />}
          placeholder={compact ? 'Search' : 'Search records  Ctrl+K'}
          onKeyDown={(event) => {
            if (event.ctrlKey || event.metaKey || event.altKey) return
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault()
              setOpen(true)
            } else if (event.key.length === 1) {
              event.preventDefault()
              setQuery(event.key)
              setOpen(true)
            }
          }}
          style={{ width: compact ? 120 : 240 }}
        />
      </span>
      <Modal open={open} title="Search" footer={null} onCancel={() => setOpen(false)} destroyOnHidden keyboard focusable={{ trap: true }}>
        <Input
          autoFocus
          allowClear
          aria-label="Search query"
          value={query}
          placeholder="Employee, room, task, asset, meeting, or audit ref"
          onChange={(event) => setQuery(event.target.value)}
        />
        <Typography.Paragraph type="secondary" style={{ marginTop: 8 }}>Results stay inside {actor.title} scope.</Typography.Paragraph>
        {loading ? <Typography.Text>Searching…</Typography.Text> : hits.length === 0 ? (
          <Empty description={query.trim() ? 'No records match this search in your scope.' : 'Type a name, reference, or title.'} />
        ) : (
          <div className="record-list">
            {hits.map((hit) => (
              <button key={`${hit.collection}-${hit.id}`} type="button" className="search-hit" onClick={() => go(hit)}>
                <strong>{hit.ref} · {hit.title}</strong>
                <span>{hit.collection}</span>
              </button>
            ))}
          </div>
        )}
      </Modal>
    </>
  )
}
