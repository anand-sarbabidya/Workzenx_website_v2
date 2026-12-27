import { Alert, Space, Typography } from 'antd'
import { Link } from 'react-router-dom'
import { actorHas } from '../auth/actors'
import { routeAccess } from '../auth/access'
import { useActor } from '../context/actorContext'
import { getCachedRecord } from '../services/api'
import type { DemoRecord } from '../types/domain'
import { StatusTag } from './StatusTag'

export function HandoffNote({ assignment }: { assignment: DemoRecord }) {
  const { actor } = useActor()
  const requestId = assignment.serviceRequestId ? String(assignment.serviceRequestId) : ''
  if (!requestId) return null
  const loaded = getCachedRecord(actor, 'serviceRequests', requestId)
  const canTriage = routeAccess(actor, `/fac/triage/${requestId}`) === 'ok'
  const canView = actorHas(actor, 'facility.request.view') && loaded.ok
  const request = loaded.ok ? loaded.data : null

  if (!canView) {
    return (
      <Alert
        className="handoff-note"
        type="info"
        showIcon
        title="Next team: Facility"
        description="This room has a facility handoff. The request stays with the facility team until they triage it."
      />
    )
  }

  const href = canTriage ? `/fac/triage/${requestId}` : `/m/serviceRequests/${requestId}`
  return (
    <div className="handoff-note">
      <Space wrap>
        <Typography.Text strong>{String(request?.ref ?? 'Facility request')}</Typography.Text>
        {request ? <StatusTag value={request.status} /> : null}
      </Space>
      <Typography.Paragraph style={{ margin: '8px 0' }}>
        {canTriage
          ? 'Facility owns the next action on this request.'
          : 'Facility owns triage. You can open the request you are allowed to see.'}
      </Typography.Paragraph>
      <Link to={href}>{canTriage ? `Open ${String(request?.ref ?? 'triage record')}` : `Open ${String(request?.ref ?? 'request')}`}</Link>
    </div>
  )
}
