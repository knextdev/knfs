// @filename: svelte.config.js
import { mdsvex } from 'mdsvex';
import adapter from '@sveltejs/adapter-auto';
import lucidePreprocess from "vite-plugin-lucide-preprocess";
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
  preprocess: [lucidePreprocess(), vitePreprocess(), mdsvex()],

  kit: {
    adapter: adapter(),
    alias: {
      "@/*": "./src/*"
    },
    prerender: {
      entries: ['*']
    },
  },
  extensions: ['.svelte', '.svx']
};

export default config;
