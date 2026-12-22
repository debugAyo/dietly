-- Dietly Supabase Schema & Role-Based Access Control (RBAC)
-- Run this in Supabase Dashboard → SQL Editor

-- 1. User profiles table linked to auth.users
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique,
  full_name text,
  surname text,
  email text unique,
  role text not null default 'user' check (role in ('user', 'nutritionist', 'admin')),
  health_goal text not null default 'diabetes',
  inventory jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Case-insensitive unique username lookup
create unique index if not exists profiles_username_lower_idx
  on public.profiles (lower(username))
  where username is not null;

-- 2. Saved AI recipes
create table if not exists public.saved_recipes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  health_goal text,
  recipe_json jsonb not null,
  created_at timestamptz not null default now()
);

-- 3. Persisted Dr. Nkechi chat messages
create table if not exists public.chat_messages (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  sender text not null check (sender in ('user', 'ai')),
  text text not null,
  created_at timestamptz not null default now()
);

-- 4. Helper function to check current user's role (security definer avoids RLS recursion)
create or replace function public.current_user_role()
returns text
language sql
stable
security definer
set search_path = public
as $$
  select role from public.profiles where id = auth.uid();
$$;

-- 5. Safe username → email lookup for login (returns null if not found)
create or replace function public.get_email_by_username(p_username text)
returns text
language sql
stable
security definer
set search_path = public
as $$
  select email
  from public.profiles
  where lower(username) = lower(trim(p_username))
  limit 1;
$$;

grant execute on function public.get_email_by_username(text) to anon, authenticated;

-- 6. Automatically create a profile row on every signup (always defaults role to 'user')
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_username text;
  v_full_name text;
begin
  v_username := nullif(trim(coalesce(new.raw_user_meta_data->>'username', '')), '');
  v_full_name := nullif(trim(coalesce(
    new.raw_user_meta_data->>'full_name',
    new.raw_user_meta_data->>'name',
    ''
  )), '');

  insert into public.profiles (id, username, full_name, surname, email, role)
  values (
    new.id,
    v_username,
    coalesce(v_full_name, v_username, split_part(new.email, '@', 1)),
    nullif(trim(coalesce(new.raw_user_meta_data->>'surname', '')), ''),
    new.email,
    'user'
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 7. Enable Row Level Security (RLS)
alter table public.profiles enable row level security;
alter table public.saved_recipes enable row level security;
alter table public.chat_messages enable row level security;

-- Profiles policies
drop policy if exists "Users read own profile" on public.profiles;
create policy "Users read own profile"
  on public.profiles for select
  using (auth.uid() = id or public.current_user_role() in ('admin', 'nutritionist'));

drop policy if exists "Users update own profile (no role change)" on public.profiles;
create policy "Users update own profile (no role change)"
  on public.profiles for update
  using (auth.uid() = id)
  with check (
    auth.uid() = id
    and role = (select p.role from public.profiles p where p.id = auth.uid())
  );

drop policy if exists "Admins manage all profiles" on public.profiles;
create policy "Admins manage all profiles"
  on public.profiles for all
  using (public.current_user_role() = 'admin')
  with check (public.current_user_role() = 'admin');

-- Saved recipes policies
drop policy if exists "Users manage own recipes" on public.saved_recipes;
create policy "Users manage own recipes"
  on public.saved_recipes for all
  using (auth.uid() = user_id or public.current_user_role() = 'admin')
  with check (auth.uid() = user_id);

-- Chat messages policies
drop policy if exists "Users manage own chat messages" on public.chat_messages;
create policy "Users manage own chat messages"
  on public.chat_messages for all
  using (auth.uid() = user_id or public.current_user_role() = 'admin')
  with check (auth.uid() = user_id);
