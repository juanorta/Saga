import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages serves this repo under /Saga/. Keep the base unconditional so
// dev, `vite preview`, and production all resolve assets identically —
// scoping it to `command === 'build'` breaks preview, which runs as 'serve'
// and would host a /Saga/-prefixed bundle at the root.
export default defineConfig({
  base: '/Saga/',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  server: {
    host: true,
    port: 5173,
  },
})
