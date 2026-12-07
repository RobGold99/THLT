# Tehlet Space website (Node.js)

The Tehlet Space studio site, served by a small **Node.js + Express** app.
Same pages, design, animations and content as the original static site, plus clean URLs,
a working contact form, a 404 page, a sitemap, and long-term caching.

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

The old addresses (`index.html`, `about.html`, `project-kora.html` ...) redirect permanently to the new ones,
so existing links and search results keep working.

## Contact form

Messages are checked on the server (name, valid email, message length), protected by a hidden spam trap
and a limit of 5 messages per visitor every 10 minutes.

- **With SMTP settings** (see `.env.example`), every enquiry is emailed to `CONTACT_TO`, with Reply-To set to the visitor.
- **Without SMTP**, enquiries are saved to `storage/messages.ndjson` (one JSON object per line), so nothing is lost while you set up email.

Copy `.env.example` to `.env` and fill in what you need. Gmail example: `SMTP_HOST=smtp.gmail.com`,
`SMTP_PORT=465`, `SMTP_SECURE=true`, your address as `SMTP_USER`, and a Google *app password* as `SMTP_PASS`.

## Where things are

| Path | What it is |
| --- | --- |
| `server.js` | Starts the server |
| `api/index.js`, `vercel.json` | Vercel setup (see Deploying) |
| `src/app.js` | Express app: security headers, compression, caching, routes, 404 and error pages |
| `src/config.js` | Settings read from environment variables / `.env` |
| `src/data/projects.js` | **All project content** (text, images, categories, order, "next project") |
| `src/data/site.js` | Site name, description, email, social links, navigation, contact-form project types |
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

- **Add or change a project:** edit `src/data/projects.js`. The home slider, the work list and filters (with counts),
  the about page links, the project page and the sitemap all update from it. Put new images in `public/assets/img/`.
- **Change an email or social link:** edit `src/data/site.js`. Every page uses it.
- **Change page text or layout:** edit the page's file in `public/assets/js/pages/`. Text in `{{ like_this }}`
  comes from the `renderVals()` function below the markup.

## Deploying

### Vercel

The project is ready for Vercel: `vercel.json` and `api/index.js` set everything up, whatever the
project's dashboard settings say (files in `public/` are served from Vercel's CDN; every page runs
through the Express app as one Vercel Function).

1. Put the **contents** of this folder at the root of your Git repository (`package.json` and `vercel.json`
   must be at the top level, not inside a sub-folder). Or, if they are in a sub-folder, set
   *Project Settings → Build and Deployment → Root Directory* to that folder.
2. Push. Vercel builds and deploys it; no build command is needed.
3. In *Project Settings → Environment Variables*, add `SITE_URL` (your address) and the `SMTP_*`
   settings so contact messages are emailed. On Vercel, messages can only be saved to temporary
   storage, which is cleared regularly, so **set up SMTP there**.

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
to receive it, it opens the visitor's email app with the message already written.

## Tests

```bash
npm test
```

Checks every page and project, redirects, the 404 page, sitemap, caching and security headers, and the
contact form (valid, invalid, spam, plain form post and rate limit).
