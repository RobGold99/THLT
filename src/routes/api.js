'use strict';

const express = require('express');
const config = require('../config');
const { projects, bySlug } = require('../data/projects');
const { validate, createLimiter, deliver } = require('../lib/contact');

const router = express.Router();
const allow = createLimiter(config.contact.rateLimit);

const wantsJson = (req) => req.is('application/json') || /application\/json/.test(req.get('accept') || '');

router.get('/projects', (req, res) => res.json(projects));
router.get('/projects/:slug', (req, res) => {
  const p = bySlug.get(req.params.slug);
  if (!p) return res.status(404).json({ error: 'Project not found' });
  res.json(p);
});

// Contact form. Works with fetch (JSON reply) and with a plain HTML form post (redirect back).
router.post('/contact', async (req, res, next) => {
  const json = wantsJson(req);
  const reply = (status, body, q) => (json ? res.status(status).json(body) : res.redirect(303, '/contact?' + q));
  try {
    if (!allow(req.ip || 'unknown')) {
      return reply(429, { ok: false, error: 'Too many messages in a short time. Please try again in a few minutes.' }, 'error=rate');
    }
    const v = validate(req.body);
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
