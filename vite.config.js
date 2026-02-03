import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0', // هذا يتيح الوصول إلى التطبيق عبر الشبكة
    port: 5173,       // تأكد من أن المنفذ هو نفسه الذي تستخدمه
  }
})
