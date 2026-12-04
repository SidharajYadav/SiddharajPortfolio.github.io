/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Project-site URL: https://sidharajyadav.github.io/SiddharajPortfolio.github.io1/
const BASE_PATH = '/SiddharajPortfolio.github.io1/';

export default defineConfig({
  base: BASE_PATH,
  plugins: [react()],
  build: {
    // three.js lives in a lazily imported chunk (src/three/*) that exceeds the default 500 kB warning.
    // Avoid manualChunks for it: grouping shared deps there makes the entry modulepreload the whole chunk.
    chunkSizeWarningLimit: 1100,
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    css: false,
    include: ['src/**/*.test.{ts,tsx}'],
  },
});
