import { defineConfig, minimal2023Preset } from '@vite-pwa/assets-generator/config'

// The app icons are made from public/favicon.svg at build time. The maskable and Apple icons are
// padded with the tile's own orange, so Android and iPadOS can cut their own shape out of it.
export default defineConfig({
  headLinkOptions: { preset: '2023' },
  preset: {
    ...minimal2023Preset,
    maskable: { ...minimal2023Preset.maskable, padding: 0.1, resizeOptions: { background: '#fb923c' } },
    apple: { ...minimal2023Preset.apple, padding: 0.1, resizeOptions: { background: '#fb923c' } },
  },
  images: ['public/favicon.svg'],
})
