import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return
          if (/three|@react-three|maath|troika|meshline|camera-controls|stats-gl/.test(id)) return 'three'
          if (/framer-motion|motion-dom|motion-utils|lenis/.test(id)) return 'motion'
          if (/react-dom|react-router|scheduler|\/react\//.test(id)) return 'react'
        },
      },
    },
  },
})
