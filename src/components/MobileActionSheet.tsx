import { Button, Drawer, Space } from 'antd'
import { useState, type ReactNode } from 'react'
import { useActor } from '../context/AppContext'
import { isMobileActor, useUi } from '../context/UiContext'

export type SheetAction = {
  key: string
  label: string
  primary?: boolean
  danger?: boolean
  onClick: () => void
}

export function MobileActionSheet({ actions, fallback }: { actions: SheetAction[]; fallback: ReactNode }) {
  const { actor } = useActor()
  const { mobilePreview } = useUi()
  const [open, setOpen] = useState(false)
  const fieldMobile = mobilePreview && isMobileActor(actor.id)
  if (!fieldMobile || actions.length === 0) return <>{fallback}</>

  return (
    <>
      <Button type="primary" block className="touch-action" onClick={() => setOpen(true)}>Actions</Button>
      <Drawer
        title="Actions"
        placement="bottom"
        open={open}
        onClose={() => setOpen(false)}
        size={Math.min(420, 120 + actions.length * 56)}
        destroyOnHidden
        keyboard
        focusable={{ trap: true }}
        getContainer={() => document.querySelector('.phone-frame') ?? document.body}
      >
        <Space orientation="vertical" style={{ width: '100%' }}>
          {actions.map((action) => (
            <Button
              key={action.key}
              block
              size="large"
              type={action.primary ? 'primary' : 'default'}
              danger={action.danger}
              onClick={() => {
                setOpen(false)
                action.onClick()
              }}
            >
              {action.label}
            </Button>
          ))}
        </Space>
      </Drawer>
    </>
  )
}
