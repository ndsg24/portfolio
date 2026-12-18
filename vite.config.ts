import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

import { portfolioPages } from './scripts/portfolioPages.tsx'
import { siteUrl } from './src/i18n/profile.ts'

import headers from './scripts/securityHeaders.json' with { type: 'json' }

export default defineConfig({
  server: { host: '127.0.0.1', cors: false },
  preview: { host: '127.0.0.1', headers },
  base: siteUrl.pathname,
  build: { cssCodeSplit: false },
  plugins: [react(), portfolioPages()],
})
