import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Builds the preview as a single self-contained folder (relative paths) so it can be hosted anywhere.
export default defineConfig({
  root: __dirname,
  base: './',
  plugins: [react()],
  build: { outDir: 'dist' },
})
