import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://yetanother.games',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      // /yadc/ is an unlisted preview (noindex) until it ships.
      filter: (page) => !page.endsWith('/404/') && !page.endsWith('/daily/') && !page.endsWith('/yadc/'),
      customPages: ['https://yetanother.games/play/'],
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en',
          de: 'de',
          es: 'es',
          fr: 'fr',
          ja: 'ja',
          pt: 'pt',
        },
      },
    }),
  ],
});
