import { createServer } from 'node:http'
import { createReadStream } from 'node:fs'
import { stat } from 'node:fs/promises'
import { createWaitlistHandler } from './waitlist.ts'

const dist = new URL('../dist/', import.meta.url)
const waitlist = createWaitlistHandler(process.env)

const server = createServer({ requestTimeout: 15000 }, async (request, response) => {
  const path = request.url?.split('?')[0]
  if (path === '/api/waitlist') return waitlist(request, response)

  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end()
    return
  }

  const isEntry = path === '/' || path === '/index.html'
  const asset = path?.match(/^\/assets\/([\w.-]+\.(?:js|css|svg|woff2))$/)?.[1]
  if (!isEntry && !asset) return response.writeHead(404).end('Not found')

  const file = new URL(isEntry ? 'index.html' : `assets/${asset}`, dist)
  const details = await stat(file).catch(() => null)
  if (!details?.isFile()) return response.writeHead(404).end('Not found')

  const types = {
    js: 'text/javascript; charset=utf-8',
    css: 'text/css; charset=utf-8',
    svg: 'image/svg+xml',
    woff2: 'font/woff2',
  }
  const extension = asset?.split('.').at(-1) as keyof typeof types | undefined
  response.writeHead(200, {
    'Content-Type': extension ? types[extension] : 'text/html; charset=utf-8',
    'Content-Length': details.size,
    'Cache-Control': isEntry ? 'no-cache' : 'public, max-age=31536000, immutable',
    'X-Content-Type-Options': 'nosniff',
  })
  if (request.method === 'HEAD') return response.end()
  createReadStream(file).on('error', () => response.destroy()).pipe(response)
})

const port = Number(process.env.PORT || 4173)
server.listen(port, () => console.log(`Weft listening on port ${port}`))
