import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), vueDevTools(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  base: '/', // Set the base path for the application
  server: {
    host: true, // Listen on all network interfaces
    // port: 5173, // You can specify a different port if needed
  },
  preview: {
    host: true, // Listen on all network interfaces
    // port: 4173, // You can specify a different port if needed
  },
})
