import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'

// FX Dojo: a separate app that lives in dojo/ and shares this repo's toolchain.
export default defineConfig({
  root: resolve(import.meta.dirname, 'dojo'),
  base: './',
  plugins: [react()],
  build: {
    outDir: resolve(import.meta.dirname, 'dist-dojo'),
    emptyOutDir: true,
    assetsInlineLimit: 0,
  },
})
