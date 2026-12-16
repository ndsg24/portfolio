import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

import { portfolioPages } from './scripts/portfolioPages'
import { siteUrl } from './src/i18n/profile'

export default defineConfig({
  base: siteUrl.pathname,
  plugins: [react(), portfolioPages()],
})
