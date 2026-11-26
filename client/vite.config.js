import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: '/Task-Management-Application_thiranex-project/',
  plugins: [react()],
})
