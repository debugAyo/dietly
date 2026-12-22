-- Dietly v5 Migration: Daily Health Tracker logs
-- Run this in Supabase Dashboard → SQL Editor

create table if not exists public.health_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  log_date date not null default current_date,
  weight_kg numeric,
  water_cups integer,
  blood_sugar numeric,
  notes text,
  created_at timestamptz not null default now()
);

create index if not exists health_logs_user_date_idx
  on public.health_logs (user_id, log_date desc);

alter table public.health_logs enable row level security;

drop policy if exists "Users manage own health logs" on public.health_logs;
create policy "Users manage own health logs"
  on public.health_logs for all
  using (auth.uid() = user_id or public.current_user_role() = 'admin')
  with check (auth.uid() = user_id);
