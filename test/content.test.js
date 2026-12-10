'use strict';

// Content shaping (shared by the server and the dashboard preview) and the Supabase connection.
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const http = require('http');
const fs = require('fs');
const os = require('os');
const path = require('path');
const Shape = require('../public/assets/js/shape');
const defaults = require('../src/data/defaults');

test('saved content merges over the defaults', () => {
  const blocks = Shape.mergeBlocks(defaults.blocks, { 'home.hero': { title: 'New' }, site: { links: { instagram: 'https://x.test/' } } });
  assert.equal(blocks['home.hero'].title, 'New');
  assert.equal(blocks['home.hero'].subtitle, defaults.blocks['home.hero'].subtitle);
  assert.equal(blocks.site.links.instagram, 'https://x.test/');
  assert.equal(blocks.site.links.linkedin, defaults.blocks.site.links.linkedin);
  assert.deepEqual(blocks['about.values'].items, defaults.blocks['about.values'].items);
});

test('images carry their focal point and phone-size copy', () => {
  const v = Shape.image({ src: '/a.webp', sm: '/a-sm.webp', ratio: 'portrait', fx: 40, fy: 20, pos: '40% 20%', alt: 'A' });
  assert.equal(v.pos, '40% 20%');
  assert.equal(v.srcset, '/a-sm.webp 819w, /a.webp 1638w');
  assert.equal(Shape.image(null).src, '');
  assert.equal(Shape.image({ src: '/b.webp', fx: 10, fy: 90 }).pos, '10% 90%');
});

test('drafts are hidden, order is kept and "next project" falls back to the following one', () => {
  const rows = [
    { slug: 'b', name: 'B', sort_order: 1, published: true, next_slug: null },
    { slug: 'a', name: 'A', sort_order: 0, published: true, next_slug: 'gone' },
    { slug: 'c', name: 'C', sort_order: 2, published: false }
  ];
  assert.deepEqual(Shape.projectList(rows).map((p) => p.slug), ['a', 'b']);
  assert.equal(Shape.projectPage(rows, 'a').next, 'b');
  assert.equal(Shape.projectPage(rows, 'b').next, 'a');
  assert.equal(Shape.projectPage(rows, 'c'), null);
});

test('services list their linked projects as "Seen in"', () => {
  const s = Shape.services(defaults.services, defaults.projects);
  assert.equal(s[0].seen, 'Blue Oven · Defiance · Kora');
  assert.equal(s[0].num, '01');
  assert.equal(s[0].projects[0].href, '/work/blue-oven');
});

test('new pages join the menu before Contact; reserved addresses are ignored', () => {
  const rows = [
    { slug: 'journal', title: 'Journal', show_in_menu: true, published: true, sort_order: 0 },
    { slug: 'hidden', title: 'Hidden', show_in_menu: true, published: false },
    { slug: 'about', title: 'Clash', show_in_menu: true, published: true }
  ];
  const nav = Shape.nav(defaults.blocks.site.nav, rows);
  assert.deepEqual(nav.map((n) => n.label), ['Home', 'About', 'Work', 'Journal', 'Contact']);
  assert.equal(Shape.customPage(rows, 'journal').title, 'Journal');
  assert.equal(Shape.customPage(rows, 'hidden'), null);
  assert.equal(Shape.customPage(rows, 'about'), null);
});

// ---------- with a stand-in Supabase ----------
let fake, site, base, received = [];
before(async () => {
  fake = http.createServer((req, res) => {
    let body = '';
    req.on('data', (c) => { body += c; });
    req.on('end', () => {
      const url = new URL(req.url, 'http://x');
      received.push({ method: req.method, path: url.pathname, key: req.headers.apikey, auth: req.headers.authorization, body });
      const json = (v, s = 200) => { res.writeHead(s, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(v)); };
      if (url.pathname === '/rest/v1/site_content') return json([
        { key: 'home.hero', data: { title: 'From Supabase' } },
        { key: 'layout.home', data: { hidden: ['home.faq'], sections: [{ id: 'x1', type: 'cta', place: 'home.intro', title: 'Say hello' }] } }
      ]);
      if (url.pathname === '/rest/v1/projects') return json([{ ...defaults.projects[1], id: '1', published: true, name: 'Blue Oven (edited)' }]);
      if (url.pathname === '/rest/v1/services') return json([]);
      if (url.pathname === '/rest/v1/pages') return json([{ id: 'p1', slug: 'journal', title: 'Journal', subtitle: 'Notes', show_in_menu: true, published: true, hero_style: 'none',
        sections: [{ id: 'a1', type: 'quote', place: 'main', quote: 'Thoughtful work.', author: 'Selam' }] }]);
      if (url.pathname === '/rest/v1/messages') return json(null, 201);
      if (url.pathname === '/rest/v1/rpc/is_admin') return json(req.headers.authorization === 'Bearer good-token');
      json({ message: 'not found' }, 404);
    });
  }).listen(0);
  await new Promise((r) => fake.once('listening', r));
  process.env.SUPABASE_URL = `http://127.0.0.1:${fake.address().port}`;
  process.env.SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_test';
  process.env.SUPABASE_SECRET_KEY = 'sb_secret_test';
  process.env.SMTP_HOST = '';
  process.env.CONTACT_STORE = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'tehlet-')), 'm.ndjson');
  const { createApp } = require('../src/app');
  site = createApp().listen(0);
  await new Promise((r) => site.once('listening', r));
  base = `http://127.0.0.1:${site.address().port}`;
});
after(() => { site.close(); fake.close(); });

test('pages use the content saved in Supabase', async () => {
  const html = await (await fetch(base + '/')).text();
  const read = received.find((x) => x.path === '/rest/v1/site_content');
  assert.equal(read.key, 'sb_publishable_test');
  assert.equal(read.auth, undefined);
  assert.ok(html.includes('"title":"From Supabase"'));
  assert.ok(html.includes('Blue Oven (edited)'));
  // services table empty: the built-in services are shown instead of nothing
  assert.ok(html.includes('"title":"Package Design"'));
  assert.equal((await fetch(base + '/work/blue-oven')).status, 200);
  assert.equal((await fetch(base + '/work/kora')).status, 404);
});

test('pages made in the dashboard are served, listed and in the menu', async () => {
  const r = await fetch(base + '/journal');
  assert.equal(r.status, 200);
  const html = await r.text();
  assert.match(html, /<title>Tehlet Space — Journal<\/title>/);
  assert.ok(html.includes('pages/page.js'));
  assert.ok(html.includes('"quote":"Thoughtful work."'));
  assert.ok(html.includes('{"key":"page-journal","label":"Journal","href":"/journal"}'));
  assert.match(await (await fetch(base + '/sitemap.xml')).text(), /\/journal</);
  assert.equal((await fetch(base + '/not-a-page')).status, 404);
  // built-in addresses always win
  assert.ok((await (await fetch(base + '/about')).text()).includes('pages/about.js'));
  const pv = await (await fetch(base + '/_preview/page')).text();
  assert.match(pv, /noindex/);
});

test('added sections and hidden sections reach the page', async () => {
  const html = await (await fetch(base + '/')).text();
  assert.ok(html.includes('"layout.home":{"hidden":["home.faq"],"sections":[{"id":"x1","type":"cta"'));
});

test('Supabase images are allowed by the security policy', async () => {
  const csp = (await fetch(base + '/')).headers.get('content-security-policy');
  assert.match(csp, new RegExp(`img-src[^;]*${process.env.SUPABASE_URL.replace(/[.]/g, '\\.')}`));
});

test('contact messages are saved to the dashboard inbox with the service key', async () => {
  received = [];
  const r = await fetch(base + '/api/contact', {
    method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ name: 'Test Person', email: 'test@example.com', project: 'Brand Identity', message: 'Hello, we need a new identity.' })
  });
  assert.equal(r.status, 200);
  const saved = received.find((x) => x.path === '/rest/v1/messages');
  assert.ok(saved, 'message sent to Supabase');
  assert.equal(saved.key, 'sb_secret_test');
  assert.equal(saved.auth, undefined, 'new-style keys are never sent as a Bearer token');
  assert.equal(JSON.parse(saved.body).email, 'test@example.com');
});

test('only signed-in editors can refresh the content cache', async () => {
  assert.equal((await fetch(base + '/api/revalidate', { method: 'POST' })).status, 401);
  assert.equal((await fetch(base + '/api/revalidate', { method: 'POST', headers: { Authorization: 'Bearer bad' } })).status, 401);
  const ok = await fetch(base + '/api/revalidate', { method: 'POST', headers: { Authorization: 'Bearer good-token' } });
  assert.equal(ok.status, 200);
  assert.equal((await ok.json()).source, 'supabase');
});

test('the dashboard is served, private, and gets its public settings', async () => {
  const page = await fetch(base + '/admin');
  assert.equal(page.status, 200);
  assert.match(page.headers.get('x-robots-tag'), /noindex/);
  assert.match(await page.text(), /Tehlet Studio/);
  const env = await (await fetch(base + '/admin/env.js')).text();
  assert.ok(env.includes('"supabaseAnonKey":"sb_publishable_test"'));
  assert.ok(!env.includes('sb_secret'), 'the secret key never reaches the browser');
  const d = await (await fetch(base + '/admin/defaults.json')).json();
  assert.equal(d.projects.length, defaults.projects.length);
  assert.match(await (await fetch(base + '/robots.txt')).text(), /Disallow: \/admin/);
});

test('the site keeps working when Supabase is down', async () => {
  fake.close();
  require('../src/lib/content').clearCache();
  const r = await fetch(base + '/');
  assert.equal(r.status, 200);
  // the last content that loaded is kept
  assert.ok((await r.text()).includes('"title":"From Supabase"'));
});
