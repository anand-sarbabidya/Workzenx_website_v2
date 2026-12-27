import { Alert, Button, Card, Form, Input, Typography } from 'antd'
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useActor } from '../context/actorContext'
import { acceptInvitation, readInvitation, signInFirstAdmin } from '../services/api'

export function AcceptInvitationPage() {
  const { token = '' } = useParams()
  const navigate = useNavigate()
  const loaded = readInvitation(token)
  const [error, setError] = useState<string | null>(loaded.ok ? null : loaded.error.message)
  const [done, setDone] = useState(false)
  const invitation = loaded.ok ? loaded.data : null
  if (error) return <main className="onboarding-page"><Alert type="error" title={error} description="Ask the platform administrator to resend the invitation if it expired." /></main>
  if (done) {
    return (
      <main className="onboarding-page">
        <Card>
          <Typography.Title level={3}>Account activated</Typography.Title>
          <Typography.Paragraph>Your administrator account is Active. Company setup can open after you sign in. Business creation, property configuration, and attendance stay unavailable because those permissions were not granted.</Typography.Paragraph>
          <Button type="primary" onClick={() => navigate('/sign-in')}>Continue to sign in</Button>
        </Card>
      </main>
    )
  }
  if (!invitation) return <main className="onboarding-page"><Card loading /></main>
  return (
    <main className="onboarding-page">
      <Card>
        <Typography.Title level={3}>Accept first-administrator invitation</Typography.Title>
        <Typography.Paragraph>This link activates the first administrator only. It does not activate the tenant and it does not send email.</Typography.Paragraph>
        <Form layout="vertical" onFinish={async (values) => {
          const result = await acceptInvitation(token, {
            email: String(invitation.email),
            displayName: String(values.displayName ?? ''),
            credential: String(values.credential ?? ''),
            confirm: String(values.confirm ?? ''),
          })
          if (!result.ok) setError(result.error.message)
          else setDone(true)
        }}>
          <Form.Item label="Email">
            <Input value={String(invitation.email)} readOnly aria-label="Email" />
          </Form.Item>
          <Form.Item name="displayName" label="Display name" initialValue={String(invitation.displayName ?? '')} rules={[{ required: true, message: 'Enter a display name.' }]}>
            <Input />
          </Form.Item>
          <Form.Item name="credential" label="Demo credential" rules={[{ required: true, message: 'Enter the demo credential.' }]}>
            <Input.Password aria-label="Demo credential" />
          </Form.Item>
          <Form.Item name="confirm" label="Confirm demo credential" rules={[{ required: true, message: 'Confirm the demo credential.' }]}>
            <Input.Password aria-label="Confirm demo credential" />
          </Form.Item>
          <Button type="primary" htmlType="submit">Accept invitation</Button>
        </Form>
      </Card>
    </main>
  )
}

export function SignInPage() {
  const navigate = useNavigate()
  const { enterFirstAdmin } = useActor()
  const [error, setError] = useState<string | null>(null)
  return (
    <main className="onboarding-page">
      <Card>
        <Typography.Title level={3}>Sign in</Typography.Title>
        <Typography.Paragraph>Use the first administrator email and the demo credential set during acceptance. A failed sign-in does not say which value was wrong.</Typography.Paragraph>
        {error ? <Alert type="error" title={error} style={{ marginBottom: 12 }} /> : null}
        <Form layout="vertical" onFinish={async (values) => {
          const result = await signInFirstAdmin(String(values.email ?? ''), String(values.credential ?? ''))
          if (!result.ok) {
            setError('Sign-in failed. Check the email and credential and try again.')
            return
          }
          enterFirstAdmin()
          navigate('/onboarding/ready')
        }}>
          <Form.Item name="email" label="Email" rules={[{ required: true }]}><Input aria-label="Sign-in email" /></Form.Item>
          <Form.Item name="credential" label="Demo credential" rules={[{ required: true }]}><Input.Password aria-label="Sign-in credential" /></Form.Item>
          <Button type="primary" htmlType="submit">Sign in</Button>
        </Form>
        <Typography.Paragraph style={{ marginTop: 16 }}><Link to="/">Return to the demo workspace</Link></Typography.Paragraph>
      </Card>
    </main>
  )
}

export function AdminReadyPage() {
  return (
    <Card>
      <Typography.Title level={3}>Administrator account is Active</Typography.Title>
      <Typography.Paragraph>Company setup can open without a business. These setup tasks remain unavailable:</Typography.Paragraph>
      <ul>
        <li>Business creation waits until the tenant is Active and a later setup step records the company profile.</li>
        <li>Property configuration needs a hotel configuration permission that this invitation did not grant.</li>
        <li>Attendance stays unavailable because Attendance was not entitled and no attendance permission was granted.</li>
      </ul>
      <Link to="/company">Open company setup</Link>
    </Card>
  )
}
