import { Card, Descriptions, Typography } from 'antd'
import { useActor } from '../context/actorContext'
import { getCachedRecord, readCachedDb, displayRecordValue } from '../services/api'
import { StatusTag } from '../components/StatusTag'

export function MobileMePage() {
  const { actor } = useActor()
  const profile = actor.employeeId && actor.permissions.includes('workforce.employee.view')
    ? getCachedRecord(actor, 'employees', actor.employeeId)
    : null
  const db = readCachedDb()
  return (
    <Card>
      <Typography.Title level={3}>Me</Typography.Title>
      <Descriptions bordered column={1}>
        <Descriptions.Item label="Name">{actor.name}</Descriptions.Item>
        <Descriptions.Item label="Role">{actor.title}</Descriptions.Item>
        <Descriptions.Item label="Scope">{actor.scopeMeaning}</Descriptions.Item>
        {profile?.ok ? (
          <>
            <Descriptions.Item label="Job">{String(profile.data.jobTitle ?? '—')}</Descriptions.Item>
            <Descriptions.Item label="Status"><StatusTag value={String(profile.data.status)} /></Descriptions.Item>
            <Descriptions.Item label="Site">{displayRecordValue(db, profile.data, 'primarySiteId', profile.data.primarySiteId ?? profile.data.siteId)}</Descriptions.Item>
          </>
        ) : (
          <Descriptions.Item label="Employee record">This role is not linked to a readable employee profile.</Descriptions.Item>
        )}
      </Descriptions>
    </Card>
  )
}
