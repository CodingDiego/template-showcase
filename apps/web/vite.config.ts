import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // In dev the backend runs separately; proxy API calls to it.
  server: { proxy: { '/api': 'http://localhost:3001' } },
})
