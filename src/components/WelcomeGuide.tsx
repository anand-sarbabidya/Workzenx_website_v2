import { Button, Modal, Typography } from 'antd'
import { useState } from 'react'

export const WELCOME_KEY = 'workzenx.ui.welcome'

export function WelcomeGuide() {
  const [open, setOpen] = useState(() => localStorage.getItem(WELCOME_KEY) !== 'seen')

  const dismiss = () => {
    localStorage.setItem(WELCOME_KEY, 'seen')
    setOpen(false)
  }

  return (
    <>
      <Button className="guide-btn no-print" onClick={() => setOpen(true)}>Demo guide</Button>
      <Modal
        open={open}
        title="Welcome to WorkzenX"
        onCancel={dismiss}
        keyboard
        focusable={{ trap: true }}
        destroyOnHidden
        footer={[
          <Button key="download" href="/workzenx_compiled_app.zip" download="workzenx_compiled_app.zip">Download zip</Button>,
          <Button key="start" type="primary" onClick={dismiss}>Start exploring</Button>,
        ]}
      >
        <Typography.Paragraph>
          <strong>One Platform. Every Operation.</strong> WorkzenX is a shared operations workspace for hospitality sites: workforce, rooms, facilities, meetings, approvals, and integrations.
        </Typography.Paragraph>
        <Typography.Paragraph>
          Use the <strong>Actor</strong> switcher in the header to move among the 14 actors. The sidebar, dashboard, data scope, and action buttons follow the person you select.
        </Typography.Paragraph>
        <Typography.Paragraph>
          <strong>Test Flows</strong> is under Demo tools, and also in the header of the field layout. It walks the attendance, housekeeping, facility, meeting, and approval journeys. Turn on <strong>Mobile View</strong>, then switch to Employee, Housekeeping Staff, or Facility Technician to preview the field layout.
        </Typography.Paragraph>
        <Typography.Paragraph>
          <strong>Dev / QA</strong> sits in the toolbar at the bottom of the page. Use it for latency, empty, 403, 409, and offline checks.
        </Typography.Paragraph>
        <Typography.Paragraph style={{ marginBottom: 0 }}>
          <strong>Reset Demo Data</strong> restores the seeded Harborline workspace and clears changes saved in this browser.
        </Typography.Paragraph>
      </Modal>
    </>
  )
}
