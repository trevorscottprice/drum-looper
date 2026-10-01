import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/drum-looper/',
  server: {
    proxy: {
      // Dev-only: fetch samples server-side so the browser never makes a cross-origin request
      '/drum-looper/s3-samples': {
        target: 'https://trevorprice-website-assets.s3.us-west-2.amazonaws.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/drum-looper\/s3-samples/, ''),
      },
    },
  },
})
