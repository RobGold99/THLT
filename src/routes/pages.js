'use strict';

const express = require('express');
const { getContent } = require('../lib/content');
const { pages, renderPage, renderProject, renderCustom, baseUrl } = require('../lib/render');

const router = express.Router();

const send = (res, html, status = 200) => res.status(status).type('html').set('Cache-Control', 'no-cache').send(html);
// async route helper: errors go to the error page
const route = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

for (const key of ['home', 'about', 'work', 'contact']) {
  router.get(pages[key].path, route(async (req, res) => send(res, renderPage(await getContent(), { page: pages[key], req }))));
}
router.get('/work/:slug', route(async (req, res, next) => {
  const html = renderProject(await getContent(), req.params.slug, req);
  return html ? send(res, html) : next();
}));

// Old static-site addresses keep working (permanent redirects to the new ones).
const legacy = { '/index.html': '/', '/about.html': '/about', '/work.html': '/work', '/contact.html': '/contact' };
router.get(Object.keys(legacy), (req, res) => res.redirect(301, legacy[req.path]));
router.get('/project-:slug.html', route(async (req, res, next) => ((await getContent()).bySlug.has(req.params.slug) ? res.redirect(301, '/work/' + req.params.slug) : next())));

router.get('/robots.txt', (req, res) => {
  res.type('text/plain').send(`User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /admin\n\nSitemap: ${baseUrl(req)}/sitemap.xml\n`);
});

router.get('/sitemap.xml', route(async (req, res) => {
  const base = baseUrl(req);
  const content = await getContent();
  const urls = ['/', '/about', '/work', '/contact', ...content.pages.map((p) => '/' + p.slug), ...content.projects.map((p) => p.href)];
  const body = urls.map((u) => `  <url><loc>${base}${u}</loc></url>`).join('\n');
  res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`);
}));

router.get('/favicon.ico', (req, res) => res.redirect(301, '/favicon.svg'));

router.get('/healthz', route(async (req, res) => {
  const c = await getContent();
  res.json({ ok: true, content: c.source, uptime: Math.round(process.uptime()) });
}));

// The dashboard previews unsaved new pages here (filled in by the dashboard, never indexed).
router.get('/_preview/page', route(async (req, res) => send(res, renderCustom(await getContent(), '', req, true))));

// New pages made in the dashboard: /<slug>. Last, so every built-in address wins.
router.get('/:slug', route(async (req, res, next) => {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(req.params.slug)) return next();
  const html = renderCustom(await getContent(), req.params.slug, req);
  return html ? send(res, html) : next();
}));

module.exports = router;
