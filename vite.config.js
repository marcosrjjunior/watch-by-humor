import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: './', // GitHub Pages serves the app from /watch-by-humor/
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      filename: 'service-worker.js', // same name as the original build, so it replaces it
      manifest: false, // served from public/manifest.json
      workbox: { globPatterns: ['**/*.{js,css,html,png,ico}'] },
    }),
  ],
  server: { port: 3000, strictPort: true },
  preview: { port: 3000, strictPort: true },
  test: {
    environment: 'jsdom',
    globals: true,
  },
})
