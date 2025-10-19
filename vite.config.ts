import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,       // ✅ expose server to local network
    strictPort: false // optional: auto-pick another port if 5173 is busy
  }
})
