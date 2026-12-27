import type { ThemeConfig } from 'antd'

const shared: ThemeConfig = {
  token: {
    colorPrimary: '#128C1E',
    colorInfo: '#128C1E',
    colorSuccess: '#128C1E',
    colorWarning: '#B5812A',
    colorError: '#B42318',
    colorLink: '#0E7A16',
    borderRadius: 12,
    fontFamily: '"Plus Jakarta Sans", "Segoe UI", sans-serif',
  },
}

export const lightTheme: ThemeConfig = {
  ...shared,
  token: {
    ...shared.token,
    colorBgLayout: '#F4F7F4',
    colorBgContainer: '#FFFFFF',
    colorText: '#122016',
    colorBorder: '#E3EAE3',
  },
  components: {
    Layout: {
      headerBg: '#0B2412',
      siderBg: '#0B2412',
      bodyBg: '#F4F7F4',
    },
    Menu: {
      darkItemBg: '#0B2412',
      darkSubMenuItemBg: '#0B2412',
      darkItemSelectedBg: '#163D22',
      darkItemSelectedColor: '#B6F5A8',
      darkItemColor: '#E7F6EA',
      itemBorderRadius: 10,
    },
    Button: {
      borderRadius: 999,
      controlHeight: 36,
    },
    Card: {
      borderRadiusLG: 16,
    },
  },
}

export const darkTheme: ThemeConfig = {
  ...shared,
  token: {
    ...shared.token,
    colorPrimary: '#1DB954',
    colorInfo: '#1DB954',
    colorLink: '#8CFF7A',
    colorBgLayout: '#07110A',
    colorBgContainer: '#102016',
    colorText: '#F3FBF4',
    colorBorder: '#24402C',
  },
  components: {
    Layout: {
      headerBg: '#06140C',
      siderBg: '#06140C',
      bodyBg: '#07110A',
    },
    Menu: {
      darkItemBg: '#06140C',
      darkSubMenuItemBg: '#06140C',
      darkItemSelectedBg: '#163D22',
      darkItemSelectedColor: '#B6F5A8',
      darkItemColor: '#E7F6EA',
      itemBorderRadius: 10,
    },
    Button: {
      borderRadius: 999,
      controlHeight: 36,
    },
    Card: {
      borderRadiusLG: 16,
    },
  },
}

export const workzenTheme = lightTheme
