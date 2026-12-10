import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://injokern.github.io',
  base: '/siarete',
  output: 'static',
  build: {
    assets: '_assets',
  },
  vite: {
    server: {
      watch: {
        ignored: [
          '**/.git/**',
          '**/node_modules/**',
          '**/.astro/**',
          '**/dist/**',
          '**/.verifyfix/**',
          '**/.diagshot/**',
          '**/.navcheck/**',
          '**/.a11ycheck/**',
        ],
      },
    },
  },
});
