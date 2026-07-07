-- ====================================================================
-- Rate limiting (Vol 08 §14): login 5/min, enquiry form 10/hour/IP,
-- image upload 20/hour. A single hits table + atomic check-and-record
-- function backs all three, keyed by an arbitrary identifier (IP for
-- unauthenticated actions, auth.uid() for authenticated uploads).
-- ====================================================================
create table rate_limit_hits (
  id bigint generated always as identity primary key,
  identifier text not null,
  action text not null,
  created_at timestamptz not null default now()
);

create index idx_rate_limit_hits_lookup on rate_limit_hits (identifier, action, created_at);

alter table rate_limit_hits enable row level security;
-- No policies: only the security definer function below (and the
-- service role, if ever used) can touch this table.

create or replace function check_and_record_rate_limit(
  p_identifier text,
  p_action text,
  p_max_count integer,
  p_window_seconds integer
)
returns boolean
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  current_count integer;
begin
  select count(*) into current_count
  from rate_limit_hits
  where identifier = p_identifier
    and action = p_action
    and created_at > now() - make_interval(secs => p_window_seconds);

  if current_count >= p_max_count then
    return false;
  end if;

  insert into rate_limit_hits (identifier, action) values (p_identifier, p_action);

  -- Opportunistic cleanup so the table doesn't grow unbounded.
  delete from rate_limit_hits
  where action = p_action
    and created_at < now() - make_interval(secs => p_window_seconds * 4);

  return true;
end;
$$;

-- Callable by anon (login/enquiry checks happen before a session exists)
-- and authenticated (image upload checks); it only ever acts on this one
-- bookkeeping table regardless of who calls it.
grant execute on function check_and_record_rate_limit(text, text, integer, integer) to anon, authenticated;

-- --------------------------------------------------------------------
-- Fold the upload rate limit (20/hour per admin) into the existing
-- storage insert policies so every upload path is covered automatically.
-- --------------------------------------------------------------------
drop policy "admin upload product images" on storage.objects;
create policy "admin upload product images" on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'products'
    and has_permission('products.update')
    and check_and_record_rate_limit((select auth.uid())::text, 'image_upload', 20, 3600)
  );

drop policy "admin upload gallery images" on storage.objects;
create policy "admin upload gallery images" on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'gallery'
    and has_permission('gallery.create')
    and check_and_record_rate_limit((select auth.uid())::text, 'image_upload', 20, 3600)
  );

drop policy "admin upload hero images" on storage.objects;
create policy "admin upload hero images" on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'hero'
    and has_permission('hero.manage')
    and check_and_record_rate_limit((select auth.uid())::text, 'image_upload', 20, 3600)
  );

drop policy "admin upload logos" on storage.objects;
create policy "admin upload logos" on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'logos'
    and has_permission('settings.manage')
    and check_and_record_rate_limit((select auth.uid())::text, 'image_upload', 20, 3600)
  );
