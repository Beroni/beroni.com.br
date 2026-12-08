// @ts-check
import { defineConfig } from 'astro/config';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // Troque pelo domínio final (usado no sitemap, nas tags hreflang e no Open Graph).
  site: 'https://beroni.com.br',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
