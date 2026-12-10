'use strict';

const fs = require('fs');
const path = require('path');
const config = require('../config');
const supabase = require('./supabase');

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;
const clean = (v, max) => String(v == null ? '' : v).replace(/\r\n?/g, '\n').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max);
const oneLine = (v, max) => clean(v, max).replace(/\s+/g, ' ');

// Returns { ok, data, errors, spam }
function validate(body, projectTypes) {
  body = body || {};
  projectTypes = projectTypes || [];
  const data = {
    name: oneLine(body.name, 120),
    email: oneLine(body.email, 254),
    company: oneLine(body.company, 160),
    project: oneLine(body.project, 60),
    message: clean(body.message, 5000)
  };
  // Hidden "website" field: people never see it, bots fill it in.
  const spam = oneLine(body.website, 200) !== '';
  const errors = {};
  if (data.name.length < 2) errors.name = 'Please tell us your name.';
  if (!EMAIL_RE.test(data.email)) errors.email = 'Please enter a valid email address.';
  if (!projectTypes.includes(data.project)) data.project = projectTypes.includes('Not sure yet') ? 'Not sure yet' : (projectTypes[projectTypes.length - 1] || '');
  if (data.message.length < 10) errors.message = 'Please write a little more about your project (at least 10 characters).';
  return { ok: Object.keys(errors).length === 0, data, errors, spam };
}

// Small in-memory limiter per IP address. Enough for one server process;
// use a shared store (Redis etc.) if you run several instances.
function createLimiter({ windowMs, max }) {
  const hits = new Map();
  const timer = setInterval(() => {
    const now = Date.now();
    for (const [k, v] of hits) if (now - v.start > windowMs) hits.delete(k);
  }, windowMs);
  if (timer.unref) timer.unref();
  return (key) => {
    const now = Date.now();
    const h = hits.get(key);
    if (!h || now - h.start > windowMs) { hits.set(key, { start: now, n: 1 }); return true; }
    h.n += 1;
    return h.n <= max;
  };
}

let transporter = null;
function getTransport() {
  if (!config.smtp.host) return null;
  if (!transporter) {
    const nodemailer = require('nodemailer');
    transporter = nodemailer.createTransport({
      host: config.smtp.host,
      port: config.smtp.port,
      secure: config.smtp.secure,
      auth: config.smtp.user ? { user: config.smtp.user, pass: config.smtp.pass } : undefined
    });
  }
  return transporter;
}

function save(record) {
  const file = config.contact.storeFile;
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.appendFileSync(file, JSON.stringify(record) + '\n');
}

// Delivery: saved to the dashboard inbox (Supabase "messages" table, when the service role key
// is set) and/or emailed (when SMTP is set). With neither, saved to a local file.
async function deliver(data, meta) {
  const record = { ...data, receivedAt: new Date().toISOString(), ip: meta.ip, userAgent: meta.userAgent };
  const t = getTransport();
  let stored = false;
  try {
    stored = await supabase.insertMessage({ ...data, ip: meta.ip || null, user_agent: (meta.userAgent || '').slice(0, 400) });
  } catch (err) {
    console.error('[contact] could not save to Supabase:', err.message);
  }
  if (!t) {
    if (stored) return { via: 'supabase' };
    save(record);
    console.log(`[contact] message from ${data.email} saved to ${config.contact.storeFile} (no SMTP or Supabase inbox)`);
    return { via: 'file' };
  }
  if (config.contact.alwaysSave) save(record);
  const text = [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Company: ${data.company || '-'}`,
    `Project type: ${data.project}`,
    '',
    data.message,
    '',
    `-- Sent from the website contact form, ${record.receivedAt}`
  ].join('\n');
  try {
    await t.sendMail({
      from: config.contact.from,
      to: config.contact.to,
      replyTo: `${data.name} <${data.email}>`,
      subject: `New project enquiry: ${data.project} — ${data.name}`,
      text
    });
  } catch (err) {
    // already in the dashboard inbox: the visitor's message is not lost
    if (stored) { console.error('[contact] email failed, message kept in Supabase:', err.message); return { via: 'supabase' }; }
    throw err;
  }
  return { via: stored ? 'email+supabase' : 'email' };
}

module.exports = { validate, createLimiter, deliver };
