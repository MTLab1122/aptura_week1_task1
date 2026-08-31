// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://mtlab1122.github.io',
  base: '/aptura_week1_task1/',
  vite: {
    plugins: [tailwindcss()],
  },
});
