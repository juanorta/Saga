import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Each POC branch is published to its own subpath (/Saga/poc-1/, /Saga/poc-2/…)
// so they can be compared side by side; CI passes the branch path in VITE_BASE.
//
// Keep the base unconditional — do NOT scope it to `command === 'build'`.
// `vite preview` runs as 'serve', so a build-only base makes preview host a
// prefixed bundle at the root and 404 every asset.
export default defineConfig({
  base: process.env.VITE_BASE ?? '/Saga/',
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
