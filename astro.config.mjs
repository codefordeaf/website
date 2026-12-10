import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { buildFontSubsets } from './scripts/subset-font.mjs';

export default defineConfig({
  site: process.env.SITE_URL || 'https://codefordeaf.pages.dev/',
  output: 'static',
  vite: { plugins: [tailwindcss()] },
  integrations: [{
    name: 'project-font-subsets',
    hooks: { 'astro:build:done': buildFontSubsets },
  }],
  devToolbar: { enabled: false },
});
