import type { ThemeConfig } from 'antd'

const shared: ThemeConfig = {
  token: {
    colorPrimary: '#0F6E6B',
    colorInfo: '#0F6E6B',
    colorSuccess: '#2F7D4A',
    colorWarning: '#B5812A',
    colorError: '#B42318',
    borderRadius: 10,
    fontFamily: '"Source Sans 3", "Segoe UI", sans-serif',
  },
}

export const lightTheme: ThemeConfig = {
  ...shared,
  token: {
    ...shared.token,
    colorBgLayout: '#F3F0E8',
    colorText: '#1C2423',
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

export const darkTheme: ThemeConfig = {
  ...shared,
  token: {
    ...shared.token,
    colorBgLayout: '#0E1615',
    colorText: '#E7F3F1',
  },
  components: {
    Layout: {
      headerBg: '#0B2422',
      siderBg: '#0B2422',
      bodyBg: '#0E1615',
    },
    Menu: {
      darkItemBg: '#0B2422',
      darkSubMenuItemBg: '#0B2422',
      darkItemSelectedBg: '#1E4A46',
    },
  },
}

export const workzenTheme = lightTheme
