import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    include: ['tests/unit/**/*.test.{ts,tsx}'],
    environment: 'jsdom',
    restoreMocks: true,
    unstubGlobals: true,
    coverage: {
      provider: 'v8',
      include: ['src/**/*.{ts,tsx}', 'scripts/*.tsx'],
      exclude: ['**/*.d.ts', '**/*.types.ts', 'src/shared/types.ts'],
      reporter: ['text', 'html'],
      thresholds: { statements: 84, branches: 72, functions: 87, lines: 85 },
    },
  },
})
