import type { MessageInstance } from 'antd/es/message/interface'

let api: MessageInstance | null = null

export function bindMessage(next: MessageInstance): void {
  api = next
}

export const message = {
  success(content: string) {
    api?.success(content)
  },
  error(content: string) {
    api?.error(content)
  },
  warning(content: string) {
    api?.warning(content)
  },
  info(content: string) {
    api?.info(content)
  },
}
