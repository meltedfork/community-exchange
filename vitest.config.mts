import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

// Separate from vite.config.mts so tests don't need vite-plugin-ruby or the
// dev server settings. The ~ alias matches what vite-plugin-ruby sets up.
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '~': fileURLToPath(new URL('./app/javascript', import.meta.url)),
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./app/javascript/test/setup.js'],
    include: ['app/javascript/**/*.test.{js,jsx}'],
    css: false,
  },
})
