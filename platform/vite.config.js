import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

// Platform gom 2 vùng ngoài thư mục này: foundation/ (DS) và product/ (tính năng).
export const shared = {
  plugins: [react()],
  resolve: {
    alias: {
      '@foundation': fileURLToPath(new URL('../foundation', import.meta.url)),
      '@tn02': fileURLToPath(new URL('../product/tn02', import.meta.url)),
    },
    // file ngoài platform/ vẫn dùng react, antd trong platform/node_modules
    dedupe: ['react', 'react-dom', 'antd', '@ant-design/icons'],
  },
}

// 2 bản: index.html (trang handoff + prototype), mobbin.html (tham khảo Mobbin)
export default defineConfig({ ...shared, publicDir: '../foundation/public', server: { port: 5174 }, build: { rollupOptions: { input: ['index.html', 'mobbin.html'] } } })
