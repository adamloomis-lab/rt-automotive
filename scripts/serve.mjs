// Serves dist/ the way Netlify does: folder index pages, a real 404, and compressed text. For checking a build locally.
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname, join, normalize } from 'node:path'
import { fileURLToPath } from 'node:url'
import { gzipSync } from 'node:zlib'

const root = join(fileURLToPath(new URL('.', import.meta.url)), '..', 'dist')
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8' }
createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname))
  if (path.startsWith('/api/')) { res.writeHead(200, { 'content-type': 'application/json' }); res.end('{"configured":false,"reviews":[]}'); return }
  const tries = extname(path) ? [path] : [join(path, 'index.html')]
  let body, name = '/404.html', code = 404
  for (const t of tries) try { body = await readFile(join(root, t)); name = t; code = 200; break } catch { /* next */ }
  body ??= await readFile(join(root, '404.html'))
  const type = types[extname(name)] ?? 'application/octet-stream'
  const text = /text|javascript|xml/.test(type)
  res.writeHead(code, { 'content-type': type, ...(text && { 'content-encoding': 'gzip' }), 'cache-control': path.startsWith('/assets/') ? 'max-age=31536000' : 'no-cache' })
  res.end(text ? gzipSync(body) : body)
}).listen(Number(process.env.PORT ?? 5248), '127.0.0.1', () => console.log('http://localhost:5248'))
