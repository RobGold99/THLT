/*
 * Tehlet Studio — the content dashboard for the Tehlet Space site.
 * Plain JavaScript, no build step. Talks to Supabase directly (security rules in
 * supabase/migrations decide what a signed-in editor may change) and previews every
 * change live in the real site, in a frame on the right.
 */
(function () {
  'use strict';

  var h = TSImages.h;
  var env = window.TS_ADMIN_ENV || {};
  var SCHEMA = window.TS_SCHEMA;
  var Shape = window.TSShape;
  var RATIOS = SCHEMA.ratios;
  var LOGO = '<svg viewBox="0 0 253.93 176.89" aria-hidden="true" fill="currentColor"><polygon points="53.41 167.21 64.21 176.89 118.18 128.47 107.38 118.79 64.21 157.52 21.62 119.3 10.82 128.99 53.41 167.2"></polygon><polygon points="64.21 19.38 107.38 58.11 118.18 48.42 64.21 0 53.41 9.69 10.82 47.9 21.62 57.59 64.21 19.38"></polygon><path d="M253.93,57.59l-10.8-9.69L189.72,0l-53.95,48.42,10.78,9.69,43.18-38.74,42.6,38.22-23.6,21.17-17.87-16.03l-10.8-9.67c-9.55,8.57-19.11,17.14-28.66,25.71-8.14-7.31-16.29-14.61-24.43-21.92-3.6,3.23-7.19,6.45-10.79,9.68-4.55,4.08-9.1,8.16-13.650,12.24-9.56-8.57-19.12-17.14-28.68-25.71l-10.78,9.67-17.88,16.03L10.8,47.9,0,57.59l34.4,30.85L0,119.29l10.8,9.69,34.39-30.86,17.88,16.04,10.78,9.67c9.56-8.57,19.11-17.14,28.67-25.72,8.15,7.31,16.29,14.62,24.44,21.93,3.6-3.23,7.2-6.46,10.8-9.69,4.54-4.08,9.09-8.16,13.64-12.24,9.55,8.57,19.11,17.14,28.66,25.71l10.8-9.67,17.88-16.04,34.39,30.86,10.8-9.69-34.4-30.85,34.4-30.85ZM73.88,104.48l-17.88-16.04,17.87-16.04c5.96,5.35,11.92,10.7,17.88,16.04-5.96,5.35-11.91,10.69-17.87,16.04ZM126.97,100.68c-4.55-4.08-9.1-8.16-13.64-12.24,4.55-4.08,9.1-8.16,13.64-12.24,4.55,4.08,9.09,8.16,13.64,12.24-4.55,4.08-9.09,8.16-13.64,12.24ZM180.06,104.48c-5.96-5.34-11.91-10.69-17.87-16.03,5.96-5.35,11.92-10.69,17.87-16.04l17.87,16.03-17.88,16.03Z"></path><polygon points="189.73 157.53 146.55 118.79 135.77 128.47 189.72 176.89 243.13 128.99 232.33 119.3 189.73 157.53"></polygon></svg>';
  var app = document.getElementById('app');

  var I = {
    up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 19V5M5 12l7-7 7 7"/></svg>',
    down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 5v14M5 12l7 7 7-7"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 4v16M4 12h16"/></svg>',
    chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 9l6 6 6-6"/></svg>',
    upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 16V4M7 9l5-5 5 5M4 20h16"/></svg>',
    focus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4"/></svg>',
    text: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 6h16M4 12h10M4 18h13"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>',
    grip: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="9" cy="6" r="1.5"/><circle cx="15" cy="6" r="1.5"/><circle cx="9" cy="12" r="1.5"/><circle cx="15" cy="12" r="1.5"/><circle cx="9" cy="18" r="1.5"/><circle cx="15" cy="18" r="1.5"/></svg>',
    desktop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="4" width="18" height="12"/><path d="M8 20h8M12 16v4"/></svg>',
    tablet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="5" y="3" width="14" height="18"/><path d="M11 18h2"/></svg>',
    mobile: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="7" y="3" width="10" height="18"/><path d="M11 18h2"/></svg>',
    reload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5"/></svg>',
    out: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M7 17L17 7M8 7h9v9"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    library: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="8" height="8"/><rect x="13" y="3" width="8" height="8"/><rect x="3" y="13" width="8" height="8"/><rect x="13" y="13" width="8" height="8"/></svg>'
  };
  var icon = function (name) { var s = h('span', { 'aria-hidden': 'true', style: { display: 'inline-flex' } }); s.innerHTML = I[name]; return s; };

  // ---------- state ----------
  var S = {
    sb: null, session: null, email: '', defaults: null,
    blocks: {}, projects: [], services: [], pages: [], messages: [], unread: 0,
    saved: { blocks: {}, projects: {}, services: {}, pages: {} },
    view: { type: 'page', id: 'home' },
    pv: { on: window.innerWidth > 1100, device: 'desktop', path: '/', at: null }
  };

  var clone = function (v) { return v == null ? v : JSON.parse(JSON.stringify(v)); };
  var same = function (a, b) { return JSON.stringify(a) === JSON.stringify(b); };
  var slugify = function (s) { return String(s || '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60); };
  var pad = function (n, l) { return String(n).padStart(l || 2, '0'); };

  function roll(text) {
    var s = h('span', { class: 'roll' });
    String(text).split('').forEach(function (c) { s.appendChild(h('span', { class: 'l', 'data-ch': c }, c)); });
    return s;
  }

  // ---------- toasts and dialogs ----------
  var toastBox = h('div', { class: 'toasts', role: 'status', 'aria-live': 'polite' });
  document.body.appendChild(toastBox);
  function toast(msg, err) {
    var t = h('div', { class: 'toast' + (err ? ' err' : '') }, msg);
    toastBox.appendChild(t);
    setTimeout(function () { t.classList.add('out'); setTimeout(function () { t.remove(); }, 400); }, err ? 6500 : 3200);
  }

  function dialog(build, size) {
    return new Promise(function (resolve) {
      var veil;
      var done = function (v) { veil.remove(); document.removeEventListener('keydown', esc); resolve(v); };
      var esc = function (e) { if (e.key === 'Escape') done(null); };
      var box = h('div', { class: 'dialog' + (size ? ' ' + size : ''), role: 'dialog', 'aria-modal': 'true' }, build(done));
      veil = h('div', { class: 'veil', onclick: function (e) { if (e.target === veil) done(null); } }, box);
      document.body.appendChild(veil);
      document.addEventListener('keydown', esc);
      var f = box.querySelector('input, textarea, button.dark, button.danger');
      if (f) setTimeout(function () { f.focus(); }, 50);
    });
  }
  function confirmBox(o) {
    return dialog(function (done) {
      return [h('h3', null, o.title), o.text ? h('p', null, o.text) : null,
        h('div', { class: 'acts' },
          h('button', { class: 'btn', type: 'button', onclick: function () { done(false); } }, o.cancel || 'Cancel'),
          h('button', { class: 'btn ' + (o.danger ? 'danger' : 'dark'), type: 'button', onclick: function () { done(true); } }, o.ok || 'OK'))];
    }).then(function (v) { return !!v; });
  }
  function promptBox(o) {
    return dialog(function (done) {
      var input = h(o.multiline ? 'textarea' : 'input', { type: 'text', value: o.value || '', placeholder: o.placeholder || '' });
      if (o.multiline) input.value = o.value || '';
      var form = h('form', { style: { display: 'flex', flexDirection: 'column', gap: '18px' }, onsubmit: function (e) { e.preventDefault(); done(input.value.trim()); } },
        h('h3', null, o.title), o.text ? h('p', null, o.text) : null,
        h('label', { class: 'field' }, h('span', null, o.label || ''), input),
        h('div', { class: 'acts' },
          h('button', { class: 'btn', type: 'button', onclick: function () { done(null); } }, 'Cancel'),
          h('button', { class: 'btn dark', type: 'submit' }, o.ok || 'Save')));
      return form;
    });
  }

  // ======================================================================
  //  Sign in
  // ======================================================================
  function gate(children, opts) {
    opts = opts || {};
    app.innerHTML = '';
    var bg = h('div', { class: 'gate-bg' });
    var root = h('div', { class: 'gate' }, bg, h('div', { class: 'gate-word serif', 'aria-hidden': 'true' }, 'Tehlet Space Tehlet'),
      h('div', { class: 'gate-card' },
        h('div', { class: 'gate-brand' }, h('span', { svg: LOGO, style: { display: 'flex', width: '40px' } }), h('span', { class: 'cap', style: { letterSpacing: '.1em' } }, 'TEHLET'), h('span', { class: 'serif', style: { fontSize: '20px', fontStyle: 'italic', marginLeft: '-4px' } }, 'Studio')),
        children));
    app.appendChild(root);
    // the background follows the site's project covers, like the hero slider
    fetch('/api/projects').then(function (r) { return r.ok ? r.json() : []; }).then(function (list) {
      var covers = list.map(function (p) { return p.sm || p.img; }).filter(Boolean);
      if (!covers.length) return;
      var i = 0;
      var show = function () { bg.style.backgroundImage = 'url("' + covers[i++ % covers.length] + '")'; };
      show();
      clearInterval(S.gateTimer);
      S.gateTimer = setInterval(function () { if (!document.body.contains(bg)) return clearInterval(S.gateTimer); show(); }, 5200);
    }).catch(function () {});
  }

  function note(text, err) { return h('div', { class: 'note' + (err ? ' err' : ''), role: err ? 'alert' : 'status' }, text); }

  function renderSetup() {
    gate([
      h('h1', { class: 'serif' }, 'Almost there.'),
      h('p', null, 'The dashboard needs your Supabase project. Add these environment variables (in Vercel: Project → Settings → Environment Variables), then redeploy:'),
      h('ol', null, h('li', null, h('code', null, 'SUPABASE_URL')), h('li', null, h('code', null, 'SUPABASE_PUBLISHABLE_KEY')), h('li', null, h('code', null, 'SUPABASE_SECRET_KEY'), ' (for the contact inbox)')),
      h('p', null, 'The full walkthrough is in SUPABASE-SETUP.md in the project.')
    ]);
  }

  function renderLogin(msg, isErr) {
    var mode = 'password';
    var email = h('input', { type: 'email', autocomplete: 'username', required: true, placeholder: 'you@studio.com', value: S.lastEmail || '' });
    var pass = h('input', { type: 'password', autocomplete: 'current-password', required: true, placeholder: '••••••••' });
    var passField = h('label', { class: 'field' }, h('span', null, 'Password'), pass);
    var btn = h('button', { class: 'btn white', type: 'submit', style: { width: '100%', minHeight: '52px' } }, roll('SIGN IN'));
    var msgBox = h('div', null, msg ? note(msg, isErr) : null);
    var swap = h('button', { type: 'button', class: 'link', onclick: function () {
      mode = mode === 'password' ? 'link' : 'password';
      passField.style.display = mode === 'password' ? '' : 'none';
      pass.required = mode === 'password';
      btn.innerHTML = ''; btn.appendChild(roll(mode === 'password' ? 'SIGN IN' : 'EMAIL ME A LINK'));
      swap.textContent = mode === 'password' ? 'Email me a sign-in link instead' : 'Use my password instead';
    } }, 'Email me a sign-in link instead');
    var forgot = h('button', { type: 'button', class: 'link', onclick: async function () {
      if (!email.value) { email.focus(); msgBox.replaceChildren(note('Enter your email first, then choose “Forgot password”.', true)); return; }
      var r = await S.sb.auth.resetPasswordForEmail(email.value.trim(), { redirectTo: location.origin + '/admin' });
      msgBox.replaceChildren(r.error ? note(r.error.message, true) : note('Check your inbox: we sent a link to choose a new password.'));
    } }, 'Forgot password?');
    var form = h('form', { onsubmit: async function (e) {
      e.preventDefault();
      btn.disabled = true;
      S.lastEmail = email.value.trim();
      var r = mode === 'password'
        ? await S.sb.auth.signInWithPassword({ email: S.lastEmail, password: pass.value })
        : await S.sb.auth.signInWithOtp({ email: S.lastEmail, options: { shouldCreateUser: false, emailRedirectTo: location.origin + '/admin' } });
      btn.disabled = false;
      if (r.error) return msgBox.replaceChildren(note(r.error.message === 'Invalid login credentials' ? 'That email and password don’t match an editor account.' : r.error.message, true));
      if (mode === 'link') return msgBox.replaceChildren(note('Check your inbox: the sign-in link is on its way.'));
      enter(r.data.session);
    } },
      h('label', { class: 'field' }, h('span', null, 'Email'), email), passField, msgBox, btn,
      h('div', { style: { display: 'flex', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' } }, swap, forgot));
    gate([h('h1', { class: 'serif' }, 'Welcome back.'), h('p', null, 'Sign in to edit the Tehlet Space website.'), form]);
    setTimeout(function () { (S.lastEmail ? pass : email).focus(); }, 300);
  }

  function renderNewPassword(reason) {
    var pass = h('input', { type: 'password', autocomplete: 'new-password', required: true, minLength: 8, placeholder: 'At least 8 characters' });
    var msgBox = h('div');
    var form = h('form', { onsubmit: async function (e) {
      e.preventDefault();
      var r = await S.sb.auth.updateUser({ password: pass.value });
      if (r.error) return msgBox.replaceChildren(note(r.error.message, true));
      toast('Password saved.');
      var s = await S.sb.auth.getSession();
      enter(s.data.session);
    } }, h('label', { class: 'field' }, h('span', null, 'New password'), pass), msgBox,
      h('button', { class: 'btn white', type: 'submit', style: { width: '100%', minHeight: '52px' } }, roll('SAVE PASSWORD')));
    gate([h('h1', { class: 'serif' }, reason === 'invite' ? 'Welcome.' : 'New password.'), h('p', null, reason === 'invite' ? 'Choose a password for your editor account.' : 'Choose a new password for your account.'), form]);
  }

  function renderNotAdmin(extra) {
    gate([
      h('h1', { class: 'serif' }, 'Not on the list.'),
      h('p', null, 'You are signed in as ' + S.email + ', but this account is not an editor of the site.'),
      extra ? note(extra, true) : h('p', null, 'Ask an editor to add your email under Settings → Editors, or add it in Supabase (SQL Editor): insert into admin_users (email) values (\'' + S.email.toLowerCase() + '\');'),
      h('button', { class: 'btn light', type: 'button', onclick: signOut }, 'Sign out')
    ]);
  }

  async function signOut() {
    await S.sb.auth.signOut();
    S.session = null;
    renderLogin();
  }

  // ======================================================================
  //  Start
  // ======================================================================
  async function boot() {
    if (!env.supabaseUrl || !env.supabaseAnonKey || !window.supabase) return renderSetup();
    // links from emails (invite, password reset) arrive with their type in the address
    var linkType = (/[#&?]type=(\w+)/.exec(location.hash + location.search) || [])[1] || '';
    S.sb = window.supabase.createClient(env.supabaseUrl, env.supabaseAnonKey, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
    TSImages.init({ sb: S.sb, toast: toast });
    S.sb.auth.onAuthStateChange(function (event, session) {
      if (session) S.session = session;
      if (event === 'PASSWORD_RECOVERY') renderNewPassword('recovery');
    });
    var r = await S.sb.auth.getSession();
    if (linkType === 'recovery' || linkType === 'invite') {
      if (r.data.session) { S.session = r.data.session; return renderNewPassword(linkType); }
    }
    if (!r.data.session) return renderLogin(/error_description=([^&]+)/.test(location.hash) ? decodeURIComponent(RegExp.$1.replace(/\+/g, ' ')) : '', true);
    enter(r.data.session);
  }

  async function enter(session) {
    S.session = session;
    S.email = (session.user && session.user.email) || '';
    app.innerHTML = '';
    app.appendChild(h('div', { class: 'loading' }, h('span', { class: 'spinner' }), 'Opening the studio'));
    var r = await S.sb.rpc('is_admin');
    if (r.error) return renderNotAdmin('The database is not set up yet: run supabase/migrations/0001_cms.sql in the Supabase SQL Editor. (' + r.error.message + ')');
    if (r.data !== true) return renderNotAdmin();
    try {
      await loadAll();
    } catch (err) {
      return renderNotAdmin('Could not load the content: ' + (err.message || err));
    }
    renderApp();
  }

  async function q(promise) {
    var r = await promise;
    if (r.error) throw new Error(r.error.message);
    return r.data;
  }

  async function loadAll() {
    S.defaults = await fetch('/admin/defaults.json', { cache: 'no-store' }).then(function (r) { return r.json(); });
    var res = await Promise.all([
      q(S.sb.from('site_content').select('key,data')),
      q(S.sb.from('projects').select('*').order('sort_order').order('created_at')),
      q(S.sb.from('services').select('*').order('sort_order').order('created_at'))
    ]);
    var saved = {};
    res[0].forEach(function (row) { saved[row.key] = row.data; });
    S.blocks = Shape.mergeBlocks(S.defaults.blocks, saved);
    S.saved.blocks = clone(S.blocks);
    S.projects = res[1];
    S.services = res[2];
    var pr = await S.sb.from('pages').select('*').order('sort_order').order('created_at');
    S.pagesMissing = pr.error ? pr.error.message : '';
    S.pages = pr.data || [];
    snapshotRows();
    loadMessages();
  }

  function snapshotRows() {
    S.saved.projects = {}; S.saved.services = {}; S.saved.pages = {};
    S.pages.forEach(function (p) { S.saved.pages[p.id] = clone(p); });
    S.projects.forEach(function (p) { S.saved.projects[p.id] = clone(p); });
    S.services.forEach(function (s) { S.saved.services[s.id] = clone(s); });
  }

  async function loadMessages() {
    var r = await S.sb.from('messages').select('*').order('created_at', { ascending: false }).limit(300);
    if (r.error) return;
    S.messages = r.data;
    S.unread = r.data.filter(function (m) { return !m.read; }).length;
    if (S.renderSide) S.renderSide();
  }

  // ======================================================================
  //  Changes, publishing
  // ======================================================================
  function changes() {
    var blocks = Object.keys(S.blocks).filter(function (k) { return !same(S.blocks[k], S.saved.blocks[k]); });
    var projects = S.projects.filter(function (p) { return !same(p, S.saved.projects[p.id]); });
    var services = S.services.filter(function (s) { return !same(s, S.saved.services[s.id]); });
    var pages = S.pages.filter(function (p) { return !same(p, S.saved.pages[p.id]); });
    return { blocks: blocks, projects: projects, services: services, pages: pages, count: blocks.length + projects.length + services.length + pages.length };
  }

  var previewTimer = 0;
  function changed() {
    updateState();
    clearTimeout(previewTimer);
    previewTimer = setTimeout(pushPreview, 140);
  }

  function updateState() {
    if (!S.stateEl) return;
    var c = changes();
    S.stateEl.className = 'state' + (c.count ? ' dirty' : '');
    S.stateEl.replaceChildren(h('i'), c.count ? (c.count === 1 ? '1 unpublished change' : c.count + ' unpublished changes') : 'All changes are live');
    S.publishBtn.disabled = !c.count;
    S.discardBtn.style.display = c.count ? '' : 'none';
  }

  function check() {
    var slugs = {};
    for (var i = 0; i < S.projects.length; i++) {
      var p = S.projects[i];
      if (!p.name.trim()) return 'Every project needs a name.';
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.slug)) return '“' + p.name + '” needs a web address made of lower-case letters, numbers and dashes.';
      if (slugs[p.slug]) return 'Two projects use the address /work/' + p.slug + '.';
      slugs[p.slug] = 1;
    }
    var pslugs = {};
    for (var k = 0; k < S.pages.length; k++) {
      var pg = S.pages[k];
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(pg.slug)) return 'The page “' + pg.title + '” needs a web address made of lower-case letters, numbers and dashes.';
      if (Shape.RESERVED.indexOf(pg.slug) > -1) return '/' + pg.slug + ' is used by the site itself. Choose another address for “' + pg.title + '”.';
      if (pslugs[pg.slug]) return 'Two pages use the address /' + pg.slug + '.';
      pslugs[pg.slug] = 1;
    }
    var cats = (S.blocks['work.page'].categories || []);
    for (var j = 0; j < cats.length; j++) if (!cats[j].key || !/^[a-z0-9-]+$/.test(cats[j].key)) return 'Each work filter needs a key made of lower-case letters, numbers and dashes.';
    return '';
  }

  var rowFields = function (row) { var o = clone(row); delete o.id; delete o.created_at; delete o.updated_at; return o; };

  async function publish() {
    var c = changes();
    if (!c.count || S.publishing) return;
    var problem = check();
    if (problem) return toast(problem, true);
    S.publishing = true;
    S.publishBtn.disabled = true;
    S.publishBtn.replaceChildren(h('span', { class: 'spinner' }), 'Publishing');
    try {
      if (c.blocks.length) {
        await q(S.sb.from('site_content').upsert(c.blocks.map(function (k) { return { key: k, data: S.blocks[k], updated_by: S.email }; })));
        c.blocks.forEach(function (k) { S.saved.blocks[k] = clone(S.blocks[k]); });
      }
      for (var i = 0; i < c.projects.length; i++) {
        var p = c.projects[i];
        var row = await q(S.sb.from('projects').update(rowFields(p)).eq('id', p.id).select().single());
        Object.assign(p, row);
        S.saved.projects[p.id] = clone(p);
      }
      for (var j = 0; j < c.services.length; j++) {
        var s = c.services[j];
        var srow = await q(S.sb.from('services').update(rowFields(s)).eq('id', s.id).select().single());
        Object.assign(s, srow);
        S.saved.services[s.id] = clone(s);
      }
      for (var m = 0; m < c.pages.length; m++) {
        var pg = c.pages[m];
        var prow = await q(S.sb.from('pages').update(rowFields(pg)).eq('id', pg.id).select().single());
        Object.assign(pg, prow);
        S.saved.pages[pg.id] = clone(pg);
      }
      await revalidate();
      toast('Published. The site is up to date.');
      reloadPreview();
    } catch (err) {
      toast('Could not publish: ' + err.message, true);
    } finally {
      S.publishing = false;
      S.publishBtn.replaceChildren(roll('PUBLISH'));
      updateState();
    }
  }

  // Ask the site to drop its cached content (other server instances refresh within 30 s).
  function revalidate() {
    return fetch('/api/revalidate', { method: 'POST', headers: { Authorization: 'Bearer ' + S.session.access_token } }).catch(function () {});
  }

  async function discard() {
    var c = changes();
    if (!c.count) return;
    if (!(await confirmBox({ title: 'Discard changes?', text: 'Everything you changed since the last publish goes back to what is live now.', ok: 'Discard', danger: true }))) return;
    S.blocks = clone(S.saved.blocks);
    S.projects = S.projects.map(function (p) { return clone(S.saved.projects[p.id]); });
    S.services = S.services.map(function (s) { return clone(S.saved.services[s.id]); });
    S.pages = S.pages.map(function (p) { return clone(S.saved.pages[p.id]); });
    renderView();
    changed();
  }

  window.addEventListener('beforeunload', function (e) {
    if (S.publishBtn && changes().count) { e.preventDefault(); e.returnValue = ''; }
  });
  document.addEventListener('keydown', function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's' && S.publishBtn) { e.preventDefault(); publish(); }
  });

  // ======================================================================
  //  Fields
  // ======================================================================
  function fields(list, obj) { return list.map(function (f) { return field(f, obj); }); }

  function field(f, obj) {
    if (f.row) return h('div', { class: 'grid2' }, f.row.map(function (x) { return field(x, obj); }));
    switch (f.type) {
      case 'textarea': return textField(f, obj, true);
      case 'lines': return linesField(f, obj);
      case 'repeater': return repeaterField(f, obj);
      case 'image': return imageField(obj, f.k, { label: f.label, ratio: f.ratio, uses: f.uses, hint: f.hint });
      case 'gallery': return galleryField(obj, f.k, function () { return f.ratio || 'landscape'; });
      case 'tags': return tagsField(f, obj);
      case 'toggle': return toggleField(f.label, f.hint, function () { return !!obj[f.k]; }, function (v) { obj[f.k] = v; changed(); });
      case 'select': return selectField(f, obj);
      case 'group':
        if (!obj[f.k] || typeof obj[f.k] !== 'object') obj[f.k] = {};
        return h('div', { style: { display: 'flex', flexDirection: 'column', gap: '20px' } },
          f.title ? h('div', { style: { paddingTop: '8px', borderTop: '1px solid var(--line)' } }, h('span', { class: 'serif', style: { fontSize: '22px', fontWeight: '500' } }, f.title)) : null,
          fields(f.fields, obj[f.k]));
      default: return textField(f, obj, false);
    }
  }

  function autosize(t) { t.style.height = 'auto'; t.style.height = Math.min(520, t.scrollHeight + 2) + 'px'; }

  function counter(f, el) {
    if (!f.max) return null;
    var c = h('em');
    var upd = function () { c.textContent = el.value.length + ' / ' + f.max; c.classList.toggle('over', el.value.length > f.max); };
    el.addEventListener('input', upd); upd();
    return c;
  }

  function textField(f, obj, multi) {
    var el = multi ? h('textarea', { rows: 3 }) : h('input', { type: f.type === 'email' ? 'email' : f.type === 'url' ? 'url' : 'text' });
    el.value = obj[f.k] == null ? '' : obj[f.k];
    if (f.placeholder) el.placeholder = f.placeholder;
    el.addEventListener('input', function () {
      var v = f.slug ? slugify(el.value) : el.value;
      if (f.slug && v !== el.value) { var pos = el.selectionStart; el.value = v; try { el.setSelectionRange(pos, pos); } catch (e) {} }
      obj[f.k] = v;
      if (multi) autosize(el);
      changed();
    });
    if (multi) requestAnimationFrame(function () { autosize(el); });
    return h('label', { class: 'field' }, h('span', null, f.label || '', counter(f, el)), el, f.hint ? h('p', { class: 'hint' }, f.hint) : null);
  }

  function linesField(f, obj) {
    if (!Array.isArray(obj[f.k])) obj[f.k] = [];
    var arr = obj[f.k];
    var wrap = h('div', { class: 'field' });
    function draw(focusIndex) {
      wrap.replaceChildren(h('span', { class: 'f-label' }, f.label || '', f.max ? h('em', null, arr.length + ' / ' + f.max) : null));
      var list = h('div', { class: 'lines' });
      arr.forEach(function (v, i) {
        var el = f.item === 'textarea' ? h('textarea', { rows: 2 }) : h('input', { type: 'text' });
        el.value = v || '';
        el.setAttribute('aria-label', (f.label || 'Item') + ' ' + (i + 1));
        el.addEventListener('input', function () { arr[i] = el.value; if (el.tagName === 'TEXTAREA') autosize(el); changed(); });
        if (el.tagName === 'TEXTAREA') requestAnimationFrame(function () { autosize(el); });
        list.appendChild(h('div', { class: 'line' },
          h('span', { class: 'n' }, pad(i + 1)),
          h('div', { class: 'field' }, el),
          h('div', { class: 'acts' },
            h('button', { class: 'icon-btn', type: 'button', title: 'Move up', 'aria-label': 'Move up', disabled: i === 0, onclick: function () { arr.splice(i - 1, 0, arr.splice(i, 1)[0]); changed(); draw(); } }, icon('up')),
            h('button', { class: 'icon-btn', type: 'button', title: 'Move down', 'aria-label': 'Move down', disabled: i === arr.length - 1, onclick: function () { arr.splice(i + 1, 0, arr.splice(i, 1)[0]); changed(); draw(); } }, icon('down')),
            h('button', { class: 'icon-btn', type: 'button', title: 'Remove', 'aria-label': 'Remove', onclick: function () { arr.splice(i, 1); changed(); draw(); } }, icon('x')))));
        if (focusIndex === i) setTimeout(function () { el.focus(); }, 20);
      });
      wrap.appendChild(list);
      if (!f.max || arr.length < f.max) wrap.appendChild(h('button', { class: 'add', type: 'button', onclick: function () { arr.push(''); changed(); draw(arr.length - 1); } }, icon('plus'), f.add || 'Add'));
      if (f.hint) wrap.appendChild(h('p', { class: 'hint' }, f.hint));
    }
    draw();
    return wrap;
  }

  var openItems = new WeakSet();
  function blankFor(fieldList) {
    var o = {};
    (function walk(list) { list.forEach(function (f) { if (f.row) walk(f.row); else o[f.k] = f.type === 'lines' || f.type === 'tags' ? [] : f.type === 'image' ? null : ''; }); })(fieldList);
    return o;
  }

  function repeaterField(f, obj) {
    if (!Array.isArray(obj[f.k])) obj[f.k] = [];
    var arr = obj[f.k];
    var wrap = h('div', { class: 'field' });
    function draw() {
      wrap.replaceChildren(h('span', { class: 'f-label' }, f.label || '', h('em', null, arr.length + (arr.length === 1 ? ' item' : ' items'))));
      if (f.hint) wrap.appendChild(h('p', { class: 'hint' }, f.hint));
      var rep = h('div', { class: 'rep' });
      arr.forEach(function (item, i) {
        var titleEl = h('span', { class: 't' }, item[f.itemLabel] || 'Untitled');
        var el = h('div', { class: 'rep-item' + (openItems.has(item) ? ' open' : '') });
        var head = h('div', { class: 'rep-head', role: 'button', tabindex: '0', 'aria-expanded': String(openItems.has(item)) },
          h('span', { class: 'n' }, f.numbered ? pad(i + 1, f.numbered) : pad(i + 1)),
          titleEl,
          h('span', { class: 'acts' },
            f.fixed ? null : h('button', { class: 'icon-btn', type: 'button', title: 'Move up', 'aria-label': 'Move up', disabled: i === 0, onclick: function (e) { e.stopPropagation(); arr.splice(i - 1, 0, arr.splice(i, 1)[0]); changed(); draw(); } }, icon('up')),
            f.fixed ? null : h('button', { class: 'icon-btn', type: 'button', title: 'Move down', 'aria-label': 'Move down', disabled: i === arr.length - 1, onclick: function (e) { e.stopPropagation(); arr.splice(i + 1, 0, arr.splice(i, 1)[0]); changed(); draw(); } }, icon('down')),
            f.fixed ? null : h('button', { class: 'icon-btn', type: 'button', title: 'Remove', 'aria-label': 'Remove', onclick: async function (e) {
              e.stopPropagation();
              if (await confirmBox({ title: 'Remove “' + (item[f.itemLabel] || 'this item') + '”?', ok: 'Remove', danger: true })) { arr.splice(i, 1); changed(); draw(); }
            } }, icon('x')),
            h('span', { class: 'icon-btn chev' }, icon('chev'))));
        var toggle = function () {
          var open = !openItems.has(item);
          if (open) openItems.add(item); else openItems.delete(item);
          el.classList.toggle('open', open); head.setAttribute('aria-expanded', String(open));
        };
        head.addEventListener('click', toggle);
        head.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target === head) { e.preventDefault(); toggle(); } });
        var inner = h('div', { class: 'rep-inner' }, fields(f.fields, item));
        inner.addEventListener('input', function () { titleEl.textContent = item[f.itemLabel] || 'Untitled'; });
        el.appendChild(head);
        el.appendChild(h('div', { class: 'rep-body' }, h('div', null, inner)));
        rep.appendChild(el);
      });
      wrap.appendChild(rep);
      if (!f.fixed) wrap.appendChild(h('button', { class: 'add', type: 'button', style: { marginTop: '6px' }, onclick: function () {
        var item = blankFor(f.fields); arr.push(item); openItems.add(item); changed(); draw();
        setTimeout(function () { var x = wrap.querySelectorAll('.rep-item'); var last = x[x.length - 1]; var inp = last && last.querySelector('input,textarea'); if (inp) inp.focus(); }, 60);
      } }, icon('plus'), f.add || 'Add'));
    }
    draw();
    return wrap;
  }

  function tagsField(f, obj) {
    if (!Array.isArray(obj[f.k])) obj[f.k] = [];
    var arr = obj[f.k];
    var wrap = h('div', { class: 'field' });
    var chips = h('div', { class: 'chips' });
    var input = h('input', { type: 'text', placeholder: 'Type and press Enter', 'aria-label': 'Add ' + (f.label || '') });
    function draw() {
      chips.replaceChildren();
      arr.forEach(function (t, i) {
        chips.appendChild(h('span', { class: 'chip' }, t, h('button', { type: 'button', 'aria-label': 'Remove ' + t, onclick: function () { arr.splice(i, 1); changed(); draw(); } }, icon('x'))));
      });
      chips.appendChild(input);
    }
    input.addEventListener('keydown', function (e) {
      if ((e.key === 'Enter' || e.key === ',') && input.value.trim()) {
        e.preventDefault();
        var v = input.value.trim();
        if (arr.indexOf(v) < 0) arr.push(v);
        input.value = ''; changed(); draw(); input.focus();
      } else if (e.key === 'Backspace' && !input.value && arr.length) { arr.pop(); changed(); draw(); input.focus(); }
    });
    draw();
    wrap.append(h('span', { class: 'f-label' }, f.label || ''), chips, f.hint ? h('p', { class: 'hint' }, f.hint) : null);
    return wrap;
  }

  function toggleField(label, hint, get, set) {
    var el = h('div', { class: 'toggle' + (get() ? ' on' : ''), role: 'switch', tabindex: '0', 'aria-checked': String(get()) },
      h('div', null, h('b', null, label), hint ? h('small', null, hint) : null), h('span', { class: 'switch', 'aria-hidden': 'true' }));
    var flip = function () { set(!get()); el.classList.toggle('on', get()); el.setAttribute('aria-checked', String(get())); };
    el.addEventListener('click', flip);
    el.addEventListener('keydown', function (e) { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); } });
    return el;
  }

  function selectField(f, obj) {
    var sel = h('select');
    (typeof f.options === 'function' ? f.options() : f.options).forEach(function (o) {
      var opt = h('option', { value: o.value }, o.label);
      if ((obj[f.k] || '') === o.value) opt.selected = true;
      sel.appendChild(opt);
    });
    sel.addEventListener('change', function () { obj[f.k] = sel.value || null; changed(); if (f.onChange) f.onChange(); });
    return h('label', { class: 'field' }, h('span', null, f.label), sel, f.hint ? h('p', { class: 'hint' }, f.hint) : null);
  }

  // ---------- image field ----------
  function imageField(obj, k, opt) {
    var wrap = h('div', { class: 'field' });
    var input = h('input', { type: 'file', accept: 'image/*', hidden: true });
    var ratio = function () { return typeof opt.ratio === 'function' ? opt.ratio() : (opt.ratio || 'landscape'); };
    input.addEventListener('change', function () { if (input.files[0]) upload(input.files[0]); input.value = ''; });

    async function upload(file) {
      if (!/^image\//.test(file.type)) return toast('That file is not an image.', true);
      var cur = obj[k];
      var res = await TSImages.openEditor({ file: file, ratio: ratio(), uses: opt.uses, alt: '', title: opt.label });
      if (res) { obj[k] = res; changed(); draw(); toast('Image saved. Publish to put it live.'); }
    }
    async function focal() {
      var cur = obj[k];
      if (!cur) return;
      var res = await TSImages.openEditor({ image: cur, ratio: cur.ratio || ratio(), uses: opt.uses, title: opt.label });
      if (res) { obj[k] = res; changed(); draw(); }
    }
    async function library() {
      var res = await TSImages.pickFromLibrary({ ratio: ratio(), uses: opt.uses, title: opt.label });
      if (res) { obj[k] = res; changed(); draw(); }
    }

    function draw() {
      var im = obj[k];
      var R = RATIOS[(im && im.ratio) || ratio()] || RATIOS.landscape;
      var frame = h('div', { class: 'imgf-frame', style: { aspectRatio: R.w + ' / ' + R.h }, tabindex: '0', role: 'button', 'aria-label': im ? 'Change the focal point' : 'Upload an image', onclick: function () { im ? focal() : input.click(); } });
      if (im && im.src) {
        frame.appendChild(h('img', { src: im.sm || im.src, alt: '', style: { objectPosition: im.pos || '50% 50%' } }));
        var p = String(im.pos || '50% 50%').split(' ');
        frame.appendChild(h('span', { class: 'fp-dot', style: { left: p[0], top: p[1] } }));
        frame.appendChild(h('span', { class: 'ratio-tag' }, R.label + ' ' + R.ar));
      } else {
        frame.appendChild(h('div', { class: 'empty' }, icon('upload'), h('span', { class: 'cap' }, 'Drop an image'), h('span', { style: { fontSize: '13px' } }, 'or click to upload')));
      }
      frame.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); frame.click(); } });
      ['dragenter', 'dragover'].forEach(function (ev) { frame.addEventListener(ev, function (e) { if (e.dataTransfer && Array.prototype.indexOf.call(e.dataTransfer.types, 'Files') > -1) { e.preventDefault(); frame.classList.add('drag'); } }); });
      ['dragleave', 'drop'].forEach(function (ev) { frame.addEventListener(ev, function () { frame.classList.remove('drag'); }); });
      frame.addEventListener('drop', function (e) { e.preventDefault(); var f = e.dataTransfer.files && e.dataTransfer.files[0]; if (f) upload(f); });

      var alt = null;
      if (im) {
        alt = h('input', { type: 'text', placeholder: 'Describe the image for screen readers', value: im.alt || '' });
        alt.addEventListener('input', function () { im.alt = alt.value; changed(); });
      }
      wrap.replaceChildren(
        h('span', { class: 'f-label' }, opt.label || 'Image', h('em', null, 'Saved as ' + R.ar + ', ' + R.w + ' px')),
        h('div', { class: 'imgf' }, frame,
          h('div', { class: 'imgf-meta' },
            h('div', { class: 'imgf-acts' },
              h('button', { class: 'btn sm', type: 'button', onclick: function () { input.click(); } }, icon('upload'), im ? 'Replace' : 'Upload'),
              h('button', { class: 'btn sm', type: 'button', onclick: library }, icon('library'), 'Library'),
              im ? h('button', { class: 'btn sm', type: 'button', onclick: focal }, icon('focus'), 'Focal point') : null,
              im && opt.removable !== false ? h('button', { class: 'btn sm ghost', type: 'button', onclick: function () { obj[k] = null; changed(); draw(); } }, 'Remove') : null),
            alt ? h('label', { class: 'field' }, h('span', null, 'Alt text'), alt) : null,
            opt.hint ? h('p', { class: 'hint' }, opt.hint) : null,
            !im ? h('p', { class: 'hint' }, 'JPG, PNG or WebP. It is cropped around the focal point you choose and resized to the site’s ' + R.ar + ' size automatically.') : null)),
        input);
    }
    draw();
    wrap.redraw = draw;
    return wrap;
  }

  // ---------- drag to reorder (grids and lists) ----------
  function sortable(container, arr, onDone) {
    var from = -1;
    Array.prototype.forEach.call(container.children, function (el, i) {
      if (el.dataset.fixed) return;
      el.draggable = true;
      el.addEventListener('dragstart', function (e) { from = i; el.classList.add('dragging'); e.dataTransfer.effectAllowed = 'move'; try { e.dataTransfer.setData('text/plain', String(i)); } catch (err) {} });
      el.addEventListener('dragend', function () { el.classList.remove('dragging'); Array.prototype.forEach.call(container.children, function (c) { c.classList.remove('drop-before'); }); });
      el.addEventListener('dragover', function (e) { if (from < 0) return; e.preventDefault(); el.classList.add('drop-before'); });
      el.addEventListener('dragleave', function () { el.classList.remove('drop-before'); });
      el.addEventListener('drop', function (e) {
        e.preventDefault();
        if (from < 0 || from === i) return;
        var item = arr.splice(from, 1)[0];
        arr.splice(from < i ? i - 1 : i, 0, item);
        from = -1;
        onDone();
      });
    });
  }

  // ======================================================================
  //  App shell
  // ======================================================================
  function renderApp() {
    app.innerHTML = '';
    var side = h('aside', { class: 'side' });
    var main = h('main', { class: 'main' });
    var shell = h('div', { class: 'app' + (S.pv.on ? ' has-preview' : '') }, side, main, buildPreview());
    S.shell = shell; S.mainEl = main; S.sideEl = side;
    app.appendChild(shell);
    S.renderSide = renderSide;
    renderSide();
    route();
  }

  function navItem(label, view, extra) {
    var on = S.view.type === view.type && (view.id === undefined || S.view.id === view.id) ||
      (view.type === 'projects' && S.view.type === 'project') || (view.type === 'services' && S.view.type === 'service');
    return h('button', { class: 'side-item' + (on ? ' on' : ''), type: 'button', 'aria-current': on ? 'page' : null, onclick: function () { go(view); S.shell.classList.remove('menu'); } },
      roll(label), extra || null);
  }

  function renderSide() {
    var side = S.sideEl;
    if (!side) return;
    side.replaceChildren(
      h('div', { class: 'side-top' }, h('span', { svg: LOGO, style: { display: 'flex', width: '30px' } }), h('b', null, 'TEHLET'), h('i', null, 'Studio')),
      h('nav', { class: 'side-nav', 'aria-label': 'Dashboard' },
        h('div', { class: 'side-group' }, h('span', { class: 'cap' }, 'Pages'),
          SCHEMA.pages.map(function (p) { return navItem(p.label, { type: 'page', id: p.id }); }),
          S.pages.map(function (p) { return navItem(p.title || 'Untitled', { type: 'custom', id: p.id }, !p.published ? h('span', { class: 'cap', style: { opacity: '.45' } }, 'Draft') : null); }),
          h('button', { class: 'side-item side-new', type: 'button', onclick: function () { newPage(); S.shell.classList.remove('menu'); } }, icon('plus'), 'New page')),
        h('div', { class: 'side-group' }, h('span', { class: 'cap' }, 'Collections'),
          navItem('Projects', { type: 'projects' }, h('span', { class: 'cap', style: { opacity: '.5' } }, pad(S.projects.length))),
          navItem('Services', { type: 'services' }, h('span', { class: 'cap', style: { opacity: '.5' } }, pad(S.services.length)))),
        h('div', { class: 'side-group' }, h('span', { class: 'cap' }, 'Studio'),
          navItem('Messages', { type: 'messages' }, S.unread ? h('span', { class: 'count' }, S.unread) : null),
          navItem('Media', { type: 'media' }),
          navItem('Settings', { type: 'settings' }))),
      h('div', { class: 'side-foot' },
        h('a', { href: '/', target: '_blank', rel: 'noopener', class: 'cap', style: { color: 'rgba(255,255,255,.75)', display: 'inline-flex', alignItems: 'center', gap: '6px' } }, 'View the site', icon('out')),
        h('span', { class: 'who' }, S.email),
        h('button', { type: 'button', onclick: signOut }, 'Sign out')));
  }

  // address bar: #/page/home, #/projects, #/project/<id>, #/services, #/service/<id>, #/media, #/messages, #/settings
  function go(view) {
    var hash = '#/' + view.type + (view.id ? '/' + view.id : '');
    if (location.hash !== hash) location.hash = hash; else route();
  }
  function route() {
    var m = /^#\/(\w+)(?:\/(.+))?$/.exec(location.hash);
    var v = m ? { type: m[1], id: m[2] } : { type: 'page', id: 'home' };
    if (v.type === 'page' && !SCHEMA.pages.some(function (p) { return p.id === v.id; })) v = { type: 'page', id: 'home' };
    S.view = v;
    renderSide();
    renderView();
  }
  window.addEventListener('hashchange', function () { if (S.mainEl && /^#\//.test(location.hash)) route(); });

  function top(crumb, title, extra) {
    S.stateEl = h('span', { class: 'state' });
    S.discardBtn = h('button', { class: 'btn ghost sm', type: 'button', onclick: discard }, 'Discard');
    S.publishBtn = h('button', { class: 'btn dark', type: 'button', title: 'Publish (Ctrl/⌘ + S)', onclick: publish }, roll('PUBLISH'));
    var pvBtn = h('button', { class: 'btn sm', type: 'button', title: 'Show or hide the live preview', 'aria-label': 'Preview', 'aria-pressed': String(S.pv.on), onclick: function () {
      S.pv.on = !S.pv.on; S.shell.classList.toggle('has-preview', S.pv.on); pvBtn.setAttribute('aria-pressed', String(S.pv.on));
      if (S.pv.on) { fitPreview(); if (!S.pv.frame.src) previewGo(S.pv.path, S.pv.at); }
    } }, icon('eye'));
    var el = h('header', { class: 'top' },
      h('div', { class: 'top-l' },
        h('div', { style: { display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' } },
          h('button', { class: 'icon-btn menu-btn', type: 'button', 'aria-label': 'Menu', onclick: function () { S.shell.classList.toggle('menu'); } }, icon('menu')),
          h('span', { class: 'cap crumb' }, crumb), S.stateEl),
        h('h1', null, title)),
      h('div', { class: 'top-r' }, extra || null, S.discardBtn, pvBtn, S.publishBtn));
    setTimeout(updateState, 0);
    return el;
  }

  function renderView(keepScroll) {
    var v = S.view, main = S.mainEl;
    var oldScroll = keepScroll && main && main.querySelector('.scroll') ? main.querySelector('.scroll').scrollTop : 0;
    if (!main) return;
    var views = { custom: viewCustom, page: viewPage, projects: viewProjects, project: viewProject, services: viewServices, service: viewService, media: viewMedia, messages: viewMessages, settings: viewSettings };
    var body = (views[v.type] || viewPage)(v);
    main.replaceChildren(body.top, h('div', { class: 'scroll' }, h('div', { class: 'stack', style: body.wide ? { maxWidth: '1180px' } : null }, body.content)));
    main.querySelector('.scroll').scrollTop = oldScroll;
    if (body.preview) previewGo(body.preview.path, keepScroll ? S.pv.at : body.preview.at);
  }

  function card(o) {
    var c = h('section', { class: 'card' + (o.class ? ' ' + o.class : ''), style: o.delay ? { animationDelay: o.delay + 's' } : null },
      h('div', { class: 'card-h' },
        h('div', null, o.kicker ? h('span', { class: 'cap muted' }, o.kicker) : null, h('h2', null, o.title), o.hint ? h('p', null, o.hint) : null),
        o.actions || null),
      h('div', { class: 'card-b' }, o.body));
    if (o.at) {
      c.addEventListener('focusin', function () {
        Array.prototype.forEach.call(c.parentNode.children, function (x) { x.classList.remove('is-focus'); });
        c.classList.add('is-focus');
        previewScroll(o.at);
      });
    }
    return c;
  }


  // ---------- Section builder ----------
  var TYPES = SCHEMA.sectionTypes;
  var newId = function () { return Math.random().toString(36).slice(2, 9); };

  function pickSectionType() {
    return dialog(function (done) {
      var grid = h('div', { class: 'sec-pick' });
      Object.keys(TYPES).forEach(function (k) {
        var T = TYPES[k];
        grid.appendChild(h('button', { type: 'button', class: 'sec-type', onclick: function () { done(k); } },
          h('span', { class: 'sec-ico', svg: '<svg viewBox="0 0 48 32" fill="currentColor">' + T.icon + '</svg>' }),
          h('b', null, T.label), h('small', null, T.hint)));
      });
      return [h('div', null, h('span', { class: 'cap muted' }, 'Section builder'), h('h3', { style: { marginTop: '6px' } }, 'Add a section.')), grid,
        h('div', { class: 'acts' }, h('button', { class: 'btn', type: 'button', onclick: function () { done(null); } }, 'Cancel'))];
    }, 'wide');
  }

  function addBar(onAdd) {
    return h('div', { class: 'add-sec' }, h('button', { type: 'button', onclick: onAdd }, icon('plus'), 'Add a section here'));
  }

  // One added section as an editor card. ctl: { up, down, remove, canUp, canDown }
  function sectionCard(sec, ctl) {
    var T = TYPES[sec.type] || { label: sec.type, fields: [] };
    var titleEl = h('span');
    var setTitle = function () { titleEl.textContent = sec.title || sec.quote || sec.caption || T.label; };
    setTitle();
    var c = card({ class: 'sec-card', kicker: 'Added section · ' + T.label, title: titleEl, at: '#sec-' + sec.id, body: fields(T.fields, sec),
      actions: h('div', { style: { display: 'flex', gap: '2px' } },
        h('button', { class: 'icon-btn', type: 'button', title: 'Move up', 'aria-label': 'Move section up', disabled: !ctl.canUp, onclick: ctl.up }, icon('up')),
        h('button', { class: 'icon-btn', type: 'button', title: 'Move down', 'aria-label': 'Move section down', disabled: !ctl.canDown, onclick: ctl.down }, icon('down')),
        h('button', { class: 'icon-btn', type: 'button', title: 'Remove section', 'aria-label': 'Remove section', onclick: ctl.remove }, icon('trash'))) });
    c.addEventListener('input', setTitle);
    return c;
  }

  // Moves a section within its slot, or into the next/previous slot at a slot's edge.
  function moveSection(arr, sec, dir, slots) {
    var same = arr.filter(function (x) { return x.place === sec.place; });
    var i = same.indexOf(sec), other = same[i + dir];
    if (other) {
      var a = arr.indexOf(sec), b = arr.indexOf(other);
      arr[a] = other; arr[b] = sec;
      return true;
    }
    var si = slots.indexOf(sec.place) + dir;
    if (si < 0 || si >= slots.length) return false;
    arr.splice(arr.indexOf(sec), 1);
    sec.place = slots[si];
    if (dir < 0) arr.push(sec); else arr.unshift(sec);
    return true;
  }

  // Renders the added sections of one slot, followed by an "add" bar.
  function slotEditor(arr, slot, slots, out) {
    var inSlot = arr.filter(function (x) { return x.place === slot; });
    var firstSlot = slots.indexOf(slot) === 0, lastSlot = slots.indexOf(slot) === slots.length - 1;
    inSlot.forEach(function (sec, i) {
      out.push(sectionCard(sec, {
        canUp: i > 0 || !firstSlot, canDown: i < inSlot.length - 1 || !lastSlot,
        up: function () { if (moveSection(arr, sec, -1, slots)) { changed(); renderView(true); } },
        down: function () { if (moveSection(arr, sec, 1, slots)) { changed(); renderView(true); } },
        remove: async function () {
          if (!(await confirmBox({ title: 'Remove this section?', text: 'It disappears from the page when you publish.', ok: 'Remove', danger: true }))) return;
          arr.splice(arr.indexOf(sec), 1); changed(); renderView(true);
        }
      }));
    });
    out.push(addBar(async function () {
      var type = await pickSectionType();
      if (!type) return;
      var sec = Object.assign(clone(TYPES[type].blank), { id: newId(), type: type, place: slot });
      arr.splice(arr.indexOf(inSlot[inSlot.length - 1]) + 1 || arr.length, 0, sec);
      changed(); renderView(true);
      S.pv.at = '#sec-' + sec.id;
      setTimeout(function () { previewScroll('#sec-' + sec.id); }, 400);
    }));
  }

  // ---------- Pages ----------
  function viewPage(v) {
    var page = SCHEMA.pages.filter(function (p) { return p.id === v.id; })[0] || SCHEMA.pages[0];
    var layout = null;
    if (page.layout) {
      var lk = 'layout.' + page.id;
      layout = S.blocks[lk] = S.blocks[lk] || {};
      if (!Array.isArray(layout.hidden)) layout.hidden = [];
      if (!Array.isArray(layout.sections)) layout.sections = [];
    }
    var cards = [];
    page.blocks.forEach(function (key, i) {
      var b = SCHEMA.blocks[key];
      if (!S.blocks[key]) S.blocks[key] = {};
      var canHide = layout && (page.hideable || []).indexOf(key) > -1;
      var hidden = canHide && layout.hidden.indexOf(key) > -1;
      var acts = h('div', { style: { display: 'flex', gap: '4px', flexWrap: 'wrap', justifyContent: 'flex-end' } },
        canHide ? h('button', { class: 'btn ghost sm', type: 'button', title: hidden ? 'Show this section on the site' : 'Hide this section on the site', onclick: function () {
          var at = layout.hidden.indexOf(key);
          if (at > -1) layout.hidden.splice(at, 1); else layout.hidden.push(key);
          changed(); renderView(true);
        } }, icon('eye'), hidden ? 'Show' : 'Hide') : null,
        h('button', { class: 'btn ghost sm', type: 'button', title: 'Put this section back to the original text', onclick: async function () {
          if (!(await confirmBox({ title: 'Reset “' + b.label + '”?', text: 'This section goes back to the site’s original content. Nothing is live until you publish.', ok: 'Reset' }))) return;
          S.blocks[key] = clone(S.defaults.blocks[key]); changed(); renderView(true);
        } }, 'Reset'));
      cards.push(card({ class: hidden ? 'is-hidden' : '', kicker: 'Section ' + pad(i + 1) + (hidden ? ' · Hidden on the site' : ''), title: b.label, hint: b.hint, at: b.at, delay: Math.min(i, 6) * 0.05,
        body: hidden ? [h('p', { class: 'hint' }, 'This section is switched off. Its content is kept, so you can show it again any time.')] : fields(b.fields, S.blocks[key]), actions: acts }));
      if (layout) slotEditor(layout.sections, key, page.blocks, cards);
    });
    if (page.seo) {
      if (!S.blocks.seo[page.seo]) S.blocks.seo[page.seo] = {};
      var seoFields = SCHEMA.blocks.seo.fields.filter(function (f) { return f.k === page.seo; })[0].fields;
      cards.push(card({ kicker: 'Search & sharing', title: 'How this page appears on Google', hint: 'And in link previews on WhatsApp, Telegram, LinkedIn…', body: fields(seoFields, S.blocks.seo[page.seo]), delay: cards.length * 0.05 }));
    }
    var path = page.path === 'project' ? projectPreviewPath() : page.path;
    var first = SCHEMA.blocks[page.blocks[0]];
    var startAt = page.blocks.length === 1 && first.at !== 'top' ? first.at : null;
    return { top: top('Pages', page.label, h('a', { class: 'btn ghost sm', href: page.path === 'project' ? path : page.path, target: '_blank', rel: 'noopener', title: 'Open the page in a new tab', 'aria-label': 'Open the page' }, icon('out'))), content: cards, preview: { path: path, at: startAt } };
  }

  function projectPreviewPath(p) {
    var live = S.projects.filter(function (x) { var s = S.saved.projects[x.id]; return s && s.published; });
    var own = p && S.saved.projects[p.id] && S.saved.projects[p.id].published ? S.saved.projects[p.id].slug : null;
    return '/work/' + (own || (live[0] ? S.saved.projects[live[0].id].slug : ''));
  }


  // ---------- New pages (section builder) ----------
  async function newPage() {
    if (S.pagesMissing) return toast('New pages need one more database step: run supabase/migrations/0002_pages.sql in the Supabase SQL Editor.', true);
    var title = await promptBox({ title: 'New page.', label: 'Page title', placeholder: 'e.g. Journal', ok: 'Create', text: 'It starts as a draft with one text section. Build it from sections, then publish.' });
    if (!title) return;
    var base = slugify(title) || 'page', slug = base, n = 2;
    var taken = function (x) { return Shape.RESERVED.indexOf(x) > -1 || S.pages.some(function (p) { return p.slug === x; }); };
    while (taken(slug)) slug = base + '-' + n++;
    var first = Object.assign(clone(TYPES.text.blank), { id: newId(), type: 'text', place: 'main', title: title });
    try {
      var row = await q(S.sb.from('pages').insert({ slug: slug, title: title, published: false, hero_style: 'none', sections: [first], sort_order: S.pages.length }).select().single());
      S.pages.push(row); S.saved.pages[row.id] = clone(row);
      renderSide();
      go({ type: 'custom', id: row.id });
    } catch (err) { toast(err.message, true); }
  }

  function viewCustom(v) {
    var p = S.pages.filter(function (x) { return x.id === v.id; })[0];
    if (!p) { go({ type: 'page', id: 'home' }); return { top: top('Pages', ''), content: [] }; }
    var savedP = S.saved.pages[p.id] || {};
    if (!Array.isArray(p.sections)) p.sections = [];
    p.sections.forEach(function (x) { if (!x.place) x.place = 'main'; if (!x.id) x.id = newId(); });

    var t = top('Pages', p.title || 'Untitled', h('a', { class: 'btn ghost sm', href: '/' + savedP.slug, target: '_blank', rel: 'noopener', title: 'Open the live page', 'aria-label': 'Open the live page', style: savedP.published ? null : { display: 'none' } }, icon('out')));
    var titleF = textField({ k: 'title', label: 'Title' }, p, false);
    titleF.addEventListener('input', function () { t.querySelector('h1').textContent = p.title || 'Untitled'; });
    var slugHint = h('p', { class: 'hint' });
    var slugF = textField({ k: 'slug', label: 'Web address', slug: true }, p, false);
    var slugUpd = function () {
      var bad = Shape.RESERVED.indexOf(p.slug) > -1;
      slugHint.textContent = bad ? '/' + p.slug + ' is used by the site itself. Choose another.' : 'Address: /' + (p.slug || '…') + (savedP.published && savedP.slug !== p.slug ? '  —  changing it breaks links to /' + savedP.slug + '.' : '');
      slugHint.classList.toggle('err', bad || !!(savedP.published && savedP.slug !== p.slug));
    };
    slugF.appendChild(slugHint); slugUpd(); slugF.addEventListener('input', slugUpd);

    var heroBody = [selectField({ k: 'hero_style', label: 'Top of the page', options: [{ value: 'none', label: 'Title only' }, { value: 'photo', label: 'Title over a black & white photo' }, { value: 'color', label: 'Title over a colour photo' }], onChange: function () { renderView(true); } }, p)];
    if (p.hero_style && p.hero_style !== 'none') heroBody.push(imageField(p, 'hero_image', { label: 'Photo', ratio: 'landscape', uses: ['Hero · 2:1', 'Mobile · 3:4'] }));

    var secs = [];
    slotEditor(p.sections, 'main', ['main'], secs);

    var content = [
      card({ kicker: 'New page', title: 'Page', at: 'top', body: [h('div', { class: 'grid2' }, titleF, slugF), textField({ k: 'subtitle', label: 'Introduction', hint: 'Shown under the title.' }, p, true)] }),
      card({ kicker: 'New page', title: 'Top of the page', at: 'top', body: heroBody }),
      h('div', { class: 'cap muted', style: { padding: '8px 2px 0' } }, 'Sections · ' + p.sections.length)
    ].concat(secs, [
      card({ kicker: 'Menu & footer', title: 'Where it appears', body: [
        toggleField('Show in the menu', 'Added before “Contact” in the top menu, the pop-up menu and the footer.', function () { return !!p.show_in_menu; }, function (val) { p.show_in_menu = val; changed(); }),
        textField({ k: 'menu_label', label: 'Menu label', placeholder: p.title, hint: 'Leave empty to use the title.' }, p, false),
        toggleField('Large call to action above the footer', '“Thoughtful Design Starts Here”, as on Home and About.', function () { return p.footer_cta !== false; }, function (val) { p.footer_cta = val; changed(); })
      ] }),
      card({ kicker: 'Visibility', title: 'Publishing', body: [toggleField('Published', 'Visible on the site after you publish.', function () { return !!p.published; }, function (val) { p.published = val; changed(); })] }),
      card({ kicker: 'Search & sharing', title: 'Google and link previews', body: [
        textField({ k: 'seo_title', label: 'Page title', max: 60, placeholder: 'Tehlet Space — ' + (p.title || '') }, p, false),
        textField({ k: 'seo_description', label: 'Description', max: 160, hint: 'Leave empty to use the introduction.' }, p, true)
      ] }),
      h('div', { style: { display: 'flex', justifyContent: 'flex-end', paddingTop: '8px' } },
        h('button', { class: 'btn danger sm', type: 'button', onclick: async function () {
          if (!(await confirmBox({ title: 'Delete “' + (p.title || 'this page') + '”?', text: 'It is removed from the site and the menu straight away.', ok: 'Delete page', danger: true }))) return;
          try {
            await q(S.sb.from('pages').delete().eq('id', p.id));
            S.pages = S.pages.filter(function (x) { return x !== p; });
            delete S.saved.pages[p.id];
            await revalidate();
            toast('Page deleted.'); renderSide(); go({ type: 'page', id: 'home' }); updateState();
          } catch (err) { toast(err.message, true); }
        } }, icon('trash'), 'Delete page'))
    ]);
    return { top: t, content: content, preview: { path: '/_preview/page', at: null } };
  }

  // ---------- Projects ----------
  function catLabel(key) { var c = (S.blocks['work.page'].categories || []).filter(function (x) { return x.key === key; })[0]; return c ? c.label : key; }

  function viewProjects() {
    var grid = h('div', { class: 'coll' });
    function draw() {
      grid.replaceChildren();
      S.projects.forEach(function (p, i) {
        var cover = p.cover && p.cover.src ? h('img', { src: p.cover.sm || p.cover.src, alt: '', style: { objectPosition: p.cover.pos || '50% 50%' }, loading: 'lazy' }) : null;
        grid.appendChild(h('article', { class: 'pcard', style: { animationDelay: (i * 0.04) + 's' }, tabindex: '0', onclick: function () { go({ type: 'project', id: p.id }); }, onkeydown: function (e) { if (e.key === 'Enter') go({ type: 'project', id: p.id }); } },
          h('div', { class: 'pcard-img' }, cover,
            h('div', { class: 'badges' }, !p.published ? h('span', { class: 'badge dark' }, 'Draft') : null, p.published && p.featured === false ? h('span', { class: 'badge' }, 'Not in slider') : null, !same(p, S.saved.projects[p.id]) ? h('span', { class: 'badge warn' }, 'Edited') : null),
            h('span', { class: 'grip', title: 'Drag to reorder' }, icon('grip'))),
          h('div', { class: 'pcard-b' },
            h('div', { style: { minWidth: '0' } }, h('b', null, p.name || 'Untitled'), h('small', null, p.short || '')),
            h('span', { class: 'cap muted', style: { whiteSpace: 'nowrap' } }, pad(i + 1)))));
      });
      sortable(grid, S.projects, function () { S.projects.forEach(function (p, i) { p.sort_order = i; }); changed(); draw(); renderSide(); });
    }
    draw();
    var content = [
      h('p', { class: 'hint' }, 'Drag to reorder. The order is used everywhere: the home slider, the project lists, and the “next project” when none is chosen.'),
      S.projects.length ? grid : emptyProjects()
    ];
    return { top: top('Collections', 'Projects', h('button', { class: 'btn sm', type: 'button', onclick: newProject }, icon('plus'), 'New project')), content: content, wide: true, preview: { path: '/work', at: null } };
  }

  function emptyProjects() {
    return h('div', { class: 'card' }, h('div', { class: 'empty-state' },
      h('h3', null, 'No projects yet.'),
      h('p', null, 'Start with the projects the site shows today, or create your first one.'),
      h('div', { style: { display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' } },
        h('button', { class: 'btn dark', type: 'button', onclick: importDefaults }, 'Import the current site content'),
        h('button', { class: 'btn', type: 'button', onclick: newProject }, 'New project'))));
  }

  // Copies the built-in projects and services into Supabase (same as running supabase/seed.sql).
  async function importDefaults() {
    try {
      if (!S.projects.length) await q(S.sb.from('projects').insert(S.defaults.projects));
      if (!S.services.length) await q(S.sb.from('services').insert(S.defaults.services));
      await loadAll();
      await revalidate();
      toast('Imported. Everything is now editable here.');
      renderSide(); renderView();
    } catch (err) { toast('Import failed: ' + err.message, true); }
  }

  async function newProject() {
    var name = await promptBox({ title: 'New project.', label: 'Project name', placeholder: 'e.g. Blue Oven', ok: 'Create', text: 'It starts as a draft: nobody sees it until you switch on “Published” and publish.' });
    if (!name) return;
    var base = slugify(name) || 'project', slug = base, n = 2;
    var taken = function (s) { return S.projects.some(function (p) { return p.slug === s; }); };
    while (taken(slug)) slug = base + '-' + n++;
    try {
      var row = await q(S.sb.from('projects').insert({ slug: slug, name: name, published: false, featured: true, sort_order: S.projects.length, cats: [], overview: [], images: [] }).select().single());
      S.projects.push(row);
      S.saved.projects[row.id] = clone(row);
      renderSide();
      go({ type: 'project', id: row.id });
    } catch (err) { toast(err.message, true); }
  }

  function viewProject(v) {
    var p = S.projects.filter(function (x) { return x.id === v.id; })[0];
    if (!p) { go({ type: 'projects' }); return { top: top('Projects', ''), content: [] }; }
    var savedP = S.saved.projects[p.id] || {};
    var ratio = function () { return p.portrait ? 'portrait' : 'landscape'; };
    var at = 'top';

    // basics
    var slugHint = h('p', { class: 'hint' });
    var slugUpd = function () {
      slugHint.textContent = 'Address: /work/' + (p.slug || '…') + (savedP.published && savedP.slug && savedP.slug !== p.slug ? '  —  changing it breaks links to /work/' + savedP.slug + '.' : '');
      slugHint.classList.toggle('err', !!(savedP.published && savedP.slug !== p.slug));
    };
    var slugF = textField({ k: 'slug', label: 'Web address', slug: true }, p, false);
    slugF.appendChild(slugHint); slugUpd();
    slugF.addEventListener('input', slugUpd);
    var nameF = textField({ k: 'name', label: 'Name' }, p, false);
    var titleEl;
    nameF.addEventListener('input', function () { if (titleEl) titleEl.textContent = p.name || 'Untitled'; });
    var types = Array.from(new Set(S.projects.map(function (x) { return x.type; }).filter(Boolean)));
    var typeF = textField({ k: 'type', label: 'Project type', hint: 'Shown on cards and the hero slider, e.g. Brand Identity.' }, p, false);
    var dl = h('datalist', { id: 'types-' + p.id }, types.map(function (t) { return h('option', { value: t }); }));
    typeF.querySelector('input').setAttribute('list', dl.id);
    typeF.appendChild(dl);

    var cats = h('div', { class: 'chips' });
    var drawCats = function () {
      cats.replaceChildren();
      (S.blocks['work.page'].categories || []).forEach(function (c) {
        var on = (p.cats || []).indexOf(c.key) > -1;
        cats.appendChild(h('button', { type: 'button', class: 'tab' + (on ? ' on' : ''), 'aria-pressed': String(on), onclick: function () {
          p.cats = on ? p.cats.filter(function (x) { return x !== c.key; }) : (p.cats || []).concat(c.key); changed(); drawCats();
        } }, c.label));
      });
    };
    drawCats();

    // cover + gallery follow the project's orientation
    var coverF = imageField(p, 'cover', { label: 'Cover image', ratio: ratio, uses: ['Hero · 16:9', 'Card · 1:1', 'Wide card · 2:1', 'Mobile · 9:16'], removable: false,
      hint: 'Used in the home slider, the project lists, the loader and at the top of the project page.' });
    var gallery = galleryField(p, 'images', ratio);
    var portraitT = toggleField('Portrait project', 'Gallery shows portrait (4:5) images side by side; new uploads are cropped to 4:5.', function () { return !!p.portrait; }, function (val) { p.portrait = val; changed(); coverF.redraw(); gallery.redraw(); });

    var others = S.projects.filter(function (x) { return x.id !== p.id; });
    var nextF = selectField({ k: 'next_slug', label: 'Next project', hint: 'Shown at the end of the page.', options: function () {
      return [{ value: '', label: 'Automatic (the following project)' }].concat(others.map(function (x) { return { value: x.slug, label: x.name }; }));
    } }, p);

    var content = [
      card({ kicker: 'Project', title: 'Basics', at: at, body: [
        h('div', { class: 'grid2' }, nameF, slugF),
        typeF,
        textField({ k: 'short', label: 'Short description', max: 160, hint: 'One sentence, used on cards and in search results.' }, p, true),
        h('div', { class: 'grid2' }, textField({ k: 'role', label: 'Role' }, p, false), textField({ k: 'client', label: 'Client' }, p, false)),
        h('div', { class: 'field' }, h('span', { class: 'f-label' }, 'Categories', h('em', null, 'Filters on the Work page')), cats)
      ] }),
      card({ kicker: 'Images', title: 'Cover', at: at, body: [portraitT, coverF, textField({ k: 'list_alt', label: 'Alt text in project lists', hint: 'Optional; the cover’s own alt text is used when empty.' }, p, false)] }),
      card({ kicker: 'Story', title: 'Overview', at: at, body: [linesField({ k: 'overview', label: 'Paragraphs', item: 'textarea', add: 'Add paragraph' }, p)] }),
      card({ kicker: 'Images', title: 'Gallery', at: 'bottom', hint: p.portrait ? 'Shown in pairs, 4:5.' : 'Alternates full-width and side-by-side images, 3:2. Drag to reorder.', body: [gallery] }),
      card({ kicker: 'Visibility', title: 'Publishing', body: [
        toggleField('Published', 'Visible on the site after you publish.', function () { return !!p.published; }, function (val) { p.published = val; changed(); }),
        toggleField('Show in the home slider', 'The full-screen slides at the top of Home.', function () { return p.featured !== false; }, function (val) { p.featured = val; changed(); }),
        nextF
      ] }),
      card({ kicker: 'Search & sharing', title: 'Google and link previews', body: [
        textField({ k: 'seo_title', label: 'Page title', max: 60, placeholder: 'Tehlet Space — ' + (p.name || '') }, p, false),
        textField({ k: 'seo_description', label: 'Description', max: 160, hint: 'Leave empty to use the short description.' }, p, true)
      ] }),
      h('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px', flexWrap: 'wrap', paddingTop: '8px' } },
        h('a', { class: 'add', href: '#/projects' }, '← All projects'),
        h('button', { class: 'btn danger sm', type: 'button', onclick: async function () {
          if (!(await confirmBox({ title: 'Delete “' + (p.name || 'this project') + '”?', text: 'It is removed from the site straight away. Its images stay in the media library.', ok: 'Delete project', danger: true }))) return;
          try {
            await q(S.sb.from('projects').delete().eq('id', p.id));
            S.projects = S.projects.filter(function (x) { return x !== p; });
            delete S.saved.projects[p.id];
            await revalidate();
            toast('Project deleted.');
            renderSide(); go({ type: 'projects' }); updateState();
          } catch (err) { toast(err.message, true); }
        } }, icon('trash'), 'Delete project'))
    ];
    var t = top('Projects', p.name || 'Untitled', h('a', { class: 'btn ghost sm', href: '/work/' + savedP.slug, target: '_blank', rel: 'noopener', title: 'Open the live page', 'aria-label': 'Open the live page', style: savedP.published ? null : { display: 'none' } }, icon('out')));
    titleEl = t.querySelector('h1');
    return { top: t, content: content, preview: { path: projectPreviewPath(p), at: 'top' } };
  }

  function galleryField(owner, key, ratio) {
    if (!Array.isArray(owner[key])) owner[key] = [];
    var p = { get images() { return owner[key]; } };
    var wrap = h('div', { class: 'field' });
    var input = h('input', { type: 'file', accept: 'image/*', multiple: true, hidden: true });
    input.addEventListener('change', function () { addFiles(Array.from(input.files)); input.value = ''; });

    async function addFiles(files) {
      files = files.filter(function (f) { return /^image\//.test(f.type); });
      if (!files.length) return;
      if (files.length === 1) {
        var one = await TSImages.openEditor({ file: files[0], ratio: ratio(), uses: [ratio() === 'portrait' ? 'Gallery · 4:5' : 'Gallery · 3:2', 'Gallery · 16:10'], title: 'Gallery image' });
        if (one) { p.images.push(one); changed(); draw(); }
        return;
      }
      // several at once: centred focal point, adjust any of them afterwards
      for (var i = 0; i < files.length; i++) {
        toast('Uploading ' + (i + 1) + ' of ' + files.length + '…');
        try { p.images.push(await TSImages.quickUpload(files[i], ratio())); changed(); draw(); }
        catch (err) { toast(files[i].name + ': ' + err.message, true); }
      }
      toast('Uploaded. Click an image to set its focal point and alt text.');
    }

    function draw() {
      var R = RATIOS[ratio()];
      var grid = h('div', { class: 'gal' });
      p.images.forEach(function (im, i) {
        var item = h('div', { class: 'gal-item' + (im.alt ? '' : ' noalt'), style: { aspectRatio: R.w + ' / ' + R.h } },
          h('img', { src: im.sm || im.src, alt: im.alt || '', loading: 'lazy', style: { objectPosition: im.pos || '50% 50%' } }),
          h('span', { class: 'num' }, pad(i + 1)),
          h('div', { class: 'bar' },
            h('button', { class: 'icon-btn', type: 'button', title: 'Focal point', 'aria-label': 'Focal point', onclick: async function () {
              var res = await TSImages.openEditor({ image: im, ratio: im.ratio || ratio(), uses: ['Gallery · 3:2', 'Gallery · 4:5', 'Gallery · 16:10'], title: 'Gallery image ' + (i + 1) });
              if (res) { p.images[i] = res; changed(); draw(); }
            } }, icon('focus')),
            h('button', { class: 'icon-btn', type: 'button', title: 'Alt text', 'aria-label': 'Alt text', onclick: async function () {
              var v = await promptBox({ title: 'Alt text.', label: 'Describe the image', value: im.alt || '', text: 'Read aloud by screen readers and used by search engines.' });
              if (v !== null) { im.alt = v; changed(); draw(); }
            } }, icon('text')),
            h('button', { class: 'icon-btn', type: 'button', title: 'Remove', 'aria-label': 'Remove', onclick: function () { p.images.splice(i, 1); changed(); draw(); } }, icon('trash'))));
        grid.appendChild(item);
      });
      var addTile = h('button', { type: 'button', class: 'gal-add', 'data-fixed': '1', style: { aspectRatio: R.w + ' / ' + R.h }, onclick: function () { input.click(); } }, icon('plus'), 'Add images');
      ['dragenter', 'dragover'].forEach(function (ev) { addTile.addEventListener(ev, function (e) { if (Array.prototype.indexOf.call(e.dataTransfer.types, 'Files') > -1) { e.preventDefault(); addTile.classList.add('drag'); } }); });
      ['dragleave', 'drop'].forEach(function (ev) { addTile.addEventListener(ev, function () { addTile.classList.remove('drag'); }); });
      addTile.addEventListener('drop', function (e) { e.preventDefault(); addFiles(Array.from(e.dataTransfer.files || [])); });
      grid.appendChild(addTile);
      sortable(grid, p.images, function () { changed(); draw(); });
      wrap.replaceChildren(h('span', { class: 'f-label' }, 'Images', h('em', null, p.images.length + ' · saved as ' + R.ar + ', ' + R.w + ' px')), grid,
        h('p', { class: 'hint' }, 'Drop several images at once to upload them in one go. Hover an image to set its focal point or alt text.'), input);
    }
    draw();
    wrap.redraw = draw;
    return wrap;
  }

  // ---------- Services ----------
  function viewServices() {
    var rows = h('div', { class: 'rows' });
    function draw() {
      rows.replaceChildren();
      S.services.forEach(function (s, i) {
        rows.appendChild(h('div', { class: 'row', tabindex: '0', onclick: function () { go({ type: 'service', id: s.id }); }, onkeydown: function (e) { if (e.key === 'Enter') go({ type: 'service', id: s.id }); } },
          h('span', { class: 'n', title: 'Drag to reorder' }, pad(i + 1)),
          h('div', { class: 'th' }, s.image && s.image.src ? h('img', { src: s.image.sm || s.image.src, alt: '', style: { objectPosition: s.image.pos || '50% 50%' } }) : null),
          h('div', { style: { minWidth: '0' } }, h('b', null, s.title || 'Untitled'), h('small', null, s.short || '')),
          h('div', { class: 'badges', style: { position: 'static' } }, !s.published ? h('span', { class: 'badge dark' }, 'Hidden') : null, !same(s, S.saved.services[s.id]) ? h('span', { class: 'badge warn' }, 'Edited') : null)));
      });
      sortable(rows, S.services, function () { S.services.forEach(function (s, i) { s.sort_order = i; }); changed(); draw(); });
    }
    draw();
    return {
      top: top('Collections', 'Services', h('button', { class: 'btn sm', type: 'button', onclick: newService }, icon('plus'), 'New service')),
      content: [h('p', { class: 'hint' }, 'Shown as the stacked cards on Home, in the hero’s service ticker and as the disciplines on About. Drag the numbers to reorder.'), S.services.length ? rows : emptyProjects()],
      preview: { path: '/', at: '#services' }
    };
  }

  async function newService() {
    var title = await promptBox({ title: 'New service.', label: 'Service name', placeholder: 'e.g. Motion Design', ok: 'Create' });
    if (!title) return;
    try {
      var row = await q(S.sb.from('services').insert({ title: title, published: false, sort_order: S.services.length }).select().single());
      S.services.push(row); S.saved.services[row.id] = clone(row);
      renderSide();
      go({ type: 'service', id: row.id });
    } catch (err) { toast(err.message, true); }
  }

  function viewService(v) {
    var s = S.services.filter(function (x) { return x.id === v.id; })[0];
    if (!s) { go({ type: 'services' }); return { top: top('Services', ''), content: [] }; }
    var idx = S.services.indexOf(s);
    var at = '#service-' + pad(idx + 1);
    if (!Array.isArray(s.project_slugs)) s.project_slugs = [];
    var links = h('div', { class: 'chips' });
    var drawLinks = function () {
      links.replaceChildren();
      S.projects.forEach(function (p) {
        var k = s.project_slugs.indexOf(p.slug);
        links.appendChild(h('button', { type: 'button', class: 'tab' + (k > -1 ? ' on' : ''), 'aria-pressed': String(k > -1), onclick: function () {
          if (k > -1) s.project_slugs.splice(k, 1); else s.project_slugs.push(p.slug);
          changed(); drawLinks();
        } }, p.name, k > -1 ? h('span', { class: 'k' }, k + 1) : null));
      });
    };
    drawLinks();
    var t = top('Services', s.title || 'Untitled');
    var titleF = textField({ k: 'title', label: 'Name' }, s, false);
    titleF.addEventListener('input', function () { t.querySelector('h1').textContent = s.title || 'Untitled'; });
    return {
      top: t,
      preview: { path: '/', at: at },
      content: [
        card({ kicker: 'Service ' + pad(idx + 1), title: 'Text', at: at, body: [
          titleF,
          textField({ k: 'short', label: 'One-liner', hint: 'Shown in the service ticker in the home hero.' }, s, false),
          textField({ k: 'body', label: 'Description' }, s, true),
          linesField({ k: 'deliverables', label: 'What you get', item: 'text', add: 'Add deliverable', hint: 'Four fit the card best.' }, s)
        ] }),
        card({ kicker: 'Service ' + pad(idx + 1), title: 'Image', at: at, body: [imageField(s, 'image', { label: 'Card image', ratio: 'landscape', uses: ['Card · 4:5', 'Gallery · 3:2', 'Mobile · 3:4'] })] }),
        card({ kicker: 'Service ' + pad(idx + 1), title: 'Related projects', at: at, hint: 'Shown as “Seen in” on the card and as links on About. Click in the order you want them listed.', body: [
          links,
          textField({ k: 'seen', label: '“Seen in” text', placeholder: 'Automatic from the projects above', hint: 'Optional: write your own instead of the project names.' }, s, false)
        ] }),
        card({ kicker: 'Visibility', title: 'Publishing', body: [toggleField('Published', 'Visible on the site after you publish.', function () { return !!s.published; }, function (val) { s.published = val; changed(); })] }),
        h('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px', flexWrap: 'wrap', paddingTop: '8px' } },
          h('a', { class: 'add', href: '#/services' }, '← All services'),
          h('button', { class: 'btn danger sm', type: 'button', onclick: async function () {
            if (!(await confirmBox({ title: 'Delete “' + (s.title || 'this service') + '”?', text: 'It is removed from the site straight away.', ok: 'Delete service', danger: true }))) return;
            try {
              await q(S.sb.from('services').delete().eq('id', s.id));
              S.services = S.services.filter(function (x) { return x !== s; });
              delete S.saved.services[s.id];
              await revalidate();
              toast('Service deleted.'); renderSide(); go({ type: 'services' }); updateState();
            } catch (err) { toast(err.message, true); }
          } }, icon('trash'), 'Delete service'))
      ]
    };
  }

  // ---------- Media ----------
  function viewMedia() {
    var grid = h('div', { class: 'media-grid' }, h('p', { class: 'hint' }, 'Loading…'));
    var used = JSON.stringify([S.blocks, S.projects, S.services]);
    var upload = h('input', { type: 'file', accept: 'image/*', hidden: true });
    upload.addEventListener('change', async function () {
      var f = upload.files[0]; upload.value = '';
      if (!f) return;
      var res = await TSImages.openEditor({ file: f, ratio: 'landscape', title: 'Library image' });
      if (res) { toast('Added to the library.'); renderView(); }
    });
    S.sb.from('media').select('*').order('created_at', { ascending: false }).limit(500).then(function (r) {
      grid.replaceChildren();
      if (r.error) return grid.appendChild(h('p', { class: 'hint err' }, r.error.message));
      if (!r.data.length) return grid.appendChild(h('p', { class: 'hint' }, 'Nothing uploaded yet. Images you upload anywhere in the dashboard appear here.'));
      r.data.forEach(function (m) {
        var inUse = used.indexOf(m.src) > -1;
        grid.appendChild(h('div', { class: 'mcell' },
          h('div', { class: 'im' }, h('img', { src: m.sm || m.src, alt: m.alt || '', loading: 'lazy' })),
          h('div', { class: 'meta' }, h('span', null, (RATIOS[m.ratio] || {}).ar || m.ratio, ' · ', m.width + '×' + m.height), inUse ? h('span', { class: 'cap', style: { color: 'var(--ok)' } }, 'In use') :
            h('button', { class: 'cap', type: 'button', style: { color: 'var(--err)' }, onclick: async function () {
              if (!(await confirmBox({ title: 'Delete this image?', text: 'The files are removed from storage. It is not used anywhere on the site.', ok: 'Delete', danger: true }))) return;
              var prefix = '/storage/v1/object/public/media/';
              var paths = [m.src, m.sm].filter(Boolean).map(function (u) { var i = u.indexOf(prefix); return i > -1 ? decodeURIComponent(u.slice(i + prefix.length)) : null; }).filter(Boolean);
              var stillUsesMaster = r.data.some(function (o) { return o.id !== m.id && o.master === m.master; });
              if (m.master && !stillUsesMaster && m.master.indexOf(prefix) > -1) paths.push(decodeURIComponent(m.master.slice(m.master.indexOf(prefix) + prefix.length)));
              if (paths.length) await S.sb.storage.from('media').remove(paths);
              await S.sb.from('media').delete().eq('id', m.id);
              toast('Image deleted.'); renderView();
            } }, 'Delete'))));
      });
    });
    return {
      top: top('Studio', 'Media', h('button', { class: 'btn sm', type: 'button', onclick: function () { upload.click(); } }, icon('upload'), 'Upload')),
      content: [h('p', { class: 'hint' }, 'Every image uploaded from the dashboard, already resized to the site’s sizes. The site’s original images live with the code and are not listed here.'), grid, upload],
      wide: true
    };
  }

  // ---------- Messages ----------
  function viewMessages() {
    var list = h('div', { class: 'rows' });
    function draw() {
      list.replaceChildren();
      if (!S.messages.length) list.appendChild(h('div', { class: 'empty-state' }, h('h3', null, 'No messages yet.'), h('p', null, 'Enquiries from the contact form land here (and in your email, if SMTP is set up).')));
      S.messages.forEach(function (m) {
        var el = h('article', { class: 'msg' + (m.read ? ' read' : '') },
          h('span', { class: 'u' }),
          h('div', { style: { minWidth: '0' } },
            h('b', null, m.name), h('small', null, [m.email, m.company, m.project].filter(Boolean).join(' · ')),
            h('div', { class: 'body' }, m.message),
            h('div', { class: 'acts' },
              h('a', { class: 'btn dark sm', href: 'mailto:' + m.email + '?subject=' + encodeURIComponent('Re: ' + (m.project || 'your enquiry')), onclick: function (e) { e.stopPropagation(); } }, 'Reply'),
              h('button', { class: 'btn sm', type: 'button', onclick: async function (e) { e.stopPropagation(); m.read = !m.read; await S.sb.from('messages').update({ read: m.read }).eq('id', m.id); S.unread = S.messages.filter(function (x) { return !x.read; }).length; renderSide(); draw(); } }, m.read ? 'Mark unread' : 'Mark read'),
              h('button', { class: 'btn sm danger', type: 'button', onclick: async function (e) {
                e.stopPropagation();
                if (!(await confirmBox({ title: 'Delete this message?', ok: 'Delete', danger: true }))) return;
                await S.sb.from('messages').delete().eq('id', m.id);
                S.messages = S.messages.filter(function (x) { return x !== m; }); S.unread = S.messages.filter(function (x) { return !x.read; }).length; renderSide(); draw();
              } }, 'Delete'))),
          h('span', { class: 'when' }, new Date(m.created_at).toLocaleString(undefined, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })));
        el.addEventListener('click', async function () {
          el.classList.toggle('open');
          if (!m.read) { m.read = true; el.classList.add('read'); await S.sb.from('messages').update({ read: true }).eq('id', m.id); S.unread = S.messages.filter(function (x) { return !x.read; }).length; renderSide(); }
        });
        list.appendChild(el);
      });
    }
    draw();
    return { top: top('Studio', 'Messages', h('button', { class: 'btn ghost sm', type: 'button', onclick: async function () { await loadMessages(); draw(); } }, icon('reload'), 'Refresh')), content: [list] };
  }

  // ---------- Settings ----------
  function viewSettings() {
    var adminsBox = h('div', { class: 'rows' }, h('p', { class: 'hint', style: { padding: '16px' } }, 'Loading…'));
    function drawAdmins() {
      S.sb.from('admin_users').select('*').order('added_at').then(function (r) {
        adminsBox.replaceChildren();
        (r.data || []).forEach(function (a) {
          var me = a.email === S.email.toLowerCase();
          adminsBox.appendChild(h('div', { class: 'row', style: { gridTemplateColumns: 'minmax(0,1fr) auto', cursor: 'default' } },
            h('div', null, h('b', null, a.email), h('small', null, me ? 'You' : 'Added ' + new Date(a.added_at).toLocaleDateString())),
            me ? null : h('button', { class: 'btn sm danger', type: 'button', onclick: async function () {
              if (!(await confirmBox({ title: 'Remove ' + a.email + '?', text: 'They can no longer change the site.', ok: 'Remove', danger: true }))) return;
              await S.sb.from('admin_users').delete().eq('email', a.email); drawAdmins();
            } }, 'Remove')));
        });
      });
    }
    drawAdmins();
    var addAdmin = async function () {
      var email = await promptBox({ title: 'Add an editor.', label: 'Email', placeholder: 'name@studio.com', ok: 'Add', text: 'Then invite them in Supabase (Authentication → Users → Invite user) so they can set a password.' });
      if (!email) return;
      var r = await S.sb.from('admin_users').insert({ email: email.toLowerCase() });
      if (r.error) return toast(r.error.message, true);
      toast(email + ' can now edit the site.'); drawAdmins();
    };
    return {
      top: top('Studio', 'Settings'),
      preview: { path: '/contact', at: null },
      content: [
        card({ kicker: 'Everywhere', title: SCHEMA.blocks.site.label, body: fields(SCHEMA.blocks.site.fields, S.blocks.site) }),
        card({ kicker: 'Everywhere', title: SCHEMA.blocks.seo.label, hint: SCHEMA.blocks.seo.hint, body: fields(SCHEMA.blocks.seo.fields, S.blocks.seo) }),
        card({ kicker: 'Access', title: 'Editors', hint: 'People who can sign in here and change the site.', actions: h('button', { class: 'btn sm', type: 'button', onclick: addAdmin }, icon('plus'), 'Add editor'), body: [adminsBox] }),
        card({ kicker: 'Account', title: 'Your password', body: [h('button', { class: 'btn sm', type: 'button', style: { alignSelf: 'flex-start' }, onclick: function () { renderNewPassword('change'); } }, 'Change password')] })
      ]
    };
  }

  // ======================================================================
  //  Live preview
  // ======================================================================
  var DEVICES = { desktop: 1440, tablet: 834, mobile: 390 };

  function buildPreview() {
    var frame = h('iframe', { title: 'Live preview of the site' });
    var dev = h('div', { class: 'pv-dev' }, frame);
    var stage = h('div', { class: 'pv-stage' }, dev);
    var path = h('span', { class: 'pv-path cap' });
    var devBtns = Object.keys(DEVICES).map(function (d) {
      return h('button', { class: 'icon-btn' + (S.pv.device === d ? ' on' : ''), type: 'button', title: d.charAt(0).toUpperCase() + d.slice(1), 'aria-label': d, onclick: function () {
        S.pv.device = d; devBtns.forEach(function (b) { b.classList.toggle('on', b.getAttribute('aria-label') === d); }); fitPreview();
      } }, icon(d));
    });
    var pv = h('aside', { class: 'pv', 'aria-label': 'Preview' },
      h('div', { class: 'pv-bar' },
        h('div', { class: 'devs' }, devBtns),
        path,
        h('span', { class: 'pv-live cap', style: { color: 'rgba(255,255,255,.6)' } }, h('i'), 'Live'),
        h('button', { class: 'icon-btn', type: 'button', title: 'Reload', 'aria-label': 'Reload preview', onclick: reloadPreview }, icon('reload')),
        h('button', { class: 'icon-btn', type: 'button', title: 'Close preview', 'aria-label': 'Close preview', onclick: function () { S.pv.on = false; S.shell.classList.remove('has-preview'); } }, icon('x'))),
      stage);
    S.pv.frame = frame; S.pv.dev = dev; S.pv.stage = stage; S.pv.pathEl = path;
    if (window.ResizeObserver) new ResizeObserver(fitPreview).observe(stage);
    window.addEventListener('message', function (e) {
      if (e.origin !== location.origin || !e.data || e.data.tsPreview !== 'ready') return;
      S.pv.pathEl.textContent = e.data.path;
      pushPreview();
      if (S.pv.at) setTimeout(function () { previewScroll(S.pv.at); }, 120);
    });
    return pv;
  }

  function fitPreview() {
    var st = S.pv.stage;
    if (!st) return;
    var W = st.clientWidth, H = st.clientHeight, dw = DEVICES[S.pv.device];
    var s = Math.min(1, (W - (S.pv.device === 'desktop' ? 0 : 24)) / dw);
    var dev = S.pv.dev;
    dev.style.width = dw + 'px';
    dev.style.height = (H / s) + 'px';
    dev.style.left = Math.max(0, (W - dw * s) / 2) + 'px';
    dev.style.transformOrigin = 'top left';
    dev.style.transform = 'scale(' + s + ')';
  }

  function previewGo(path, at) {
    S.pv.at = at;
    if (!S.pv.on) { S.pv.path = path; return; }
    var target = path + (path.indexOf('?') > -1 ? '&' : '?') + 'preview=1';
    var frame = S.pv.frame;
    if (S.pv.path === path && frame.src && frame.contentWindow && frame.contentWindow.TSPreview) {
      pushPreview();
      if (at) previewScroll(at);
      return;
    }
    S.pv.path = path;
    S.pv.pathEl.textContent = path;
    frame.src = target;
    fitPreview();
  }

  function reloadPreview() {
    var f = S.pv.frame;
    if (!f || !S.pv.on) return;
    f.src = S.pv.path + (S.pv.path.indexOf('?') > -1 ? '&' : '?') + 'preview=1&t=' + Date.now();
  }

  function previewScroll(at) {
    S.pv.at = at;
    var w = S.pv.frame && S.pv.frame.contentWindow;
    if (!w || !w.document || !S.pv.on) return;
    try {
      var y = 0;
      if (at === 'bottom') y = w.document.documentElement.scrollHeight;
      else if (at && at !== 'top') {
        var el = w.document.querySelector(/^section/.test(at) ? '.ts-root > ' + at : at);
        if (!el) return;
        y = el.getBoundingClientRect().top + w.scrollY - 24;
      }
      w.scrollTo(0, y);
    } catch (e) {}
  }

  // Sends the unsaved content to the page in the preview, which re-renders with it.
  function pushPreview() {
    var w = S.pv.frame && S.pv.frame.contentWindow;
    if (!w || !w.TSPreview) return;
    var data = Shape.client({ blocks: S.blocks, projects: S.projects, services: S.services, pages: S.pages });
    if (S.view.type === 'project') {
      var p = S.projects.filter(function (x) { return x.id === S.view.id; })[0];
      if (p) {
        var rows = S.projects.map(function (x) { return x === p ? Object.assign({}, x, { published: true }) : x; });
        data.project = Shape.projectPage(rows, p.slug);
      }
    }
    if (S.view.type === 'custom') {
      var cp = S.pages.filter(function (x) { return x.id === S.view.id; })[0];
      if (cp) data.customPage = Shape.customPage([Object.assign({}, cp, { published: true, slug: cp.slug || 'draft' })], cp.slug || 'draft');
    }
    try { w.TSPreview.apply(JSON.parse(JSON.stringify(data))); } catch (e) { console.warn(e); }
  }

  boot();
})();
