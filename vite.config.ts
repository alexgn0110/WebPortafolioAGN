/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Settings for the build (Vite) and the tests (Vitest).
export default defineConfig({
  // The site lives in a sub-folder on GitHub Pages, so every file URL starts with this path.
  base: '/WebPortafolioAGN/',
  plugins: [react()],
  build: {
    // Modern browsers only: smaller output, no old-browser workarounds.
    target: 'es2022',
    sourcemap: false,
    rollupOptions: {
      output: {
        // Puts React in its own file so browsers can keep it cached between deploys.
        manualChunks(id) {
          if (/[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/.test(id)) return 'react';
        },
      },
    },
  },
  test: {
    // A simulated browser so components can be rendered inside the tests.
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    // Keeps readable class names in tests.
    css: { modules: { classNameStrategy: 'non-scoped' } },
  },
});
