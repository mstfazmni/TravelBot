import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Keep reading the existing REACT_APP_ settings.
  envPrefix: ['VITE_', 'REACT_APP_'],
  server: { port: 3000 },
  // Same output folder Create React App used, so existing hosting settings keep working.
  build: { outDir: 'build' },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/setupTests.js',
  },
});
