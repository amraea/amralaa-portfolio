-- 005: simulator features. Practice mode (check one answer at a time with explanations),
--      difficulty, a note per choice, bookmarks, an answer log for the performance dashboard,
--      and a detailed review after an exam. Needs 003 and 004. Safe to run more than once.

alter table public.questions add column if not exists difficulty text not null default 'Intermediate';
alter table public.questions drop constraint if exists questions_difficulty_check;
alter table public.questions add constraint questions_difficulty_check check (difficulty in ('Foundation', 'Intermediate', 'Advanced'));
-- One note per choice explaining why it is right or wrong (Arabic first, the way the course is taught).
alter table public.questions add column if not exists choice_notes jsonb not null default '[]'::jsonb;
alter table public.questions drop constraint if exists questions_choice_notes_check;
alter table public.questions add constraint questions_choice_notes_check check (jsonb_typeof(choice_notes) = 'array');
-- Show right answers and explanations to the student after an exam.
alter table public.exams add column if not exists show_review boolean not null default true;

-- Every graded answer, from practice or from an exam. Feeds the dashboard and "retry my mistakes".
create table if not exists public.answer_log (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  question_id bigint not null references public.questions (id) on delete cascade,
  source text not null check (source in ('practice', 'exam')),
  is_right boolean not null,
  answered_at timestamptz not null default now()
);
create index if not exists answer_log_user_idx on public.answer_log (user_id, question_id, answered_at desc);
alter table public.answer_log enable row level security;
drop policy if exists "answer log own or staff" on public.answer_log;
create policy "answer log own or staff" on public.answer_log for select using (user_id = auth.uid() or public.is_staff());
drop policy if exists "answer log own delete" on public.answer_log;
create policy "answer log own delete" on public.answer_log for delete using (user_id = auth.uid() or public.is_admin());
revoke all on public.answer_log from anon, authenticated;
grant select, delete on public.answer_log to authenticated;

create table if not exists public.bookmarks (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  question_id bigint not null references public.questions (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, question_id)
);
alter table public.bookmarks enable row level security;
drop policy if exists "bookmarks own" on public.bookmarks;
create policy "bookmarks own" on public.bookmarks for all using (user_id = auth.uid()) with check (user_id = auth.uid());
revoke all on public.bookmarks from anon, authenticated;
grant select, insert, delete on public.bookmarks to authenticated;

-- A question as a student may see it: no answers, no notes.
create or replace function public.question_public(q public.questions)
returns jsonb language sql stable set search_path = public as $$
  select jsonb_build_object('id', q.id, 'topic_id', q.topic_id, 'kind', q.kind, 'difficulty', q.difficulty,
    'body_en', q.body_en, 'body_ar', q.body_ar, 'choices', q.choices, 'pick', coalesce(cardinality(q.correct_set), 1));
$$;

-- True when an answer (an index, or a list of indexes for multi) is right.
create or replace function public.answer_is_right(q public.questions, given jsonb)
returns boolean language plpgsql immutable set search_path = public as $$
declare v_set int[];
begin
  if given is null then return false; end if;
  if q.kind = 'multi' then
    if jsonb_typeof(given) <> 'array' then return false; end if;
    select array_agg(distinct (e #>> '{}')::int order by (e #>> '{}')::int) into v_set
    from jsonb_array_elements(given) e where (e #>> '{}') ~ '^\d{1,2}$';
    return v_set is not null and v_set = (select array_agg(distinct x order by x) from unnest(q.correct_set) x);
  end if;
  return jsonb_typeof(given) in ('number', 'string') and (given #>> '{}') ~ '^\d{1,2}$' and (given #>> '{}')::int = q.correct;
end;
$$;

-- What the student sees once a question is graded.
create or replace function public.question_answer(q public.questions)
returns jsonb language sql stable set search_path = public as $$
  select jsonb_build_object('correct', to_jsonb(case when q.kind = 'multi' then q.correct_set else array[q.correct] end),
    'explanation_en', q.explanation_en, 'explanation_ar', q.explanation_ar, 'notes', q.choice_notes);
$$;

-- Practice set. p_source: all, new (never answered), wrong (last answer was wrong), bookmarked.
create or replace function public.practice_set(p_topic bigint default null, p_difficulty text default null,
  p_kind text default null, p_source text default 'all', p_count int default 20, p_random boolean default true)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare v_uid uuid := auth.uid();
begin
  if v_uid is null then raise exception 'Please sign in first.'; end if;
  if public.is_blocked() then raise exception 'This account is blocked.'; end if;
  return coalesce((
    select jsonb_agg(public.question_public(s.q) order by s.ord)
    from (
      select q, case when p_random then random() else (t.sort * 1000000 + q.id)::float8 end as ord
      from public.questions q join public.topics t on t.id = q.topic_id
      left join lateral (
        select l.is_right from public.answer_log l where l.user_id = v_uid and l.question_id = q.id
        order by l.answered_at desc limit 1
      ) last on true
      where q.active
        and (p_topic is null or q.topic_id = p_topic)
        and (p_difficulty is null or q.difficulty = p_difficulty)
        and (p_kind is null or (p_kind = 'multi') = (q.kind = 'multi'))
        and case coalesce(p_source, 'all')
              when 'new' then last.is_right is null
              when 'wrong' then last.is_right = false
              when 'bookmarked' then exists (select 1 from public.bookmarks b where b.user_id = v_uid and b.question_id = q.id)
              else true end
      order by ord
      limit greatest(1, least(coalesce(p_count, 20), 500))
    ) s
  ), '[]'::jsonb);
end;
$$;

-- Practice: grade one answer, log it, and return the right answer with explanations.
create or replace function public.check_answer(p_question bigint, p_answer jsonb)
returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare v_q public.questions; v_ok boolean;
begin
  if auth.uid() is null then raise exception 'Please sign in first.'; end if;
  if public.is_blocked() then raise exception 'This account is blocked.'; end if;
  select * into v_q from public.questions where id = p_question and active;
  if not found then raise exception 'Question not found.'; end if;
  v_ok := public.answer_is_right(v_q, p_answer);
  insert into public.answer_log (user_id, question_id, source, is_right) values (auth.uid(), v_q.id, 'practice', v_ok);
  return public.question_answer(v_q) || jsonb_build_object('right', v_ok);
end;
$$;

-- Dashboard numbers for the signed-in student.
create or replace function public.my_stats()
returns jsonb language sql stable security definer set search_path = public as $$
  with last as (
    select distinct on (l.question_id) l.question_id, l.is_right
    from public.answer_log l where l.user_id = auth.uid() order by l.question_id, l.answered_at desc
  ), totals as (
    select l.question_id, count(*) as answers, count(*) filter (where l.is_right) as rights
    from public.answer_log l where l.user_id = auth.uid() group by l.question_id
  ), per as (
    select q.id, q.topic_id, q.difficulty, q.kind, last.is_right as last_right,
           coalesce(totals.answers, 0) as answers, coalesce(totals.rights, 0) as rights
    from public.questions q left join last on last.question_id = q.id left join totals on totals.question_id = q.id
    where q.active
  )
  select jsonb_build_object(
    'bank', (select count(*) from per),
    'attempted', (select count(*) from per where last_right is not null),
    'mastered', (select count(*) from per where last_right),
    'answers', (select coalesce(sum(answers), 0) from per),
    'rights', (select coalesce(sum(rights), 0) from per),
    'wrong_now', (select count(*) from per where last_right = false),
    'bookmarks', (select count(*) from public.bookmarks b join public.questions q on q.id = b.question_id and q.active where b.user_id = auth.uid()),
    'topics', coalesce((
      select jsonb_agg(jsonb_build_object('topic_id', t.id, 'title_en', t.title_en, 'title_ar', t.title_ar, 'bank', x.bank,
        'attempted', x.attempted, 'mastered', x.mastered, 'answers', x.answers, 'rights', x.rights) order by t.sort, t.id)
      from public.topics t join (
        select topic_id, count(*) as bank, count(*) filter (where last_right is not null) as attempted,
               count(*) filter (where last_right) as mastered, sum(answers) as answers, sum(rights) as rights
        from per group by topic_id) x on x.topic_id = t.id
    ), '[]'::jsonb),
    'levels', coalesce((
      select jsonb_agg(jsonb_build_object('difficulty', difficulty, 'bank', bank, 'answers', answers, 'rights', rights) order by ord)
      from (select difficulty, case difficulty when 'Foundation' then 1 when 'Intermediate' then 2 else 3 end as ord,
                   count(*) as bank, sum(answers) as answers, sum(rights) as rights from per group by difficulty) d
    ), '[]'::jsonb)
  )
  where auth.uid() is not null;
$$;

-- Exam start: same as 004, kept here so this file also works when 004 ran earlier.
-- Submit: same grading as 004 through answer_is_right, and every answer goes into the log.
create or replace function public.submit_exam(p_attempt bigint, p_answers jsonb)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_attempt public.attempts;
  v_exam public.exams;
  v_answers jsonb;
  v_ok boolean;
  v_score int := 0;
  v_total int;
  v_percent int;
  v_review jsonb := '[]'::jsonb;
  q public.questions;
begin
  select * into v_attempt from public.attempts where id = p_attempt and user_id = auth.uid() for update;
  if not found then raise exception 'Attempt not found.'; end if;
  if v_attempt.submitted_at is not null then raise exception 'This attempt was already submitted.'; end if;
  select * into v_exam from public.exams where id = v_attempt.exam_id;

  v_answers := case
    when now() <= v_attempt.deadline + interval '2 minutes' and jsonb_typeof(p_answers) = 'object' then p_answers
    else v_attempt.answers end;

  v_total := cardinality(v_attempt.question_ids);
  for q in
    select qq.* from unnest(v_attempt.question_ids) with ordinality as t(qid, ord)
    join public.questions qq on qq.id = t.qid order by t.ord
  loop
    v_ok := public.answer_is_right(q, v_answers -> q.id::text);
    if v_ok then v_score := v_score + 1; end if;
    v_review := v_review || jsonb_build_object('id', q.id, 'right', v_ok);
    if v_answers ? q.id::text then
      insert into public.answer_log (user_id, question_id, source, is_right) values (auth.uid(), q.id, 'exam', v_ok);
    end if;
  end loop;

  v_percent := case when v_total > 0 then round(100.0 * v_score / v_total) else 0 end;
  update public.attempts
  set answers = v_answers, submitted_at = now(), score = v_score, total = v_total,
      percent = v_percent, passed = v_percent >= v_exam.pass_percent
  where id = p_attempt;

  return jsonb_build_object('score', v_score, 'total', v_total, 'percent', v_percent,
                            'passed', v_percent >= v_exam.pass_percent, 'review', v_review,
                            'show_review', v_exam.show_review);
end;
$$;

-- Detailed review of a finished attempt: the student's answer, the right answer and explanations.
create or replace function public.attempt_review(p_attempt bigint)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare v_attempt public.attempts; v_exam public.exams;
begin
  select * into v_attempt from public.attempts where id = p_attempt and (user_id = auth.uid() or public.is_staff());
  if not found or v_attempt.submitted_at is null then raise exception 'Attempt not found.'; end if;
  select * into v_exam from public.exams where id = v_attempt.exam_id;
  if not v_exam.show_review and not public.is_staff() then raise exception 'The review of this exam is not open.'; end if;
  return jsonb_build_object('score', v_attempt.score, 'total', v_attempt.total, 'percent', v_attempt.percent,
    'passed', v_attempt.passed, 'questions', coalesce((
      select jsonb_agg(public.question_public(q) || public.question_answer(q)
        || jsonb_build_object('given', v_attempt.answers -> q.id::text, 'right', public.answer_is_right(q, v_attempt.answers -> q.id::text))
        order by t.ord)
      from unnest(v_attempt.question_ids) with ordinality as t(qid, ord) join public.questions q on q.id = t.qid
    ), '[]'::jsonb));
end;
$$;

revoke all on function public.question_public(public.questions), public.answer_is_right(public.questions, jsonb),
  public.question_answer(public.questions) from public, anon, authenticated;
revoke all on function public.practice_set(bigint, text, text, text, int, boolean), public.check_answer(bigint, jsonb),
  public.my_stats(), public.submit_exam(bigint, jsonb), public.attempt_review(bigint) from public, anon;
grant execute on function public.practice_set(bigint, text, text, text, int, boolean), public.check_answer(bigint, jsonb),
  public.my_stats(), public.submit_exam(bigint, jsonb), public.attempt_review(bigint) to authenticated;
