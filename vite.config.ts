import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: (id) => (id.includes('node_modules/framer-motion') || id.includes('node_modules/motion') ? 'motion' : undefined),
      },
    },
  },
})
