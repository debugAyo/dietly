-- Dietly v4 Migration: Household size & Admin user management RPCs
-- Run this in Supabase Dashboard → SQL Editor

alter table public.profiles
  add column if not exists household_size integer not null default 2;

-- Admin-only: List all accounts with total chat count & saved recipe count
create or replace function public.admin_get_users_with_stats()
returns table (
  id uuid,
  username text,
  full_name text,
  surname text,
  email text,
  role text,
  health_goal text,
  location text,
  household_size integer,
  onboarding_completed boolean,
  created_at timestamptz,
  chat_count bigint,
  recipe_count bigint
)
language plpgsql
security definer
set search_path = public
as $$
begin
  if public.current_user_role() <> 'admin' then
    raise exception 'Access denied: admin role required';
  end if;

  return query
  select
    p.id,
    p.username,
    p.full_name,
    p.surname,
    p.email,
    p.role,
    p.health_goal,
    p.location,
    p.household_size,
    p.onboarding_completed,
    p.created_at,
    (select count(*) from public.chat_messages cm where cm.user_id = p.id) as chat_count,
    (select count(*) from public.saved_recipes sr where sr.user_id = p.id) as recipe_count
  from public.profiles p
  order by p.created_at desc;
end;
$$;

grant execute on function public.admin_get_users_with_stats() to authenticated;

-- Admin-only: Reset a user's chats, pantry, and onboarding flag
create or replace function public.admin_reset_user(target_user_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if public.current_user_role() <> 'admin' then
    raise exception 'Access denied: admin role required';
  end if;

  delete from public.chat_messages where user_id = target_user_id;
  delete from public.saved_recipes where user_id = target_user_id;
  update public.profiles
    set
      health_goal = 'diabetes',
      inventory = '[]'::jsonb,
      household_size = 2,
      dietary_preference = 'None',
      onboarding_completed = false,
      updated_at = now()
    where id = target_user_id;
end;
$$;

grant execute on function public.admin_reset_user(uuid) to authenticated;

-- Admin-only: Delete a user account (cascades to profiles, chats, and recipes)
create or replace function public.admin_delete_user(target_user_id uuid)
returns void
language plpgsql
security definer
set search_path = public, auth
as $$
begin
  if public.current_user_role() <> 'admin' then
    raise exception 'Access denied: admin role required';
  end if;
  if target_user_id = auth.uid() then
    raise exception 'You cannot delete your own admin account';
  end if;

  delete from auth.users where id = target_user_id;
end;
$$;

grant execute on function public.admin_delete_user(uuid) to authenticated;
