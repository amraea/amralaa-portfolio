-- amralaa.site: FICO interview questions and each student's progress.
-- Safe to run more than once.
--
-- interview_questions: the bank shown on /interview/. Interview answers are meant
-- to be read, so anyone can read published rows. Staff add and edit them.
-- interview_progress: "I know this" / "Review later" marks, one row per user and question.

create table if not exists public.interview_questions (
  id bigint generated always as identity primary key,
  ref text not null unique,
  level smallint not null check (level between 1 and 6),
  topic text not null,
  kind text not null default 'technical' check (kind in ('technical', 'scenario', 'behavioral')),
  question_en text not null default '',
  question_ar text not null default '',
  answer_en text not null default '',
  answer_ar text not null default '',
  wants_en text not null default '',
  wants_ar text not null default '',
  mistake_en text not null default '',
  mistake_ar text not null default '',
  lesson text,
  sort integer not null default 0,
  published boolean not null default true,
  updated_at timestamptz not null default now()
);
create index if not exists interview_questions_level_idx on public.interview_questions (level, sort);

alter table public.interview_questions enable row level security;

drop policy if exists "interview read published" on public.interview_questions;
create policy "interview read published" on public.interview_questions for select
  to anon, authenticated using (published or public.is_staff());

drop policy if exists "interview staff write" on public.interview_questions;
create policy "interview staff write" on public.interview_questions for all
  to authenticated using (public.is_staff()) with check (public.is_staff());

grant select on public.interview_questions to anon, authenticated;
grant insert, update, delete on public.interview_questions to authenticated;

create table if not exists public.interview_progress (
  user_id uuid not null references auth.users (id) on delete cascade,
  ref text not null,
  status text not null check (status in ('known', 'review')),
  updated_at timestamptz not null default now(),
  primary key (user_id, ref)
);

alter table public.interview_progress enable row level security;

drop policy if exists "interview progress own" on public.interview_progress;
create policy "interview progress own" on public.interview_progress for all
  to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists "interview progress staff read" on public.interview_progress;
create policy "interview progress staff read" on public.interview_progress for select
  to authenticated using (public.is_staff());

grant select, insert, update, delete on public.interview_progress to authenticated;
