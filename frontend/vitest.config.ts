import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { sharedResolveAliases } from './vite.config';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: sharedResolveAliases,
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/infrastructure/test/setupTests.ts'],
    include: ['src/**/*.test.{ts,tsx}', 'tests/**/*.test.{ts,tsx}'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json-summary', 'lcov'],
      include: ['src/domain/**/*.ts', 'src/application/**/*.ts'],
      exclude: [
        'src/domain/ports/**/*.ts',
        'src/domain/models/tenant.ts',
        'src/domain/models/api.ts',
        '**/*.test.ts',
      ],
      thresholds: {
        lines: 80,
        functions: 80,
        branches: 80,
        statements: 80,
      },
    },
  },
});
