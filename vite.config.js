import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  base: '/EPS_CALCULATOR/', // <-- Add this line, matching your exact GitHub repo name
  server: {
    port: 5173
  }
})