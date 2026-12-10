'use strict';

const express = require('express');
const config = require('../config');
const { getContent, clearCache } = require('../lib/content');
const { isAdminToken } = require('../lib/supabase');
const { validate, createLimiter, deliver } = require('../lib/contact');

const router = express.Router();
const allow = createLimiter(config.contact.rateLimit);
const allowRevalidate = createLimiter({ windowMs: 60 * 1000, max: 30 });

const wantsJson = (req) => req.is('application/json') || /application\/json/.test(req.get('accept') || '');
const route = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

router.get('/projects', route(async (req, res) => res.json((await getContent()).projects)));
router.get('/projects/:slug', route(async (req, res) => {
  const p = (await getContent()).projectPage(req.params.slug);
  if (!p) return res.status(404).json({ error: 'Project not found' });
  res.json(p);
}));

// Called by the dashboard after publishing, so this server instance shows the change at once
// (other instances pick it up within CONTENT_CACHE_MS). Only for signed-in admins.
router.post('/revalidate', route(async (req, res) => {
  if (!allowRevalidate(req.ip || 'unknown')) return res.status(429).json({ ok: false });
  const token = (req.get('authorization') || '').replace(/^Bearer\s+/i, '');
  if (!(await isAdminToken(token))) return res.status(401).json({ ok: false, error: 'Not allowed' });
  clearCache();
  const c = await getContent();
  res.json({ ok: true, source: c.source, projects: c.projects.length });
}));

// Contact form. Works with fetch (JSON reply) and with a plain HTML form post (redirect back).
router.post('/contact', async (req, res) => {
  const json = wantsJson(req);
  const reply = (status, body, q) => (json ? res.status(status).json(body) : res.redirect(303, '/contact?' + q));
  try {
    if (!allow(req.ip || 'unknown')) {
      return reply(429, { ok: false, error: 'Too many messages in a short time. Please try again in a few minutes.' }, 'error=rate');
    }
    const content = await getContent();
    const v = validate(req.body, content.site.projectTypes);
    if (v.spam) return reply(200, { ok: true }, 'sent=1'); // quietly drop bot submissions
    if (!v.ok) return reply(400, { ok: false, error: 'Please check the highlighted fields.', fields: v.errors }, 'error=invalid');
    await deliver(v.data, { ip: req.ip, userAgent: req.get('user-agent') || '' });
    return reply(200, { ok: true }, 'sent=1');
  } catch (err) {
    console.error('[contact] delivery failed:', err && err.message);
    return reply(502, { ok: false, error: 'We could not send your message right now. Please email us directly.' }, 'error=send');
  }
});

router.use((req, res) => res.status(404).json({ error: 'Not found' }));

module.exports = router;
