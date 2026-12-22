import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://symfiony.vanevaan.my.id',
  output: 'static',
  i18n: { defaultLocale: 'id', locales: ['id', 'en', 'ja'], routing: { prefixDefaultLocale: false } },
  trailingSlash: 'ignore',
  build: { format: 'directory', inlineStylesheets: 'never' },
});
