-- Khabar Store database schema
-- Run in Supabase SQL Editor after creating your project.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  role text not null default 'user' check (role in ('user','admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  kind text not null default 'both' check (kind in ('game','app','both'))
);

create table if not exists public.apps (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  kind text not null check (kind in ('game','app')),
  category text not null default 'Other',
  developer text not null default 'Khabar Studio',
  version text not null default '1.0.0',
  size_label text not null default 'Unknown',
  min_android text not null default 'Android 8.0+',
  description text not null default '',
  icon_url text,
  screenshots text[] not null default '{}',
  apk_path text,
  downloads bigint not null default 0,
  featured boolean not null default false,
  published boolean not null default false,
  sha256 text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.app_versions (
  id uuid primary key default gen_random_uuid(),
  app_id uuid not null references public.apps(id) on delete cascade,
  version text not null,
  apk_path text not null,
  size_label text,
  min_android text,
  sha256 text,
  release_notes text,
  created_at timestamptz not null default now(),
  unique(app_id, version)
);

create table if not exists public.downloads (
  id uuid primary key default gen_random_uuid(),
  app_id uuid not null references public.apps(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  app_id uuid not null references public.apps(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  rating int not null check (rating between 1 and 5),
  body text not null default '',
  created_at timestamptz not null default now(),
  unique(app_id,user_id)
);

create table if not exists public.favorites (
  user_id uuid not null references auth.users(id) on delete cascade,
  app_id uuid not null references public.apps(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key(user_id,app_id)
);

create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  app_id uuid not null references public.apps(id) on delete cascade,
  user_id uuid references auth.users(id) on delete set null,
  reason text not null,
  details text,
  status text not null default 'pending',
  created_at timestamptz not null default now()
);

create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- Admin identity is determined by a trusted profile role, never by a client-supplied email.
create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public
as $$ select exists(select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'); $$;

alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.apps enable row level security;
alter table public.app_versions enable row level security;
alter table public.downloads enable row level security;
alter table public.reviews enable row level security;
alter table public.favorites enable row level security;
alter table public.reports enable row level security;
alter table public.site_settings enable row level security;

create policy "Public can read profiles names" on public.profiles for select using (true);
create policy "Users update own profile" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);
create policy "Public reads categories" on public.categories for select using (true);
create policy "Public reads published apps" on public.apps for select using (published = true or public.is_admin());
create policy "Admins manage apps" on public.apps for all using (public.is_admin()) with check (public.is_admin());
create policy "Public reads versions for published apps" on public.app_versions for select using (exists(select 1 from public.apps a where a.id=app_id and a.published=true) or public.is_admin());
create policy "Admins manage versions" on public.app_versions for all using (public.is_admin()) with check (public.is_admin());
create policy "Users can create download events" on public.downloads for insert with check (true);
create policy "Admins read download events" on public.downloads for select using (public.is_admin());
create policy "Public reads reviews" on public.reviews for select using (true);
create policy "Users manage own reviews" on public.reviews for all using (auth.uid()=user_id) with check (auth.uid()=user_id);
create policy "Users manage own favorites" on public.favorites for all using (auth.uid()=user_id) with check (auth.uid()=user_id);
create policy "Users create reports" on public.reports for insert with check (auth.uid()=user_id or user_id is null);
create policy "Admins manage reports" on public.reports for all using (public.is_admin()) with check (public.is_admin());
create policy "Public reads settings" on public.site_settings for select using (true);
create policy "Admins manage settings" on public.site_settings for all using (public.is_admin()) with check (public.is_admin());

-- Storage buckets. APKs are private; app-media is public for icons/screenshots.
insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('apks','apks',false,524288000,array['application/vnd.android.package-archive','application/octet-stream'])
on conflict (id) do update set public=false;
insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('app-media','app-media',true,10485760,array['image/png','image/jpeg','image/webp'])
on conflict (id) do update set public=true;

create policy "Admins upload APKs" on storage.objects for insert to authenticated with check (bucket_id='apks' and public.is_admin());
create policy "Admins read APKs" on storage.objects for select to authenticated using (bucket_id='apks' and public.is_admin());
create policy "Admins delete APKs" on storage.objects for delete to authenticated using (bucket_id='apks' and public.is_admin());
create policy "Public read app media" on storage.objects for select using (bucket_id='app-media');
create policy "Admins upload app media" on storage.objects for insert to authenticated with check (bucket_id='app-media' and public.is_admin());
create policy "Admins update app media" on storage.objects for update to authenticated using (bucket_id='app-media' and public.is_admin());

-- IMPORTANT: after creating your own Supabase Auth user, run this once with that user's UUID:
-- update public.profiles set role='admin' where id='YOUR-AUTH-USER-UUID';
-- If no profile row exists:
-- insert into public.profiles(id, display_name, role) values ('YOUR-AUTH-USER-UUID','Store Owner','admin');
