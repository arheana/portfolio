import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { imagetools } from 'vite-imagetools'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // Every image imported from src/ is shipped as a WebP no wider than 1600px
    // (never upscaled). The originals in src/design stay untouched; add a query
    // like `?w=800` on an import to override for that one image.
    imagetools({
      defaultDirectives: () =>
        new URLSearchParams({ format: 'webp', quality: '80', w: '1600' }),
    }),
  ],
})
