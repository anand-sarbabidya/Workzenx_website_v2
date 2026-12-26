import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'react', test: /node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/ },
            { name: 'antd-icons', test: /node_modules[\\/]@ant-design[\\/]/ },
            { name: 'antd-rc', test: /node_modules[\\/](@rc-component|rc-)[^\\/]*[\\/]/ },
            { name: 'antd-data', test: /node_modules[\\/]antd[\\/](es|lib)[\\/](table|tree|tree-select|cascader|calendar|date-picker|time-picker|upload|transfer|mentions)[\\/]/ },
            { name: 'antd', test: /node_modules[\\/]antd[\\/]/ },
            { name: 'charts', test: /node_modules[\\/](recharts|d3-|victory-)/ },
          ],
        },
      },
    },
  },
  server: {
    host: '127.0.0.1',
    port: 4317,
    strictPort: true,
  },
  preview: {
    host: '127.0.0.1',
    port: 4317,
    strictPort: true,
  },
})
