-- amralaa.site: newsletter sign-ups, free downloads in exchange for an email, and the
-- "Work with me" contact form. Safe to run more than once.
--
-- Visitors never read these tables. They write through three functions that check the
-- input, so nobody can list or guess who else signed up. Staff (public.is_staff()) read
-- everything from the Supabase dashboard or a future admin tab.
--
-- Nothing here sends email. Sending a newsletter later needs an email service
-- (for example Brevo or MailerLite) and each message must carry the unsubscribe link
-- https://amralaa.site/newsletter/unsubscribe/?t=<unsubscribe_token>.

-- 1. Newsletter -------------------------------------------------------------
create table if not exists public.newsletter_subscribers (
  id bigint generated always as identity primary key,
  email text not null unique check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' and length(email) <= 254),
  lang text not null default 'en' check (lang in ('en', 'ar')),
  source text not null default '',
  consent_text text not null,
  consented_at timestamptz not null default now(),
  unsubscribed_at timestamptz,
  unsubscribe_token uuid not null default gen_random_uuid() unique,
  created_at timestamptz not null default now()
);

alter table public.newsletter_subscribers enable row level security;
drop policy if exists "newsletter staff read" on public.newsletter_subscribers;
create policy "newsletter staff read" on public.newsletter_subscribers for select
  to authenticated using (public.is_staff());
revoke all on public.newsletter_subscribers from anon;
grant select on public.newsletter_subscribers to authenticated;

-- Subscribe (or re-subscribe). Returns nothing, so it never tells whether an email was already there.
create or replace function public.newsletter_subscribe(p_email text, p_lang text, p_source text, p_consent text)
returns void
language plpgsql security definer set search_path = public as $$
declare v_email text := lower(trim(coalesce(p_email, '')));
begin
  if v_email !~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' or length(v_email) > 254 then
    raise exception 'invalid email' using errcode = '22023';
  end if;
  if coalesce(trim(p_consent), '') = '' then
    raise exception 'consent required' using errcode = '22023';
  end if;
  insert into public.newsletter_subscribers (email, lang, source, consent_text)
  values (v_email, case when p_lang = 'ar' then 'ar' else 'en' end, left(coalesce(p_source, ''), 200), left(p_consent, 500))
  on conflict (email) do update
    set unsubscribed_at = null, consent_text = excluded.consent_text, consented_at = now(),
        lang = excluded.lang, source = excluded.source;
end $$;

-- Unsubscribe with the token from the email link. Returns true when a subscription was found.
create or replace function public.newsletter_unsubscribe(p_token uuid)
returns boolean
language plpgsql security definer set search_path = public as $$
declare v_found boolean;
begin
  update public.newsletter_subscribers set unsubscribed_at = coalesce(unsubscribed_at, now())
  where unsubscribe_token = p_token returning true into v_found;
  return coalesce(v_found, false);
end $$;

revoke all on function public.newsletter_subscribe(text, text, text, text) from public;
revoke all on function public.newsletter_unsubscribe(uuid) from public;
grant execute on function public.newsletter_subscribe(text, text, text, text) to anon, authenticated;
grant execute on function public.newsletter_unsubscribe(uuid) to anon, authenticated;

-- 2. Free downloads ----------------------------------------------------------
create table if not exists public.download_requests (
  id bigint generated always as identity primary key,
  email text not null check (length(email) <= 254),
  resource text not null check (length(resource) <= 80),
  lang text not null default 'en',
  joined_newsletter boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists download_requests_resource_idx on public.download_requests (resource, created_at desc);

alter table public.download_requests enable row level security;
drop policy if exists "downloads staff read" on public.download_requests;
create policy "downloads staff read" on public.download_requests for select
  to authenticated using (public.is_staff());
revoke all on public.download_requests from anon;
grant select on public.download_requests to authenticated;

create or replace function public.request_download(p_email text, p_resource text, p_lang text, p_newsletter boolean, p_consent text)
returns void
language plpgsql security definer set search_path = public as $$
declare v_email text := lower(trim(coalesce(p_email, '')));
begin
  if v_email !~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' or length(v_email) > 254 then
    raise exception 'invalid email' using errcode = '22023';
  end if;
  if coalesce(p_resource, '') !~ '^[a-z0-9-]{1,80}$' then
    raise exception 'invalid resource' using errcode = '22023';
  end if;
  -- At most 20 requests an hour for one email, to keep the table clean.
  if (select count(*) from public.download_requests where email = v_email and created_at > now() - interval '1 hour') >= 20 then
    return;
  end if;
  insert into public.download_requests (email, resource, lang, joined_newsletter)
  values (v_email, p_resource, case when p_lang = 'ar' then 'ar' else 'en' end, coalesce(p_newsletter, false));
  if coalesce(p_newsletter, false) then
    perform public.newsletter_subscribe(v_email, p_lang, 'download:' || p_resource, p_consent);
  end if;
end $$;

revoke all on function public.request_download(text, text, text, boolean, text) from public;
grant execute on function public.request_download(text, text, text, boolean, text) to anon, authenticated;

-- 3. "Work with me" contact form ----------------------------------------------
create table if not exists public.contact_messages (
  id bigint generated always as identity primary key,
  name text not null check (length(name) between 1 and 120),
  email text not null check (length(email) <= 254),
  company text not null default '' check (length(company) <= 160),
  service text not null check (service in ('consulting', 'training', 'analytics', 'other')),
  message text not null check (length(message) between 10 and 4000),
  lang text not null default 'en',
  status text not null default 'new' check (status in ('new', 'read', 'replied', 'spam')),
  created_at timestamptz not null default now()
);

alter table public.contact_messages enable row level security;
drop policy if exists "contact staff read" on public.contact_messages;
create policy "contact staff read" on public.contact_messages for select
  to authenticated using (public.is_staff());
drop policy if exists "contact staff update" on public.contact_messages;
create policy "contact staff update" on public.contact_messages for update
  to authenticated using (public.is_staff()) with check (public.is_staff());
revoke all on public.contact_messages from anon;
grant select, update on public.contact_messages to authenticated;

create or replace function public.contact_submit(p_name text, p_email text, p_company text, p_service text, p_message text, p_lang text)
returns void
language plpgsql security definer set search_path = public as $$
declare v_email text := lower(trim(coalesce(p_email, '')));
begin
  if v_email !~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' or length(v_email) > 254 then
    raise exception 'invalid email' using errcode = '22023';
  end if;
  if length(trim(coalesce(p_name, ''))) = 0 or length(trim(coalesce(p_message, ''))) < 10 then
    raise exception 'missing fields' using errcode = '22023';
  end if;
  -- At most 5 messages an hour from one email.
  if (select count(*) from public.contact_messages where email = v_email and created_at > now() - interval '1 hour') >= 5 then
    raise exception 'too many messages' using errcode = '22023';
  end if;
  insert into public.contact_messages (name, email, company, service, message, lang)
  values (left(trim(p_name), 120), v_email, left(trim(coalesce(p_company, '')), 160),
          case when p_service in ('consulting', 'training', 'analytics') then p_service else 'other' end,
          left(trim(p_message), 4000), case when p_lang = 'ar' then 'ar' else 'en' end);
end $$;

revoke all on function public.contact_submit(text, text, text, text, text, text) from public;
grant execute on function public.contact_submit(text, text, text, text, text, text) to anon, authenticated;
