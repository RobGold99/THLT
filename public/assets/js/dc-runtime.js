/*
 * Tehlet Space - tiny component runtime.
 * Renders the site's component templates ({{ holes }}, <sc-for>, <sc-if>, <dc-import>)
 * and patches only what changed, so classes and styles set by the motion code survive re-renders.
 */
(function () {
  'use strict';

  var REG = {};          // name -> { frag: DocumentFragment, cls: Function }
  var HOLE = /\{\{\s*([^}]+?)\s*\}\}/g;
  var ONE_HOLE = /^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/;

  function DCLogic(props) { this.props = props || {}; this.state = {}; }
  DCLogic.prototype.renderVals = function () { return {}; };
  DCLogic.prototype.setState = function (patch, cb) {
    var next = typeof patch === 'function' ? patch(this.state, this.props) : patch;
    this.state = Object.assign({}, this.state, next || {});
    schedule();
    if (cb) Promise.resolve().then(cb);
  };
  DCLogic.prototype.forceUpdate = function () { schedule(); };
  window.DCLogic = DCLogic;

  // Event holes (onClick="{{ fn }}") are renamed before parsing so the browser never sees an inline
  // handler attribute (they are attached with addEventListener instead; keeps a strict CSP happy).
  // (event names are written onClick, onSubmit...: an upper-case letter follows "on", so props such as only="" are left alone)
  var EVT_ATTR = /(\s)on([A-Z][A-Za-z]*)=(["'])\{\{/g;
  function define(name, html, cls) {
    var t = document.createElement('template');
    t.innerHTML = html.replace(EVT_ATTR, '$1dc-on$2=$3{{');
    REG[name] = { frag: t.content, cls: cls || DCLogic };
  }

  // ---------- render: template + values -> virtual nodes ----------
  // literals in holes: {{ true }}, {{ false }}, {{ null }}, {{ 12 }}, {{ 'text' }}
  var LITERALS = { 'true': true, 'false': false, 'null': null, 'undefined': undefined };
  function lookup(scope, path) {
    if (Object.prototype.hasOwnProperty.call(LITERALS, path)) return LITERALS[path];
    if (/^-?\d+(\.\d+)?$/.test(path)) return Number(path);
    var q = /^(['"])(.*)\1$/.exec(path);
    if (q) return q[2];
    var parts = path.split('.'), v = scope[parts[0]];
    for (var i = 1; i < parts.length && v != null; i++) v = v[parts[i]];
    return v;
  }
  function raw(scope, text) {
    var m = ONE_HOLE.exec(text);
    if (m) return lookup(scope, m[1]);
    return text.replace(HOLE, function (_, p) { var v = lookup(scope, p); return v == null || v === false ? '' : String(v); });
  }
  function camel(n) { return n.replace(/-([a-z])/g, function (_, c) { return c.toUpperCase(); }); }

  var live = {};   // path -> instance (seen this pass)
  var prevLive = {};
  var newborn = [];

  function renderComponent(name, props, path, out) {
    var def = REG[name];
    if (!def) { console.warn('Unknown component', name); return; }
    var inst = prevLive[path];
    if (!inst || inst.__name !== name) {
      inst = new def.cls(props);
      inst.__name = name;
      newborn.push(inst);
    } else {
      inst.props = props;
    }
    live[path] = inst;
    var vals = inst.renderVals() || {};
    var cg = { t: 9, ch: [] };
    renderChildren(def.frag, vals, path, cg.ch);
    out.push(cg);
  }

  function renderChildren(parent, scope, path, out) {
    var kids = parent.childNodes;
    for (var i = 0; i < kids.length; i++) renderNode(kids[i], scope, path + '.' + i, out);
  }

  function renderNode(node, scope, path, out) {
    if (node.nodeType === 3) {
      var tx = node.nodeValue;
      // text keeps the spaces around its holes
      out.push({ t: 3, v: tx.indexOf('{{') < 0 ? tx : tx.replace(HOLE, function (_, p) { var x = lookup(scope, p); return x == null || x === false ? '' : String(x); }) });
      return;
    }
    if (node.nodeType !== 1) return;
    var tag = node.localName;
    if (tag === 'helmet') return;
    // repeats and show/hide blocks render as one group with an end marker, so neighbours keep their place
    if (tag === 'sc-for') {
      var list = raw(scope, node.getAttribute('list') || '') || [];
      var as = node.getAttribute('as') || 'item';
      var g = { t: 9, ch: [] };
      for (var k = 0; k < list.length; k++) {
        var s = Object.create(scope); s[as] = list[k];
        renderChildren(node, s, path + '[' + k + ']', g.ch);
      }
      out.push(g);
      return;
    }
    if (tag === 'sc-if') {
      var gi = { t: 9, ch: [] };
      if (raw(scope, node.getAttribute('value') || '')) renderChildren(node, scope, path, gi.ch);
      out.push(gi);
      return;
    }
    if (tag === 'dc-import') {
      var props = {}, name = node.getAttribute('name');
      for (var a = 0; a < node.attributes.length; a++) {
        var at = node.attributes[a];
        if (at.name === 'name' || at.name.indexOf('hint-') === 0) continue;
        props[camel(at.name)] = raw(scope, at.value);
      }
      renderComponent(name, props, path + ':' + name, out);
      return;
    }
    var v = { t: 1, tag: tag, ns: node.namespaceURI, attrs: {}, ev: {}, ch: [] };
    for (var b = 0; b < node.attributes.length; b++) {
      var att = node.attributes[b], n = att.name;
      if (n.indexOf('hint-') === 0) continue;
      var val = att.value.indexOf('{{') < 0 ? att.value : raw(scope, att.value);
      if (n.indexOf('dc-on') === 0) { if (typeof val === 'function') v.ev[n.slice(5).toLowerCase()] = val; continue; }
      if (n.length > 2 && n.slice(0, 2) === 'on' && typeof val === 'function') { v.ev[n.slice(2).toLowerCase()] = val; continue; }
      if (val == null || (val === false && n.indexOf('aria-') !== 0)) continue;
      v.attrs[n] = String(val);
    }
    var src = tag === 'template' ? node.content : node;
    renderChildren(src, scope, path, v.ch);
    out.push(v);
  }

  // ---------- patch: virtual nodes -> DOM ----------
  // node kinds: 1 element, 3 text, 9 group (its .el is the end-marker comment; its children sit just before it)
  function dispatch(e) { var h = this.__ev && this.__ev[e.type]; if (h) h(e); }
  function create(v) {
    if (v.t === 3) { v.el = document.createTextNode(v.v); return v.el; }
    if (v.t === 9) {
      var f = document.createDocumentFragment();
      for (var j = 0; j < v.ch.length; j++) f.appendChild(create(v.ch[j]));
      v.el = document.createComment('');
      f.appendChild(v.el);
      return f;
    }
    var el = v.ns && v.ns !== 'http://www.w3.org/1999/xhtml' ? document.createElementNS(v.ns, v.tag) : document.createElement(v.tag);
    for (var k in v.attrs) el.setAttribute(k, v.attrs[k]);
    el.__ev = {};
    for (var e in v.ev) { el.__ev[e] = v.ev[e]; el.addEventListener(e, dispatch); }
    for (var i = 0; i < v.ch.length; i++) el.appendChild(create(v.ch[i]));
    v.el = el;
    return el;
  }
  function first(v) { if (v.t !== 9) return v.el; for (var i = 0; i < v.ch.length; i++) return first(v.ch[i]); return v.el; }
  function removeV(v) {
    if (v.t === 9) for (var i = 0; i < v.ch.length; i++) removeV(v.ch[i]);
    if (v.el && v.el.parentNode) v.el.parentNode.removeChild(v.el);
  }
  function same(a, b) { return a.t === b.t && (a.t !== 1 || (a.tag === b.tag && a.ns === b.ns)); }
  function patch(parent, a, b) {
    b.el = a.el;
    if (b.t === 3) { if (a.v !== b.v) a.el.nodeValue = b.v; return; }
    if (b.t === 9) { patchList(parent, a.ch, b.ch, a.el); return; }
    var el = a.el, k;
    for (k in b.attrs) if (a.attrs[k] !== b.attrs[k]) el.setAttribute(k, b.attrs[k]);
    for (k in a.attrs) if (!(k in b.attrs)) el.removeAttribute(k);
    for (k in b.ev) { if (!el.__ev[k]) el.addEventListener(k, dispatch); el.__ev[k] = b.ev[k]; }
    for (k in el.__ev) if (!(k in b.ev)) el.__ev[k] = null;
    patchList(el, a.ch, b.ch, null);
  }
  // endMarker: the node the list must stay in front of (null = end of parent)
  function patchList(parent, olds, news, endMarker) {
    var n = Math.min(olds.length, news.length), i;
    for (i = 0; i < n; i++) {
      if (same(olds[i], news[i])) patch(parent, olds[i], news[i]);
      else { var at = first(olds[i]); parent.insertBefore(create(news[i]), at); removeV(olds[i]); }
    }
    for (i = n; i < olds.length; i++) removeV(olds[i]);
    if (news.length > n) {
      var ref = n > 0 ? news[n - 1].el.nextSibling : (endMarker || null);
      if (n === 0 && !endMarker) ref = null;
      for (i = n; i < news.length; i++) parent.insertBefore(create(news[i]), ref);
    }
  }
  // ---------- mount / update loop ----------
  var rootName = null, rootTree = [], mountParent = null, marker = null, queued = false;

  function renderAll() {
    live = {}; newborn = [];
    var out = [];
    renderComponent(rootName, {}, 'root', out);
    return out;
  }
  function lifecycle(born) {
    var p;
    for (p in prevLive) if (live[p] !== prevLive[p] && prevLive[p].componentWillUnmount) { try { prevLive[p].componentWillUnmount(); } catch (e) { console.error(e); } }
    // children mount before parents, like most component libraries
    for (var i = born.length - 1; i >= 0; i--) if (born[i].componentDidMount) { try { born[i].componentDidMount(); } catch (e) { console.error(e); } }
    prevLive = live;
  }
  function update() {
    queued = false;
    var next = renderAll();
    var born = newborn;
    patchList(mountParent, rootTree, next, marker);
    rootTree = next;
    lifecycle(born);
  }
  function schedule() { if (!queued && rootName) { queued = true; Promise.resolve().then(update); } }

  function mount(name) {
    rootName = name;
    mountParent = document.body;
    marker = document.getElementById('dc-mount');
    prevLive = {};
    rootTree = renderAll();
    var born = newborn;
    for (var i = 0; i < rootTree.length; i++) mountParent.insertBefore(create(rootTree[i]), marker);
    lifecycle(born);
  }

  window.DC = { define: define, mount: mount, refresh: schedule };
})();
