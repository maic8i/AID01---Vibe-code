// Build riêng cho file HTML đơn (build_single.py): chỉ trang handoff, gộp hết JS vào 1 file.
import { defineConfig } from 'vite'
import { shared } from './vite.config.js'
export default defineConfig({
  ...shared,
  publicDir: false,
  build: { outDir: 'dist-single', emptyOutDir: true, cssCodeSplit: false, assetsInlineLimit: 0, rollupOptions: { input: 'index.html', output: { inlineDynamicImports: true } } },
})
