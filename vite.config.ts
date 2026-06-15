import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';
import { findAvailablePort } from './config/findAvailablePort';

export default defineConfig(async ({ command }) => {
  const port = command === 'serve' ? await findAvailablePort() : undefined;

  return {
    plugins: [react()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    server: {
      host: '0.0.0.0',
      port,
      strictPort: true,
    },
    preview: {
      host: '0.0.0.0',
      port,
      strictPort: true,
    },
  };
});
