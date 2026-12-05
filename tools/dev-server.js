/* ============================================================
   Zero-dependency dev server
   Serves the static app and falls back to index.html for deep
   links, exactly like the Vercel rewrite in vercel.json.
   Run: npm run dev
   ============================================================ */

'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const PORT = Number(process.env.PORT) || 3000;

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.md': 'text/markdown; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8'
};

function send(res, status, type, body) {
  res.writeHead(status, {
    'Content-Type': type,
    'Cache-Control': 'no-store'
  });
  res.end(body);
}

function serveFile(res, filePath) {
  fs.readFile(filePath, function (error, data) {
    if (error) {
      send(res, 500, 'text/plain; charset=utf-8', 'Could not read file.');
      return;
    }
    const type = TYPES[path.extname(filePath).toLowerCase()] || 'application/octet-stream';
    send(res, 200, type, data);
  });
}

http.createServer(function (request, response) {
  const url = new URL(request.url, 'http://localhost');
  let pathname = decodeURIComponent(url.pathname);

  if (pathname === '/') pathname = '/index.html';

  const filePath = path.join(ROOT, pathname);

  if (filePath !== ROOT && !filePath.startsWith(ROOT + path.sep)) {
    send(response, 403, 'text/plain; charset=utf-8', 'Forbidden');
    return;
  }

  fs.stat(filePath, function (error, stats) {
    if (!error && stats.isFile()) {
      serveFile(response, filePath);
      return;
    }
    serveFile(response, path.join(ROOT, 'index.html'));
  });
}).listen(PORT, function () {
  console.log('ApexCloud CCMS running at http://localhost:' + PORT);
  console.log('Demo accounts are listed on the login card. Ctrl+Shift+D opens the DB inspector.');
});
