import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['game.png'],
      manifest: {
        name: 'Retro Game Hub',
        short_name: 'GameHub',
        description: 'A collection of classic arcade games',
        theme_color: '#0f172a', // Slate-900 to match your UI
        background_color: '#0f172a',
        display: 'standalone', // Makes it look like a real app (no browser bar)
        orientation: 'portrait',
        icons: [
          {
            src: 'game.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'game.png',
            sizes: '512x512',
            type: 'image/png'
          },
          {
            src: 'game.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable'
          }
        ]
      }
    })
  ],
})