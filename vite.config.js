import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    /* VitePWA({
      registerType: 'autoUpdate',
      devOptions: {
        enabled: true, // Enable PWA in development
        type: 'module',
      },
      injectRegister: 'auto',
      includeAssets: ['favicon.ico', 'apple-touch-icon.png', 'mask-icon.svg'],
      manifest: {
        name: 'TVK Mobile Dashboard',
        short_name: 'TVK Dashboard',
        description: 'Mobile Dashboard for Tamizhaga Vazhvurimai Katchi (TVK)',
        theme_color: '#ffffff',
        background_color: '#ffffff',
        display: 'standalone',
        scope: '/',
        start_url: '/',
        icons: [
          {
            src: 'icons/icon-192x192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'icons/icon-512x512.png',
            sizes: '512x512',
            type: 'image/png'
          },
          {
            src: 'icons/icon-maskable-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable'
          }
        ]
      }
    })*/
  ],
  build: {
    rollupOptions: {
      input: {
        main: 'index.html', // Your existing main entry point
        admin: 'admin.html', // Your new admin entry point
        // Add more entry points here as needed: 'anotherPage': 'another-page.html'
      },
    },
    sourcemap: true,
    // This helps prevent the browser from requesting sourcemaps for node_modules files.
    sourcemapIgnoreList: (sourcePath) => {
      return sourcePath.includes('node_modules');
    },
  },
  server: {
    proxy: {
      // string shorthand: '/foo' -> 'http://localhost:4567/foo'
      '/api': {
        target: 'http://localhost:8788',
        changeOrigin: true,

      },
    }
  },
})
