'use strict';

// Vercel entry point: the whole Express app runs as one Vercel Function.
// vercel.json sends every request that is not a file in public/ here, passing the
// original path in ?__path=... (restored below, so the app sees the real address).
const { createApp } = require('../src/app');

const app = createApp();

module.exports = (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const viaRewrite = url.pathname === '/api/index' || url.pathname === '/api/index.js';
  if (viaRewrite || url.searchParams.has('__path')) {
    // The home page arrives with an empty or missing __path: that means "/"
    const original = '/' + (url.searchParams.get('__path') || '').replace(/^\/+/, '');
    // Vercel also adds the matched value as ?path=...; drop it so the app sees the visitor's own query only
    if (url.searchParams.has('path') && url.searchParams.get('path') === (url.searchParams.get('__path') || '')) url.searchParams.delete('path');
    url.searchParams.delete('__path');
    const pathname = viaRewrite ? original : url.pathname;
    const qs = url.searchParams.toString();
    req.url = pathname + (qs ? '?' + qs : '');
  }
  return app(req, res);
};
