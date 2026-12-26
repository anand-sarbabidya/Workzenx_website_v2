import { SearchOutlined } from '@ant-design/icons'
import { Empty, Input, Modal, Typography } from 'antd'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useActor } from '../context/AppContext'
import { globalSearch, type SearchHit } from '../services/api'

export function GlobalSearch({ compact }: { compact: boolean }) {
  const { actor } = useActor()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [hits, setHits] = useState<SearchHit[]>([])
  const [loading, setLoading] = useState(false)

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
    setLoading(true)
    globalSearch(actor, query).then((result) => {
      if (cancelled) return
      setHits(result.ok ? result.data : [])
      setLoading(false)
    })
    return () => { cancelled = true }
  }, [actor, open, query])

  const go = (hit: SearchHit) => {
    setOpen(false)
    setQuery('')
    navigate(hit.path)
  }

  return (
    <>
      <Input
        readOnly
        className="no-print"
        aria-label="Search records"
        prefix={<SearchOutlined />}
        placeholder={compact ? 'Search' : 'Search records  Ctrl+K'}
        onFocus={() => setOpen(true)}
        onClick={() => setOpen(true)}
        style={{ width: compact ? 120 : 240 }}
      />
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
