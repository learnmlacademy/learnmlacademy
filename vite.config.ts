import tailwindcss from '@tailwindcss/vite';
import { lessonQuizzes } from './scripts/lesson-quizzes';
import react from '@vitejs/plugin-react';
import path from 'path';
import { fileURLToPath } from 'url';
import { defineConfig } from 'vite';

const configDir = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  base: '/',
  plugins: [
    react(),
    lessonQuizzes(),
    tailwindcss(),
    {
      name: 'python-worker-preview-policy',
      configurePreviewServer(server) {
        server.middlewares.use((req, res, next) => {
          if (req.url?.split('?')[0] === '/python-worker.js') {
            res.setHeader('Content-Security-Policy', "default-src 'none'; script-src https://cdn.jsdelivr.net 'wasm-unsafe-eval'; connect-src https://cdn.jsdelivr.net; object-src 'none'; base-uri 'none'; form-action 'none'");
          }
          next();
        });
      },
    },
  ],
  resolve: {
    alias: {
      '@': path.resolve(configDir, '.'),
    },
  },
  server: {
    hmr: process.env.DISABLE_HMR !== 'true',
    historyApiFallback: true,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react/') || id.includes('node_modules/react-dom/') || id.includes('node_modules/react-router') || id.includes('node_modules/react-router-dom/')) {
            return 'vendor-react';
          }
          if (id.includes('node_modules/lucide-react/')) {
            return 'vendor-lucide';
          }
          if (id.endsWith('TutorialLabs.json')) return path.basename(id, '.json');
          if (id.includes('agenticLessonDetails') || id.includes('agenticLessonEnhancements')) {
            return 'modernai-agentic-details';
          }
          // Keep the shared preload helper out of feature-specific diagram bundles.
          if (id.includes('vite/preload-helper')) return 'preload-helper';
        },
      },
    },
  },
});
