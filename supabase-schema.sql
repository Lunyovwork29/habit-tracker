-- Run this once in your Supabase project's SQL editor (Project → SQL Editor → New query).
-- This is a personal single-user tracker: RLS is enabled but left wide open to the
-- anon key, because the anon key for YOUR project is only ever given to YOUR app.
-- Do not reuse this schema for anything multi-user or public-facing as-is.

create table if not exists habit_marks (
  habit_id text not null,
  day date not null,
  created_at timestamptz not null default now(),
  primary key (habit_id, day)
);

alter table habit_marks enable row level security;

create policy "anon can read habit_marks"
  on habit_marks for select
  to anon
  using (true);

create policy "anon can insert habit_marks"
  on habit_marks for insert
  to anon
  with check (true);

create policy "anon can delete habit_marks"
  on habit_marks for delete
  to anon
  using (true);

-- Realtime: enable it for this table from Database → Replication in the
-- Supabase dashboard (toggle "habit_marks" on), so other devices see
-- changes live instead of only on next page load.
