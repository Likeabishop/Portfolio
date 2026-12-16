import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import sitemap from 'vite-plugin-sitemap';

export default defineConfig({
  base: '/',
  plugins: [
    react(),
    tailwindcss(),
    sitemap({
      hostname: 'https://justkarabo.xyz',

      dynamicRoutes: [
        '/about',
        '/projects',
        '/projects/liveauth',
        '/projects/local-news-articles',
        '/projects/tenalink',
        '/projects/entrada',
        '/projects/contextos-ingestion',
        '/projects/ride-hailing-platform',
        '/contact',
        '/skills',
        '/resume',
        '/journal',
      ],

      exclude: [
        '/404',
        '/journal/manage',
        '/journal/manage/**',
        '/journal/*',
        '/blog/:slug',
        '/blog/:slug/comments',
        '/blog/:slug/comments/:commentId',
        '/blog/:slug/comments/:commentId/edit',
      ],
    }),
  ],
});