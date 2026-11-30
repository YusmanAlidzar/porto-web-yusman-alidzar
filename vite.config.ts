import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        tugas: 'tugas.html',
        tugas6: 'tugas-6.html',
      },
    },
  },
});
