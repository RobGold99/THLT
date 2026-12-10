# Setting up Supabase and the dashboard

About 15 minutes, once. When you're done, the site's text, projects, services and images can be edited at
**`https://your-domain/admin`**, and contact-form messages appear in the dashboard's inbox.

```
Visitors ──► Vercel (Express app) ──reads──► Supabase database  (text, projects, services)
                 │                          Supabase Storage   (uploaded images)
                 └── /admin dashboard ──writes (signed-in editors only)──┘
```

Until Supabase is connected, the site keeps running exactly as it does today, on the content built into
`src/data/defaults.js`. If Supabase is ever unreachable, the site keeps showing the last content it loaded.

---

## 1. Create the Supabase project

1. Sign in at **supabase.com** → **New project**.
2. Name it (e.g. `tehlet-space`), set a database password (store it in your password manager), and pick the
   region closest to your visitors. For Ethiopia, **Frankfurt (eu-central-1)** is a good choice.
3. Wait a minute or two for it to start.

## 2. Create the tables, security rules and image storage

1. In your project: **SQL Editor** → **New query**.
2. Open `supabase/migrations/0001_cms.sql` from this repository, paste all of it, and click **Run**.
   You should see "Success. No rows returned".
   Then do the same with `supabase/migrations/0002_pages.sql` (new pages made with the section builder).
3. New query again: paste `supabase/seed.sql` and **Run**. This copies the five current projects and four
   services into the database, with all their text and images.
   (You can skip this and instead click **Import the current site content** in the dashboard later; it does the same.)

The migration creates:

| Table | What it holds | Who can read | Who can change |
| --- | --- | --- | --- |
| `site_content` | Every page's text and images, one row per section | Everyone | Editors |
| `projects` | Projects, with cover, gallery and overview | Everyone (published ones) | Editors |
| `services` | The four service cards | Everyone (published ones) | Editors |
| `media` | The media library (every uploaded image) | Editors | Editors |
| `messages` | Contact-form enquiries | Editors | The site's server |
| `admin_users` | Email addresses allowed to edit | Editors | Editors |
| `pages` | New pages made in the dashboard, with their sections | Everyone (published ones) | Editors |

and a public storage bucket called **`media`** for images. Anyone can view an uploaded image through its link;
only editors can upload, replace or delete.

## 3. Create your editor account

1. **Authentication → Users → Add user → Create new user**: your email and a password, with
   **Auto Confirm User** ticked. (Or **Invite user** to have Supabase email a link to set the password.)
2. **SQL Editor → New query**, put your email in, and **Run**:

   ```sql
   insert into public.admin_users (email) values ('you@example.com');
   ```

   Only emails in this list can change anything, even if someone else manages to create an account.
   Later you can add more editors from the dashboard (**Settings → Editors**).

## 4. Lock down sign-ups and set the addresses

1. **Authentication → Sign In / Providers**: turn **off** "Allow new users to sign up". Editors are added by you, not by
   signing up.
2. **Authentication → URL Configuration**:
   - **Site URL**: `https://your-domain.com/admin`
   - **Redirect URLs**: add `https://your-domain.com/admin`, `https://*.vercel.app/admin` (preview deployments)
     and `http://localhost:3000/admin` (working locally).

   These are used by the "Forgot password", "Email me a sign-in link" and invitation emails.

## 5. Connect the site on Vercel

1. In Supabase: **Project Settings → API Keys**. Copy:
   - the **Project URL** (`https://xxxx.supabase.co`, also under **Data API**)
   - the **publishable** key (`sb_publishable_…`)
   - the **secret** key (`sb_secret_…`; keep this one private)

   Older projects may show the legacy **anon** and **service_role** keys instead. They work too: put them in
   `SUPABASE_ANON_KEY` and `SUPABASE_SERVICE_ROLE_KEY`. Supabase is retiring those by the end of 2026, so prefer the new ones.
2. In Vercel: your project → **Settings → Environment Variables**, add for **Production** and **Preview**:

   | Name | Value |
   | --- | --- |
   | `SUPABASE_URL` | the Project URL |
   | `SUPABASE_PUBLISHABLE_KEY` | the publishable key |
   | `SUPABASE_SECRET_KEY` | the secret key (mark it **Sensitive**) |
   | `SITE_URL` | `https://your-domain.com` (if not already set) |

3. **Deployments → … → Redeploy** (environment variables only apply to new deployments).
4. Check `https://your-domain.com/healthz`: it should say `"content":"supabase"`.

> The publishable key is meant to be public: it is sent to the dashboard in the browser, and the security rules
> from step 2 decide what it can do. The **secret key bypasses those rules**. It stays on the server (it's only
> used to save contact messages) and must never be put in browser code or committed to Git.

## 6. Sign in

Open **`https://your-domain.com/admin`** and sign in with the account from step 3.

---

## Using the dashboard

- **Pages**: every heading, paragraph, button label, list and image on Home, About, Work, Contact, the project
  pages, the footer and the 404 page. Each section has a **Reset** button that restores the original text.
  **Labels** holds the small words used everywhere (link names, footer headings, the loader and cursor text).
- **Section builder**: on Home, About, Work and Contact, use **Add a section here** between the built-in sections
  to insert a new one: Text, Text & image, Wide image, Gallery, Quote, Questions or Call to action, each with a dark,
  white or light-grey background. Move sections up and down (they can pass the built-in ones), remove them, and
  **Hide** built-in sections you don't need (their content is kept, so you can show them again).
- **New page** (under Pages): a page of its own at `/your-address`, built entirely from sections, with an optional
  photo behind the title. Switch on **Show in the menu** to add it before "Contact" in the menu and footer.
- **Projects**: add, reorder (drag), hide, or delete projects; edit the cover, gallery, overview, categories, the
  "next project", and the title and description shown on Google. New projects start as drafts.
- **Services**: the stacked cards on Home, which also feed the hero's service ticker and the disciplines on About.
  Link projects to a service and its "Seen in" line writes itself.
- **Messages**: contact-form enquiries, with reply, read/unread and delete.
- **Media**: every uploaded image; unused ones can be deleted.
- **Settings**: studio email, social links, menu labels, contact-form project types, search & sharing for each
  page, and who can edit.

**Live preview.** The right-hand pane is the real site, showing your unsaved changes as you type. Switch between
desktop, tablet and phone sizes at the top. Nothing is public until you press **Publish** (or Ctrl/⌘ + S);
**Discard** returns to what's live.

**Images and focal points.** When you upload an image (click, or drop it on an image field), the focal point editor
opens:

1. Click or drag the dot onto what must always stay visible: a face, a product, a logo.
2. Choose the shape. Each image field defaults to the shape the site uses there:
   - **Landscape 3:2 → 2048 × 1365**, the size of the site's own project images
   - **Portrait 4:5 → 1638 × 2048**, for portrait projects like Queens Custom
   - **Square 1:1 → 1536 × 1536**
3. Check the previews. They show how the crop looks in the places the image is used (hero, cards, phones).
4. Add alt text and **Save image**.

The image is then cropped around the dot, resized to that size, saved as WebP with a half-size copy for phones,
and uploaded. The focal point is also kept as the image's CSS `object-position`, so the subject stays in frame
in layouts with a different shape (the full-screen hero, the square cards on phones). The original (up to
2560 px) is kept too: **Focal point** on any image re-crops it later without uploading again. All of this runs in
your browser, so it works on Supabase's free plan, which has no server-side image resizing.

Gallery tip: drop several images at once onto **Add images** to upload them in one go, then hover each to
adjust its focal point and alt text.

## How published changes reach the site

The site reads content from Supabase and keeps it in memory for 30 seconds (`CONTENT_CACHE_MS`). Publishing
also tells the server to refresh at once, so changes usually show on the next page load. At most, a visitor may
see the previous version for 30 seconds.

## Good to know

- **Free plan pausing.** Supabase pauses free projects after about a week with no activity. `vercel.json`
  includes a daily Vercel Cron call to `/healthz`, which reads from Supabase and keeps the project active. If it
  pauses anyway, the site falls back to its built-in content until you restore the project in Supabase.
- **Preview deployments share the database.** Signing in to `/admin` on a Vercel preview URL edits the same
  live content. For a separate test environment, create a second Supabase project and set its keys for the
  **Preview** environment only.
- **Emails from Supabase** (invites, password resets) use Supabase's built-in sender, which is rate-limited. For
  reliable delivery, set your own SMTP under **Authentication → Emails → SMTP Settings**. The same mailbox you use
  for the contact form works.
- **Contact form.** With `SUPABASE_SECRET_KEY` set, every enquiry is saved to the dashboard inbox, so nothing
  is lost even if email fails. With `SMTP_*` set too, it is also emailed to `CONTACT_TO`.
- **Backups.** Supabase backs up the database daily on paid plans. On the free plan, export occasionally
  (Database → Backups, or SQL Editor → `select * from projects` → Export).
- **Storage use.** A typical upload is about 300–600 KB in total (original, site size and phone size).
  Supabase's free plan comfortably holds hundreds of them; check the current limits in their pricing page.
- **Adding new editable fields** later: add the default to `src/data/defaults.js`, the field to
  `public/admin/schema.js`, and use it in the page script (`TS.c('block.key').field`).

## Working locally

```bash
cp .env.example .env      # fill in SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, SUPABASE_SECRET_KEY
npm install
npm run dev               # site: http://localhost:3000, dashboard: http://localhost:3000/admin
npm test
```

After changing `src/data/defaults.js`, run `npm run seed:sql` to regenerate `supabase/seed.sql`.
