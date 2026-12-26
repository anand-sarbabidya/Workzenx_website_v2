import { Button, Result } from 'antd'
import { useNavigate } from 'react-router-dom'

export function ForbiddenView({ detail }: { detail?: string }) {
  const navigate = useNavigate()
  return (
    <Result
      status="403"
      title="403 Forbidden"
      subTitle={detail || 'This page is outside the current actor’s access.'}
      extra={<Button type="primary" onClick={() => navigate('/')}>Back to My Dashboard</Button>}
    />
  )
}

export function MissingView() {
  const navigate = useNavigate()
  return (
    <Result
      status="404"
      title="Page not found"
      subTitle="That address is not part of this workspace."
      extra={<Button type="primary" onClick={() => navigate('/')}>Back to My Dashboard</Button>}
    />
  )
}
