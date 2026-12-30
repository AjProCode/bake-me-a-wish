import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  ssr: { noExternal: ["gsap", "lenis", "react-router-dom", "react-router", "@remix-run/router"] },
  server: {
    proxy: {
      '/api': 'http://127.0.0.1:5176',
    },
  },
})
