import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.dirname(fileURLToPath(import.meta.url));

export const sharedResolveAliases = {
  '@domain': path.resolve(rootDir, 'src/domain'),
  '@application': path.resolve(rootDir, 'src/application'),
  '@infrastructure': path.resolve(rootDir, 'src/infrastructure'),
  '@presentation': path.resolve(rootDir, 'src/presentation'),
  '@features': path.resolve(rootDir, 'src/features'),
};

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: sharedResolveAliases,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react-dom') || id.includes('node_modules/react/')) {
            return 'react-vendor';
          }
          if (id.includes('node_modules/lucide-react')) {
            return 'lucide-icons';
          }
          if (id.includes('node_modules/truncgil-uxigl')) {
            return 'uxigl-ui';
          }
          return undefined;
        },
      },
    },
  },
});
