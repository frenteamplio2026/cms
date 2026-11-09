import { defineConfig } from 'astro/config';
import vue from '@astrojs/vue';

// SITE_URL/BASE_PATH permiten desplegar en github.io/<repo> hasta tener dominio propio.
export default defineConfig({
  site: process.env.SITE_URL || 'https://frenteamplio.info',
  base: process.env.BASE_PATH || '/',
  devToolbar: {
    enabled: false,
  },
  integrations: [vue()],
});
