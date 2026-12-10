'use strict';

// Exports the whole site as plain static files into ./dist, for hosts without Node.js
// (Netlify, Cloudflare Pages, GitHub Pages, cPanel...).
//   npm run build:static
//   SITE_URL=https://www.example.com npm run build:static   (adds canonical links + sitemap)
// On a static host the contact form has no server to post to, so it opens the visitor's
// email app with the message filled in instead.

process.env.NODE_ENV = process.env.NODE_ENV || 'production';

const fs = require('fs');
const path = require('path');
const config = require('../src/config');
const { getContent } = require('../src/lib/content');
const { pages, renderPage, renderProject, renderCustom } = require('../src/lib/render');

const out = path.join(config.root, 'dist');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

const write = (rel, content) => {
  const file = path.join(out, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
  console.log('  ' + rel);
};

(async () => {
// Content comes from Supabase when SUPABASE_URL / SUPABASE_ANON_KEY are set (otherwise the defaults).
const content = await getContent();
const projects = content.projects;
console.log('Content: ' + content.source);
console.log('Writing pages:');
write('index.html', renderPage(content, { page: pages.home }));
write('about/index.html', renderPage(content, { page: pages.about }));
write('work/index.html', renderPage(content, { page: pages.work }));
write('contact/index.html', renderPage(content, { page: pages.contact }));
for (const p of projects) write(`work/${p.slug}/index.html`, renderProject(content, p.slug));
for (const p of content.pages) write(`${p.slug}/index.html`, renderCustom(content, p.slug));
write('404.html', renderPage(content, { page: pages.notFound, canonicalPath: null }));

// Old addresses -> new ones (Netlify and Cloudflare Pages read this file)
const redirects = [
  '/index.html / 301', '/about.html /about 301', '/work.html /work 301', '/contact.html /contact 301',
  ...projects.map((p) => `/project-${p.slug}.html /work/${p.slug} 301`)
];
write('_redirects', redirects.join('\n') + '\n');

if (config.siteUrl) {
  const urls = ['/', '/about', '/work', '/contact', ...content.pages.map((p) => '/' + p.slug), ...projects.map((p) => p.href)];
  write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${config.siteUrl}${u}</loc></url>`).join('\n')}\n</urlset>\n`);
  write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${config.siteUrl}/sitemap.xml\n`);
} else {
  write('robots.txt', 'User-agent: *\nAllow: /\n');
  console.log('  (set SITE_URL to also write sitemap.xml and canonical links)');
}

console.log('Copying public files...');
fs.cpSync(config.publicDir, out, { recursive: true, filter: (src) => !src.includes(path.join('public', 'admin')) });
console.log(`Done: ${path.relative(process.cwd(), out) || out}`);
})().catch((err) => { console.error(err); process.exit(1); });
