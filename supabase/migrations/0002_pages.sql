-- Tehlet Space CMS: new pages made in the dashboard (section builder).
-- Run after 0001_cms.sql: SQL Editor → New query → paste → Run. Safe to run again.

create table if not exists public.pages (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null default '',
  subtitle text not null default '',
  hero_image jsonb,
  hero_style text not null default 'photo',      -- photo (black & white), color, none
  sections jsonb not null default '[]'::jsonb,   -- the page's sections, in order
  show_in_menu boolean not null default false,
  menu_label text not null default '',
  footer_cta boolean not null default true,
  seo_title text not null default '',
  seo_description text not null default '',
  published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.pages enable row level security;
drop trigger if exists pages_touch on public.pages;
create trigger pages_touch before update on public.pages for each row execute function public.touch_updated_at();

drop policy if exists "published pages are public" on public.pages;
create policy "published pages are public" on public.pages for select to anon, authenticated using (published or public.is_admin());
drop policy if exists "admins write pages" on public.pages;
create policy "admins write pages" on public.pages for all to authenticated using (public.is_admin()) with check (public.is_admin());
