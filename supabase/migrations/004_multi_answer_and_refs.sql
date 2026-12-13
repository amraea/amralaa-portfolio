-- 004: questions with more than one right answer, a stable ref for seeding,
--      and whole-course exams (an exam with no topic draws from every topic).
-- Safe to run more than once.

-- 1. Multi-answer questions. correct stays the first right choice so older code keeps
--    working; correct_set holds every right choice for kind 'multi'.
alter table public.questions drop constraint if exists questions_kind_check;
alter table public.questions add constraint questions_kind_check check (kind in ('mcq', 'tf', 'multi'));
alter table public.questions add column if not exists correct_set int[];
alter table public.questions drop constraint if exists questions_correct_set_ok;
alter table public.questions add constraint questions_correct_set_ok check (
  case when kind = 'multi' then
    correct_set is not null
    and cardinality(correct_set) between 2 and jsonb_array_length(choices)
    and correct = correct_set[1]
    and 0 <= all(correct_set)
    and jsonb_array_length(choices) > all(correct_set)
  else correct_set is null end
);

-- 2. A stable reference (for example NTI-Q002) so a bank can be loaded again without duplicates.
alter table public.questions add column if not exists ref text;
alter table public.topics add column if not exists ref text;
alter table public.exams add column if not exists ref text;
create unique index if not exists questions_ref_key on public.questions (ref);
create unique index if not exists topics_ref_key on public.topics (ref);
create unique index if not exists exams_ref_key on public.exams (ref);

-- 3. Whole-course exams: topic_id may be empty.
alter table public.exams alter column topic_id drop not null;

-- 4. Start: also returns how many choices to tick for multi-answer questions.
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
    update public.attempts set submitted_at = deadline, score = 0, total = cardinality(question_ids), percent = 0, passed = false
    where exam_id = p_exam and user_id = v_uid and submitted_at is null and deadline <= now();

    select count(*) into v_used from public.attempts where exam_id = p_exam and user_id = v_uid;
    if v_exam.max_attempts is not null and v_used >= v_exam.max_attempts and not public.is_staff() then
      raise exception 'You have used all attempts for this exam.';
    end if;

    select array_agg(id) into v_ids from (
      select id from public.questions
      where active and (v_exam.topic_id is null or topic_id = v_exam.topic_id)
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
      select jsonb_agg(jsonb_build_object('id', q.id, 'kind', q.kind, 'body_en', q.body_en, 'body_ar', q.body_ar,
                                          'choices', q.choices, 'pick', coalesce(cardinality(q.correct_set), 1)) order by t.ord)
      from unnest(v_attempt.question_ids) with ordinality as t(qid, ord)
      join public.questions q on q.id = t.qid
    )
  );
end;
$$;

-- 5. Submit: a multi-answer question counts only when the ticked set equals the right set.
--    Answers: {"<id>": <index>} or {"<id>": [<index>, ...]}.
create or replace function public.submit_exam(p_attempt bigint, p_answers jsonb)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_attempt public.attempts;
  v_exam public.exams;
  v_answers jsonb;
  v_given jsonb;
  v_set int[];
  v_ok boolean;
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

  v_answers := case
    when now() <= v_attempt.deadline + interval '2 minutes' and jsonb_typeof(p_answers) = 'object' then p_answers
    else v_attempt.answers end;

  v_total := cardinality(v_attempt.question_ids);
  for r in
    select q.id, q.kind, q.correct, q.correct_set, t.ord from unnest(v_attempt.question_ids) with ordinality as t(qid, ord)
    join public.questions q on q.id = t.qid order by t.ord
  loop
    v_given := v_answers -> r.id::text;
    v_ok := false;
    if r.kind = 'multi' then
      if jsonb_typeof(v_given) = 'array' then
        select array_agg(distinct (e #>> '{}')::int order by (e #>> '{}')::int) into v_set
        from jsonb_array_elements(v_given) e where (e #>> '{}') ~ '^\d{1,2}$';
        v_ok := v_set is not null
          and v_set = (select array_agg(distinct x order by x) from unnest(r.correct_set) x);
      end if;
    elsif (v_given #>> '{}') ~ '^\d{1,2}$' and jsonb_typeof(v_given) <> 'array' then
      v_ok := (v_given #>> '{}')::int = r.correct;
    end if;
    if v_ok then v_score := v_score + 1; end if;
    v_review := v_review || jsonb_build_object('id', r.id, 'right', v_ok);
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

revoke all on function public.start_exam(bigint), public.submit_exam(bigint, jsonb) from public, anon;
grant execute on function public.start_exam(bigint), public.submit_exam(bigint, jsonb) to authenticated;
