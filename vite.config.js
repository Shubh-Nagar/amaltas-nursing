import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// Photos/PDFs are requested from /media/… and proxied to the old site (it has no HTTPS).
// vercel.json does the same in production; see ASSET_BASE in src/config/site.js.
const mediaProxy = {
  '/media': {
    target: 'http://amaltasgroup.co.in',
    changeOrigin: true,
    rewrite: (path) => path.replace(/^\/media/, '/nursing'),
  },
};

// VITE_BASE lets the site be served from a sub-folder, e.g. VITE_BASE=/nursing/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    base: env.VITE_BASE || '/',
    plugins: [react()],
    server: { proxy: mediaProxy },
    preview: { proxy: mediaProxy },
  };
});
