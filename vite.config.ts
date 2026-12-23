import preact from '@preact/preset-vite';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  base: './',
  plugins: [
    preact(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: null,
      manifest: {
        name: 'Tecla', short_name: 'Tecla', lang: 'es', start_url: './', display: 'standalone',
        background_color: '#17100F', theme_color: '#B3142B',
        description: 'Aprende piano tocando tu propio piano.',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: { globPatterns: ['**/*.{js,css,html,svg,png,woff2,mp3}'], maximumFileSizeToCacheInBytes: 4_000_000 },
    }),
  ],
  // Sin esto, el vigilante de archivos bloquea la carpeta de Android al compilar.
  server: { watch: { ignored: ['**/android/**', '**/tools/fixtures/**'] } },
  build: { target: 'es2021', assetsInlineLimit: 0 },
});
