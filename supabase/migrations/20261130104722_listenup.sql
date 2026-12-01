begin;

create schema listenup_private;
revoke all on schema listenup_private from public, anon, authenticated;

create table listenup_private.lessons (
  id text primary key
);

create table listenup_private.questions (
  lesson_id text not null references listenup_private.lessons (id),
  id text not null,
  option_count integer not null check (option_count > 0),
  correct_option integer not null check (correct_option >= 0 and correct_option < option_count),
  primary key (lesson_id, id)
);

insert into listenup_private.lessons (id) values
  ('us-airport'),
  ('us-bus'),
  ('us-coffee'),
  ('us-neighbor'),
  ('us-library'),
  ('us-work'),
  ('coffee-shop'),
  ('airport'),
  ('weekend'),
  ('meeting'),
  ('bookshop'),
  ('remote-work');

insert into listenup_private.questions (lesson_id, id, option_count, correct_option) values
  ('us-airport', 'us-airport-1', 3, 0),
  ('us-airport', 'us-airport-2', 3, 1),
  ('us-airport', 'us-airport-3', 3, 0),
  ('us-bus', 'us-bus-1', 3, 1),
  ('us-bus', 'us-bus-2', 3, 1),
  ('us-bus', 'us-bus-3', 3, 2),
  ('us-coffee', 'us-coffee-1', 3, 1),
  ('us-coffee', 'us-coffee-2', 3, 2),
  ('us-coffee', 'us-coffee-3', 3, 1),
  ('us-neighbor', 'us-neighbor-1', 3, 1),
  ('us-neighbor', 'us-neighbor-2', 3, 0),
  ('us-neighbor', 'us-neighbor-3', 3, 2),
  ('us-library', 'us-library-1', 3, 0),
  ('us-library', 'us-library-2', 3, 1),
  ('us-library', 'us-library-3', 3, 0),
  ('us-work', 'us-work-1', 3, 0),
  ('us-work', 'us-work-2', 3, 2),
  ('us-work', 'us-work-3', 3, 1),
  ('coffee-shop', 'c1', 4, 1),
  ('coffee-shop', 'c2', 4, 1),
  ('coffee-shop', 'c3', 4, 2),
  ('coffee-shop', 'c4', 4, 2),
  ('coffee-shop', 'c5', 4, 3),
  ('airport', 'a1', 4, 1),
  ('airport', 'a2', 4, 0),
  ('airport', 'a3', 4, 1),
  ('weekend', 'w1', 4, 0),
  ('weekend', 'w2', 4, 2),
  ('weekend', 'w3', 4, 1),
  ('meeting', 'm1', 4, 2),
  ('meeting', 'm2', 4, 1),
  ('meeting', 'm3', 4, 1),
  ('bookshop', 'b1', 4, 2),
  ('bookshop', 'b2', 4, 0),
  ('bookshop', 'b3', 4, 2),
  ('remote-work', 'r1', 4, 1),
  ('remote-work', 'r2', 4, 2),
  ('remote-work', 'r3', 4, 1);

create table public.profiles (
  user_id uuid primary key references auth.users (id) on delete cascade default auth.uid(),
  name text not null check (char_length(btrim(name)) between 1 and 60),
  goal integer not null default 15 check (goal in (5, 10, 15, 20, 30))
);

create table public.bookmarks (
  user_id uuid not null references auth.users (id) on delete cascade default auth.uid(),
  lesson_id text not null references listenup_private.lessons (id),
  primary key (user_id, lesson_id)
);

create table public.attempts (
  user_id uuid not null references auth.users (id) on delete cascade,
  id text not null check (char_length(id) between 1 and 128),
  lesson_id text not null references listenup_private.lessons (id),
  answers jsonb not null check (jsonb_typeof(answers) = 'object'),
  score integer not null,
  total integer not null check (total > 0 and score between 0 and total),
  completed_at timestamptz not null,
  seconds integer not null check (seconds between 1 and 2147483647),
  primary key (user_id, id)
);

create index attempts_history on public.attempts (user_id, completed_at, id);
create index attempts_lesson on public.attempts (lesson_id);
create index bookmarks_lesson on public.bookmarks (lesson_id);

alter table listenup_private.lessons enable row level security;
alter table listenup_private.questions enable row level security;
revoke all on listenup_private.lessons, listenup_private.questions from public, anon, authenticated;
alter table public.profiles enable row level security;
alter table public.bookmarks enable row level security;
alter table public.attempts enable row level security;

revoke all on public.profiles, public.bookmarks, public.attempts from public, anon, authenticated;
grant select, insert, update on public.profiles to authenticated;
grant select, insert, delete on public.bookmarks to authenticated;
grant select on public.attempts to authenticated;

create policy own_profile on public.profiles for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy own_bookmark on public.bookmarks for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy own_attempt on public.attempts for select to authenticated
  using ((select auth.uid()) = user_id);

create function listenup_private.grade_and_save_attempt(
  learner uuid,
  attempt_id text,
  lesson text,
  selected_answers jsonb,
  finished_at timestamptz,
  elapsed_seconds integer
) returns public.attempts
language plpgsql
security definer
set search_path = ''
as $$
declare
  owner_id uuid := auth.uid();
  total_questions integer;
  answer_count integer;
  correct_count integer;
  saved_attempt public.attempts;
begin
  if owner_id is null or learner is distinct from owner_id then
    raise exception 'Authentication required' using errcode = '42501';
  end if;

  -- An already accepted attempt stays immutable when the client retries.
  select * into saved_attempt from public.attempts where user_id = owner_id and id = attempt_id;
  if found then
    return saved_attempt;
  end if;

  if selected_answers is null or jsonb_typeof(selected_answers) <> 'object'
    or finished_at is null then
    raise exception 'Answers must be an object' using errcode = '22023';
  end if;

  select count(*)::integer,
    count(*) filter (
      where case
        when jsonb_typeof(selected_answers -> q.id) = 'number'
          and selected_answers ->> q.id ~ '^[0-9]{1,9}$'
        then (selected_answers ->> q.id)::integer between 0 and q.option_count - 1
        else false
      end
    )::integer,
    count(*) filter (where selected_answers -> q.id = to_jsonb(q.correct_option))::integer
  into total_questions, answer_count, correct_count
  from listenup_private.questions q
  where q.lesson_id = lesson;

  if total_questions = 0 or answer_count <> total_questions
    or (select count(*) from jsonb_object_keys(selected_answers)) <> total_questions then
    raise exception 'Invalid or incomplete answers' using errcode = '22023';
  end if;

  insert into public.attempts (user_id, id, lesson_id, answers, score, total, completed_at, seconds)
  values (owner_id, attempt_id, lesson, selected_answers, correct_count, total_questions,
    least(finished_at, now()), elapsed_seconds)
  on conflict (user_id, id) do nothing;
  select * into strict saved_attempt from public.attempts where user_id = owner_id and id = attempt_id;
  return saved_attempt;
end;
$$;

revoke all on function listenup_private.grade_and_save_attempt(uuid, text, text, jsonb, timestamptz, integer) from public, anon, authenticated;
grant usage on schema listenup_private to authenticated;
grant execute on function listenup_private.grade_and_save_attempt(uuid, text, text, jsonb, timestamptz, integer) to authenticated;

create function public.submit_listenup_attempt(
  learner uuid,
  attempt_id text,
  lesson text,
  selected_answers jsonb,
  finished_at timestamptz,
  elapsed_seconds integer
) returns public.attempts
language sql
security invoker
set search_path = ''
as $$
  select listenup_private.grade_and_save_attempt(
    learner, attempt_id, lesson, selected_answers, finished_at, elapsed_seconds
  );
$$;

revoke all on function public.submit_listenup_attempt(uuid, text, text, jsonb, timestamptz, integer) from public, anon, authenticated;
grant execute on function public.submit_listenup_attempt(uuid, text, text, jsonb, timestamptz, integer) to authenticated;

commit;
