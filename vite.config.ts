import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages serves the site from a folder: BASE_PATH=/testover/ in the Pages workflow.
// Locally, without BASE_PATH, everything stays at /.
export default defineConfig({
  base: process.env.BASE_PATH ?? '/',
  plugins: [react()],
})
