import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Vite 配置 — 猫娘工程师风，简洁至上 (KISS)
// shadcn/ui + Tailwind v4 接入：tailwindcss() 插件零配置 + @ 路径别名
export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? '/joycomic-website/' : '/',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    host: true,
    port: 5173,
    open: false,
  },
  build: {
    outDir: 'dist',
    // 代码压缩与分包由 Vite 默认处理，不过度配置 (YAGNI)
  },
})
