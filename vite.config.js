import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/anas-portfolio/',
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    // three.js is its own lazy chunk (~240 kB gzip) and only loads for the hero background
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        // stable vendor chunks: they stay cached across deploys when only site code changes
        manualChunks(id) {
          if (!id.includes('node_modules')) return
          if (/[\\/]node_modules[\\/](three|@react-three)[\\/]/.test(id)) return 'three'
          if (/[\\/]node_modules[\\/](motion|framer-motion|motion-dom|motion-utils)[\\/]/.test(id)) return 'motion'
          if (/[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/.test(id)) return 'react'
        },
      },
    },
  },
})
