'use strict';

const fs = require('fs');
const path = require('path');
const ejs = require('ejs');
const config = require('../config');
const site = require('../data/site');
const { projects, bySlug, categories } = require('../data/projects');
const { asset } = require('./assets');

const layoutFile = path.join(config.viewsDir, 'layout.ejs');
let layoutCache = null;
// Re-read on every request in development so edits show up without a restart.
const layoutSource = () => (config.isProd && layoutCache) || (layoutCache = fs.readFileSync(layoutFile, 'utf8'));

// Every page of the site. `script` is the page file in public/assets/js/pages/.
const pages = {
  home: { path: '/', script: 'home', title: 'Tehlet Space — Home', stampFont: true, ogImage: '/assets/img/669c484dab0d1060eb82d3afa74d1d83.webp' },
  about: { path: '/about', script: 'about', title: 'Tehlet Space — About', stampFont: true, ogImage: '/assets/img/8f1b4ba0043556724ebda4cc121285fd.webp' },
  work: { path: '/work', script: 'work', title: 'Tehlet Space — Work', ogImage: '/assets/img/d73102107143f5ac37b0feaf37d4ca0e.webp' },
  contact: { path: '/contact', script: 'contact', title: 'Tehlet Space — Contact', ogImage: '/assets/img/1bf77fc262103a09971930cfb5255bc1.webp' },
  notFound: { path: null, script: 'not-found', title: 'Tehlet Space — Page not found', noindex: true }
};

// What the browser gets: the shared data plus anything page-specific.
function clientData(extra) {
  return {
    site: { email: site.email, links: site.links, nav: site.nav, projectTypes: site.projectTypes },
    projects: projects.map((p) => ({
      slug: p.slug, name: p.name, type: p.type, cats: p.cats, href: p.href,
      img: p.cover, alt: p.listAlt, desc: p.short
    })),
    categories,
    page: extra || {}
  };
}

// JSON that is safe inside a <script> element.
const safeJson = (v) => JSON.stringify(v).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');

function baseUrl(req) {
  if (config.siteUrl) return config.siteUrl;
  if (!req) return '';
  return `${req.protocol}://${req.get('host')}`;
}

function renderPage({ page, req, data, title, description, ogImage, canonicalPath, bodyClass }) {
  const base = baseUrl(req);
  const pathForCanonical = canonicalPath !== undefined ? canonicalPath : page.path;
  const ogImg = ogImage || page.ogImage;
  return ejs.render(
    layoutSource(),
    {
      site,
      asset,
      title: title || page.title,
      description: description || site.description,
      canonical: base && pathForCanonical ? base + pathForCanonical : '',
      ogImage: ogImg ? (base ? base + ogImg : ogImg) : '',
      noindex: !!page.noindex,
      stampFont: !!page.stampFont,
      bodyClass: bodyClass || '',
      script: page.script,
      json: safeJson(clientData(data))
    },
    { filename: layoutFile, cache: config.isProd }
  );
}

function renderProject(slug, req) {
  const p = bySlug.get(slug);
  if (!p) return null;
  const next = bySlug.get(p.next);
  return renderPage({
    page: { path: p.href, script: 'project' },
    req,
    title: `Tehlet Space — ${p.name}`,
    description: p.short,
    ogImage: p.cover,
    bodyClass: 'theme-light',
    data: {
      slug: p.slug,
      project: {
        slug: p.slug, name: p.name, short: p.short, role: p.role, client: p.client, type: p.type,
        portrait: p.portrait, next: p.next, nextName: next ? next.name : '',
        cover: p.cover, coverPos: p.coverPos, coverAlt: p.coverAlt,
        overview: p.overview, images: p.images
      }
    }
  });
}

module.exports = { pages, renderPage, renderProject, baseUrl };
