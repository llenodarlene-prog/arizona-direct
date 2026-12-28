import { defineConfig } from 'astro/config';
import { site } from './src/data/site.mjs';

export default defineConfig({
  site: site.url,
  trailingSlash: 'always',
  devToolbar: { enabled: false },
});
