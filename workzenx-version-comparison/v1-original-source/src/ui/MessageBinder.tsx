import { App } from 'antd'
import { useEffect } from 'react'
import { bindMessage } from './message'

export function MessageBinder() {
  const { message } = App.useApp()
  useEffect(() => {
    bindMessage(message)
  }, [message])
  return null
}
