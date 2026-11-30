import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        tugas: 'tugas.html',
        tugas6: 'tugas-6.html',
        tugas7: 'tugas-7.html',
        tugas8: 'tugas-8.html',
      },
    },
  },
});
