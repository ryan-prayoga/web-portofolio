import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  server: process.env.VITE_PORTFOLIO_STATS === '1' ? { proxy: { '/_stats': 'http://127.0.0.1:8196' } } : undefined,
  plugins: [tailwindcss(), sveltekit()],
});
