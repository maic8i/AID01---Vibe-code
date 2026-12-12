import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// 2 bản: index.html (bám Figma PX 19), mobbin.html (tham khảo Mobbin + component-gallery)
export default defineConfig({ plugins: [react()], server: { port: 5174 }, build: { rollupOptions: { input: ['index.html', 'mobbin.html'] } } })
