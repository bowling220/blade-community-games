// Local preview only. Not a Render start command or production server.
import { createServer } from 'node:http';
import { readFile, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve, sep, extname } from 'node:path';
const root = fileURLToPath(new URL('./dist/', import.meta.url));
const port = Number(process.argv[2] || 4173);
if (!Number.isInteger(port) || port < 1024 || port > 65535) throw new Error('Choose a port between 1024 and 65535.');
const mode = process.argv[3];
if (mode && !['offline', 'no-js'].includes(mode)) throw new Error('Optional preview mode: offline or no-js.');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.txt': 'text/plain; charset=utf-8' };
createServer(async (request, response) => {
  try {
    const path = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    if (path !== '/' && !path.endsWith('/') && !extname(path)) {
      const index = resolve(root, `.${path}/index.html`);
      if (index.startsWith(resolve(root) + sep)) {
        try {
          await access(index);
          response.writeHead(308, { Location: `${path}/${new URL(request.url, 'http://localhost').search}` });
          response.end();
          return;
        } catch { /* Unknown paths continue to the real 404 page. */ }
      }
    }
    const target = resolve(root, `.${path.endsWith('/') ? `${path}index.html` : path}`);
    if (!target.startsWith(resolve(root) + sep)) throw new Error('Invalid path');
    const content = await readFile(target);
    const csp = mode === 'offline' ? "connect-src 'self'" : mode === 'no-js' ? "script-src 'none'" : "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self' https://api.github.com; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'none'";
    response.writeHead(200, { 'Content-Type': types[extname(target)] || 'application/octet-stream', 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'no-store', 'Content-Security-Policy': csp });
    response.end(content);
  } catch {
    response.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    response.end(await readFile(resolve(root, '404.html')));
  }
}).listen(port, '127.0.0.1', () => console.log(`Local: http://127.0.0.1:${port}`));
