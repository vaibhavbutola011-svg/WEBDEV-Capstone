import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { pageMeta, decorateShell } from './server/meta.mjs';

/* The same head the Express server writes, in the same words, on the dev port too.
   Without this the two hosts disagree about what a page is called: a crawler checked against
   127.0.0.1:5178 would see the site-wide fallback while the built app on 4319 is telling the truth.
   The dev server has no database of its own, so for a product URL it asks the API that already
   answers /api — and if that API is not up, it falls back to the generic head rather than holding
   the page hostage. */
const API_IN_DEV = process.env.AUREVIA_API || 'http://127.0.0.1:4319';
const DEV_HOST = '127.0.0.1:5178';

async function productForDev(pathname) {
  const wanted = /^\/product\/([^/]+)\/?$/.exec(pathname);
  if (!wanted) return undefined;
  try {
    const response = await fetch(`${API_IN_DEV}/api/products/${decodeURIComponent(wanted[1])}`,
      { signal: AbortSignal.timeout(400) });
    if (!response.ok) return undefined;
    return (await response.json()).product;
  } catch {
    return undefined;
  }
}

function crawlerHead() {
  return {
    name: 'noir-atelier-head',
    apply: 'serve',
    enforce: 'post',
    transformIndexHtml: {
      order: 'post',
      async handler(html, ctx) {
        /* originalUrl is the address that was asked for; path is the file Vite resolved it to, which
           for every route in a single-page app is /index.html. Reading the wrong one would describe
           /account and /product/x to a crawler as the storefront — and an account page is exactly the
           page that must not be described as anything indexable. */
        const requested = ctx?.originalUrl || ctx?.path || '/';
        let pathname = requested.split('?')[0];
        if (pathname === '/index.html') pathname = '/';
        const local = ctx?.server?.resolvedUrls?.local?.[0];
        const origin = (local || `http://${DEV_HOST}`).replace(/\/$/, '');
        const product = await productForDev(pathname);
        return decorateShell(html, pageMeta({ origin, pathname, product }));
      },
    },
  };
}

export default defineConfig({
  root: 'client',
  plugins: [react(), crawlerHead()],
  server: { port: 5178, strictPort: true, host: '127.0.0.1', proxy: { '/api': API_IN_DEV } },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    /* Three chunks instead of one.
       The storefront a stranger arrives at needs the hero, the cards, the footer clock and the sound
       engine; the shop desk with its tables of orders, the account pages and the lab with its eight
       instruments do not, and none of them are on the path to a first purchase. Splitting the routes
       means the first visit downloads what it can see, and React pulls the rest the moment the page
       is idle (see the prefetch in App.jsx) so navigation still feels instant.
       React, the icon set and the scroll engine are their own chunks because they change far less
       often than the code around them — a returning visitor keeps them from cache. */
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined;
          if (id.includes('lucide-react')) return 'icons';
          if (id.includes('lenis')) return 'lenis';
          if (/[\\/](react|react-dom|scheduler|react-router)[\\/]/.test(id)) return 'react';
          return undefined;
        },
      },
    },
  },
});
