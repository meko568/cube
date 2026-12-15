import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves project sites under /<repo-name>/, so assets and
  // routes need that prefix. The deploy workflow sets VITE_BASE_PATH to
  // "/<repo-name>/"; everywhere else (local dev, Netlify/Vercel, a custom
  // domain) it's unset and we fall back to "/".
  base: process.env.VITE_BASE_PATH || '/',
});
