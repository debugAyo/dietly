-- Dietly v3 Migration: Detailed user profile & health metrics
-- Run this in Supabase Dashboard → SQL Editor

alter table public.profiles
  add column if not exists bio text,
  add column if not exists phone text,
  add column if not exists location text,
  add column if not exists age integer,
  add column if not exists height_cm numeric,
  add column if not exists weight_kg numeric,
  add column if not exists activity_level text default 'moderate',
  add column if not exists allergies text[] not null default '{}';
