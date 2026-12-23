-- Dietly v6 Migration: Dedicated admin_set_user_role RPC
-- Run this in Supabase Dashboard → SQL Editor

create or replace function public.admin_set_user_role(
  target_user_id uuid,
  new_role text
)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if public.current_user_role() <> 'admin' then
    raise exception 'Access denied: admin role required';
  end if;

  if new_role not in ('user', 'nutritionist', 'admin') then
    raise exception 'Invalid role: must be user, nutritionist, or admin';
  end if;

  if target_user_id = auth.uid() and new_role <> 'admin' then
    raise exception 'You cannot remove your own admin role';
  end if;

  update public.profiles
    set role = new_role,
        updated_at = now()
    where id = target_user_id;
end;
$$;

grant execute on function public.admin_set_user_role(uuid, text) to authenticated;
