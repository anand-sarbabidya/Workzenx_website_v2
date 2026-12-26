import type { ThemeConfig } from 'antd'

export const workzenTheme: ThemeConfig = {
  token: {
    colorPrimary: '#0F6E6B',
    colorInfo: '#0F6E6B',
    colorSuccess: '#2F7D4A',
    colorWarning: '#B5812A',
    colorError: '#B42318',
    colorBgLayout: '#F3F0E8',
    colorText: '#1C2423',
    borderRadius: 10,
    fontFamily: '"Source Sans 3", "Segoe UI", sans-serif',
  },
  components: {
    Layout: {
      headerBg: '#12302E',
      siderBg: '#12302E',
      bodyBg: '#F3F0E8',
    },
    Menu: {
      darkItemBg: '#12302E',
      darkSubMenuItemBg: '#12302E',
      darkItemSelectedBg: '#1E4A46',
    },
  },
}
