import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    watch: {
      // Ignore the public/cards folder — images don't need hot reload
      ignored: ['**/public/cards/**'],
    },
  },
})

