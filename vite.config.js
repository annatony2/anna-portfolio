import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite configuration for Anna Tony's portfolio site
// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true
  }
})
