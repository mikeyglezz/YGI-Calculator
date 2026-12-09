/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [tailwindcss(), react()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/setupTests.ts',
    // The end-to-end tests run with Playwright, not Vitest.
    exclude: ['e2e/**', 'node_modules/**'],
    coverage: {
      include: ['src/hooks/**', 'src/components/**'],
      exclude: ['**/*.stories.tsx', '**/index.ts', '**/__snapshots__/**'],
    },
  },
});
