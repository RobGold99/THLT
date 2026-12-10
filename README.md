# Tehlet Space website (Node.js)

The Tehlet Space studio site, served by a small **Node.js + Express** app.
Same pages, design, animations and content as the original static site, plus clean URLs,
a working contact form, a 404 page, a sitemap, and long-term caching.

**All content is editable in a dashboard at `/admin`** (Tehlet Studio): every page's text and images, projects,
services, contact messages and settings, with a live preview and Framer-style focal points for images.
Content and images live in **Supabase**. Setup: **[SUPABASE-SETUP.md](SUPABASE-SETUP.md)**.
Without Supabase settings, the site runs on its built-in content, exactly as before.

## Quick start

Needs **Node.js 20 or newer**.

```bash
npm install
npm start            # http://localhost:3000
```

During development, `npm run dev` restarts the server whenever a server file changes.
Changes to the files in `public/` show up straight away (just reload the page).

## Pages

| Address | Page |
| --- | --- |
| `/` | Home |
| `/about` | About |
| `/work` | All projects (`/work?filter=brand`, `package`, `social` opens a filter) |
| `/work/<project>` | One project, e.g. `/work/kora` |
| `/contact` | Contact form and direct links |
| `/sitemap.xml`, `/robots.txt` | For search engines |
| `/healthz` | Health check for hosting platforms |
| `/api/projects` | All project data as JSON |
| `POST /api/contact` | Contact form endpoint |
| `/<address>` | Pages made in the dashboard (section builder) |
| `/admin` | The content dashboard (signed-in editors only) |
| `POST /api/revalidate` | Called by the dashboard after publishing (editors only) |

The old addresses (`index.html`, `about.html`, `project-kora.html` ...) redirect permanently to the new ones,
so existing links and search results keep working.

## Contact form

Messages are checked on the server (name, valid email, message length), protected by a hidden spam trap
and a limit of 5 messages per visitor every 10 minutes.

- **With Supabase** (`SUPABASE_SECRET_KEY` set), every enquiry is saved to the dashboard's **Messages** inbox.
- **With SMTP settings** (see `.env.example`), every enquiry is also emailed to `CONTACT_TO`, with Reply-To set to the visitor.
- **With neither**, enquiries are saved to `storage/messages.ndjson` (one JSON object per line), so nothing is lost while you set things up.

Copy `.env.example` to `.env` and fill in what you need. Gmail example: `SMTP_HOST=smtp.gmail.com`,
`SMTP_PORT=465`, `SMTP_SECURE=true`, your address as `SMTP_USER`, and a Google *app password* as `SMTP_PASS`.

## Where things are

| Path | What it is |
| --- | --- |
| `server.js` | Starts the server |
| `api/index.js`, `vercel.json` | Vercel setup (see Deploying) |
| `src/app.js` | Express app: security headers, compression, caching, routes, 404 and error pages |
| `src/config.js` | Settings read from environment variables / `.env` |
| `src/data/defaults.js` | **Built-in content**: every page's text and images, projects and services. Used until it is edited in the dashboard, and whenever Supabase is unreachable |
| `src/lib/content.js`, `src/lib/supabase.js` | Loads the published content from Supabase (cached for 30 s), with fallbacks |
| `public/assets/js/shape.js` | Turns stored content into what the pages use; shared by the server and the dashboard preview |
| `public/admin/` | The dashboard: `schema.js` (what is editable), `images.js` (resizing, cropping, focal point), `admin.js`, `admin.css` |
| `src/routes/admin.js` | Serves the dashboard and its public Supabase settings |
| `supabase/migrations/0001_cms.sql`, `0002_pages.sql`, `supabase/seed.sql` | Database tables, security rules, image storage, new pages, and the starting content |
| `public/assets/js/pages/page.js` | The template for pages made in the dashboard (`/<address>`) |
| `src/routes/pages.js` | Page routes, old-address redirects, sitemap, robots |
| `src/routes/api.js` | Projects API and contact form endpoint |
| `src/lib/render.js` | Builds each page from the shared layout |
| `src/lib/contact.js` | Contact form checks, rate limit, email / file delivery |
| `src/views/layout.ejs` | The HTML shell shared by every page (meta tags, fonts, scripts) |
| `public/assets/css/site.css` | Styles, loader, page transitions, responsive rules |
| `public/assets/js/dc-runtime.js` | Small renderer that draws the components in the browser |
| `public/assets/js/components.js` | Shared parts: motion and cursor, menu, nav, footer, project list, project page |
| `public/assets/js/pages/*.js` | One file per page (home, about, work, contact, project, not-found) |
| `public/assets/img/`, `public/assets/fonts/` | Images (WebP) and the Helvena typeface |
| `scripts/build-static.js` | Optional static export (see below) |
| `test/` | Automated tests (`npm test`) |

### Editing content

Use the dashboard at **`/admin`** (see [SUPABASE-SETUP.md](SUPABASE-SETUP.md)). Publishing updates the live site within
seconds; nothing needs redeploying.

To make something new editable: add its default to `src/data/defaults.js`, a field to `public/admin/schema.js`,
and use it in the page's script in `public/assets/js/pages/` with `TS.c('block.key').field`. Then run
`npm run seed:sql` if you changed the default projects or services.

## Deploying

### Vercel

The project is ready for Vercel: `vercel.json` and `api/index.js` set everything up, whatever the
project's dashboard settings say (files in `public/` are served from Vercel's CDN; every page runs
through the Express app as one Vercel Function).

1. Put the **contents** of this folder at the root of your Git repository (`package.json` and `vercel.json`
   must be at the top level, not inside a sub-folder). Or, if they are in a sub-folder, set
   *Project Settings → Build and Deployment → Root Directory* to that folder.
2. Push. Vercel builds and deploys it; no build command is needed.
3. In *Project Settings → Environment Variables*, add `SITE_URL` (your address), the three `SUPABASE_*`
   settings (see [SUPABASE-SETUP.md](SUPABASE-SETUP.md)), and optionally the `SMTP_*` settings so enquiries are
   also emailed. Without Supabase or SMTP, Vercel can only keep messages in temporary storage, which is cleared regularly.
4. `vercel.json` also schedules a daily request to `/healthz` (Vercel Cron), which keeps a free Supabase project from
   pausing.

If an older deployment of this project was the static site, the new `vercel.json` overrides its old settings,
so a normal redeploy is enough.

### Other Node.js hosts

Any host that runs Node.js works: a VPS with PM2 or systemd, Render, Railway, Fly.io, Heroku, cPanel's "Setup Node.js App", or Docker.

```bash
NODE_ENV=production PORT=3000 SITE_URL=https://www.your-domain.com npm start
```

Behind Nginx or a platform load balancer, also set `TRUST_PROXY=true` so rate limiting sees real visitor addresses.

**Docker:**

```bash
docker build -t tehlet-space .
docker run -p 3000:3000 --env-file .env -v $(pwd)/storage:/app/storage tehlet-space
```

### Static hosting (optional)

If you only have static hosting (Netlify, Cloudflare Pages, GitHub Pages):

```bash
SITE_URL=https://www.your-domain.com npm run build:static
```

Upload the contents of `dist/`. Everything works the same, except the contact form: with no server
to receive it, it opens the visitor's email app with the message already written. The content is taken from Supabase
at build time (when configured), so rebuild after publishing; the dashboard itself needs the Node.js server.

## Tests

```bash
npm test
```

Checks every page and project, redirects, the 404 page, sitemap, caching and security headers, and the
contact form (valid, invalid, spam, plain form post and rate limit).
