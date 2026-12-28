import { defineConfig, loadEnv } from 'vite';
import { cwd } from 'node:process';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, cwd(), '');

  return {
    plugins: [react()],
    server: {
      proxy: {
        '/api': {
          target: env.API_NINJAS_URL,
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, '/v2'),
          headers: { 'X-Api-Key': env.API_NINJAS_KEY },
        },
      },
    },
  };
});
