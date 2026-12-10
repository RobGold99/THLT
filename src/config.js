'use strict';

const path = require('path');

// Load a local .env file when the running Node version supports it (Node 20.12+ / 21.7+).
if (typeof process.loadEnvFile === 'function') {
  try { process.loadEnvFile(path.join(__dirname, '..', '.env')); } catch (e) { /* no .env file: fine */ }
}

const int = (v, d) => (Number.isFinite(parseInt(v, 10)) ? parseInt(v, 10) : d);
const bool = (v, d) => (v == null || v === '' ? d : /^(1|true|yes|on)$/i.test(String(v)));

const root = path.join(__dirname, '..');
// Running on Vercel: requests come through a proxy, and only /tmp can be written to.
const onVercel = !!process.env.VERCEL;

module.exports = {
  root,
  publicDir: path.join(root, 'public'),
  viewsDir: path.join(__dirname, 'views'),
  env: process.env.NODE_ENV || 'development',
  isProd: (process.env.NODE_ENV || '') === 'production',
  host: process.env.HOST || '0.0.0.0',
  port: int(process.env.PORT, 3000),
  // Public address of the site, used for canonical links, Open Graph tags and the sitemap.
  // Leave empty to use the address each request arrives on.
  siteUrl: (process.env.SITE_URL || '').replace(/\/+$/, ''),
  // Set when running behind a proxy or load balancer (Nginx, Render, Heroku, Railway...).
  trustProxy: bool(process.env.TRUST_PROXY, onVercel),
  onVercel,
  contact: {
    to: process.env.CONTACT_TO || 'robwrkmail@gmail.com',
    from: process.env.CONTACT_FROM || process.env.SMTP_USER || 'no-reply@tehlet.space',
    // Where messages are saved when SMTP is not configured (and always, as a backup, if SAVE_MESSAGES=true).
    storeFile: process.env.CONTACT_STORE || (onVercel ? '/tmp/tehlet-messages.ndjson' : path.join(root, 'storage', 'messages.ndjson')),
    alwaysSave: bool(process.env.SAVE_MESSAGES, false),
    rateLimit: { windowMs: int(process.env.CONTACT_WINDOW_MS, 10 * 60 * 1000), max: int(process.env.CONTACT_MAX, 5) }
  },
  // Supabase (content, images, dashboard logins, contact messages). Without SUPABASE_URL and
  // SUPABASE_PUBLISHABLE_KEY the site runs on the built-in content in src/data/defaults.js.
  supabase: {
    url: (process.env.SUPABASE_URL || '').replace(/\/+$/, ''),
    // Publishable key (sb_publishable_...), or the legacy "anon" key. Safe to show in the browser.
    anonKey: process.env.SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_ANON_KEY || '',
    // Secret key (sb_secret_...), or the legacy "service_role" key. Server only, never sent to the
    // browser: lets the contact form save messages to the dashboard inbox.
    serviceKey: process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY || '',
    // How long published content is kept in memory before it is read again (milliseconds).
    cacheMs: int(process.env.CONTENT_CACHE_MS, 30 * 1000),
    timeoutMs: int(process.env.SUPABASE_TIMEOUT_MS, 4000)
  },
  smtp: {
    host: process.env.SMTP_HOST || '',
    port: int(process.env.SMTP_PORT, 587),
    secure: bool(process.env.SMTP_SECURE, false),
    user: process.env.SMTP_USER || '',
    pass: process.env.SMTP_PASS || ''
  }
};
