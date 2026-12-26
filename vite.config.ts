import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  // Relative asset paths keep this starter compatible with a GitHub Pages
  // project site as well as local preview.
  base: './',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg'],
      manifest: {
        name: 'InSimple MPSC',
        short_name: 'InSimple MPSC',
        description: 'MPSC Group B and Group C exam preparation',
        theme_color: '#173b70',
        background_color: '#f5f7fb',
        display: 'standalone',
        start_url: './',
        icons: [
          { src: './favicon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' }
        ]
      }
    })
  ]
});
