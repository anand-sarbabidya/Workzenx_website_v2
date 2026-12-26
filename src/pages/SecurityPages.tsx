import { Alert, Space } from 'antd'
import { actorHas } from '../auth/actors'
import { useActor } from '../context/AppContext'
import { SchemaList } from '../engines/SchemaList'
import { LISTS } from '../metadata/lists'
import { downloadCsv, exportAuditCsv } from '../services/api'
import { message } from '../ui/message'

export function AuditTrailPage() {
  const { actor } = useActor()
  if (!actorHas(actor, 'audit.view')) return <Alert type="warning" showIcon message="Access denied" description="You cannot view the audit trail." />
  return (
    <Space orientation="vertical" style={{ width: '100%' }}>
      <SchemaList
        schema={LISTS.auditEvents}
        collection="auditEvents"
        exportLabel="Export Audit (CSV)"
        onExport={actorHas(actor, 'audit.export') ? async ({ search, filters }) => {
          const exported = await exportAuditCsv(actor, { search, filters })
          if (!exported.ok) {
            message.error(exported.error.message)
            return
          }
          downloadCsv('workzenx-audit.csv', exported.data)
          message.success('Audit export downloaded')
        } : undefined}
      />
    </Space>
  )
}
