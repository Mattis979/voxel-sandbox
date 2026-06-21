import { defineConfig } from 'vite';
import basicSsl from '@vitejs/plugin-basic-ssl';

export default defineConfig({
  plugins: [basicSsl()],
  server: {
    https: true,
    port: 5173,
    host: '0.0.0.0',
  },
  build: {
    outDir: 'dist',
    minify: 'terser',
  },
});
