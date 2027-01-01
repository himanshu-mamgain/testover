import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// GitHub Pages serves the site from a folder: BASE_PATH=/testover/ in the Pages workflow.
// Locally, without BASE_PATH, everything stays at /.
const base = process.env.BASE_PATH ?? '/'

export default defineConfig({
  base,
  plugins: [
    react(),
    // An installable app (phone, tablet, desktop) that opens offline: every test is in the bundle.
    VitePWA({
      registerType: 'autoUpdate',
      pwaAssets: { config: true, overrideManifestIcons: true },
      manifest: {
        id: base,
        name: 'testover: test what you learn',
        short_name: 'testover',
        description: 'Daily tests for Linux and DevOps, system design, databases and DSA, from real interview reports. Works offline.',
        categories: ['education', 'productivity'],
        theme_color: '#1f2a2e',
        background_color: '#fbf6ec',
        display: 'standalone',
        orientation: 'any',
        start_url: base,
        scope: base,
        shortcuts: [{ name: 'Linux and DevOps', short_name: 'DevOps', url: `${base}?track=linux` }],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,ico,woff2,txt}'],
        // Routes are query strings on one page, so every navigation is the app shell.
        navigateFallback: `${base}index.html`,
        cleanupOutdatedCaches: true,
      },
    }),
  ],
})
