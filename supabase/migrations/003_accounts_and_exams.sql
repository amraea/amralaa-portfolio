-- amralaa.site: accounts, roles, question bank, exams and results.
-- Run once in Supabase > SQL Editor > New query > Run, after schema.sql and 002.
-- Safe to run again: every statement checks before it creates.
--
-- Roles: admin (everything), instructor (question bank, exams, results, read the user list),
-- student (takes exams, sees own results). New sign-ups start as student.
-- People already in public.admins become admin.

-- 1. Accounts: private per-user record (email, role, blocked). Not public like profiles.
create table if not exists public.accounts (
  user_id uuid primary key references auth.users (id) on delete cascade,
  email text,
  role text not null default 'student' check (role in ('admin', 'instructor', 'student')),
  blocked boolean not null default false,
  created_at timestamptz not null default now()
);

insert into public.accounts (user_id, email, role, created_at)
select u.id, u.email,
       case when exists (select 1 from public.admins a where a.user_id = u.id) then 'admin' else 'student' end,
       u.created_at
from auth.users u
on conflict (user_id) do nothing;

update public.accounts set role = 'admin'
where user_id in (select user_id from public.admins) and role <> 'admin';

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, display_name, avatar_url)
  values (
    new.id,
    coalesce(nullif(new.raw_user_meta_data ->> 'full_name', ''), nullif(new.raw_user_meta_data ->> 'name', ''),
             split_part(new.email, '@', 1), 'Reader'),
    new.raw_user_meta_data ->> 'avatar_url'
  )
  on conflict (id) do nothing;
  insert into public.accounts (user_id, email) values (new.id, new.email)
  on conflict (user_id) do nothing;
  return new;
end;
$$;

create or replace function public.my_role()
returns text language sql stable security definer set search_path = public as $$
  select case
    when auth.uid() is null then null
    when exists (select 1 from public.admins where user_id = auth.uid()) then 'admin'
    else coalesce((select case when blocked then 'blocked' else role end
                   from public.accounts where user_id = auth.uid()), 'student')
  end;
$$;

-- Anyone added to public.admins (the old way) also shows as admin in accounts.
create or replace function public.admins_sync_role()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  update public.accounts set role = 'admin' where user_id = new.user_id;
  return new;
end;
$$;
drop trigger if exists admins_sync_role on public.admins;
create trigger admins_sync_role after insert on public.admins
  for each row execute function public.admins_sync_role();

-- Admin now also means role = admin, so admins can be managed from the site.
create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where user_id = auth.uid())
      or exists (select 1 from public.accounts where user_id = auth.uid() and role = 'admin' and not blocked);
$$;

create or replace function public.is_staff()
returns boolean language sql stable security definer set search_path = public as $$
  select public.is_admin()
      or exists (select 1 from public.accounts where user_id = auth.uid() and role = 'instructor' and not blocked);
$$;

create or replace function public.is_blocked()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.accounts where user_id = auth.uid() and blocked);
$$;

-- Blocked people can no longer comment.
create or replace function public.comments_block_guard()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if public.is_blocked() then
    raise exception 'This account is blocked.';
  end if;
  return new;
end;
$$;
drop trigger if exists comments_block_guard on public.comments;
create trigger comments_block_guard before insert on public.comments
  for each row execute function public.comments_block_guard();

-- An admin cannot remove the last admin or block themselves by mistake.
create or replace function public.accounts_guard()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if old.user_id = auth.uid() and (new.role <> 'admin' or new.blocked) then
    raise exception 'You cannot remove your own admin role or block yourself.';
  end if;
  new.user_id := old.user_id;
  new.email := old.email;
  new.created_at := old.created_at;
  return new;
end;
$$;
drop trigger if exists accounts_guard on public.accounts;
create trigger accounts_guard before update on public.accounts
  for each row execute function public.accounts_guard();

alter table public.accounts enable row level security;
drop policy if exists "accounts own or staff read" on public.accounts;
create policy "accounts own or staff read" on public.accounts for select
  to authenticated using (user_id = auth.uid() or public.is_staff());
drop policy if exists "accounts admin update" on public.accounts;
create policy "accounts admin update" on public.accounts for update
  to authenticated using (public.is_admin()) with check (public.is_admin());
revoke all on public.accounts from anon, authenticated;
grant select on public.accounts to authenticated;
grant update (role, blocked) on public.accounts to authenticated;

-- 2. Topics: what a question or an exam is about (for example "GL postings").
create table if not exists public.topics (
  id bigint generated always as identity primary key,
  title_en text not null check (char_length(btrim(title_en)) between 1 and 200),
  title_ar text not null default '' check (char_length(title_ar) <= 200),
  sort int not null default 0,
  created_at timestamptz not null default now()
);

-- 3. Question bank. Only staff can read it, so students never see the answers.
create table if not exists public.questions (
  id bigint generated always as identity primary key,
  topic_id bigint not null references public.topics (id) on delete cascade,
  kind text not null default 'mcq' check (kind in ('mcq', 'tf')),
  body_en text not null check (char_length(btrim(body_en)) between 1 and 4000),
  body_ar text not null default '' check (char_length(body_ar) <= 4000),
  choices jsonb not null check (jsonb_typeof(choices) = 'array' and jsonb_array_length(choices) between 2 and 6),
  correct int not null check (correct >= 0),
  explanation_en text not null default '',
  explanation_ar text not null default '',
  active boolean not null default true,
  created_by uuid default auth.uid() references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  constraint questions_correct_in_range check (correct < jsonb_array_length(choices))
);
create index if not exists questions_topic_idx on public.questions (topic_id) where active;

-- 4. Exams: a topic, how many random questions, time limit, pass mark.
create table if not exists public.exams (
  id bigint generated always as identity primary key,
  topic_id bigint not null references public.topics (id) on delete cascade,
  title_en text not null check (char_length(btrim(title_en)) between 1 and 200),
  title_ar text not null default '' check (char_length(title_ar) <= 200),
  question_count int not null default 10 check (question_count between 1 and 100),
  time_limit_min int not null default 20 check (time_limit_min between 1 and 300),
  pass_percent int not null default 60 check (pass_percent between 0 and 100),
  max_attempts int check (max_attempts is null or max_attempts between 1 and 50),
  published boolean not null default false,
  created_at timestamptz not null default now()
);

-- 5. Attempts: one row per exam a student starts. Written only by the functions below.
create table if not exists public.attempts (
  id bigint generated always as identity primary key,
  exam_id bigint not null references public.exams (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  question_ids bigint[] not null,
  answers jsonb not null default '{}'::jsonb,
  started_at timestamptz not null default now(),
  deadline timestamptz not null,
  submitted_at timestamptz,
  score int,
  total int,
  percent int,
  passed boolean
);
create index if not exists attempts_user_idx on public.attempts (user_id, started_at desc);
create index if not exists attempts_exam_idx on public.attempts (exam_id, started_at desc);

alter table public.topics enable row level security;
alter table public.questions enable row level security;
alter table public.exams enable row level security;
alter table public.attempts enable row level security;

drop policy if exists "topics readable" on public.topics;
create policy "topics readable" on public.topics for select using (true);
drop policy if exists "topics staff write" on public.topics;
create policy "topics staff write" on public.topics for all
  to authenticated using (public.is_staff()) with check (public.is_staff());

drop policy if exists "questions staff only" on public.questions;
create policy "questions staff only" on public.questions for all
  to authenticated using (public.is_staff()) with check (public.is_staff());

drop policy if exists "exams published or staff" on public.exams;
create policy "exams published or staff" on public.exams for select
  using (published or public.is_staff());
drop policy if exists "exams staff write" on public.exams;
create policy "exams staff write" on public.exams for all
  to authenticated using (public.is_staff()) with check (public.is_staff());

drop policy if exists "attempts own or staff read" on public.attempts;
create policy "attempts own or staff read" on public.attempts for select
  to authenticated using (user_id = auth.uid() or public.is_staff());
drop policy if exists "attempts staff delete" on public.attempts;
create policy "attempts staff delete" on public.attempts for delete
  to authenticated using (public.is_staff());

revoke all on public.topics, public.questions, public.exams, public.attempts from anon, authenticated;
grant select on public.topics, public.exams to anon, authenticated;
grant insert, update, delete on public.topics, public.exams to authenticated;
grant select, insert, update, delete on public.questions to authenticated;
grant select, delete on public.attempts to authenticated;

-- 6. Start an exam: picks random active questions and returns them WITHOUT the answers.
--    An unfinished attempt that is still in time is returned again instead of a new one.
create or replace function public.start_exam(p_exam bigint)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_uid uuid := auth.uid();
  v_exam public.exams;
  v_attempt public.attempts;
  v_ids bigint[];
  v_used int;
begin
  if v_uid is null then raise exception 'Please sign in first.'; end if;
  if public.is_blocked() then raise exception 'This account is blocked.'; end if;
  select * into v_exam from public.exams where id = p_exam and (published or public.is_staff());
  if not found then raise exception 'This exam is not available.'; end if;

  select * into v_attempt from public.attempts
  where exam_id = p_exam and user_id = v_uid and submitted_at is null and deadline > now()
  order by started_at desc limit 1;

  if not found then
    -- Close attempts that ran out of time without being submitted.
    update public.attempts set submitted_at = deadline, score = 0, total = cardinality(question_ids), percent = 0, passed = false
    where exam_id = p_exam and user_id = v_uid and submitted_at is null and deadline <= now();

    select count(*) into v_used from public.attempts where exam_id = p_exam and user_id = v_uid;
    if v_exam.max_attempts is not null and v_used >= v_exam.max_attempts and not public.is_staff() then
      raise exception 'You have used all attempts for this exam.';
    end if;

    select array_agg(id) into v_ids from (
      select id from public.questions where topic_id = v_exam.topic_id and active
      order by random() limit v_exam.question_count
    ) q;
    if v_ids is null then raise exception 'This exam has no questions yet.'; end if;

    insert into public.attempts (exam_id, user_id, question_ids, deadline)
    values (p_exam, v_uid, v_ids, now() + make_interval(mins => v_exam.time_limit_min))
    returning * into v_attempt;
  end if;

  return jsonb_build_object(
    'attempt_id', v_attempt.id,
    'deadline', v_attempt.deadline,
    'answers', v_attempt.answers,
    'questions', (
      select jsonb_agg(jsonb_build_object('id', q.id, 'kind', q.kind, 'body_en', q.body_en, 'body_ar', q.body_ar, 'choices', q.choices) order by t.ord)
      from unnest(v_attempt.question_ids) with ordinality as t(qid, ord)
      join public.questions q on q.id = t.qid
    )
  );
end;
$$;

-- Save answers while the exam is open, so a refresh does not lose them.
create or replace function public.save_answers(p_attempt bigint, p_answers jsonb)
returns void language plpgsql security definer set search_path = public as $$
begin
  if jsonb_typeof(p_answers) <> 'object' then raise exception 'Bad answers.'; end if;
  update public.attempts set answers = p_answers
  where id = p_attempt and user_id = auth.uid() and submitted_at is null and deadline > now();
end;
$$;

-- 7. Submit: grades on the server. Answers: {"<question id>": <choice index>}.
--    Returns the score and which questions were right, never the correct choices.
create or replace function public.submit_exam(p_attempt bigint, p_answers jsonb)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_attempt public.attempts;
  v_exam public.exams;
  v_answers jsonb;
  v_score int := 0;
  v_total int;
  v_percent int;
  v_review jsonb := '[]'::jsonb;
  r record;
begin
  select * into v_attempt from public.attempts where id = p_attempt and user_id = auth.uid() for update;
  if not found then raise exception 'Attempt not found.'; end if;
  if v_attempt.submitted_at is not null then raise exception 'This attempt was already submitted.'; end if;
  select * into v_exam from public.exams where id = v_attempt.exam_id;

  -- Two minutes of grace for slow connections; after that only saved answers count.
  v_answers := case
    when now() <= v_attempt.deadline + interval '2 minutes' and jsonb_typeof(p_answers) = 'object' then p_answers
    else v_attempt.answers end;

  v_total := cardinality(v_attempt.question_ids);
  for r in
    select q.id, q.correct, t.ord from unnest(v_attempt.question_ids) with ordinality as t(qid, ord)
    join public.questions q on q.id = t.qid order by t.ord
  loop
    if (v_answers ->> r.id::text) ~ '^\d+$' and (v_answers ->> r.id::text)::int = r.correct then
      v_score := v_score + 1;
      v_review := v_review || jsonb_build_object('id', r.id, 'right', true);
    else
      v_review := v_review || jsonb_build_object('id', r.id, 'right', false);
    end if;
  end loop;

  v_percent := case when v_total > 0 then round(100.0 * v_score / v_total) else 0 end;
  update public.attempts
  set answers = v_answers, submitted_at = now(), score = v_score, total = v_total,
      percent = v_percent, passed = v_percent >= v_exam.pass_percent
  where id = p_attempt;

  return jsonb_build_object('score', v_score, 'total', v_total, 'percent', v_percent,
                            'passed', v_percent >= v_exam.pass_percent, 'review', v_review);
end;
$$;

revoke all on function public.start_exam(bigint), public.save_answers(bigint, jsonb), public.submit_exam(bigint, jsonb) from public, anon;
grant execute on function public.start_exam(bigint), public.save_answers(bigint, jsonb), public.submit_exam(bigint, jsonb) to authenticated;
grant execute on function public.my_role(), public.is_staff(), public.is_blocked() to anon, authenticated;
