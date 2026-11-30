import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

const { PUBLIC_SITE_URL } = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), '');

export default defineConfig({
  site: PUBLIC_SITE_URL || 'https://optica.netlify.app',
  integrations: [react(), sitemap({ filter: (url) => !url.includes('/carrito') })],
  trailingSlash: 'ignore',
});
