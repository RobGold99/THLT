'use strict';

const express = require('express');
const compression = require('compression');
const helmet = require('helmet');
const config = require('./config');
const pagesRouter = require('./routes/pages');
const apiRouter = require('./routes/api');
const adminRouter = require('./routes/admin');
const { pages, renderPage } = require('./lib/render');
const { getContent } = require('./lib/content');

function createApp() {
  const app = express();
  app.disable('x-powered-by');
  if (config.trustProxy) app.set('trust proxy', 1);

  // Images uploaded from the dashboard are served by Supabase Storage; the dashboard also talks to Supabase.
  const sbOrigin = config.supabase.url ? new URL(config.supabase.url).origin : null;
  const sbWs = sbOrigin ? sbOrigin.replace(/^http/, 'ws') : null;
  const extra = (...v) => v.filter(Boolean);

  app.use(helmet({
    contentSecurityPolicy: {
      useDefaults: true,
      directives: {
        'default-src': ["'self'"],
        'script-src': ["'self'"],
        // the site sets inline styles from its components and motion code
        'style-src': ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
        'font-src': ["'self'", 'https://fonts.gstatic.com', 'data:'],
        'img-src': ["'self'", 'data:', 'blob:', ...extra(sbOrigin)],
        'connect-src': ["'self'", ...extra(sbOrigin, sbWs)],
        'frame-src': ["'self'"],
        'form-action': ["'self'", 'mailto:'],
        'frame-ancestors': ["'self'"],
        'object-src': ["'none'"],
        'upgrade-insecure-requests': config.isProd ? [] : null
      }
    },
    crossOriginEmbedderPolicy: false,
    hsts: config.isProd
  }));
  app.use(compression());

  // Static files. Images and fonts have hashed names, so they can be cached for a year;
  // CSS/JS are cached for a year only when requested with their ?v=<hash> version.
  app.use(express.static(config.publicDir, {
    index: false,
    redirect: false,
    setHeaders(res, filePath) {
      const versioned = res.req && res.req.query && res.req.query.v;
      if (/[\\/]assets[\\/](img|fonts)[\\/]/.test(filePath) || versioned) {
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      } else {
        res.setHeader('Cache-Control', 'public, max-age=3600');
      }
    }
  }));

  app.use(adminRouter);
  app.use('/api', express.json({ limit: '32kb' }), express.urlencoded({ extended: false, limit: '32kb' }), apiRouter);
  app.use(pagesRouter);

  // 404
  app.use((req, res, next) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') return res.status(404).type('text/plain').send('Not found');
    getContent().then((content) => {
      res.status(404).type('html').send(renderPage(content, { page: pages.notFound, req, canonicalPath: null }));
    }, next);
  });

  // Errors
  // eslint-disable-next-line no-unused-vars
  app.use((err, req, res, next) => {
    const status = err.status || err.statusCode || 500;
    if (status >= 500) console.error(err);
    if (req.path.startsWith('/api/')) return res.status(status).json({ ok: false, error: status === 400 ? 'Bad request' : 'Server error' });
    res.status(status).type('html').send(
      '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Tehlet Space — Error</title>' +
      '<body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#0A0A0A;color:#fff;font-family:system-ui,sans-serif;text-align:center;padding:24px">' +
      '<div><h1 style="font-weight:600">Something went wrong.</h1><p style="opacity:.75">Please try again in a moment.</p><p><a href="/" style="color:#fff">Back to home</a></p></div>'
    );
  });

  return app;
}

module.exports = { createApp };
