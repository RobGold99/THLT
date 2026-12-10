/*
 * Images for the dashboard.
 *  - Every upload is resized in the browser to the site's own image sizes:
 *      landscape 3:2 → 2048 × 1365, portrait 4:5 → 1638 × 2048, square 1:1 → 1536 × 1536
 *    plus a half-size copy for phones, saved as WebP (JPEG where a browser can't write WebP).
 *  - The crop follows the focal point, and the focal point is also kept as CSS object-position,
 *    so the subject stays in view when a layout shows the image at another shape.
 *  - The uncropped original ("master", longest side 2560 px) is kept, so the focal point and
 *    ratio can be changed later without uploading again.
 */
(function () {
  'use strict';

  var RATIOS = window.TS_SCHEMA.ratios;
  var FRAMES = window.TS_SCHEMA.frames;
  var MASTER_MAX = 2560;
  var ctx = { sb: null, toast: function () {}, bucket: 'media' };

  // ---------- small DOM helper ----------
  function h(tag, props) {
    var el = document.createElement(tag), k, v;
    props = props || {};
    for (k in props) {
      v = props[k];
      if (v == null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
      else if (k.slice(0, 2) === 'on' && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v);
      else if (k === 'svg') el.innerHTML = v;
      else if (k in el && typeof v !== 'string') el[k] = v;
      else el.setAttribute(k, v === true ? '' : v);
    }
    for (var i = 2; i < arguments.length; i++) add(el, arguments[i]);
    return el;
  }
  function add(el, c) {
    if (c == null || c === false) return;
    if (Array.isArray(c)) { c.forEach(function (x) { add(el, x); }); return; }
    el.appendChild(c.nodeType ? c : document.createTextNode(String(c)));
  }
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var round1 = function (v) { return Math.round(v * 10) / 10; };

  // ---------- geometry ----------
  function ratioValue(r) { var R = RATIOS[r] || RATIOS.landscape; return R.w / R.h; }

  // Largest crop of the given shape that fits the image, centred on the focal point.
  function cropRect(W, H, ratio, fx, fy) {
    var r = ratioValue(ratio), cw = W, ch = W / r;
    if (ch > H) { ch = H; cw = H * r; }
    var x = clamp(fx / 100 * W - cw / 2, 0, W - cw), y = clamp(fy / 100 * H - ch / 2, 0, H - ch);
    // where the focal point ends up inside the crop: used as object-position
    var px = cw ? clamp((fx / 100 * W - x) / cw * 100, 0, 100) : 50;
    var py = ch ? clamp((fy / 100 * H - y) / ch * 100, 0, 100) : 50;
    return { x: x, y: y, w: cw, h: ch, pos: round1(px) + '% ' + round1(py) + '%' };
  }

  function outputSize(crop, ratio) {
    var R = RATIOS[ratio] || RATIOS.landscape;
    var w = Math.min(R.w, Math.round(crop.w)); // never enlarge
    return { w: w, h: Math.round(w * R.h / R.w) };
  }

  // ---------- decoding and drawing ----------
  function loadImage(src) {
    return new Promise(function (resolve, reject) {
      var im = new Image();
      im.decoding = 'async';
      im.onload = function () { resolve(im); };
      im.onerror = function () { reject(new Error('This file could not be read as an image. Please use JPG, PNG or WebP.')); };
      im.src = src;
    });
  }

  // Images from Supabase or this site are fetched as blobs first so the canvas can export them.
  function sourceUrl(src) {
    if (src instanceof Blob) return Promise.resolve(URL.createObjectURL(src));
    return fetch(src, { mode: 'cors', cache: 'force-cache' }).then(function (r) {
      if (!r.ok) throw new Error('Could not load the original image (' + r.status + ').');
      return r.blob();
    }).then(function (b) { return URL.createObjectURL(b); });
  }

  function canvas(w, h) {
    var c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h));
    var g = c.getContext('2d');
    g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
    return { c: c, g: g };
  }

  // Downscale in halves for a sharp, alias-free result.
  function drawScaled(src, sx, sy, sw, sh, dw, dh) {
    var cur = src, cx = sx, cy = sy, cw = sw, ch = sh;
    while (cw / 2 > dw && ch / 2 > dh) {
      var step = canvas(Math.ceil(cw / 2), Math.ceil(ch / 2));
      step.g.drawImage(cur, cx, cy, cw, ch, 0, 0, step.c.width, step.c.height);
      cur = step.c; cx = 0; cy = 0; cw = step.c.width; ch = step.c.height;
    }
    var out = canvas(dw, dh);
    out.g.drawImage(cur, cx, cy, cw, ch, 0, 0, out.c.width, out.c.height);
    return out.c;
  }

  function encode(c, quality) {
    return new Promise(function (resolve) {
      c.toBlob(function (b) {
        if (b && b.type === 'image/webp') return resolve(b);
        // browsers without WebP export (older Safari)
        c.toBlob(function (j) { resolve(j); }, 'image/jpeg', 0.86);
      }, 'image/webp', quality || 0.84);
    });
  }

  function extOf(blob) { return blob.type === 'image/webp' ? 'webp' : 'jpg'; }

  // ---------- storage ----------
  function publicUrl(path) { return ctx.sb.storage.from(ctx.bucket).getPublicUrl(path).data.publicUrl; }

  async function put(path, blob) {
    var r = await ctx.sb.storage.from(ctx.bucket).upload(path, blob, { contentType: blob.type, cacheControl: '31536000', upsert: false });
    if (r.error) throw new Error('Upload failed: ' + r.error.message);
    return publicUrl(path);
  }

  function folderFor(image) {
    var m = image && image.master && /\/storage\/v1\/object\/public\/media\/(.+)\/master\.\w+$/.exec(image.master);
    if (m) return m[1];
    var d = new Date();
    return d.getFullYear() + '/' + String(d.getMonth() + 1).padStart(2, '0') + '/' + (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2));
  }

  /*
   * Crop, resize and upload. `img` is a decoded <img> of the master (or the new file),
   * `file` is set for a new upload (its resized copy becomes the master).
   * Calls progress(0..1, label). Returns the image object stored in the content.
   */
  async function saveImage(opts, progress) {
    progress = progress || function () {};
    var img = opts.img, W = img.naturalWidth, H = img.naturalHeight;
    var folder = folderFor(opts.file ? null : opts.previous);
    var ver = Date.now().toString(36);
    var master = opts.previous && opts.previous.master;
    var mw = W, mh = H;

    if (opts.file) {
      progress(0.08, 'Preparing original');
      var ms = Math.min(1, MASTER_MAX / Math.max(W, H));
      mw = Math.round(W * ms); mh = Math.round(H * ms);
      var mBlob = await encode(drawScaled(img, 0, 0, W, H, mw, mh), 0.9);
      progress(0.22, 'Uploading original');
      master = await put(folder + '/master.' + extOf(mBlob), mBlob);
    }

    progress(0.4, 'Resizing to ' + RATIOS[opts.ratio].ar);
    var crop = cropRect(W, H, opts.ratio, opts.fx, opts.fy);
    var size = outputSize(crop, opts.ratio);
    var lgC = drawScaled(img, crop.x, crop.y, crop.w, crop.h, size.w, size.h);
    var lg = await encode(lgC, 0.84);
    var smW = Math.round(size.w / 2), smH = Math.round(size.h / 2);
    var sm = await encode(drawScaled(lgC, 0, 0, size.w, size.h, smW, smH), 0.8);

    progress(0.6, 'Uploading');
    var base = folder + '/' + opts.ratio + '-' + ver;
    var src = await put(base + '.' + extOf(lg), lg);
    progress(0.8, 'Uploading phone size');
    var smUrl = await put(base + '-sm.' + extOf(sm), sm);

    var image = {
      src: src, sm: smUrl, master: master, ratio: opts.ratio,
      fx: round1(opts.fx), fy: round1(opts.fy), pos: crop.pos,
      alt: opts.alt || '', w: size.w, h: size.h
    };

    progress(0.92, 'Adding to library');
    var row = { src: src, sm: smUrl, master: master, ratio: opts.ratio, fx: image.fx, fy: image.fy, pos: image.pos, alt: image.alt, width: size.w, height: size.h, bytes: lg.size + sm.size, folder: folder };
    var res = await ctx.sb.from('media').insert(row).select('id').single();
    if (!res.error && res.data) image.id = res.data.id;
    progress(1, 'Done');
    return image;
  }

  // ---------- focal point editor ----------
  /*
   * openEditor({ file?: File, image?: existing image, ratio, uses: [frame labels], alt, title })
   * Resolves with the new image object, or null when cancelled.
   */
  function openEditor(opts) {
    return new Promise(function (resolve) {
      var prev = opts.image || null;
      var state = {
        ratio: opts.ratio || (prev && prev.ratio) || 'landscape',
        fx: prev && prev.fx != null ? prev.fx : 50,
        fy: prev && prev.fy != null ? prev.fy : 50,
        alt: opts.alt != null ? opts.alt : (prev && prev.alt) || '',
        busy: false
      };
      var url = null, img = null, done = false;

      var handle = h('div', { class: 'fp-handle', tabindex: '0', role: 'slider', 'aria-label': 'Focal point. Use the arrow keys to move it.' });
      var cropBox = h('div', { class: 'fp-crop' });
      var picture = h('img', { alt: '' });
      var canvasEl = h('div', { class: 'fp-canvas' }, picture, cropBox, handle);
      var coords = h('div', { class: 'fp-coords cap' });
      var info = h('p', { class: 'fp-info' });
      var status = h('div', { class: 'fp-status' });
      var bar = h('i');
      var prog = h('div', { class: 'fp-prog' }, bar);
      var tabs = h('div', { class: 'chips', role: 'group', 'aria-label': 'Shape' });
      var prevs = h('div', { class: 'fp-prevs' });
      var altInput = h('input', { type: 'text', value: state.alt, placeholder: 'What the image shows', oninput: function () { state.alt = altInput.value; } });
      var saveBtn = h('button', { class: 'btn white', type: 'button', onclick: save }, 'Save image');
      var cancelBtn = h('button', { class: 'btn light', type: 'button', onclick: function () { close(null); } }, 'Cancel');

      var root = h('div', { class: 'fp', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Focal point' },
        h('div', { class: 'fp-stage' },
          h('div', { class: 'fp-hint cap' }, h('span', null, 'Click or drag to set the focus'), h('span', null, 'Esc to cancel')),
          canvasEl),
        h('div', { class: 'fp-panel' },
          h('div', null, h('span', { class: 'cap', style: { color: 'rgba(255,255,255,.55)' } }, opts.title || 'Image'), h('h3', null, 'Set the focus.')),
          h('p', null, 'The dot marks what must always stay in view. The image is cropped around it to the site’s size, and every layout keeps it in frame.'),
          h('div', { style: { display: 'flex', flexDirection: 'column', gap: '10px' } }, h('span', { class: 'cap', style: { color: 'rgba(255,255,255,.6)' } }, 'Shape'), tabs),
          prevs,
          coords,
          h('label', { class: 'field' }, h('span', null, 'Alt text', h('em', null, 'for screen readers & search')), altInput),
          info,
          h('div', { class: 'fp-acts' }, prog, status, h('div', { class: 'row2' }, cancelBtn, saveBtn))
        )
      );

      // previews: the real crop, shown in the frames where the site uses it
      var frameEls = [];
      function buildPreviews() {
        prevs.innerHTML = '';
        frameEls = [];
        var R = RATIOS[state.ratio];
        var labels = ['Saved · ' + R.ar].concat((opts.uses || []).filter(function (l) { return FRAMES[l]; }));
        if (labels.length < 4) labels = labels.concat(['Hero · 16:9', 'Card · 1:1', 'Mobile · 9:16'].filter(function (l) { return labels.indexOf(l) < 0; })).slice(0, 4);
        labels = labels.slice(0, 4);
        labels.forEach(function (label, i) {
          var ar = i === 0 ? ratioValue(state.ratio) : FRAMES[label];
          var im = h('img', { alt: '' });
          // the saved crop is shown at most 220 px tall; the other frames in one row below it
          var box = h('div', { style: { aspectRatio: String(ar), width: i === 0 ? 'min(100%, ' + Math.round(220 * ar) + 'px)' : 'min(100%, ' + Math.round(120 * ar) + 'px)' } }, im);
          var el = h('div', { class: 'fp-prev' + (i === 0 ? ' is-main' : '') }, box, h('span', null, label));
          prevs.appendChild(el);
          frameEls.push(im);
        });
      }

      function buildTabs() {
        tabs.innerHTML = '';
        Object.keys(RATIOS).forEach(function (k) {
          var R = RATIOS[k];
          tabs.appendChild(h('button', { type: 'button', class: 'tab' + (k === state.ratio ? ' on' : ''), 'aria-pressed': String(k === state.ratio), onclick: function () {
            state.ratio = k; buildTabs(); buildPreviews(); update(true);
          } }, R.label, h('span', { class: 'k' }, R.ar)));
        });
      }

      var small = null, raf = 0;
      function update(now) {
        if (!img) return;
        var W = img.naturalWidth, H = img.naturalHeight;
        var c = cropRect(W, H, state.ratio, state.fx, state.fy);
        handle.style.left = state.fx + '%';
        handle.style.top = state.fy + '%';
        handle.setAttribute('aria-valuetext', Math.round(state.fx) + '% across, ' + Math.round(state.fy) + '% down');
        cropBox.style.left = (c.x / W * 100) + '%';
        cropBox.style.top = (c.y / H * 100) + '%';
        cropBox.style.width = (c.w / W * 100) + '%';
        cropBox.style.height = (c.h / H * 100) + '%';
        coords.innerHTML = '';
        coords.appendChild(h('span', null, 'X ' + Math.round(state.fx) + '%'));
        coords.appendChild(h('span', null, 'Y ' + Math.round(state.fy) + '%'));
        var out = outputSize(c, state.ratio);
        var R = RATIOS[state.ratio];
        info.textContent = 'Original ' + W + ' × ' + H + ' → saved ' + out.w + ' × ' + out.h + ' (' + R.ar + ') and a ' + Math.round(out.w / 2) + ' px copy for phones.' +
          (out.w < R.w ? ' This image is smaller than the site size (' + R.w + ' px wide), so it is kept at its own size rather than enlarged.' : '');
        // the preview crop is drawn small; frames then apply the same object-position as the site
        if (now) draw(c); else { cancelAnimationFrame(raf); raf = requestAnimationFrame(function () { draw(c); }); }
      }
      function draw(c) {
        var pw = 640, ph = Math.round(pw * c.h / c.w);
        small = small || document.createElement('canvas');
        small.width = pw; small.height = ph;
        var g = small.getContext('2d');
        g.imageSmoothingQuality = 'high';
        g.drawImage(img, c.x, c.y, c.w, c.h, 0, 0, pw, ph);
        var data = small.toDataURL('image/jpeg', 0.78);
        frameEls.forEach(function (im) { im.src = data; im.style.objectPosition = c.pos; });
      }

      // pointer: click or drag anywhere on the picture
      var dragging = false;
      function fromEvent(e) {
        var r = picture.getBoundingClientRect();
        state.fx = clamp((e.clientX - r.left) / r.width * 100, 0, 100);
        state.fy = clamp((e.clientY - r.top) / r.height * 100, 0, 100);
        update();
      }
      canvasEl.addEventListener('pointerdown', function (e) {
        if (state.busy) return;
        dragging = true; handle.classList.add('grab');
        try { canvasEl.setPointerCapture(e.pointerId); } catch (err) {}
        fromEvent(e); e.preventDefault();
      });
      canvasEl.addEventListener('pointermove', function (e) { if (dragging) fromEvent(e); });
      var stop = function () { dragging = false; handle.classList.remove('grab'); update(true); };
      canvasEl.addEventListener('pointerup', stop);
      canvasEl.addEventListener('pointercancel', stop);
      handle.addEventListener('keydown', function (e) {
        var d = e.shiftKey ? 5 : 1, k = e.key;
        if (k === 'ArrowLeft') state.fx = clamp(state.fx - d, 0, 100);
        else if (k === 'ArrowRight') state.fx = clamp(state.fx + d, 0, 100);
        else if (k === 'ArrowUp') state.fy = clamp(state.fy - d, 0, 100);
        else if (k === 'ArrowDown') state.fy = clamp(state.fy + d, 0, 100);
        else return;
        e.preventDefault(); update();
      });
      function onKey(e) { if (e.key === 'Escape' && !state.busy) close(null); }
      document.addEventListener('keydown', onKey);

      function close(result) {
        if (done) return;
        done = true;
        document.removeEventListener('keydown', onKey);
        root.classList.add('closing');
        setTimeout(function () { root.remove(); if (url) URL.revokeObjectURL(url); }, 560);
        resolve(result);
      }

      async function save() {
        if (state.busy || !img) return;
        state.busy = true; saveBtn.disabled = true; cancelBtn.disabled = true;
        try {
          var image = await saveImage({ img: img, file: opts.file, previous: prev, ratio: state.ratio, fx: state.fx, fy: state.fy, alt: state.alt.trim() },
            function (p, label) { bar.style.width = Math.round(p * 100) + '%'; status.textContent = label; });
          close(image);
        } catch (err) {
          state.busy = false; saveBtn.disabled = false; cancelBtn.disabled = false;
          bar.style.width = '0'; status.textContent = '';
          ctx.toast(err.message || String(err), true);
        }
      }

      document.body.appendChild(root);
      buildTabs(); buildPreviews();
      status.textContent = 'Loading image…';
      saveBtn.disabled = true;
      var source = opts.file || (prev && (prev.master || prev.src));
      sourceUrl(source).then(function (u) { url = u; return loadImage(u); }).then(function (im) {
        img = im; picture.src = url; status.textContent = ''; saveBtn.disabled = false;
        picture.onload = function () { update(true); };
        update(true);
        handle.focus({ preventScroll: true });
      }).catch(function (err) { ctx.toast(err.message || String(err), true); close(null); });
    });
  }

  // Quick upload without the editor (gallery batches): centred focal point, chosen shape.
  async function quickUpload(file, ratio, progress) {
    var url = URL.createObjectURL(file);
    try {
      var img = await loadImage(url);
      return await saveImage({ img: img, file: file, ratio: ratio, fx: 50, fy: 50, alt: '' }, progress);
    } finally { URL.revokeObjectURL(url); }
  }

  // ---------- library picker ----------
  // Resolves with an image object (re-cropped to `ratio` if needed) or null.
  function pickFromLibrary(opts) {
    opts = opts || {};
    return new Promise(function (resolve) {
      var grid = h('div', { class: 'media-grid' }, h('p', { class: 'hint' }, 'Loading…'));
      var dlg = h('div', { class: 'dialog wide', role: 'dialog', 'aria-modal': 'true' },
        h('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '16px', flexWrap: 'wrap' } },
          h('div', null, h('span', { class: 'cap muted' }, 'Media library'), h('h3', { style: { marginTop: '6px' } }, 'Choose an image.')),
          h('button', { class: 'btn', type: 'button', onclick: function () { finish(null); } }, 'Close')),
        opts.ratio ? h('p', { class: 'hint' }, 'Images of another shape open in the focal point editor and are saved as a new ' + RATIOS[opts.ratio].label.toLowerCase() + ' crop.') : null,
        grid);
      var veil = h('div', { class: 'veil', onclick: function (e) { if (e.target === veil) finish(null); } }, dlg);
      document.body.appendChild(veil);
      function finish(v) { veil.remove(); resolve(v); }
      ctx.sb.from('media').select('*').order('created_at', { ascending: false }).limit(300).then(function (r) {
        grid.innerHTML = '';
        if (r.error) { grid.appendChild(h('p', { class: 'hint err' }, r.error.message)); return; }
        if (!r.data.length) { grid.appendChild(h('p', { class: 'hint' }, 'Nothing uploaded yet.')); return; }
        r.data.forEach(function (m) {
          var im = { id: m.id, src: m.src, sm: m.sm, master: m.master, ratio: m.ratio, fx: m.fx, fy: m.fy, pos: m.pos, alt: m.alt, w: m.width, h: m.height };
          grid.appendChild(h('button', { type: 'button', class: 'mcell', onclick: async function () {
            if (!opts.ratio || m.ratio === opts.ratio) return finish(im);
            veil.remove();
            resolve(await openEditor({ image: im, ratio: opts.ratio, uses: opts.uses, title: opts.title }));
          } },
            h('div', { class: 'im' }, h('img', { src: m.sm || m.src, alt: m.alt || '', loading: 'lazy' })),
            h('div', { class: 'meta' }, h('span', null, RATIOS[m.ratio] ? RATIOS[m.ratio].ar : m.ratio), h('span', null, m.width ? m.width + '×' + m.height : ''))));
        });
      });
    });
  }

  window.TSImages = {
    init: function (o) { Object.assign(ctx, o); },
    openEditor: openEditor,
    quickUpload: quickUpload,
    pickFromLibrary: pickFromLibrary,
    cropRect: cropRect,
    outputSize: outputSize,
    h: h
  };
})();
