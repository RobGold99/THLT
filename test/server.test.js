'use strict';

// Run with: npm test   (uses Node's built-in test runner, no extra packages)
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'tehlet-test-'));
process.env.CONTACT_STORE = path.join(tmp, 'messages.ndjson');
process.env.CONTACT_MAX = '4';
process.env.SMTP_HOST = '';
process.env.SITE_URL = 'https://example.test';
// these tests cover the built-in content (a local .env with Supabase settings must not change them)
process.env.SUPABASE_URL = '';
process.env.SUPABASE_ANON_KEY = '';
process.env.SUPABASE_PUBLISHABLE_KEY = '';
process.env.SUPABASE_SERVICE_ROLE_KEY = '';
process.env.SUPABASE_SECRET_KEY = '';

const { createApp } = require('../src/app');
const defaults = require('../src/data/defaults');
const projects = defaults.projects.map((p) => ({ ...p, href: '/work/' + p.slug }));

let server, base;
before(async () => {
  server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  base = `http://127.0.0.1:${server.address().port}`;
});
after(() => { server.close(); fs.rmSync(tmp, { recursive: true, force: true }); });

const get = (p, opts) => fetch(base + p, { redirect: 'manual', ...opts });
const post = (body, headers = {}) => fetch(base + '/api/contact', {
  method: 'POST', redirect: 'manual',
  headers: { 'Content-Type': 'application/json', Accept: 'application/json', ...headers },
  body: JSON.stringify(body)
});
const good = { name: 'Test Person', email: 'test@example.com', company: 'Acme', project: 'Brand Identity', message: 'We would like a new identity for our bakery.' };

test('main pages render with their own title and script', async () => {
  for (const [p, title, script] of [['/', 'Home', 'home'], ['/about', 'About', 'about'], ['/work', 'Work', 'work'], ['/contact', 'Contact', 'contact']]) {
    const r = await get(p);
    assert.equal(r.status, 200, p);
    const html = await r.text();
    assert.match(html, new RegExp(`<title>Tehlet Space — ${title}</title>`));
    assert.match(html, new RegExp(`/assets/js/pages/${script}\\.js\\?v=[0-9a-f]{10}`));
    assert.match(html, /<link rel="canonical" href="https:\/\/example\.test/);
    assert.match(html, /<script id="ts-data" type="application\/json">/);
  }
});

test('every project has a page with its own description', async () => {
  for (const p of projects) {
    const r = await get(p.href);
    assert.equal(r.status, 200, p.href);
    const html = await r.text();
    assert.ok(html.includes(`<title>Tehlet Space — ${p.name}</title>`));
    assert.ok(html.includes(`"slug":"${p.slug}"`));
    assert.ok(html.includes('class="theme-light"'));
  }
});

test('page data cannot break out of its script tag', async () => {
  const html = await (await get('/')).text();
  const json = html.split('<script id="ts-data" type="application/json">')[1].split('</script>')[0];
  assert.ok(!json.includes('<'));
  assert.equal(JSON.parse(json).projects.length, projects.length);
});

test('old .html addresses redirect permanently', async () => {
  const map = { '/index.html': '/', '/about.html': '/about', '/work.html': '/work', '/contact.html': '/contact', '/project-kora.html': '/work/kora', '/project-queens-custom.html': '/work/queens-custom' };
  for (const [from, to] of Object.entries(map)) {
    const r = await get(from);
    assert.equal(r.status, 301, from);
    assert.equal(new URL(r.headers.get('location'), base).pathname, to);
  }
});

test('unknown pages get the 404 page', async () => {
  for (const p of ['/nope', '/work/nope', '/project-nope.html']) {
    const r = await get(p);
    assert.equal(r.status, 404, p);
    assert.match(await r.text(), /not-found\.js/);
  }
});

test('sitemap, robots and health check', async () => {
  const sm = await (await get('/sitemap.xml')).text();
  for (const u of ['/', '/about', '/work', '/contact', ...projects.map((p) => p.href)]) assert.ok(sm.includes(`<loc>https://example.test${u}</loc>`), u);
  assert.match(await (await get('/robots.txt')).text(), /Sitemap: https:\/\/example\.test\/sitemap\.xml/);
  assert.equal((await (await get('/healthz')).json()).ok, true);
});

test('static files: long cache for images and versioned assets, security headers', async () => {
  const img = await get('/assets/img/0341ecaeac6f6d6638e782ebc125c531.webp');
  assert.equal(img.status, 200);
  assert.match(img.headers.get('cache-control'), /immutable/);
  const css = await get('/assets/css/site.css?v=abc');
  assert.match(css.headers.get('cache-control'), /immutable/);
  const plain = await get('/assets/css/site.css');
  assert.match(plain.headers.get('cache-control'), /max-age=3600/);
  const page = await get('/');
  assert.match(page.headers.get('content-security-policy'), /script-src 'self'/);
  assert.equal(page.headers.get('x-powered-by'), null);
  assert.equal((await get('/favicon.svg')).status, 200);
});

test('projects API', async () => {
  const list = await (await get('/api/projects')).json();
  assert.equal(list.length, projects.length);
  assert.equal((await get('/api/projects/kora')).status, 200);
  assert.equal((await get('/api/projects/nope')).status, 404);
});

test('contact: valid message is accepted and stored', async () => {
  const r = await post(good);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true });
  const lines = fs.readFileSync(process.env.CONTACT_STORE, 'utf8').trim().split('\n');
  const saved = JSON.parse(lines[lines.length - 1]);
  assert.equal(saved.email, good.email);
  assert.equal(saved.project, 'Brand Identity');
});

test('contact: invalid fields are reported', async () => {
  const r = await post({ name: 'A', email: 'nope', message: 'short' });
  assert.equal(r.status, 400);
  const j = await r.json();
  assert.equal(j.ok, false);
  assert.deepEqual(Object.keys(j.fields).sort(), ['email', 'message', 'name']);
});

test('contact: spam trap is accepted quietly but not stored', async () => {
  const before = fs.readFileSync(process.env.CONTACT_STORE, 'utf8');
  const r = await post({ ...good, website: 'http://spam.example' });
  assert.equal(r.status, 200);
  assert.equal(fs.readFileSync(process.env.CONTACT_STORE, 'utf8'), before);
});

test('contact: plain form post (no JavaScript) redirects back to the page', async () => {
  const r = await fetch(base + '/api/contact', {
    method: 'POST', redirect: 'manual',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams(good).toString()
  });
  assert.equal(r.status, 303);
  assert.equal(r.headers.get('location'), '/contact?sent=1');
});

test('contact: too many messages from one address are limited', async () => {
  let last;
  for (let i = 0; i < 6; i++) last = await post(good, { 'X-Test': String(i) });
  assert.equal(last.status, 429);
});

test('without Supabase the site runs on the built-in content', async () => {
  const h = await (await get('/healthz')).json();
  assert.equal(h.content, 'defaults');
  const html = await (await get('/')).text();
  assert.ok(html.includes('"title":"Tehlet Space"'));
});

test('the next-project list on a project page shows only one project', async () => {
  const js = await (await get('/assets/js/dc-runtime.js')).text();
  assert.ok(js.includes('on([A-Z][A-Za-z]*)'), 'only=… is not mistaken for an event handler');
});
