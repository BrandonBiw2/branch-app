import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [react()],
    resolve: {
      alias: {
        '@': resolve(__dirname, './src'),
      },
    },
    // In production, VITE_API_URL is injected as a build-time env var by the
    // hosting platform (e.g. Vercel env vars). In dev, the proxy handles /api.
    define: {
      __API_BASE__: JSON.stringify(env.VITE_API_URL ?? ''),
    },
    server: {
      host: true,
      port: 5173,
      proxy: {
        '/api': {
          target: env.VITE_API_URL ?? 'http://localhost:3001',
          changeOrigin: true,
        },
      },
    },
  }
})
