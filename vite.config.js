import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  server: { host: '127.0.0.1', port: 5174, strictPort: true },
  preview: { host: '127.0.0.1', port: 4173, strictPort: true },
  test: {
    environment: 'jsdom',
    setupFiles: ['src/__test__/setup.js'],
    coverage: {
      include: ['src/**/*.{js,jsx}'],
      exclude: ['src/__test__/**', 'src/main.jsx'],
      reporter: ['text', 'lcov'],
    },
  },
});
