# Tehlet Space website

A static site: plain HTML, CSS and JavaScript, with no build step and no server code.

## Deploy

Upload the contents of this folder (not the folder itself) to any static host:

- **Netlify / Cloudflare Pages / Vercel**: drag the folder in, or connect a repo with no build command and `/` as the output folder.
- **GitHub Pages**: push these files to a repo and turn on Pages for the branch.
- **Any web server or cPanel host**: copy the files into the public web folder (often `public_html`).

`index.html` is the home page. Every page links to the others with relative paths, so the site also works from a sub-folder.

## Preview locally

Opening the files straight from disk mostly works, but a local server is closer to the real thing:

```
npx serve .
```

## What is where

| Path | What it is |
| --- | --- |
| `index.html`, `about.html`, `work.html`, `contact.html` | Main pages |
| `project-*.html` | One page per project |
| `assets/css/site.css` | Shared styles, the loader and the page transitions |
| `assets/js/components.js` | Shared parts: motion and cursor, nav, footer, project list, project page |
| `assets/js/dc-runtime.js` | Small renderer that draws the components on each page |
| `assets/img/` | Project images (WebP) |
| `assets/fonts/helvena.woff2` | Helvena, the body typeface |

Baskervville, the display serif, loads from Google Fonts.

## Editing

Each page's own markup and data sit in its HTML file, inside the last `<script>` (look for `DC.define`).
Text in `{{ like_this }}` comes from the `renderVals()` function right below the markup.
Shared parts (nav, footer and so on) live in `assets/js/components.js`.
