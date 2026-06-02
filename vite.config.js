import { resolve } from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        programs: resolve(__dirname, 'programs.html'),
        impact: resolve(__dirname, 'impact.html'),
        about: resolve(__dirname, 'about.html'),
      },
    },
  },
});
