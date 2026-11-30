import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// https://vitejs.dev/config/
export default defineConfig({
  base: '/portfoilo/',
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    open: false,
    host: true
  }
});
