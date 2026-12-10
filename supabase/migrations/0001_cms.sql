-- Tehlet Space CMS: tables, security rules and image storage.
-- Run once in Supabase: Dashboard → SQL Editor → New query → paste this file → Run.
-- Safe to run again (everything is "if not exists" / "or replace").

-- ============================================================
-- Who may edit: an allow-list of email addresses
-- ============================================================
create table if not exists public.admin_users (
  email text primary key check (email = lower(email)),
  added_at timestamptz not null default now()
);
alter table public.admin_users enable row level security;

-- true when the signed-in user's email is on the allow-list
create or replace function public.is_admin()
returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (
    select 1 from public.admin_users
    where email = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

drop policy if exists "admins read admin list" on public.admin_users;
create policy "admins read admin list" on public.admin_users for select to authenticated using (public.is_admin());
drop policy if exists "admins manage admin list" on public.admin_users;
create policy "admins manage admin list" on public.admin_users for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- keeps updated_at current
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end; $$;

-- ============================================================
-- Page content: one row per block (home.hero, about.values, footer, site, seo ...)
-- ============================================================
create table if not exists public.site_content (
  key text primary key,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  updated_by text
);
alter table public.site_content enable row level security;
drop trigger if exists site_content_touch on public.site_content;
create trigger site_content_touch before update on public.site_content for each row execute function public.touch_updated_at();

drop policy if exists "content is public" on public.site_content;
create policy "content is public" on public.site_content for select to anon, authenticated using (true);
drop policy if exists "admins write content" on public.site_content;
create policy "admins write content" on public.site_content for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- ============================================================
-- Projects
-- ============================================================
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null default '',
  type text not null default '',
  cats text[] not null default '{}',
  short text not null default '',
  role text not null default '',
  client text not null default '',
  portrait boolean not null default false,
  next_slug text,
  cover jsonb,
  list_alt text not null default '',
  overview text[] not null default '{}',
  images jsonb not null default '[]'::jsonb,
  seo_title text not null default '',
  seo_description text not null default '',
  featured boolean not null default true,
  published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.projects enable row level security;
drop trigger if exists projects_touch on public.projects;
create trigger projects_touch before update on public.projects for each row execute function public.touch_updated_at();

drop policy if exists "published projects are public" on public.projects;
create policy "published projects are public" on public.projects for select to anon, authenticated using (published or public.is_admin());
drop policy if exists "admins write projects" on public.projects;
create policy "admins write projects" on public.projects for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- ============================================================
-- Services
-- ============================================================
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  title text not null default '',
  short text not null default '',
  body text not null default '',
  deliverables text[] not null default '{}',
  project_slugs text[] not null default '{}',
  seen text not null default '',
  image jsonb,
  published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.services enable row level security;
drop trigger if exists services_touch on public.services;
create trigger services_touch before update on public.services for each row execute function public.touch_updated_at();

drop policy if exists "published services are public" on public.services;
create policy "published services are public" on public.services for select to anon, authenticated using (published or public.is_admin());
drop policy if exists "admins write services" on public.services;
create policy "admins write services" on public.services for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- ============================================================
-- Media library: every uploaded image (the files live in the "media" storage bucket)
-- ============================================================
create table if not exists public.media (
  id uuid primary key default gen_random_uuid(),
  src text not null,
  sm text,
  master text,
  ratio text not null default 'landscape',
  fx real not null default 50,
  fy real not null default 50,
  pos text not null default '50% 50%',
  alt text not null default '',
  width integer,
  height integer,
  bytes integer,
  folder text not null default '',
  created_at timestamptz not null default now()
);
alter table public.media enable row level security;
drop policy if exists "admins manage media" on public.media;
create policy "admins manage media" on public.media for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- ============================================================
-- Contact form messages (written by the site's server with the service role key)
-- ============================================================
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  company text not null default '',
  project text not null default '',
  message text not null,
  ip text,
  user_agent text,
  read boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.messages enable row level security;
drop policy if exists "admins read messages" on public.messages;
create policy "admins read messages" on public.messages for select to authenticated using (public.is_admin());
drop policy if exists "admins update messages" on public.messages;
create policy "admins update messages" on public.messages for update to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "admins delete messages" on public.messages;
create policy "admins delete messages" on public.messages for delete to authenticated using (public.is_admin());

-- ============================================================
-- Image storage: public bucket "media"; only admins can upload, replace or delete
-- ============================================================
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 15728640, array['image/webp', 'image/jpeg', 'image/png', 'image/avif'])
on conflict (id) do update set public = true, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

-- (files in a public bucket can be downloaded by anyone through their public URL;
--  listing the bucket and overwriting files is limited to admins)
drop policy if exists "media files are public" on storage.objects;
drop policy if exists "admins list media" on storage.objects;
create policy "admins list media" on storage.objects for select to authenticated using (bucket_id = 'media' and public.is_admin());
drop policy if exists "admins upload media" on storage.objects;
create policy "admins upload media" on storage.objects for insert to authenticated with check (bucket_id = 'media' and public.is_admin());
drop policy if exists "admins update media" on storage.objects;
create policy "admins update media" on storage.objects for update to authenticated using (bucket_id = 'media' and public.is_admin());
drop policy if exists "admins delete media" on storage.objects;
create policy "admins delete media" on storage.objects for delete to authenticated using (bucket_id = 'media' and public.is_admin());
