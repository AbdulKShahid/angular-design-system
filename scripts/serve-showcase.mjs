import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname } from 'node:path';

const browserDirectory = new URL('../dist/showcase/browser/', import.meta.url);
const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
};

createServer(async (request, response) => {
  const pathname = new URL(request.url, 'http://localhost').pathname;
  const file = new URL(pathname === '/' ? 'index.html' : pathname.slice(1), browserDirectory);
  const contentType = contentTypes[extname(file.pathname)];
  if (!file.href.startsWith(browserDirectory.href) || !contentType) {
    response.writeHead(404).end();
    return;
  }
  try {
    if (!(await stat(file)).isFile()) {
      response.writeHead(404).end();
      return;
    }
  } catch {
    response.writeHead(404).end();
    return;
  }
  response.writeHead(200, { 'Content-Type': contentType });
  createReadStream(file)
    .on('error', () => response.destroy())
    .pipe(response);
}).listen(4271, '127.0.0.1');
