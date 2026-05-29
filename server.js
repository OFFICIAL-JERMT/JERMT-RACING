// INMEH Hub OS — Self-Hosted Server
// Run: node server.js
// Then open: http://localhost:3000
// Deploy to any VPS, Railway, Render, Fly.io etc.

const http    = require('http');
const fs      = require('fs');
const path    = require('path');
const https   = require('https');

const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || '0.0.0.0';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js':   'application/javascript',
  '.css':  'text/css',
  '.ico':  'image/x-icon',
  '.png':  'image/png',
  '.svg':  'image/svg+xml',
  '.json': 'application/json',
};

const server = http.createServer((req, res) => {
  // Security headers
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');

  // Always serve index.html (SPA)
  const filePath = path.join(__dirname, 'index.html');

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    res.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-cache, no-store, must-revalidate',
    });
    res.end(data);
  });
});

server.listen(PORT, HOST, () => {
  console.log(`\n  ╔══════════════════════════════════════╗`);
  console.log(`  ║        INMEH Hub OS — Running        ║`);
  console.log(`  ╠══════════════════════════════════════╣`);
  console.log(`  ║  Local:  http://localhost:${PORT}        ║`);
  console.log(`  ║  Network: http://<your-ip>:${PORT}       ║`);
  console.log(`  ╚══════════════════════════════════════╝\n`);
});
