import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { business } from './src/data/site.ts';

export default defineConfig({
  site: 'https://www.tcdecksutah.com',
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'always' },
  integrations: [sitemap({ filter: (page) => !page.includes('/thank-you') && !page.includes('/design-guide/download') && (business.bookingUrl || !page.includes('/schedule-estimate')) })],
});
