// @ts-check
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// https://covelointelligence.com — custom domain, so no `base` path.
export default defineConfig({
	site: 'https://covelointelligence.com',
	integrations: [sitemap()],
});
