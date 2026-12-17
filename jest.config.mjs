/** @type {import('jest').Config} */
export default {
  testEnvironment: 'jsdom',
  testMatch: ['<rootDir>/tests/**/*.test.ts', '<rootDir>/tests/**/*.test.tsx'],
  setupFilesAfterEnv: ['<rootDir>/tests/setup.ts'],
  restoreMocks: true,
  transform: {
    '^.+\\.tsx?$': [
      '@swc/jest',
      {
        jsc: {
          target: 'es2022',
          parser: { syntax: 'typescript', tsx: true },
          transform: {
            react: { runtime: 'automatic' },
            optimizer: { globals: { vars: { 'import.meta.env.BASE_URL': JSON.stringify('/') } } },
          },
        },
      },
    ],
  },
  moduleNameMapper: {
    '\\.css$|\\.frag\\?raw$': '<rootDir>/tests/helpers/asset.ts',
    '^react-dom/server$': 'react-dom/server.node',
  },
  coverageProvider: 'v8',
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    'scripts/*.tsx',
    '!**/*.d.ts',
    '!**/*.types.ts',
    '!src/shared/types.ts',
  ],
  coverageReporters: ['text', 'html'],
  coverageThreshold: { global: { statements: 84, branches: 72, functions: 87, lines: 85 } },
}
