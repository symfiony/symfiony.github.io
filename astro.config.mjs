import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://symfiony.vanevaan.my.id',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory', inlineStylesheets: 'never' },
});
