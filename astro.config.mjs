// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// כתובת האתר הסופית. עדכנו כאן (או במשתנה הסביבה SITE_URL ב-Vercel) כשיהיה דומיין.
const site = process.env.SITE_URL || 'https://munchit.vercel.app';

export default defineConfig({
  site,
  trailingSlash: 'ignore',
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
  vite: { plugins: [tailwindcss()] },
  image: { layout: 'constrained', responsiveStyles: true },
});
