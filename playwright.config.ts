import { defineConfig } from '@playwright/test'

const baseURL = 'http://127.0.0.1:4173'
export default defineConfig({
  testDir: 'tests/e2e',
  testMatch: '**/*.spec.ts',
  use: { baseURL, locale: 'en-US', reducedMotion: 'reduce' },
  webServer: {
    command: 'npm run preview -- --port 4173 --strictPort',
    url: baseURL,
  },
})
