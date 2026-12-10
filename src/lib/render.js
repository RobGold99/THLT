'use strict';

const fs = require('fs');
const path = require('path');
const ejs = require('ejs');
const config = require('../config');
const { asset } = require('./assets');

const layoutFile = path.join(config.viewsDir, 'layout.ejs');
let layoutCache = null;
// Re-read on every request in development so edits show up without a restart.
const layoutSource = () => (config.isProd && layoutCache) || (layoutCache = fs.readFileSync(layoutFile, 'utf8'));

// Every page of the site. `script` is the page file in public/assets/js/pages/, `seo` its key in the SEO settings.
const pages = {
  home: { path: '/', script: 'home', seo: 'home', stampFont: true },
  about: { path: '/about', script: 'about', seo: 'about', stampFont: true },
  work: { path: '/work', script: 'work', seo: 'work' },
  contact: { path: '/contact', script: 'contact', seo: 'contact' },
  notFound: { path: null, script: 'not-found', title: 'Page not found', noindex: true }
};

// JSON that is safe inside a <script> element.
const safeJson = (v) => JSON.stringify(v).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');

function baseUrl(req) {
  if (config.siteUrl) return config.siteUrl;
  if (!req) return '';
  return `${req.protocol}://${req.get('host')}`;
}

const absolute = (base, url) => (!url ? '' : /^https?:\/\//.test(url) ? url : base + url);

function renderPage(content, { page, req, data, title, description, ogImage, canonicalPath, bodyClass }) {
  const base = baseUrl(req);
  const site = content.content.site || {};
  const seo = (page.seo && (content.content.seo || {})[page.seo]) || {};
  const pathForCanonical = canonicalPath !== undefined ? canonicalPath : page.path;
  const ogImg = ogImage || (seo.image && seo.image.src) || '';
  const fullTitle = title || seo.title || (page.title ? `${site.name} — ${page.title}` : site.name);
  return ejs.render(
    layoutSource(),
    {
      site: { name: site.name || 'Tehlet Space', email: site.email || '', themeColor: '#0A0A0A' },
      asset,
      title: fullTitle,
      description: description || seo.description || site.description || '',
      canonical: base && pathForCanonical ? base + pathForCanonical : '',
      ogImage: absolute(base, ogImg),
      noindex: !!page.noindex,
      stampFont: !!page.stampFont,
      bodyClass: bodyClass || '',
      script: page.script,
      json: safeJson({
        site: content.site,
        content: content.content,
        projects: content.projects,
        services: content.services,
        categories: content.categories,
        page: data || {}
      })
    },
    { filename: layoutFile, cache: config.isProd }
  );
}

function renderProject(content, slug, req) {
  const p = content.projectPage(slug);
  if (!p) return null;
  const site = content.content.site || {};
  return renderPage(content, {
    page: { path: '/work/' + p.slug, script: 'project' },
    req,
    title: p.seoTitle || `${site.name} — ${p.name}`,
    description: p.seoDescription || p.short,
    ogImage: p.cover,
    bodyClass: 'theme-light',
    data: { slug: p.slug, project: p }
  });
}

// A page made in the dashboard. `draft` renders an empty one for the dashboard's preview.
function renderCustom(content, slug, req, draft) {
  const p = draft ? { slug: '', title: '', subtitle: '', heroImage: null, heroStyle: 'none', footerCta: true, sections: [] } : content.customPage(slug);
  if (!p) return null;
  const site = content.content.site || {};
  return renderPage(content, {
    page: { path: draft ? null : '/' + p.slug, script: 'page', noindex: !!draft },
    req,
    title: p.seoTitle || `${site.name} — ${p.title}`,
    description: p.seoDescription || p.subtitle,
    ogImage: p.heroImage && p.heroImage.src,
    canonicalPath: draft ? null : undefined,
    data: { slug: p.slug, custom: p }
  });
}

module.exports = { pages, renderPage, renderProject, renderCustom, baseUrl };
