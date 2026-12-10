/*
 * Tehlet Space - content shaping, shared by the server (src/lib/content.js) and the
 * dashboard's live preview (public/admin), so a preview always looks exactly like the
 * published page will.
 *
 * Input "state": { blocks, projects, services } as stored in Supabase (or the defaults).
 * Output: the data the page scripts read as window.TS.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.TSShape = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var isObj = function (v) { return v && typeof v === 'object' && !Array.isArray(v); };

  // Saved values win over defaults; nested objects merge, arrays and plain values replace.
  function merge(base, over) {
    if (!isObj(base)) return over === undefined ? base : over;
    if (!isObj(over)) return over === undefined || over === null ? base : over;
    var out = {}, k;
    for (k in base) out[k] = base[k];
    for (k in over) out[k] = isObj(base[k]) && isObj(over[k]) ? merge(base[k], over[k]) : (over[k] === undefined ? base[k] : over[k]);
    return out;
  }

  function mergeBlocks(defaults, saved) {
    var out = {}, k;
    for (k in defaults) out[k] = merge(defaults[k], saved && saved[k]);
    for (k in saved || {}) if (!(k in out)) out[k] = saved[k];
    return out;
  }

  // What a page needs to show an image: the file, a responsive srcset, the focal point and alt text.
  function image(im, alt) {
    if (!im || !im.src) return { src: '', srcset: '', pos: '50% 50%', alt: alt || '' };
    var w = im.ratio === 'portrait' ? 1638 : im.ratio === 'square' ? 1536 : 2048;
    return {
      src: im.src,
      sm: im.sm || im.src,
      srcset: im.sm ? im.sm + ' ' + Math.round(w / 2) + 'w, ' + im.src + ' ' + w + 'w' : '',
      pos: im.pos || ((im.fx != null ? im.fx : 50) + '% ' + (im.fy != null ? im.fy : 50) + '%'),
      alt: alt != null && alt !== '' ? alt : (im.alt || '')
    };
  }

  var num = function (i, n) { var s = String(i + 1); while (s.length < n) s = '0' + s; return s; };
  var bySort = function (a, b) { return (a.sort_order || 0) - (b.sort_order || 0); };

  function publishedProjects(rows) {
    return (rows || []).filter(function (p) { return p && p.slug && p.published !== false; }).slice().sort(bySort);
  }

  // Projects as the lists, slider and loader use them.
  function projectList(rows) {
    return publishedProjects(rows).map(function (p) {
      var cover = image(p.cover, p.list_alt);
      return {
        slug: p.slug, name: p.name || '', type: p.type || '', cats: p.cats || [], href: '/work/' + p.slug,
        featured: p.featured !== false,
        img: cover.src, sm: cover.sm, srcset: cover.srcset, pos: cover.pos, alt: cover.alt, desc: p.short || ''
      };
    });
  }

  // One project page. "next" falls back to the following project in the list.
  function projectPage(rows, slug) {
    var list = publishedProjects(rows);
    var i = -1;
    for (var k = 0; k < list.length; k++) if (list[k].slug === slug) { i = k; break; }
    if (i < 0) return null;
    var p = list[i];
    var next = null;
    for (var j = 0; j < list.length; j++) if (list[j].slug === p.next_slug && list[j].slug !== p.slug) next = list[j];
    if (!next && list.length > 1) next = list[(i + 1) % list.length];
    var cover = image(p.cover, p.cover && p.cover.alt);
    return {
      slug: p.slug, name: p.name || '', short: p.short || '', role: p.role || '', client: p.client || '', type: p.type || '',
      portrait: !!p.portrait, next: next ? next.slug : '', nextName: next ? next.name : '',
      cover: cover.src, coverSrcset: cover.srcset, coverPos: cover.pos, coverAlt: cover.alt,
      overview: (p.overview || []).filter(Boolean),
      images: (p.images || []).filter(function (x) { return x && x.src; }).map(function (x) { return image(x); }),
      seoTitle: p.seo_title || '', seoDescription: p.seo_description || ''
    };
  }

  function services(rows, projectRows) {
    var names = {};
    publishedProjects(projectRows).forEach(function (p) { names[p.slug] = p; });
    return (rows || []).filter(function (s) { return s && s.published !== false; }).slice().sort(bySort).map(function (s, i) {
      var linked = (s.project_slugs || []).filter(function (x) { return names[x]; }).map(function (x) { return { name: names[x].name, href: '/work/' + x }; });
      var im = image(s.image);
      return {
        num: num(i, 2), id: 'service-' + num(i, 2), title: s.title || '', short: s.short || '', body: s.body || '',
        deliver: (s.deliverables || []).filter(Boolean),
        seen: s.seen || linked.map(function (x) { return x.name; }).join(' · '),
        projects: linked, img: im.src, srcset: im.srcset, pos: im.pos, alt: im.alt
      };
    });
  }

  function categories(blocks, list) {
    var w = (blocks && blocks['work.page']) || {};
    var cats = [{ key: 'all', label: w.allLabel || 'All' }].concat((w.categories || []).filter(function (c) { return c && c.key; }));
    return cats.map(function (c) {
      return { key: c.key, label: c.label || c.key, count: c.key === 'all' ? list.length : list.filter(function (p) { return p.cats.indexOf(c.key) > -1; }).length };
    });
  }

  // ---------- New pages made in the dashboard ----------
  var RESERVED = ['about', 'work', 'contact', 'admin', 'api', 'assets', 'healthz', 'favicon', 'robots', 'sitemap', 'index', 'preview', '404-preview', 'home'];

  function publishedPages(rows) {
    return (rows || []).filter(function (p) { return p && p.slug && p.published !== false && RESERVED.indexOf(p.slug) < 0; }).slice().sort(bySort);
  }

  function customPage(rows, slug) {
    var p = publishedPages(rows).filter(function (x) { return x.slug === slug; })[0];
    if (!p) return null;
    return {
      slug: p.slug, title: p.title || '', subtitle: p.subtitle || '',
      heroImage: p.hero_image || null, heroStyle: p.hero_style || 'photo', footerCta: p.footer_cta !== false,
      sections: (p.sections || []).filter(function (s) { return s && s.type; }),
      seoTitle: p.seo_title || '', seoDescription: p.seo_description || ''
    };
  }

  // The menu: the built-in items, with new pages marked "show in menu" before Contact.
  function nav(base, rows) {
    var extra = publishedPages(rows).filter(function (p) { return p.show_in_menu; })
      .map(function (p) { return { key: 'page-' + p.slug, label: p.menu_label || p.title || p.slug, href: '/' + p.slug }; });
    base = base || [];
    if (!extra.length) return base;
    var at = -1;
    for (var i = 0; i < base.length; i++) if (base[i].key === 'contact') at = i;
    if (at < 0) at = base.length;
    return base.slice(0, at).concat(extra, base.slice(at));
  }

  // Everything the browser gets as window.TS (plus TS.page, added per page).
  function client(state) {
    var blocks = state.blocks || {};
    var list = projectList(state.projects);
    var site = blocks.site || {};
    return {
      site: { name: site.name, email: site.email, links: site.links || {}, nav: nav(site.nav, state.pages), navCta: site.navCta, projectTypes: site.projectTypes || [] },
      content: blocks,
      projects: list,
      services: services(state.services, state.projects),
      categories: categories(blocks, list)
    };
  }

  return { RESERVED: RESERVED, publishedPages: publishedPages, customPage: customPage, nav: nav, merge: merge, mergeBlocks: mergeBlocks, image: image, publishedProjects: publishedProjects, projectList: projectList, projectPage: projectPage, services: services, categories: categories, client: client, num: num };
});
