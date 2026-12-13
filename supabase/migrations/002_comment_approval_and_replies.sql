-- amralaa.site comments, update 2: approval before publishing, and replies.
-- Run once in Supabase > SQL Editor > New query > Run. Safe to run again.
-- Comments that are already public stay public.

-- 1. New comments wait for approval ("pending"). Hidden and published stay as they are.
alter table public.comments drop constraint if exists comments_status_check;
alter table public.comments add constraint comments_status_check
  check (status in ('pending', 'published', 'hidden'));
alter table public.comments alter column status set default 'pending';

-- 2. Replies: a reply points to the comment it answers (one level deep).
alter table public.comments add column if not exists parent_id bigint
  references public.comments (id) on delete cascade;
create index if not exists comments_parent_idx on public.comments (parent_id);

-- 3. Mark comments written by the site admin, so replies from you show your badge.
alter table public.comments add column if not exists by_admin boolean not null default false;

-- 4. Every new comment: spam guard, approval status, admin badge, reply checks.
create or replace function public.comments_rate_limit()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  new.by_admin := public.is_admin();
  new.created_at := now();
  if new.parent_id is not null and not exists (
    select 1 from public.comments c
    where c.id = new.parent_id and c.page = new.page and c.parent_id is null and c.status = 'published'
  ) then
    raise exception 'You can only reply to a published comment on the same page.';
  end if;
  if new.by_admin then
    new.status := 'published';
    return new;
  end if;
  if (select count(*) from public.comments
      where user_id = new.user_id and created_at > now() - interval '10 minutes') >= 5 then
    raise exception 'Too many comments, please wait a few minutes.';
  end if;
  new.status := 'pending';
  return new;
end;
$$;

drop trigger if exists comments_rate_limit on public.comments;
create trigger comments_rate_limit
  before insert on public.comments
  for each row execute function public.comments_rate_limit();

-- 5. Visitors may now send parent_id with a comment. by_admin is set only by the database.
grant insert (page, body, parent_id) on public.comments to authenticated;
