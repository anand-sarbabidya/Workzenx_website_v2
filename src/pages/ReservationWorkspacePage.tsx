import { Alert, Card, Typography } from 'antd'
import { useEffect } from 'react'
import { useActor } from '../context/actorContext'
import { resolveWorkContext } from '../store/context'
import { loadDb, loadSession } from '../store/db'
import { actorHas } from '../auth/actors'
import { recordWorkspaceAccess } from '../store/invitations'

export function ReservationWorkspacePage() {
  const { actor } = useActor()
  const db = loadDb()
  const context = resolveWorkContext(actor, db)
  const business = db.collections.businesses.find((row) => row.id === context.businessId)
  const property = db.collections.properties.find((row) => row.businessId === context.businessId && row.status === 'ACTIVE')
  const user = db.collections.users.find((row) => row.id === actor.userId)
  const operational = loadSession()?.kind === 'operational'
  const allowed = Boolean(operational && user?.grantEffective === true && actorHas(actor, 'reservations.manage'))
  useEffect(() => {
    if (allowed && user) recordWorkspaceAccess(user.id)
  }, [allowed, user])
  if (!operational) {
    return <Alert type="warning" showIcon title="Sign in with the operational account" description="The reservation workspace opens after the authorized account signs in." />
  }
  if (!allowed) {
    return <Alert type="warning" showIcon title="Reservation workspace is closed" description="The account is Active. The role stays ineffective until an administrator assigns it. Administration is not shown here." />
  }
  return (
    <Card title="Reservation workspace">
      <Typography.Paragraph>{actor.name} · {business?.title ?? 'No business'} · {property ? `${property.title} (${property.ref})` : 'No active property'}</Typography.Paragraph>
      <Typography.Paragraph>Next responsibility: review Harbor reservation context for the current business date {String(property?.businessDate ?? 'not set')}. Creating a reservation stays outside this simulation.</Typography.Paragraph>
      <Alert type="info" showIcon title="Scope" description="This workspace shows the authorized reservation home. It does not create a reservation, take a payment, or open platform menus." />
    </Card>
  )
}
