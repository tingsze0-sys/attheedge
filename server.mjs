// Serve the compiled portfolio with deep links and seekable, silent MP4s.
// The downloadable version shares media between the source and its build.
import { createServer } from 'node:http'
import { statSync, createReadStream, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { extname, join, resolve } from 'node:path'
import { createGzip } from 'node:zlib'
import { pipeline } from 'node:stream'

const root = fileURLToPath(new URL('./dist/', import.meta.url))
const mediaRoot = existsSync(join(root, 'media'))
  ? root
  : fileURLToPath(new URL('./public/', import.meta.url))
const port = Number(process.env.PORT || 3000)
const mime = {
  '.pdf': 'application/pdf',
  '.js': 'text/javascript; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.mp4': 'video/mp4',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
}
if (!existsSync(join(root, 'index.html'))) throw Error('Run npm run build first.')
createServer((req, res) => {
  const bail = (status) => res.writeHead(status).end()
  if (!['GET', 'HEAD'].includes(req.method)) return bail(405)
  let path
  try {
    path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname)
  } catch {
    return bail(400)
  }
  const ext = extname(path).toLowerCase()
  if (path.includes('\0') || path.split('/').some((part) => part.startsWith('.'))) return bail(400)
  const base = ext && /^\/(media|fonts|print)\//.test(path) ? mediaRoot : root
  const file = ext ? resolve(base, '.' + path) : join(root, 'index.html')
  if (!file.startsWith(base) || !mime[extname(file)]) return bail(404)
  const stat = statSync(file, { throwIfNoEntry: false })
  if (!stat?.isFile()) return bail(404)
  const size = stat.size
  res.setHeader('Content-Type', mime[extname(file)])
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('X-Robots-Tag', 'noindex, nofollow')
  res.setHeader(
    'Cache-Control',
    path.startsWith('/assets/')
      ? 'public, max-age=31536000, immutable'
      : !ext || ext === '.html'
        ? 'no-cache'
        : 'private, max-age=86400',
  )
  res.setHeader('Accept-Ranges', 'bytes')
  let start = 0,
    end = size - 1
  const range = req.headers.range
  if (range) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(range)
    if (!match || (!match[1] && !match[2])) return bail(416)
    start = match[1] ? Number(match[1]) : Math.max(0, size - Number(match[2]))
    end = match[1] && match[2] ? Math.min(end, Number(match[2])) : end
    if (start > end || start >= size) {
      res.setHeader('Content-Range', 'bytes */' + size)
      return bail(416)
    }
    res.statusCode = 206
    res.setHeader('Content-Range', `bytes ${start}-${end}/${size}`)
  }
  const compress =
    !range && /\bgzip\b/.test(req.headers['accept-encoding']) && /\.(?:css|js|json|html|svg)$/.test(file)
  res.setHeader('Vary', 'Accept-Encoding')
  if (compress) res.setHeader('Content-Encoding', 'gzip')
  else res.setHeader('Content-Length', end - start + 1)
  if (req.method === 'HEAD') return res.end()
  const stream = createReadStream(file, { start, end })
  pipeline(stream, ...(compress ? [createGzip()] : []), res, (err) => {
    if (err && !res.destroyed) res.destroy()
  })
}).listen(port, process.env.HOST || '0.0.0.0', () => console.log('blank space listening on port ' + port))
