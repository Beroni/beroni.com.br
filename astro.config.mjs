// @ts-check
import { rename, rmdir } from 'node:fs/promises';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // Base das URLs absolutas: sitemap, canonical, hreflang e Open Graph.
  site: 'https://beroni.com.br',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    {
      name: 'localized-404',
      hooks: {
        // A Cloudflare usa o 404.html mais próximo do caminho solicitado.
        'astro:build:done': async ({ dir }) => {
          await rename(new URL('pt-br/404/index.html', dir), new URL('pt-br/404.html', dir));
          await rmdir(new URL('pt-br/404/', dir));
        },
      },
    },
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', 'pt-br': 'pt-BR' } },
      filter: (page) => !page.includes('/404'),
    }),
  ],
});
