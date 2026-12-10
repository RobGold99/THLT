'use strict';

// The dashboard: a static app in public/admin, plus its settings script.
const express = require('express');
const path = require('path');
const config = require('../config');

const router = express.Router();
const adminDir = path.join(config.publicDir, 'admin');

const noStore = (res) => res.set({ 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' });

router.get(['/admin', '/admin/'], (req, res) => {
  noStore(res);
  res.sendFile(path.join(adminDir, 'index.html'));
});

// Public Supabase settings for the dashboard. The anon key is designed to be public;
// what it can do is limited by the security rules in supabase/migrations.
router.get('/admin/env.js', (req, res) => {
  noStore(res);
  const env = { supabaseUrl: config.supabase.url, supabaseAnonKey: config.supabase.anonKey };
  res.type('application/javascript').send('window.TS_ADMIN_ENV = ' + JSON.stringify(env).replace(/</g, '\\u003c') + ';\n');
});

// The built-in content, so the dashboard can show (and reset to) the site's starting text.
router.get('/admin/defaults.json', (req, res) => {
  noStore(res);
  res.json(require('../data/defaults'));
});

module.exports = router;
