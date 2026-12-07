'use strict';

const express = require('express');
const { projects, bySlug } = require('../data/projects');
const { pages, renderPage, renderProject, baseUrl } = require('../lib/render');

const router = express.Router();

const send = (res, html, status = 200) => res.status(status).type('html').set('Cache-Control', 'no-cache').send(html);

router.get('/', (req, res) => send(res, renderPage({ page: pages.home, req })));
router.get('/about', (req, res) => send(res, renderPage({ page: pages.about, req })));
router.get('/work', (req, res) => send(res, renderPage({ page: pages.work, req })));
router.get('/contact', (req, res) => send(res, renderPage({ page: pages.contact, req })));
router.get('/work/:slug', (req, res, next) => {
  const html = renderProject(req.params.slug, req);
  return html ? send(res, html) : next();
});

// Old static-site addresses keep working (permanent redirects to the new ones).
const legacy = { '/index.html': '/', '/about.html': '/about', '/work.html': '/work', '/contact.html': '/contact' };
router.get(Object.keys(legacy), (req, res) => res.redirect(301, legacy[req.path]));
router.get('/project-:slug.html', (req, res, next) => (bySlug.has(req.params.slug) ? res.redirect(301, '/work/' + req.params.slug) : next()));

router.get('/robots.txt', (req, res) => {
  res.type('text/plain').send(`User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${baseUrl(req)}/sitemap.xml\n`);
});

router.get('/sitemap.xml', (req, res) => {
  const base = baseUrl(req);
  const urls = ['/', '/about', '/work', '/contact', ...projects.map((p) => p.href)];
  const body = urls.map((u) => `  <url><loc>${base}${u}</loc></url>`).join('\n');
  res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`);
});

router.get('/favicon.ico', (req, res) => res.redirect(301, '/favicon.svg'));

router.get('/healthz', (req, res) => res.json({ ok: true, uptime: Math.round(process.uptime()) }));

module.exports = router;
