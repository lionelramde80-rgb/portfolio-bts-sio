import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'
import { defineConfig } from 'vite'

// Mode « artifact » : aperçu statique (chemins relatifs, routage par #, sans service worker)
export default defineConfig(({ mode }) => ({
  base: mode === 'artifact' ? './' : '/',
  build: mode === 'artifact' ? { outDir: 'dist-artifact' } : {},
  plugins: [
    react(),
    tailwindcss(),
    mode !== 'artifact' &&
      VitePWA({
        registerType: 'autoUpdate',
        includeAssets: ['favicon.svg', 'apple-touch-icon.png'],
        manifest: {
          name: 'Portfolio BTS SIO SISR – Lionel RAMDE',
          short_name: 'Portfolio SIO',
          description: 'Portfolio BTS SIO option SISR – épreuve E5',
          lang: 'fr',
          theme_color: '#111827',
          background_color: '#f6f8fc',
          display: 'standalone',
          start_url: '/',
          icons: [
            { src: 'pwa-192.png', sizes: '192x192', type: 'image/png' },
            { src: 'pwa-512.png', sizes: '512x512', type: 'image/png' },
            { src: 'pwa-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
          ],
        },
        workbox: { globPatterns: ['**/*.{js,css,html,svg,png,woff2}'], maximumFileSizeToCacheInBytes: 3_000_000 },
      }),
  ].filter(Boolean),
}))
