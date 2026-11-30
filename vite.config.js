import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/',
  // The 3D library (about 145 kB gzipped) is its own chunk, fetched after the page is up.
  build: { chunkSizeWarningLimit: 600 },
})
