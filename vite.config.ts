import { defineConfig, loadEnv } from 'vite'
import type { Connect, Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { createWaitlistHandler } from './server/waitlist.ts'

function waitlistApi(env: Record<string, string | undefined>): Plugin {
  const handle = createWaitlistHandler(env)
  const middleware: Connect.NextHandleFunction = (request, response, next) => {
    if (request.url?.split('?')[0] !== '/api/waitlist') return next()
    void handle(request, response)
  }

  return {
    name: 'weft-waitlist',
    configureServer(server) {
      server.middlewares.use(middleware)
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware)
    },
  }
}

export default defineConfig(({ mode }) => ({
  publicDir: false,
  plugins: [react(), tailwindcss(), waitlistApi(loadEnv(mode, process.cwd(), 'SUPABASE_'))],
}))
