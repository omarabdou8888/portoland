-- Portoland: optional Supabase setup for accounts, progress sync, and spaced review.
-- Run this in the Supabase SQL editor after creating your project.

create table if not exists public.lesson_progress (
  user_id uuid primary key references auth.users (id) on delete cascade,
  completed_lesson_ids text[] not null default '{}',
  last_opened_lesson_id text,
  updated_at timestamptz not null default now()
);

create table if not exists public.vocab_reviews (
  user_id uuid not null references auth.users (id) on delete cascade,
  card_id text not null,
  lesson_id text not null,
  pt text not null,
  ease double precision not null default 2.5,
  interval_days integer not null default 0,
  repetitions integer not null default 0,
  lapses integer not null default 0,
  due_at timestamptz not null default now(),
  reviewed_at timestamptz,
  updated_at timestamptz not null default now(),
  suspended boolean not null default false,
  primary key (user_id, card_id)
);

alter table public.lesson_progress enable row level security;
alter table public.vocab_reviews enable row level security;

drop policy if exists "Users manage their own progress" on public.lesson_progress;
create policy "Users manage their own progress"
  on public.lesson_progress
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users manage their own reviews" on public.vocab_reviews;
create policy "Users manage their own reviews"
  on public.vocab_reviews
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
