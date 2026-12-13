-- amralaa.site comments: run this once in Supabase > SQL Editor > New query > Run.
-- Safe to run again: every statement checks before it creates.

-- Later updates live in supabase/migrations/. On a new project run this file, then each
-- migration in order.

-- 1. Public profile for each signed-in visitor (name and avatar only, no email).
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null default 'Reader',
  avatar_url text,
  created_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, display_name, avatar_url)
  values (
    new.id,
    coalesce(
      nullif(new.raw_user_meta_data ->> 'full_name', ''),
      nullif(new.raw_user_meta_data ->> 'name', ''),
      split_part(new.email, '@', 1),
      'Reader'
    ),
    new.raw_user_meta_data ->> 'avatar_url'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Profiles for anyone who signed up before this script ran.
insert into public.profiles (id, display_name, avatar_url)
select u.id,
       coalesce(nullif(u.raw_user_meta_data ->> 'full_name', ''), nullif(u.raw_user_meta_data ->> 'name', ''), split_part(u.email, '@', 1), 'Reader'),
       u.raw_user_meta_data ->> 'avatar_url'
from auth.users u
on conflict (id) do nothing;

-- 2. Site admins (you). Add yourself with the snippet at the end.
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

-- 3. Comments. "page" is the page path, for example /blog/my-post/ or /ar/learn/fi/gl/.
create table if not exists public.comments (
  id bigint generated always as identity primary key,
  page text not null check (char_length(page) between 1 and 300),
  user_id uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  body text not null check (char_length(btrim(body)) between 1 and 2000),
  status text not null default 'published' check (status in ('published', 'hidden')),
  created_at timestamptz not null default now()
);

create index if not exists comments_page_idx on public.comments (page, created_at);
create index if not exists comments_recent_idx on public.comments (created_at desc);

-- 4. Simple spam guard: at most 5 comments per person in 10 minutes (admins exempt).
create or replace function public.comments_rate_limit()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if public.is_admin() then
    return new;
  end if;
  if (select count(*) from public.comments
      where user_id = new.user_id and created_at > now() - interval '10 minutes') >= 5 then
    raise exception 'Too many comments, please wait a few minutes.';
  end if;
  new.status := 'published';
  new.created_at := now();
  return new;
end;
$$;

drop trigger if exists comments_rate_limit on public.comments;
create trigger comments_rate_limit
  before insert on public.comments
  for each row execute function public.comments_rate_limit();

-- 5. Row level security: who may read and change what.
alter table public.profiles enable row level security;
alter table public.admins enable row level security;
alter table public.comments enable row level security;

drop policy if exists "profiles are public" on public.profiles;
create policy "profiles are public" on public.profiles for select using (true);

drop policy if exists "users edit own profile" on public.profiles;
create policy "users edit own profile" on public.profiles for update
  using (id = auth.uid()) with check (id = auth.uid());

drop policy if exists "admins see admins" on public.admins;
create policy "admins see admins" on public.admins for select using (public.is_admin());

drop policy if exists "read published or own or admin" on public.comments;
create policy "read published or own or admin" on public.comments for select
  using (status = 'published' or user_id = auth.uid() or public.is_admin());

drop policy if exists "signed in users comment as themselves" on public.comments;
create policy "signed in users comment as themselves" on public.comments for insert
  to authenticated with check (user_id = auth.uid());

drop policy if exists "admins moderate" on public.comments;
create policy "admins moderate" on public.comments for update
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists "owner or admin deletes" on public.comments;
create policy "owner or admin deletes" on public.comments for delete
  using (user_id = auth.uid() or public.is_admin());

grant select on public.profiles to anon, authenticated;
grant update (display_name, avatar_url) on public.profiles to authenticated;
grant select on public.comments to anon, authenticated;
grant insert (page, body) on public.comments to authenticated;
grant update (status) on public.comments to authenticated;
grant delete on public.comments to authenticated;
grant select on public.admins to authenticated;

-- 6. Make yourself admin: sign in once on the site with your email or Google,
--    then put your email below and run only these two lines.
-- insert into public.admins (user_id)
-- select id from auth.users where email = 'YOUR-EMAIL@example.com' on conflict do nothing;


-- ---------------------------------------------------------------
-- Practice section: per-user progress on guided SAP builds
-- ---------------------------------------------------------------
create table if not exists public.build_progress (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  project text not null check (char_length(project) between 1 and 40),
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  primary key (user_id, project),
  constraint build_progress_size check (pg_column_size(data) < 200000)
);

alter table public.build_progress enable row level security;

drop policy if exists "build_progress own select" on public.build_progress;
create policy "build_progress own select" on public.build_progress
  for select to authenticated using (user_id = auth.uid());
drop policy if exists "build_progress own insert" on public.build_progress;
create policy "build_progress own insert" on public.build_progress
  for insert to authenticated with check (user_id = auth.uid());
drop policy if exists "build_progress own update" on public.build_progress;
create policy "build_progress own update" on public.build_progress
  for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
drop policy if exists "build_progress own delete" on public.build_progress;
create policy "build_progress own delete" on public.build_progress
  for delete to authenticated using (user_id = auth.uid());

grant select, insert, update, delete on public.build_progress to authenticated;
