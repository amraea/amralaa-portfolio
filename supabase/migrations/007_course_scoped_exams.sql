-- 007: course-scoped exams.
-- The site now has three courses in the bank: SAP FI, SAP CO and SAP Joule.
-- A whole-course exam (no topic) used to draw from every active question.
-- Topics and exams now carry a course code, and a whole-course exam draws only from its own course.
-- Existing rows get 'fi', so the current SAP FI final exam keeps its questions.

alter table public.topics add column if not exists course text not null default 'fi';
alter table public.exams add column if not exists course text not null default 'fi';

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
      where active and (
        topic_id = v_exam.topic_id
        or (v_exam.topic_id is null and topic_id in (select id from public.topics where course = v_exam.course))
      )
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

revoke all on function public.start_exam(bigint) from public, anon;
grant execute on function public.start_exam(bigint) to authenticated;
