import tailwindcss from '@tailwindcss/vite';
import { videoPosters } from './scripts/video-posters';
import { lessonQuizzes } from './scripts/lesson-quizzes';
import react from '@vitejs/plugin-react';
import path from 'path';
import { fileURLToPath } from 'url';
import { defineConfig } from 'vite';
import { readFileSync } from 'node:fs';

const configDir = path.dirname(fileURLToPath(import.meta.url));

// Use the deployed header rules during browser tests, including worker isolation.
const hosting = JSON.parse(readFileSync(path.join(configDir, 'vercel.json'), 'utf8'));
const policies = hosting.headers.flatMap(({ source, headers }) =>
  headers.filter(({ key }) => key === 'Content-Security-Policy')
    .map(({ value }) => ({ pattern: new RegExp('^' + source + '$'), value })),
);

export default defineConfig({
  base: '/',
  plugins: [
    react(),
    lessonQuizzes(),
    videoPosters(),
    tailwindcss(),
    {
      name: 'preview-security-policy',
      configurePreviewServer(server) {
        server.middlewares.use((req, res, next) => {
          const pathname = req.url?.split('?')[0] ?? '/';
          const policy = policies.find(({ pattern }) => pattern.test(pathname));
          if (policy) res.setHeader('Content-Security-Policy', policy.value);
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
