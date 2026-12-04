// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: process.env.SITE_URL || undefined,
  publicDir: '../assets',
  build: { format: 'directory' },
  redirects: { '/portfolio': '/projects/', '/community': '/shoutouts/' },
});
