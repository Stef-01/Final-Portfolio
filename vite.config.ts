import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import path from 'path';
import tailwindcss from '@tailwindcss/vite';

// `npm run build` runs this twice: once for the browser, and once for the code
// in src/server that scripts/prerender.mjs uses to write each page's HTML.
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  resolve: {
    extensions: ['.js', '.jsx', '.ts', '.tsx', '.json'],
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: isSsrBuild
    ? { target: 'node20', outDir: 'node_modules/.prerender', emptyOutDir: true, copyPublicDir: false }
    : {
        target: 'esnext',
        outDir: 'dist',
        manifest: true,
        rollupOptions: {
          output: {
            manualChunks: {
              vendor: ['react', 'react-dom', 'react-router-dom'],
              animations: ['motion'],
              icons: ['lucide-react'],
            },
          },
        },
      },
  server: {
    port: 3000,
    open: true,
  },
}));
