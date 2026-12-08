// @ts-check
import { defineConfig } from 'astro/config';

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://green-tea.expressive-tea.io',
  trailingSlash: 'always',
  integrations: [mdx(), sitemap()]
});
