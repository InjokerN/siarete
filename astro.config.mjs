import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://injokern.github.io',
  base: '/siarete',
  output: 'static',
  build: {
    assets: '_assets',
  },
});
