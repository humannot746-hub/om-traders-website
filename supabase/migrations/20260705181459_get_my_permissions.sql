-- Lets any authenticated admin fetch their own permission list (for nav
-- filtering) without needing the roles.manage permission themselves.
create or replace function get_my_permissions()
returns table(permission_name text)
language sql
security definer
stable
set search_path = public, pg_temp
as $$
  select p.name
  from users u
  join role_permissions rp on rp.role_id = u.role_id
  join permissions p on p.id = rp.permission_id
  where u.id = auth.uid() and u.status = true;
$$;
