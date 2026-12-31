// Only serve the site directory and only on this computer.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname } from 'node:path';

const types = { '.woff2': 'font/woff2', '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png' };
const server = createServer(async (request, response) => {
  const path = new URL(request.url, 'http://localhost').pathname;
  const file = path === '/' ? '/index.html' : path;
  try {
    if (!/^\/[a-zA-Z0-9_/-]+\.(html|css|js|png|woff2)$/.test(file)) throw Error();
    const data = await readFile(new URL('./docs' + file, import.meta.url));
    response.writeHead(200, { 'Content-Type': types[extname(file)], 'Cache-Control': 'no-store' });
    response.end(data);
  } catch {
    response.writeHead(404).end('File not found');
  }
});
server.listen(8080, '127.0.0.1', () => console.log('Open http://127.0.0.1:8080'));
