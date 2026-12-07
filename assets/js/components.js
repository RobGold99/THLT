// Shared components: motion engine, navigation, footer and project views.
DC.define("Fx", "<div style=\"position: absolute; left: 0; top: 0; width: 0; height: 0; font-family: Helvena, Inter, sans-serif; color: #fff\">\n  <div class=\"curtain\" aria-hidden=\"true\">\n    <div class=\"ld-mark\">\n      <div class=\"ld-row\">\n        <span class=\"ld-half ld-l\"><svg viewBox=\"0 0 126.97 176.89\" preserveAspectRatio=\"xMaxYMid meet\" fill=\"#fff\"><polygon points=\"53.41 167.21 64.21 176.89 118.18 128.47 107.38 118.79 64.21 157.52 21.62 119.3 10.82 128.99 53.41 167.2\"></polygon><polygon points=\"64.21 19.38 107.38 58.11 118.18 48.42 64.21 0 53.41 9.69 10.82 47.9 21.62 57.59 64.21 19.38\"></polygon><path d=\"M253.93,57.59l-10.8-9.69L189.72,0l-53.95,48.42,10.78,9.69,43.18-38.74,42.6,38.22-23.6,21.17-17.87-16.03l-10.8-9.67c-9.55,8.57-19.11,17.14-28.66,25.71-8.14-7.31-16.29-14.61-24.43-21.92-3.6,3.23-7.19,6.45-10.79,9.68-4.55,4.08-9.1,8.16-13.65,12.24-9.56-8.57-19.12-17.14-28.68-25.71l-10.78,9.67-17.88,16.03L10.8,47.9,0,57.59l34.4,30.85L0,119.29l10.8,9.69,34.39-30.86,17.88,16.04,10.78,9.67c9.56-8.57,19.11-17.14,28.67-25.72,8.15,7.31,16.29,14.62,24.44,21.93,3.6-3.23,7.2-6.46,10.8-9.69,4.54-4.08,9.09-8.16,13.64-12.24,9.55,8.57,19.11,17.14,28.66,25.71l10.8-9.67,17.88-16.04,34.39,30.86,10.8-9.69-34.4-30.85,34.4-30.85ZM73.88,104.48l-17.88-16.04,17.87-16.04c5.96,5.35,11.92,10.7,17.88,16.04-5.96,5.35-11.91,10.69-17.87,16.04ZM126.97,100.68c-4.55-4.08-9.1-8.16-13.64-12.24,4.55-4.08,9.1-8.16,13.64-12.24,4.55,4.08,9.09,8.16,13.64,12.24-4.55,4.08-9.09,8.16-13.64,12.24ZM180.06,104.48c-5.96-5.34-11.91-10.69-17.87-16.03,5.96-5.35,11.92-10.69,17.87-16.04l17.87,16.03-17.88,16.03Z\"></path><polygon points=\"189.73 157.53 146.55 118.79 135.77 128.47 189.72 176.89 243.13 128.99 232.33 119.3 189.73 157.53\"></polygon></svg></span>\n        <span class=\"ld-tile\"><i style=\"background-image: url(assets/img/d73102107143f5ac37b0feaf37d4ca0e.webp)\"></i></span>\n        <span class=\"ld-tile\"><i style=\"background-image: url(assets/img/669c484dab0d1060eb82d3afa74d1d83.webp)\"></i></span>\n        <span class=\"ld-tile\"><i style=\"background-image: url(assets/img/b2323f75c78e9ccae3afeae2e5aba8e0.webp)\"></i></span>\n        <span class=\"ld-tile\"><i style=\"background-image: url(assets/img/0341ecaeac6f6d6638e782ebc125c531.webp)\"></i></span>\n        <span class=\"ld-half ld-r\"><svg viewBox=\"126.96 0 126.97 176.89\" preserveAspectRatio=\"xMinYMid meet\" fill=\"#fff\"><polygon points=\"53.41 167.21 64.21 176.89 118.18 128.47 107.38 118.79 64.21 157.52 21.62 119.3 10.82 128.99 53.41 167.2\"></polygon><polygon points=\"64.21 19.38 107.38 58.11 118.18 48.42 64.21 0 53.41 9.69 10.82 47.9 21.62 57.59 64.21 19.38\"></polygon><path d=\"M253.93,57.59l-10.8-9.69L189.72,0l-53.95,48.42,10.78,9.69,43.18-38.74,42.6,38.22-23.6,21.17-17.87-16.03l-10.8-9.67c-9.55,8.57-19.11,17.14-28.66,25.71-8.14-7.31-16.29-14.61-24.43-21.92-3.6,3.23-7.19,6.45-10.79,9.68-4.55,4.08-9.1,8.16-13.65,12.24-9.56-8.57-19.12-17.14-28.68-25.71l-10.78,9.67-17.88,16.03L10.8,47.9,0,57.59l34.4,30.85L0,119.29l10.8,9.69,34.39-30.86,17.88,16.04,10.78,9.67c9.56-8.57,19.11-17.14,28.67-25.72,8.15,7.31,16.29,14.62,24.44,21.93,3.6-3.23,7.2-6.46,10.8-9.69,4.54-4.08,9.09-8.16,13.64-12.24,9.55,8.57,19.11,17.14,28.66,25.71l10.8-9.67,17.88-16.04,34.39,30.86,10.8-9.69-34.4-30.85,34.4-30.85ZM73.88,104.48l-17.88-16.04,17.87-16.04c5.96,5.35,11.92,10.7,17.88,16.04-5.96,5.35-11.91,10.69-17.87,16.04ZM126.97,100.68c-4.55-4.08-9.1-8.16-13.64-12.24,4.55-4.08,9.1-8.16,13.64-12.24,4.55,4.08,9.09,8.16,13.64,12.24-4.55,4.08-9.09,8.16-13.64,12.24ZM180.06,104.48c-5.96-5.34-11.91-10.69-17.87-16.03,5.96-5.35,11.92-10.69,17.87-16.04l17.87,16.03-17.88,16.03Z\"></path><polygon points=\"189.73 157.53 146.55 118.79 135.77 128.47 189.72 176.89 243.13 128.99 232.33 119.3 189.73 157.53\"></polygon></svg></span>\n      </div>\n      <p class=\"ld-count\"><span class=\"ld-num\">0</span>%</p>\n      <p class=\"ld-msg\" aria-live=\"polite\"></p>\n    </div>\n    <button type=\"button\" class=\"ld-skip\">Skip intro</button>\n  </div>\n\n  <div class=\"ts-cursor\" aria-hidden=\"true\"><i></i></div>\n  <div class=\"ts-view\" aria-hidden=\"true\"><em>View More</em></div>\n\n  <sc-if value=\"{{ menuOpen }}\" hint-placeholder-val=\"{{ false }}\">\n    <nav class=\"menu-panel\" aria-label=\"Menu\" style=\"position: fixed; left: 50%; bottom: 84px; transform: translateX(-50%); z-index: 90; width: 260px; padding: 30px 20px 22px; background: rgba(38,38,38,0.74); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); display: flex; flex-direction: column; align-items: center; gap: 4px\">\n      <sc-for list=\"{{ nav }}\" as=\"n\" hint-placeholder-count=\"4\">\n        <a href=\"{{ n.href }}\" style=\"font-size: 32px; font-weight: 500; letter-spacing: -0.04em; color: #fff; padding: 2px 0\"><span class=\"roll\"><sc-for list=\"{{ n.letters }}\" as=\"l\"><span class=\"l\" data-ch=\"{{ l }}\">{{ l }}</span></sc-for></span></a>\n      </sc-for>\n      <div style=\"display: flex; gap: 14px; margin-top: 18px\">\n        <a href=\"https://www.instagram.com/tehlet.design/\" target=\"_blank\" rel=\"noopener\" class=\"cap\" style=\"color: rgba(255,255,255,0.7); min-height: 32px; display: flex; align-items: center\">Instagram</a>\n        <a href=\"https://www.linkedin.com/company/tehlet/\" target=\"_blank\" rel=\"noopener\" class=\"cap\" style=\"color: rgba(255,255,255,0.7); min-height: 32px; display: flex; align-items: center\">LinkedIn</a>\n      </div>\n    </nav>\n  </sc-if>\n  <button onClick=\"{{ toggleMenu }}\" aria-label=\"{{ menuLabel }}\" aria-expanded=\"{{ menuOpen }}\" style=\"position: fixed; left: 50%; bottom: 24px; transform: translateX(-50%); z-index: 91; width: 56px; height: 44px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 5px; background: rgba(38,38,38,0.6); backdrop-filter: blur(5px); -webkit-backdrop-filter: blur(5px)\">\n    <span style=\"display: block; width: 20px; height: 1.5px; background: #fff; transition: transform .45s cubic-bezier(.16,1,.3,1); transform: {{ bar1 }}\"></span>\n    <span style=\"display: block; width: 20px; height: 1.5px; background: #fff; transition: opacity .3s; opacity: {{ bar2 }}\"></span>\n    <span style=\"display: block; width: 20px; height: 1.5px; background: #fff; transition: transform .45s cubic-bezier(.16,1,.3,1); transform: {{ bar3 }}\"></span>\n  </button>\n</div>", (function () {
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { menuOpen: false }; }

  componentDidMount() {
    const root = document.querySelector('.ts-root');
    if (!root) return;
    this.root = root;
    root.classList.add('is-live');
    // Home always plays its curtain intro; every other page arrives with a quick page-in (Aldena style)
    // the loader plays on the first load of any page, and every time Home loads; in-site moves to other pages skip it
    let navPeek = false;
    try { navPeek = Date.now() - (+sessionStorage.getItem('ts-nav') || 0) < 2500; } catch (e) {}
    const introPage = root.hasAttribute('data-intro') || !navPeek;
    if (introPage) {
      root.classList.add('has-intro');
      if (!document.getElementById('ts-intro-any')) {
        const si = document.createElement('style'); si.id = 'ts-intro-any';
        si.textContent = '.ts-root.is-live.has-intro .curtain{display:flex!important}';
        document.head.appendChild(si);
      }
    }
    // Loader driven by real loading: the counter follows the hero images, the tile images and the fonts actually arriving.
    // Fast connection: about 2s. Slow connection: it waits (with something to watch), capped at 15s, skippable after 5s.
    const curtainEl = introPage && root.querySelector('.curtain');
    if (curtainEl) this.runLoader(root, curtainEl);
    else this.t1 = setTimeout(() => root.classList.add('is-loaded'), 40);
    // ---------- page transition (Aldena style): current page slides up, next page rises from below ----------
    let arriving = false;
    try { const ts = +sessionStorage.getItem('ts-nav') || 0; arriving = Date.now() - ts < 2500; sessionStorage.removeItem('ts-nav'); } catch (e) {}
    // the nav stays put while a page rises in (its counter-move cancels the page's move exactly); Home is the exception
    if (!document.getElementById('ts-nav-hold')) {
      const st = document.createElement('style'); st.id = 'ts-nav-hold';
      st.textContent = '.ts-root.page-enter:not([data-intro]) .m-nav{animation:ts-nav-hold .7s cubic-bezier(.16,.8,.3,1) both}@keyframes ts-nav-hold{from{transform:translate3d(0,-100vh,0)}to{transform:translate3d(0,0,0)}}@media (prefers-reduced-motion:reduce){.ts-root.page-enter .m-nav{animation:none}}';
      document.head.appendChild(st);
    }
    if (arriving) {
      // new page scrolls up into view from below
      this.paused = true;
      try { window.scrollTo(0, 0); } catch (e) {}
      root.classList.add('page-enter');
      this.t5 = setTimeout(() => { root.classList.remove('page-enter'); this.paused = false; }, 720);
    }
    this.onLeaveClick = (e) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest && e.target.closest('a[href$=".html"]:not([href^="http"])');
      if (!a || a.target === '_blank') return;
      // leave at once (no scroll on the old page); the next page rises in from below
      this.paused = true;
      try { sessionStorage.setItem('ts-nav', String(Date.now())); } catch (err) {}
      if (this.state.menuOpen) this.setState({ menuOpen: false });
      this.t7 = setTimeout(() => { this.paused = false; try { sessionStorage.removeItem('ts-nav'); } catch (err) {} }, 1500);  // safety if navigation is blocked
    };
    window.addEventListener('click', this.onLeaveClick, true);

    const lerp = (a, b, t) => a + (b - a) * t;
    const cl = (v) => Math.max(0, Math.min(1, v));
    const se = document.scrollingElement || document.documentElement;
    const maxS = () => se.scrollHeight - window.innerHeight;
    const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;

    // ---------- smooth scroll (lerped, frame-rate independent) ----------
    let cur = window.scrollY, tgt = cur;
    this.onWheel = (e) => {
      if (coarse || e.ctrlKey || maxS() <= 4) return;
      let n = e.target;
      while (n && n !== document.body && n.nodeType === 1) {
        const oy = getComputedStyle(n).overflowY;
        if ((oy === 'auto' || oy === 'scroll') && n.scrollHeight > n.clientHeight + 2) return;
        n = n.parentElement;
      }
      e.preventDefault();
      const dy = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY;
      tgt = Math.max(0, Math.min(maxS(), tgt + dy));
    };
    this.onScroll = () => { if (Math.abs(window.scrollY - cur) > 3) { cur = tgt = window.scrollY; } };
    this.onClick = (e) => {
      const a = e.target.closest && e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute('href').slice(1);
      const el = id ? document.getElementById(id) : null;
      if (!el || maxS() <= 4) return;
      e.preventDefault();
      const sm = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
      tgt = Math.max(0, Math.min(maxS(), el.getBoundingClientRect().top + window.scrollY - sm));
      if (this.state.menuOpen) this.setState({ menuOpen: false });
    };
    window.addEventListener('wheel', this.onWheel, { passive: false });
    window.addEventListener('scroll', this.onScroll, { passive: true });
    document.addEventListener('click', this.onClick);

    // ---------- reveals ----------
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    this.io = io;
    const scanReveals = () => root.querySelectorAll('[data-reveal]').forEach((el) => { if (!el._obs) { el._obs = 1; io.observe(el); } });
    scanReveals();

    // ---------- cursor ----------
    const curEl = document.querySelector('.ts-cursor');
    const viewEl = document.querySelector('.ts-view');
    let mx = -300, my = -300, cx = -300, cy = -300, vx = -300, vy = -300, mActive = false;
    this.onMove = (e) => { mx = e.clientX; my = e.clientY; mActive = true; };
    this.onLeave = () => { mActive = false; if (viewEl) viewEl.classList.remove('on'); };
    this.onOver = (e) => {
      if (!curEl || !e.target.closest) return;
      const t = e.target.closest('[data-cursor], a, button, input, select, textarea, label');
      const view = !!(t && t.hasAttribute('data-cursor'));
      if (view && viewEl && !viewEl.classList.contains('on')) { vx = mx; vy = my; }
      curEl.classList.toggle('is-view', view);
      curEl.classList.toggle('is-link', !!t && !view);
      if (viewEl) viewEl.classList.toggle('on', view);
    };

    // ---------- fit headline to its box width ----------
    const fitAll = () => root.querySelectorAll('[data-fit]').forEach((el) => {
      const t = el.querySelector('[data-ptext]') || el;
      const box = el.parentElement;
      const cs = getComputedStyle(box);
      const avail = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      el.style.fontSize = '100px';
      const w = t.offsetWidth;
      if (w > 0 && avail > 0) el.style.fontSize = (100 * avail / w * 0.995).toFixed(2) + 'px';
    });
    // intro: title starts at the centre of the hero, then rises to its place
    const placeIntro = () => root.querySelectorAll('[data-intro-move]').forEach((el) => {
      const sec = el.closest('section');
      if (!sec) return;
      let top = 0, n = el;
      while (n && n !== sec) { top += n.offsetTop; n = n.offsetParent; }
      const vh = Math.min(window.innerHeight || 800, sec.offsetHeight);
      el.style.setProperty('--dy', Math.round(vh / 2 - (top + el.offsetHeight / 2)) + 'px');
    });
    fitAll(); placeIntro();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { fitAll(); placeIntro(); });
    window.addEventListener('mousemove', this.onMove, { passive: true });
    document.addEventListener('mouseleave', this.onLeave);
    document.addEventListener('mouseover', this.onOver);

    // ---------- particle text (hover dissolve) ----------
    const parts = [];
    const build = (P) => {
      const host = P.host, t = host.querySelector('[data-ptext]');
      if (!t) return;
      const r = host.getBoundingClientRect();
      if (r.width < 10 || r.height < 10) return;
      const pad = 110, W = Math.ceil(r.width + pad * 2), H = Math.ceil(r.height + pad * 2);
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const cv = P.cv;
      cv.width = W * dpr; cv.height = H * dpr;
      cv.style.width = W + 'px'; cv.style.height = H + 'px'; cv.style.left = (-pad) + 'px'; cv.style.top = (-pad) + 'px';
      const cs = getComputedStyle(t);
      const sx = r.width / (host.offsetWidth || r.width) || 1;
      const fs = parseFloat(cs.fontSize) * sx;
      P.font = cs.fontStyle + ' ' + cs.fontWeight + ' ' + fs + 'px ' + cs.fontFamily;
      P.ls = (parseFloat(cs.letterSpacing) || 0) * sx;
      P.color = cs.color; P.text = t.textContent; P.W = W; P.H = H; P.dpr = dpr;
      const off = document.createElement('canvas');
      off.width = W; off.height = H;
      const o = off.getContext('2d');
      o.font = P.font;
      if ('letterSpacing' in o) o.letterSpacing = P.ls + 'px';
      o.textBaseline = 'alphabetic';
      const m = o.measureText(P.text);
      const tr = t.getBoundingClientRect();
      const asc = m.fontBoundingBoxAscent || fs * 0.8, desc = m.fontBoundingBoxDescent || fs * 0.2;
      P.x = tr.left - r.left + pad + Math.max(0, (tr.width - m.width) / 2);
      P.by = tr.top - r.top + pad + (tr.height - (asc + desc)) / 2 + asc;
      o.fillStyle = '#fff';
      o.fillText(P.text, P.x, P.by);
      const data = o.getImageData(0, 0, W, H).data;
      const step = Math.max(1, Math.round(fs / 110));
      const pts = [];
      for (let y = 0; y < H; y += step) for (let x = 0; x < W; x += step) {
        if (data[(y * W + x) * 4 + 3] > 120) {
          const a = Math.random() * Math.PI * 2, m2 = Math.sqrt(Math.random());
          pts.push({ hx: x, hy: y, x: x, y: y, ox: Math.cos(a) * m2, oy: Math.sin(a) * m2 });
        }
      }
      P.pts = pts; P.step = step; P.fs = fs; P.act = 0; P.ctx = cv.getContext('2d');
      crisp(P);
      host.classList.add('pt-on');
    };
    const crisp = (P, keep) => {
      const c = P.ctx; if (!c) return;
      c.setTransform(P.dpr, 0, 0, P.dpr, 0, 0);
      c.globalCompositeOperation = 'source-over';
      c.clearRect(0, 0, P.W, P.H);
      c.font = P.font;
      if ('letterSpacing' in c) c.letterSpacing = P.ls + 'px';
      c.fillStyle = P.color;
      c.fillText(P.text, P.x, P.by);
      if (!keep) P.settled = true;
    };
    // sand-like dissolve: only the glyph area under the cursor breaks into fine dots, then reforms
    const stepP = (P) => {
      if (!P.pts) return;
      const r = P.rect || P.cv.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      const sc = r.width / P.W || 1;
      const lx = (mx - r.left) / sc, ly = (my - r.top) / sc;
      const R = Math.max(36, P.fs * 0.34);
      const inBox = mActive && lx > -R && lx < P.W + R && ly > -R && ly < P.H + R;
      if (P.settled && !inBox) return;
      if (inBox) { P.hcx = lx; P.hcy = ly; }
      P.act = lerp(P.act, inBox ? 1 : 0, inBox ? 0.22 : 0.07);
      const amp = P.fs * 0.2, cx = P.hcx, cy = P.hcy, R2 = R * R;
      const pts = P.pts, moving = [];
      let e = 0;
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        let tx = p.hx, ty = p.hy;
        const dx = p.hx - cx, dy = p.hy - cy, d2 = dx * dx + dy * dy;
        if (d2 < R2 && P.act > 0.01) {
          const d = Math.sqrt(d2) || 1;
          let f = 1 - d / R; f = f * f * (3 - 2 * f) * P.act;
          tx += (p.ox + (dx / d) * 0.35) * amp * f;
          ty += (p.oy + (dy / d) * 0.35) * amp * f;
          if (inBox) { tx += (Math.random() - 0.5) * 1.4 * f; ty += (Math.random() - 0.5) * 1.4 * f; }
        }
        p.x += (tx - p.x) * 0.2; p.y += (ty - p.y) * 0.2;
        const ex = Math.abs(p.x - p.hx) + Math.abs(p.y - p.hy);
        e += ex;
        if (ex > 0.3) moving.push(p);
      }
      if (!inBox && P.act < 0.02 && moving.length === 0) { crisp(P); return; }
      const c = P.ctx, s = P.step;
      crisp(P, true);
      c.globalCompositeOperation = 'destination-out';
      for (let i = 0; i < moving.length; i++) c.fillRect(moving[i].hx, moving[i].hy, s, s);
      c.globalCompositeOperation = 'source-over';
      c.fillStyle = P.color;
      const ds = Math.max(1.1, s * 0.9);
      for (let i = 0; i < moving.length; i++) c.fillRect(moving[i].x, moving[i].y, ds, ds);
      P.settled = false;
    };
    const buildAll = () => {
      root.querySelectorAll('canvas[data-particles]').forEach((cv) => {
        let P = parts.find((q) => q.cv === cv);
        if (!P) { P = { cv: cv, host: cv.parentElement }; parts.push(P); }
        build(P);
      });
    };
    if (introPage) {
      // build the particle type once the loader has lifted and the hero has settled
      this.onLoaded = () => { clearTimeout(this.t2); this.t2 = setTimeout(() => { fitAll(); buildAll(); }, 2750); };
      root.addEventListener('ts-loaded', this.onLoaded);
    } else {
      this.t2 = setTimeout(() => { fitAll(); buildAll(); }, 3500);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { this.t3 = setTimeout(() => { fitAll(); buildAll(); }, 3600); });
    }
    this.onResize = () => { clearTimeout(this.t4); this.t4 = setTimeout(() => { fitAll(); placeIntro(); buildAll(); }, 250); };
    window.addEventListener('resize', this.onResize);

    // ---------- main loop ----------
    let last = performance.now(), frame = 0, fxEls = null, wordEls = [];
    const tick = (now) => {
      const dt = Math.min(64, now - last) / 16.667; last = now; frame++;
      const H = window.innerHeight || 800;
      // smooth scroll
      if (Math.abs(tgt - cur) > 0.4) {
        cur = lerp(cur, tgt, 1 - Math.pow(1 - 0.1, dt));
        window.scrollTo(0, cur);
      }
      // cursor
      const ck = 1 - Math.pow(1 - 0.18, dt);
      cx = lerp(cx, mx, ck); cy = lerp(cy, my, ck);
      if (curEl) curEl.style.transform = 'translate3d(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px,0)';
      const vk = 1 - Math.pow(1 - 0.3, dt);
      vx = lerp(vx, mx, vk); vy = lerp(vy, my, vk);
      if (viewEl) viewEl.style.transform = 'translate3d(' + vx.toFixed(1) + 'px,' + vy.toFixed(1) + 'px,0)';
      // while the page is scrolling out / in, do nothing else so the transform runs at full frame rate
      if (this.paused) { this.raf = requestAnimationFrame(tick); return; }
      // refresh element lists occasionally instead of querying every frame
      if (frame % 30 === 1 || !fxEls) {
        fxEls = Array.from(root.querySelectorAll('[data-fx]'));
        wordEls = Array.from(root.querySelectorAll('[data-words]')).map((w) => ({ w, sp: Array.from(w.querySelectorAll('.w')) }));
        scanReveals();
      }
      // ---- READ phase: every layout read happens before any write (no forced reflows) ----
      const fxN = fxEls.length;
      for (let i = 0; i < fxN; i++) {
        const el = fxEls[i];
        el._rc = el.getBoundingClientRect();
        if (el.dataset.fx === 'rise') el._pb = (el.parentElement || el).getBoundingClientRect();
      }
      for (let i = 0; i < wordEls.length; i++) wordEls[i].rc = wordEls[i].w.getBoundingClientRect();
      for (let i = 0; i < parts.length; i++) parts[i].rect = parts[i].pts ? parts[i].cv.getBoundingClientRect() : null;
      // ---- WRITE phase ----
      const fk = 1 - Math.pow(1 - 0.12, dt);
      for (let i = 0; i < fxN; i++) {
        const el = fxEls[i], r = el._rc;
        if (r.bottom < -400 || r.top > H + 400) continue;
        const p = cl((H - r.top) / (H + r.height));
        el._p = el._p == null ? p : lerp(el._p, p, fk);
        const q = el._p, s = +el.dataset.s || 100, k = el.dataset.fx;
        let tf = '';
        if (k === 'x') tf = 'translate3d(' + ((0.5 - q) * s).toFixed(1) + 'px,0,0)';
        else if (k === 'y') tf = 'translate3d(0,' + ((q - 0.5) * s).toFixed(1) + 'px,0)';
        else if (k === 'rot') tf = 'rotate(' + (q * s).toFixed(1) + 'deg)';
        else if (k === 'scale') tf = 'scale(' + (1 + (1 - q) * s / 1000).toFixed(4) + ')';
        else if (k === 'splitL') tf = 'translate3d(' + (-(1 - cl(q * 1.7)) * s).toFixed(1) + 'px,0,0)';
        else if (k === 'splitR') tf = 'translate3d(' + ((1 - cl(q * 1.7)) * s).toFixed(1) + 'px,0,0)';
        else if (k === 'rise') {
          // fully risen once the parent box is inside the viewport (works at the very bottom of the page)
          const pb = el._pb;
          const pr = cl((H - pb.top) / Math.max(1, pb.height));
          el._r = el._r == null ? pr : lerp(el._r, pr, fk);
          tf = 'translate3d(0,' + ((1 - el._r) * s).toFixed(1) + '%,0)';
        }
        if (el._tf !== tf) { el._tf = tf; el.style.transform = tf; }
      }
      // word-by-word colour fill
      for (let i = 0; i < wordEls.length; i++) {
        const o = wordEls[i], r = o.rc;
        if (r.bottom < -200 || r.top > H + 200) continue;
        const p = cl((H * 0.82 - r.top) / (r.height + H * 0.25));
        const n = Math.round(p * o.sp.length);
        if (o.n === n) continue;
        o.n = n;
        o.sp.forEach((x, j) => { const on = j < n; if (x._on !== on) { x._on = on; x.classList.toggle('on', on); } });
      }
      // particles (canvas drawing only, rect was read above)
      for (let i = 0; i < parts.length; i++) stepP(parts[i]);
      this.raf = requestAnimationFrame(tick);
    };
    this.raf = requestAnimationFrame(tick);
  }

  runLoader(root, cur) {
    const num = cur.querySelector('.ld-num'), msg = cur.querySelector('.ld-msg'), skip = cur.querySelector('.ld-skip');
    const tiles = Array.prototype.slice.call(cur.querySelectorAll('.ld-tile'));
    const pics = tiles.map((t) => t.querySelector('i'));
    const urls = pics.map((i) => i.style.backgroundImage);
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const MIN = reduce ? 400 : 1900, CAP = 15000, WAIT = 2600, SKIP = 5000;
    let total = 0, done = 0, forced = false, finished = false, shown = 0, waiting = false;
    const track = (p) => { total++; p.then(() => { done++; }, () => { done++; }); };
    const imgDone = (im) => new Promise((res) => { if (im.complete) return res(); im.addEventListener('load', res, { once: true }); im.addEventListener('error', res, { once: true }); });
    // 1) the four project pictures inside the loader itself
    urls.forEach((u) => { const m = /url\(["']?([^"')]+)/.exec(u || ''); if (!m) return; const im = new Image(); im.src = m[1]; track(imgDone(im)); });
    // 2) the fonts
    if (document.fonts && document.fonts.ready) track(document.fonts.ready);
    // 3) every image in or near the first screen (collected a beat later, once the page has rendered its images)
    this.ldT0 = setTimeout(() => {
      const vh = window.innerHeight || 800;
      Array.prototype.forEach.call(document.images, (im) => { if (cur.contains(im)) return; const r = im.getBoundingClientRect(); if (r.top < vh * 1.5 && r.bottom > -10) track(imgDone(im)); });
    }, 60);
    const lines = ['Sketching the grid', 'Mixing the ink', 'Setting the type', 'Framing the work', 'Measuring twice', 'Polishing the pixels', 'Taking the scenic route', 'Almost there'];
    let li = 0, sh = 0;
    const say = () => { msg.classList.remove('on'); this.ldT1 = setTimeout(() => { msg.textContent = lines[li++ % lines.length]; msg.classList.add('on'); }, 260); };
    const shuffle = () => {
      sh++;
      tiles.forEach((t, k) => {
        if (!t.classList.contains('on')) return;
        const i = pics[k]; i.style.backgroundImage = urls[(k + sh) % urls.length];
        if (i.animate) i.animate([{ transform: 'translate3d(0,100%,0)' }, { transform: 'none' }], { duration: 520, delay: k * 70, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' });
      });
    };
    this.onSkip = () => { forced = true; };
    if (skip) skip.addEventListener('click', this.onSkip);
    const finish = () => {
      finished = true;
      clearInterval(this.ldMsg); clearInterval(this.ldShuf);
      num.textContent = '100';
      cur.classList.remove('ld-wait'); cur.classList.add('ld-closing');
      tiles.forEach((t) => t.classList.remove('on'));
      this.t1 = setTimeout(() => { root.classList.add('is-loaded'); root.dispatchEvent(new Event('ts-loaded')); }, reduce ? 60 : 650);
    };
    const t0 = performance.now();
    const step = (now) => {
      if (finished) return;
      const el = Math.max(0, now - t0);
      const real = total ? done / total : (el > 120 ? 1 : 0);
      const ready = forced || el > CAP || (el > 120 && done >= total && el >= MIN);
      let target = ready ? 1 : Math.min(real, el / MIN, 0.97);
      shown += (target - shown) * (forced ? 0.3 : 0.1);
      if (ready && 1 - shown < 0.006) shown = 1;
      num.textContent = String(Math.floor(shown * 100));
      // a tile opens straight away, then one more each time another quarter has really loaded (staggered on fast lines)
      tiles.forEach((t, k) => { if (!t.classList.contains('on') && shown >= k * 0.25 && el >= 450 + k * 200) t.classList.add('on'); });
      if (!ready && !waiting && el > WAIT && !reduce) {
        waiting = true; cur.classList.add('ld-wait'); say();
        this.ldMsg = setInterval(say, 1900); this.ldShuf = setInterval(shuffle, 1150);
      }
      if (!ready && el > SKIP && skip) skip.classList.add('on');
      if (shown >= 1) { finish(); return; }
      this.ldRaf = requestAnimationFrame(step);
    };
    this.ldRaf = requestAnimationFrame(step);
  }

  componentWillUnmount() {
    clearTimeout(this.t1); clearTimeout(this.t2); clearTimeout(this.t3); clearTimeout(this.t4);
    clearTimeout(this.ldT0); clearTimeout(this.ldT1); clearInterval(this.ldMsg); clearInterval(this.ldShuf);
    if (this.root && this.onLoaded) this.root.removeEventListener('ts-loaded', this.onLoaded);
    cancelAnimationFrame(this.raf); cancelAnimationFrame(this.ldRaf);
    if (this.io) this.io.disconnect();
    window.removeEventListener('wheel', this.onWheel);
    window.removeEventListener('scroll', this.onScroll);
    window.removeEventListener('mousemove', this.onMove);
    window.removeEventListener('resize', this.onResize);
    document.removeEventListener('click', this.onClick);
    window.removeEventListener('click', this.onLeaveClick, true);
    clearTimeout(this.t5); clearTimeout(this.t6); clearTimeout(this.t7);
    document.removeEventListener('mouseleave', this.onLeave);
    document.removeEventListener('mouseover', this.onOver);
  }

  renderVals() {
    const split = (t) => t.split('');
    const nav = [['Home', 'index.html'], ['About', 'about.html'], ['Work', 'work.html'], ['Contact', 'contact.html']].map(([l, h]) => ({ href: h, letters: split(l) }));
    const open = this.state.menuOpen;
    return {
      nav, menuOpen: open, menuLabel: open ? 'Close menu' : 'Open menu',
      toggleMenu: () => this.setState((s) => ({ menuOpen: !s.menuOpen })),
      bar1: open ? 'translateY(6.5px) rotate(45deg)' : 'none',
      bar2: open ? '0' : '1',
      bar3: open ? 'translateY(-6.5px) rotate(-45deg)' : 'none'
    };
  }
}
return Component;
})());
DC.define("Nav", "<header class=\"m-nav\" style=\"position: absolute; top: 0; left: 0; right: 0; z-index: 30; min-height: 68px; padding: 18px 40px; display: flex; align-items: center; justify-content: center; font-family: Helvena, Inter, sans-serif; color: {{ fg }}\">\n  <a href=\"index.html\" aria-label=\"Tehlet home\" class=\"m-logo\" style=\"position: absolute; left: max(20px, min(40px, 2.8vw)); top: 50%; transform: translateY(-50%); display: flex; align-items: center; gap: 10px; min-height: 44px\">\n    <svg viewBox=\"0 0 253.93 176.89\" width=\"30\" height=\"21\" aria-hidden=\"true\" fill=\"currentColor\"><polygon points=\"53.41 167.21 64.21 176.89 118.18 128.47 107.38 118.79 64.21 157.52 21.62 119.3 10.82 128.99 53.41 167.2\"></polygon><polygon points=\"64.21 19.38 107.38 58.11 118.18 48.42 64.21 0 53.41 9.69 10.82 47.9 21.62 57.59 64.21 19.38\"></polygon><path d=\"M253.93,57.59l-10.8-9.69L189.72,0l-53.95,48.42,10.78,9.69,43.18-38.74,42.6,38.22-23.6,21.17-17.87-16.03l-10.8-9.67c-9.55,8.57-19.11,17.14-28.66,25.71-8.14-7.31-16.29-14.61-24.43-21.92-3.6,3.23-7.19,6.45-10.79,9.68-4.55,4.08-9.1,8.16-13.650,12.24-9.56-8.57-19.12-17.14-28.68-25.71l-10.78,9.67-17.88,16.03L10.8,47.9,0,57.59l34.4,30.85L0,119.29l10.8,9.69,34.39-30.86,17.88,16.04,10.78,9.67c9.56-8.57,19.11-17.14,28.67-25.72,8.15,7.31,16.29,14.62,24.44,21.93,3.6-3.23,7.2-6.46,10.8-9.69,4.54-4.08,9.09-8.16,13.64-12.24,9.55,8.57,19.11,17.14,28.66,25.71l10.8-9.67,17.88-16.04,34.39,30.86,10.8-9.69-34.4-30.85,34.4-30.85ZM73.88,104.48l-17.88-16.04,17.87-16.04c5.96,5.35,11.92,10.7,17.88,16.04-5.96,5.35-11.91,10.69-17.87,16.04ZM126.97,100.68c-4.55-4.08-9.1-8.16-13.64-12.24,4.55-4.08,9.1-8.16,13.64-12.24,4.55,4.08,9.09,8.16,13.64,12.24-4.55,4.08-9.09,8.16-13.64,12.24ZM180.06,104.48c-5.96-5.34-11.91-10.69-17.87-16.03,5.96-5.35,11.92-10.69,17.87-16.04l17.87,16.03-17.88,16.03Z\"></path><polygon points=\"189.73 157.53 146.55 118.79 135.77 128.47 189.72 176.89 243.13 128.99 232.33 119.3 189.73 157.53\"></polygon></svg>\n    <span style=\"font-size: 12px; font-weight: 600; letter-spacing: 0.1em\">TEHLET</span>\n  </a>\n  <nav aria-label=\"Primary\" class=\"hide-sm\" style=\"display: flex; align-items: center; gap: 20px\">\n    <sc-for list=\"{{ nav }}\" as=\"n\" hint-placeholder-count=\"4\">\n      <a href=\"{{ n.href }}\" aria-current=\"{{ n.current }}\" style=\"display: flex; align-items: center; min-height: 32px; font-size: 12px; font-weight: 600; letter-spacing: 0; text-transform: uppercase; opacity: {{ n.op }}\"><span class=\"roll\"><sc-for list=\"{{ n.letters }}\" as=\"l\"><span class=\"l\" data-ch=\"{{ l }}\">{{ l }}</span></sc-for></span></a>\n    </sc-for>\n  </nav>\n  <a href=\"contact.html\" class=\"m-navcta\" style=\"position: absolute; right: max(20px, min(40px, 2.8vw)); top: 50%; transform: translateY(-50%); display: flex; align-items: center; min-height: 40px; padding: 0 18px; border: 1px solid currentColor; border-radius: 0; font-size: 12px; font-weight: 600; text-transform: uppercase; white-space: nowrap\"><span class=\"roll\"><sc-for list=\"{{ cta }}\" as=\"l\"><span class=\"l\" data-ch=\"{{ l }}\">{{ l }}</span></sc-for></span></a>\n</header>", (function () {
class Component extends DCLogic {
  renderVals() {
    const current = this.props.current ?? 'home';
    const split = (t) => t.split('');
    const nav = [['home', 'Home', 'index.html'], ['about', 'About', 'about.html'], ['work', 'Work', 'work.html'], ['contact', 'Contact', 'contact.html']]
      .map(([k, l, h]) => ({ href: h, letters: split(l.toUpperCase()), current: k === current ? 'page' : undefined, op: k === current ? '1' : '0.78' }));
    return { nav, talk: split("LET'S TALK"), cta: split('CONTACT US'), fg: (this.props.theme ?? 'light') === 'dark' ? '#0A0A0A' : '#FFFFFF' };
  }
}
return Component;
})());
DC.define("Footer", "<div style=\"font-family: Helvena, Inter, sans-serif\">\n  <sc-if value=\"{{ cta }}\" hint-placeholder-val=\"{{ true }}\">\n    <section class=\"m-px\" style=\"position: relative; background: #0A0A0A; color: #fff; padding: 64px 40px 110px; overflow: hidden\">\n      <div style=\"display: flex; justify-content: space-between; gap: 24px\"><span class=\"cap\">TEHLET — Design Space</span><span class=\"cap hide-sm\">Branding &amp; Packaging</span></div>\n      <div class=\"m-cta\" style=\"position: relative; height: 640px; display: flex; align-items: center; justify-content: center; margin-top: 40px\">\n        <div data-fx=\"y\" data-s=\"90\" style=\"position: absolute; width: 380px; max-width: 70%; aspect-ratio: 4 / 5; overflow: hidden\"><img src=\"assets/img/56f18b491ed6ae40805a3f19ef945dce.webp\" alt=\"Queens Closet campaign portrait\" style=\"width: 100%; height: 100%; object-fit: cover\"></div>\n        <h2 class=\"serif m-cta-h\" style=\"position: relative; margin: 0; width: 100%; display: flex; justify-content: space-between; gap: 4vw; font-size: clamp(54px, 9vw, 140px); font-weight: 500; line-height: 1; letter-spacing: -0.045em; white-space: nowrap; pointer-events: none\">\n          <span data-fx=\"splitL\" data-s=\"280\" style=\"display: inline-block\">Thoughtful Design</span>\n          <span data-fx=\"splitR\" data-s=\"280\" style=\"display: inline-block\">Starts Here</span>\n        </h2>\n      </div>\n      <div style=\"display: flex; justify-content: center; margin-top: 24px\"><a href=\"https://tehlet.carrd.co/\" target=\"_blank\" rel=\"noopener\" class=\"btn\" style=\"color: #fff\"><span class=\"roll\"><sc-for list=\"{{ startLetters }}\" as=\"l\"><span class=\"l\" data-ch=\"{{ l }}\">{{ l }}</span></sc-for></span></a></div>\n      <div style=\"display: flex; justify-content: space-between; gap: 24px; margin-top: 64px\"><span class=\"cap\">Brand · Packaging · Social · Digital</span><span class=\"cap hide-sm\">Based in Addis Ababa, Ethiopia</span></div>\n    </section>\n  </sc-if>\n\n  <footer id=\"contact-footer\" class=\"m-foot\" style=\"position: relative; background: #fff; color: #0A0A0A; padding: 96px 40px 0; overflow: hidden\">\n    <div style=\"max-width: 1360px; margin: 0 auto; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 56px\">\n      <div style=\"flex: 1 1 360px; max-width: 480px; display: flex; flex-direction: column; gap: 28px\">\n        <svg viewBox=\"0 0 253.93 176.89\" width=\"64\" height=\"45\" fill=\"#0A0A0A\" role=\"img\" aria-label=\"Tehlet logomark\"><polygon points=\"53.41 167.21 64.21 176.89 118.18 128.47 107.38 118.79 64.21 157.52 21.62 119.3 10.82 128.99 53.41 167.2\"></polygon><polygon points=\"64.21 19.38 107.38 58.11 118.18 48.42 64.21 0 53.41 9.69 10.82 47.9 21.62 57.59 64.21 19.38\"></polygon><path d=\"M253.93,57.59l-10.8-9.69L189.72,0l-53.95,48.42,10.78,9.69,43.18-38.74,42.6,38.22-23.6,21.17-17.87-16.03l-10.8-9.67c-9.55,8.57-19.11,17.14-28.66,25.71-8.14-7.31-16.29-14.61-24.43-21.92-3.6,3.23-7.19,6.45-10.79,9.68-4.55,4.08-9.1,8.16-13.65,12.24-9.56-8.57-19.12-17.14-28.68-25.71l-10.78,9.67-17.88,16.03L10.8,47.9,0,57.59l34.4,30.85L0,119.29l10.8,9.69,34.39-30.86,17.88,16.04,10.78,9.67c9.56-8.57,19.11-17.14,28.67-25.72,8.15,7.31,16.29,14.62,24.44,21.93,3.6-3.23,7.2-6.46,10.8-9.69,4.54-4.08,9.09-8.16,13.64-12.24,9.55,8.57,19.11,17.14,28.66,25.71l10.8-9.67,17.88-16.04,34.39,30.86,10.8-9.69-34.4-30.85,34.4-30.85ZM73.88,104.48l-17.88-16.04,17.87-16.04c5.96,5.35,11.92,10.7,17.88,16.04-5.96,5.35-11.91,10.69-17.87,16.04ZM126.97,100.68c-4.55-4.08-9.1-8.16-13.64-12.24,4.55-4.08,9.1-8.16,13.64-12.24,4.55,4.08,9.09,8.16,13.64,12.24-4.55,4.08-9.09,8.16-13.64,12.24ZM180.06,104.48c-5.96-5.34-11.91-10.69-17.87-16.03,5.96-5.35,11.92-10.69,17.87-16.04l17.87,16.03-17.88,16.03Z\"></path><polygon points=\"189.73 157.53 146.55 118.79 135.77 128.47 189.72 176.89 243.13 128.99 232.33 119.3 189.73 157.53\"></polygon></svg>\n        <p style=\"margin: 0; font-size: 24px; font-weight: 500; line-height: 1.3; letter-spacing: -0.03em\">A creative space where thoughtful design blends with tech to create experiences that feel as good as they function.</p>\n        <a href=\"https://tehlet.carrd.co/\" target=\"_blank\" rel=\"noopener\" class=\"btn dark\" style=\"align-self: flex-start\">Let's talk</a>\n      </div>\n      <div style=\"display: flex; gap: 72px; flex-wrap: wrap\">\n        <nav aria-label=\"Footer\" style=\"display: flex; flex-direction: column; gap: 8px\">\n          <span class=\"cap\" style=\"color: #6B6B6B; margin-bottom: 8px\">Navigate</span>\n          <sc-for list=\"{{ nav }}\" as=\"n\" hint-placeholder-count=\"4\"><a href=\"{{ n.href }}\" style=\"font-size: 20px; font-weight: 500\"><span class=\"roll\"><sc-for list=\"{{ n.letters }}\" as=\"l\"><span class=\"l\" data-ch=\"{{ l }}\">{{ l }}</span></sc-for></span></a></sc-for>\n        </nav>\n        <div style=\"display: flex; flex-direction: column; gap: 8px\">\n          <span class=\"cap\" style=\"color: #6B6B6B; margin-bottom: 8px\">Connect</span>\n          <sc-for list=\"{{ socials }}\" as=\"s\" hint-placeholder-count=\"4\"><a href=\"{{ s.href }}\" target=\"_blank\" rel=\"noopener\" style=\"font-size: 20px; font-weight: 500\"><span class=\"roll\"><sc-for list=\"{{ s.letters }}\" as=\"l\"><span class=\"l\" data-ch=\"{{ l }}\">{{ l }}</span></sc-for></span></a></sc-for>\n        </div>\n      </div>\n    </div>\n    <div style=\"max-width: 1360px; margin: 72px auto 0; display: flex; justify-content: space-between; align-items: flex-end; gap: 24px; flex-wrap: wrap\">\n      <a href=\"mailto:robwrkmail@gmail.com\" style=\"font-size: clamp(28px, 3.2vw, 44px); font-weight: 600; letter-spacing: -0.04em\">robwrkmail@gmail.com</a>\n      <span class=\"cap\" style=\"color: #6B6B6B\">© TEHLET. All rights reserved.</span>\n    </div>\n    <div style=\"overflow: hidden; margin-top: 40px\">\n      <div data-fx=\"rise\" data-s=\"70\">\n        <div class=\"serif pt-host m-giant\" style=\"font-size: clamp(90px, 17.5vw, 270px); font-weight: 600; line-height: 0.92; letter-spacing: -0.055em; color: #D6D6D6; text-align: center; white-space: nowrap; padding-bottom: 0.16em\"><span data-ptext=\"1\">Tehlet Space</span><canvas data-particles=\"1\" aria-hidden=\"true\"></canvas></div>\n      </div>\n    </div>\n  </footer>\n</div>", (function () {
class Component extends DCLogic {
  renderVals() {
    const split = (t) => t.split('');
    const nav = [['Home', 'index.html'], ['About', 'about.html'], ['Work', 'work.html'], ['Contact', 'contact.html']].map(([l, h]) => ({ href: h, letters: split(l) }));
    const socials = [['Instagram', 'https://www.instagram.com/tehlet.design/'], ['LinkedIn', 'https://www.linkedin.com/company/tehlet/'], ['E-Mail', 'mailto:robwrkmail@gmail.com'], ["Let's talk", 'https://tehlet.carrd.co/']].map(([l, h]) => ({ href: h, letters: split(l) }));
    return { cta: this.props.cta ?? true, nav, socials, startLetters: split('START A PROJECT') };
  }
}
return Component;
})());
DC.define("ProjectList", "<div style=\"background: #0A0A0A; color: #fff; font-family: Helvena, Inter, sans-serif\">\n  <sc-for list=\"{{ works }}\" as=\"p\" hint-placeholder-count=\"5\">\n    <a href=\"{{ p.href }}\" aria-label=\"{{ p.label }}\" data-cursor=\"1\" class=\"work m-work\" style=\"position: relative; display: block; height: 820px; overflow: hidden; background: #111\">\n      <img src=\"{{ p.img }}\" alt=\"\" aria-hidden=\"true\" data-fx=\"scale\" data-s=\"160\" style=\"position: absolute; inset: -60px; width: calc(100% + 120px); height: calc(100% + 120px); object-fit: cover; filter: blur(36px) brightness(0.5) saturate(1.15)\">\n      <div aria-hidden=\"true\" data-fx=\"x\" data-s=\"560\" class=\"m-big\" style=\"position: absolute; left: -12%; right: -12%; top: 50%; margin-top: -125px; text-align: center; white-space: nowrap; font-family: Baskervville, Georgia, serif; font-size: 250px; line-height: 1; font-weight: 500; letter-spacing: -0.05em; color: rgba(255,255,255,0.22)\">{{ p.big }}</div>\n      <div class=\"m-work-in\" style=\"position: relative; height: 100%; display: flex; align-items: center; justify-content: center; padding: 64px 24px\">\n        <div data-reveal=\"1\" class=\"work-card\" style=\"display: flex; flex-direction: column; gap: 16px\">\n          <div class=\"work-box\" style=\"overflow: hidden; background: #222\"><img class=\"work-img\" src=\"{{ p.img }}\" alt=\"{{ p.alt }}\" style=\"width: 100%; height: 100%; object-fit: cover; display: block\"></div>\n          <div style=\"display: flex; justify-content: space-between; align-items: flex-start; gap: 24px\">\n            <div style=\"display: flex; flex-direction: column; gap: 6px\">\n              <span style=\"font-size: 21px; font-weight: 600; letter-spacing: -0.03em\">{{ p.name }}</span>\n              <span style=\"font-size: 15px; line-height: 1.45; color: rgba(255,255,255,0.8); max-width: 340px\">{{ p.desc }}</span>\n            </div>\n            <span class=\"cap\" style=\"white-space: nowrap; color: rgba(255,255,255,0.88)\">{{ p.type }}</span>\n          </div>\n        </div>\n      </div>\n    </a>\n  </sc-for>\n</div>", (function () {
class Component extends DCLogic {
  renderVals() {
    const all = [
      { slug: 'antachia-gold', name: 'Antachia Gold', type: 'Brand Identity', cats: ['brand', 'package'], href: 'project-antachia-gold.html', img: 'assets/img/d73102107143f5ac37b0feaf37d4ca0e.webp', alt: 'Antachia Gold olive oil poster', desc: 'An olive oil brand rooted in Antakya, where the table has always been the heart of life.' },
      { slug: 'blue-oven', name: 'Blue Oven', type: 'Brand Identity', cats: ['brand'], href: 'project-blue-oven.html', img: 'assets/img/669c484dab0d1060eb82d3afa74d1d83.webp', alt: 'Blue Oven branded coffee cups', desc: 'Turkish baking meets contemporary café culture in the heart of Addis Ababa.' },
      { slug: 'kora', name: 'Kora', type: 'Brand Identity', cats: ['brand', 'package'], href: 'project-kora.html', img: 'assets/img/b2323f75c78e9ccae3afeae2e5aba8e0.webp', alt: 'Kora billboard on a white wall', desc: 'An Ethiopian marketplace for beauty, self-care and everyday essentials, built on care, speed and trust.' },
      { slug: 'defiance', name: 'Defiance', type: 'Brand Identity', cats: ['brand'], href: 'project-defiance.html', img: 'assets/img/0341ecaeac6f6d6638e782ebc125c531.webp', alt: 'Defiance hoarding under a concrete canopy', desc: 'A multi-sector holding company with one idea: defying the odds and building the future.' },
      { slug: 'queens-custom', name: 'Queens Custom', type: 'Social Media', cats: ['social'], href: 'project-queens-custom.html', img: 'assets/img/1e8476dd4f1fc509f74e025f87b74a63.webp', alt: 'Queens window graphics on a storefront', desc: 'Custom social media designs for Queens Closet.' }
    ];
    const only = this.props.only ?? '';
    const filter = this.props.filter ?? 'all';
    const works = all
      .filter((p) => (only ? p.slug === only : (filter === 'all' || p.cats.indexOf(filter) > -1)))
      .map((p) => ({ ...p, big: (p.name + '  ').repeat(3), label: 'Open project: ' + p.name }));
    return { works };
  }
}
return Component;
})());
DC.define("ProjectPage", "<div style=\"font-family: Helvena, Inter, sans-serif\">\n  <section class=\"m-sec-top\" style=\"background: #fff; color: #0A0A0A; padding: 210px 40px 120px\">\n    <div style=\"max-width: 1360px; margin: 0 auto; display: flex; flex-direction: column; gap: 56px\">\n      <div style=\"display: flex; flex-direction: column; gap: 22px\">\n        <a href=\"work.html\" class=\"cap\" style=\"display: inline-flex; align-items: center; gap: 8px; min-height: 32px; color: #6B6B6B\"><svg width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" aria-hidden=\"true\"><path d=\"M15 18l-6-6 6-6\"></path></svg>All work</a>\n        <h1 class=\"serif split\" data-reveal=\"split\" style=\"margin: 0; font-size: clamp(64px, 9vw, 136px); font-weight: 600; line-height: 0.95; letter-spacing: -0.04em\"><sc-for list=\"{{ title }}\" as=\"wd\"><span class=\"wd\"><sc-for list=\"{{ wd.chars }}\" as=\"c\"><span class=\"ch {{ c.d }}\">{{ c.c }}</span></sc-for></span><span>{{ wd.sp }}</span></sc-for></h1>\n        <p data-reveal=\"1\" style=\"margin: 0; max-width: 620px; font-size: 19px; line-height: 1.5; color: #4A4A4A\">{{ p.short }}</p>\n      </div>\n\n      <div data-reveal=\"img\" class=\"m-h420\" style=\"position: relative; height: 780px; overflow: hidden; background: #EEE\">\n        <img src=\"{{ p.cover }}\" alt=\"{{ p.coverAlt }}\" data-fx=\"y\" data-s=\"160\" style=\"position: absolute; inset: -80px 0; width: 100%; height: calc(100% + 160px); object-fit: cover; object-position: {{ p.coverPos }}\">\n      </div>\n\n      <div style=\"display: flex; flex-wrap: wrap; gap: 48px; justify-content: space-between\">\n        <div data-reveal=\"1\" style=\"flex: 1 1 220px; max-width: 320px; display: flex; flex-direction: column; gap: 10px\">\n          <span class=\"serif\" style=\"font-size: 26px; font-weight: 500\">Project overview</span>\n          <span class=\"cap\" style=\"color: #6B6B6B\">{{ p.type }}</span>\n        </div>\n        <div style=\"flex: 999 1 560px; min-width: 0; display: flex; flex-direction: column; gap: 40px\">\n          <sc-for list=\"{{ p.overview }}\" as=\"o\" hint-placeholder-count=\"1\"><p data-reveal=\"1\" style=\"margin: 0; font-size: clamp(20px, 1.8vw, 26px); font-weight: 500; line-height: 1.45; letter-spacing: -0.02em\">{{ o }}</p></sc-for>\n          <div data-reveal=\"1\" style=\"display: flex; flex-direction: column\">\n            <sc-for list=\"{{ meta }}\" as=\"m\" hint-placeholder-count=\"3\">\n              <div style=\"display: flex; justify-content: space-between; gap: 24px; padding: 16px 0; border-top: 1px solid #DADADA\"><span class=\"cap\" style=\"color: #6B6B6B\">{{ m.k }}</span><span class=\"cap\" style=\"text-align: right\">{{ m.v }}</span></div>\n            </sc-for>\n            <div class=\"faq-line\"></div>\n          </div>\n          <div data-reveal=\"1\" style=\"display: flex; gap: 12px; flex-wrap: wrap\">\n            <a href=\"https://tehlet.carrd.co/\" target=\"_blank\" rel=\"noopener\" class=\"btn dark\">Start a similar project</a>\n            <a href=\"work.html\" class=\"btn\" style=\"color: #0A0A0A\">Back to all work</a>\n          </div>\n        </div>\n      </div>\n\n      <div style=\"display: flex; flex-direction: column; gap: 16px\">\n        <sc-for list=\"{{ rows }}\" as=\"r\" hint-placeholder-count=\"4\">\n          <sc-if value=\"{{ r.full }}\" hint-placeholder-val=\"{{ true }}\">\n            <div data-reveal=\"img\" style=\"position: relative; overflow: hidden; background: #EEE; aspect-ratio: {{ r.ar }}\">\n              <img src=\"{{ r.a.src }}\" alt=\"{{ r.a.alt }}\" data-fx=\"y\" data-s=\"90\" style=\"position: absolute; inset: -45px 0; width: 100%; height: calc(100% + 90px); object-fit: cover\">\n            </div>\n          </sc-if>\n          <sc-if value=\"{{ r.pair }}\" hint-placeholder-val=\"{{ false }}\">\n            <div style=\"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px\">\n              <div data-reveal=\"img\" style=\"overflow: hidden; background: #EEE; aspect-ratio: {{ r.ar }}\"><img class=\"work-img\" src=\"{{ r.a.src }}\" alt=\"{{ r.a.alt }}\" style=\"width: 100%; height: 100%; object-fit: cover; display: block\"></div>\n              <div data-reveal=\"img\" style=\"overflow: hidden; background: #EEE; aspect-ratio: {{ r.ar }}\"><img class=\"work-img\" src=\"{{ r.b.src }}\" alt=\"{{ r.b.alt }}\" style=\"width: 100%; height: 100%; object-fit: cover; display: block\"></div>\n            </div>\n          </sc-if>\n        </sc-for>\n      </div>\n    </div>\n  </section>\n\n  <section class=\"m-sec\" style=\"background: #F2F2F0; color: #0A0A0A; padding: 140px 40px 120px\">\n    <div style=\"max-width: 1360px; margin: 0 auto; display: flex; flex-direction: column; gap: 16px; align-items: center; text-align: center\">\n      <h2 class=\"split\" data-reveal=\"split\" style=\"margin: 0; font-size: clamp(44px, 5vw, 72px); font-weight: 600; letter-spacing: -0.05em; line-height: 1\"><sc-for list=\"{{ nextTitle }}\" as=\"wd\"><span class=\"wd\"><sc-for list=\"{{ wd.chars }}\" as=\"c\"><span class=\"ch {{ c.d }}\">{{ c.c }}</span></sc-for></span><span>{{ wd.sp }}</span></sc-for></h2>\n      <p data-reveal=\"1\" style=\"margin: 0; max-width: 460px; font-size: 17px; line-height: 1.5; color: #5E5E5E\">Keep exploring: another project from the studio, built on the same foundation.</p>\n    </div>\n  </section>\n  <dc-import name=\"ProjectList\" only=\"{{ next }}\" hint-size=\"100%,820px\"></dc-import>\n</div>", (function () {
class Component extends DCLogic {
  renderVals() {
    const B = (id) => 'assets/img/' + id + '.webp';
    const data = {
      'antachia-gold': {
        name: 'Antachia Gold', short: 'An olive oil brand rooted in Antakya, where the table has always been the heart of life.',
        role: 'Brand Design, Package Design', client: 'Antachia Gold', type: 'Brand Identity', next: 'blue-oven', portrait: false,
        cover: B('d73102107143f5ac37b0feaf37d4ca0e'), coverAlt: 'Antachia Gold olive oil poster with illustrated harvesters',
        overview: ['Antachia is an olive oil brand rooted in Antakya, the ancient Turkish city where cultures have gathered for thousands of years. Known for its fertile land, layered heritage, and a food tradition celebrated around the world, Antakya has always been a place where the table is the heart of life.'],
        imgs: [['0c5265bc0135f1e5af98580cfbf4ab8c', 'Antachia Gold bottle among green vines'], ['996956c0d6bf1bdd5fbc5b385c5384f6', 'Antachia Gold website, posters and print campaign'], ['8f1b4ba0043556724ebda4cc121285fd', 'Antachia Gold banner under a timber lattice ceiling'], ['a84af896b9bd7483e7832898c0c176c5', 'Illustrated olive harvest artwork'], ['551d548adf417b9c68275fa1f4941bc2', 'Antachia Gold application mockup'], ['724984a8a249a8e5b86ed022f9b9db79', 'Antachia Gold brand mark']]
      },
      'blue-oven': {
        name: 'Blue Oven', short: 'Turkish baking meets contemporary café culture in the heart of Addis Ababa.',
        role: 'Brand Identity', client: 'Blue Oven', type: 'Brand Identity', next: 'kora', portrait: false,
        cover: B('669c484dab0d1060eb82d3afa74d1d83'), coverAlt: 'Blue Oven branded coffee cups scattered on wood',
        overview: ['Blue Oven is created from the idea that food can carry culture, memory, and connection across borders. Inspired by the timeless blue ceramics of Türkiye and the warmth of a traditional stone oven, the brand brings together authentic Turkish baking with contemporary café culture in the heart of Addis Ababa.', 'More than a destination for pastries and coffee, Blue Oven offers an experience rooted in craftsmanship, hospitality, and thoughtful design. Every element, from the aroma of freshly baked börek and baklava to the calm architectural spaces, refined packaging, and carefully curated music, is designed to evoke the feeling of discovering a quiet neighborhood café in Istanbul.'],
        imgs: [['d7766a80d0fe1a9b428e9ea1521da82f', 'Blue Oven identity on aprons, packaging and signage'], ['1bf77fc262103a09971930cfb5255bc1', 'Blue Oven illustrated poster in a frame'], ['f41f8b13be400e7d77d9c904f2e91115', 'Blue Oven poster artwork'], ['2c449accd7beea77c23c89f577e462dd', 'Blue Oven application mockup'], ['2aed10f9ebed54a02de97f4e24eb39c6', 'Blue Oven brand application'], ['f45f7d6d3ba3d0edbb60a09e896e380e', 'Blue Oven logo']]
      },
      'kora': {
        name: 'Kora', short: 'An Ethiopian marketplace for beauty, self-care and everyday essentials, built on care, speed and trust.',
        role: 'Brand Design', client: 'Et-Commerce', type: 'Brand Identity', next: 'defiance', portrait: false,
        cover: B('b2323f75c78e9ccae3afeae2e5aba8e0'), coverAlt: 'Kora billboard on a white wall',
        overview: ['Kora is an Ethiopian online marketplace for beauty, self-care, and everyday essentials, bringing everything you need to care for yourself and the people you love into one trusted place. With quality-verified products, trusted sellers, and fast delivery, Kora makes everyday shopping easier, more convenient, and more reassuring. Built around care, speed, and trust, it gives people the confidence to shop for what matters.'],
        imgs: [['ff178daede275396cac6551d2d664c50', 'Kora brand binder in purple'], ['94c1487a45698fc5dfa73dc1568d1319', 'Stacked Kora shipping boxes'], ['5143664d24c47e6b5fb1cfcbc479562a', 'Kora application mockup'], ['3ece1f7469fc2d415c5bb94e7fa2c735', 'Kora brand application'], ['5216ad267324ee7d71ff97194fac1af8', 'Kora brand application'], ['fabf32f1e8d5cb18286bf27261900d96', 'Kora brand application'], ['47c115f518ac2ad818ebceb223951aae', 'Kora brand application'], ['3f7e13a22e4a39fce0aa227e7c71fafd', 'Kora logo']]
      },
      'defiance': {
        name: 'Defiance', short: 'A multi-sector holding company with one idea: defying the odds and building the future.',
        role: 'Brand Design', client: 'Defiance Holding PLC', type: 'Brand Identity', next: 'queens-custom', portrait: false,
        cover: B('0341ecaeac6f6d6638e782ebc125c531'), coverAlt: 'Defiance hoarding under a concrete canopy',
        overview: ['Defiance Holding PLC is a multi-sector holding company built on the belief that challenges are opportunities to create something greater. Driven by resilience, ambition, and innovation, Defiance focuses on building reliable, future-ready businesses that create lasting value across industries. With a vision rooted in long-term growth and operational excellence, the brand stands for one powerful idea: defying the odds and building the future.'],
        imgs: [['fd152df8aaba2d9161f562b97e9060b1', 'Defiance stationery and poster set'], ['8347266c4447cbd8359176b9269afc9f', 'Defiance mark on textured fabric'], ['d8e01f6b3eb22c7210fb6b1eca998b5c', 'Defiance application mockup'], ['263046c1a10ebd9d89b1602c137ff43b', 'Defiance brand application'], ['9cf8969678d461d2fe613deac63d61e9', 'Defiance brand application'], ['f87b5834288da9c582e37f4622ae7f24', 'Defiance brand application'], ['b68dda4b5fae678b59d406f4376f041c', 'Defiance logo']]
      },
      'queens-custom': {
        name: 'Queens Custom', short: 'Custom social media designs for Queens Closet.',
        role: 'Custom Design', client: 'Queens Closet', type: 'Social Media', next: 'antachia-gold', portrait: true,
        cover: B('1e8476dd4f1fc509f74e025f87b74a63'), coverPos: '50% 78%', coverAlt: 'Queens window graphics on a storefront',
        overview: ['Social media custom designs for Queens Closet, a fashion and bridal brand. Editorial covers, campaign portraits and storefront graphics carry one recognisable look from the feed to the street.'],
        imgs: [['37d2050f147d3c7247c17a9462f186bd', 'Queens Closet social post'], ['81e86a4a0ae3f7b51707921ecdc15de4', 'Queens Closet editorial magazine cover'], ['356b27978a15514a91a1e27b8374c67d', 'Queens Closet social post'], ['aa1023b5d83bbcbfe328bc6cf3eb5e26', 'Queens Closet social post'], ['56f18b491ed6ae40805a3f19ef945dce', 'Queens Closet campaign portrait'], ['4f95e78cd9a52c8aaa00ba16f6e89b08', 'Queens Closet social post'], ['d5f9ab9b2eb7248fd79a8a9a01be0002', 'Queens Closet social post']]
      }
    };
    const slug = data[this.props.slug] ? this.props.slug : 'antachia-gold';
    const p = data[slug];
    const imgs = p.imgs.map(([id, alt]) => ({ src: B(id), alt }));
    const rows = [];
    let i = 0, m = 0;
    while (i < imgs.length) {
      const wantFull = !p.portrait && m % 2 === 0;
      if (wantFull || i === imgs.length - 1) {
        rows.push({ full: true, pair: false, a: imgs[i], b: imgs[i], ar: p.portrait ? '16 / 10' : '3 / 2' });
        i += 1;
      } else {
        rows.push({ full: false, pair: true, a: imgs[i], b: imgs[i + 1], ar: p.portrait ? '4 / 5' : '3 / 2' });
        i += 2;
      }
      m++;
    }
    const splitW = (t) => { let k = 0; return t.split(' ').map((w, wi, arr) => ({ chars: w.split('').map((ch) => ({ c: ch, d: 'd' + Math.min(60, ++k) })), sp: wi < arr.length - 1 ? ' ' : '' })); };
    return {
      p, rows, next: p.next,
      title: splitW(p.name), nextTitle: splitW('Next Project.'),
      meta: [{ k: 'Role', v: p.role }, { k: 'Client', v: p.client }, { k: 'Project type', v: p.type }]
    };
  }
}
return Component;
})());
