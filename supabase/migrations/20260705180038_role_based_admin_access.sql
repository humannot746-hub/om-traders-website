-- ====================================================================
-- Role-based RLS for authenticated admins, so the admin panel can run
-- on the regular (anon-key) client + user session instead of requiring
-- the service-role key for day-to-day CRUD (Vol 03 §25-26, Vol 08 §4).
-- ====================================================================
create or replace function has_permission(perm_name text)
returns boolean
language sql
security definer
stable
set search_path = public, pg_temp
as $$
  select exists (
    select 1
    from users u
    join role_permissions rp on rp.role_id = u.role_id
    join permissions p on p.id = rp.permission_id
    where u.id = auth.uid()
      and u.status = true
      and p.name = perm_name
  );
$$;

create or replace function is_admin()
returns boolean
language sql
security definer
stable
set search_path = public, pg_temp
as $$
  select exists (select 1 from users where id = auth.uid() and status = true);
$$;

-- --------------------------------------------------------------------
-- categories / subcategories
-- --------------------------------------------------------------------
create policy "admin manage categories" on categories
  for all to authenticated
  using (has_permission('categories.manage'))
  with check (has_permission('categories.manage'));

create policy "admin manage subcategories" on subcategories
  for all to authenticated
  using (has_permission('categories.manage'))
  with check (has_permission('categories.manage'));

-- --------------------------------------------------------------------
-- products / product_images / product_attributes
-- --------------------------------------------------------------------
create policy "admin select products" on products
  for select to authenticated using (has_permission('products.read'));
create policy "admin insert products" on products
  for insert to authenticated with check (has_permission('products.create'));
create policy "admin update products" on products
  for update to authenticated using (has_permission('products.update')) with check (has_permission('products.update'));
create policy "admin delete products" on products
  for delete to authenticated using (has_permission('products.delete'));

create policy "admin manage product_images" on product_images
  for all to authenticated
  using (has_permission('products.update'))
  with check (has_permission('products.update'));

create policy "admin manage product_attributes" on product_attributes
  for all to authenticated
  using (has_permission('products.update'))
  with check (has_permission('products.update'));

-- --------------------------------------------------------------------
-- gallery / gallery_categories
-- --------------------------------------------------------------------
create policy "admin select gallery_categories" on gallery_categories
  for select to authenticated using (has_permission('gallery.read'));
create policy "admin write gallery_categories" on gallery_categories
  for insert to authenticated with check (has_permission('gallery.create'));
create policy "admin update gallery_categories" on gallery_categories
  for update to authenticated using (has_permission('gallery.update')) with check (has_permission('gallery.update'));
create policy "admin delete gallery_categories" on gallery_categories
  for delete to authenticated using (has_permission('gallery.delete'));

create policy "admin select gallery" on gallery
  for select to authenticated using (has_permission('gallery.read'));
create policy "admin insert gallery" on gallery
  for insert to authenticated with check (has_permission('gallery.create'));
create policy "admin update gallery" on gallery
  for update to authenticated using (has_permission('gallery.update')) with check (has_permission('gallery.update'));
create policy "admin delete gallery" on gallery
  for delete to authenticated using (has_permission('gallery.delete'));

-- --------------------------------------------------------------------
-- hero_sliders / testimonials / faqs
-- --------------------------------------------------------------------
create policy "admin manage hero_sliders" on hero_sliders
  for all to authenticated
  using (has_permission('hero.manage'))
  with check (has_permission('hero.manage'));

create policy "admin manage testimonials" on testimonials
  for all to authenticated
  using (has_permission('testimonials.manage'))
  with check (has_permission('testimonials.manage'));

create policy "admin manage faqs" on faqs
  for all to authenticated
  using (has_permission('faqs.manage'))
  with check (has_permission('faqs.manage'));

-- --------------------------------------------------------------------
-- enquiries
-- --------------------------------------------------------------------
create policy "admin select enquiries" on enquiries
  for select to authenticated using (has_permission('enquiries.read'));
create policy "admin update enquiries" on enquiries
  for update to authenticated
  using (has_permission('enquiries.update_status') or has_permission('enquiries.manage'))
  with check (has_permission('enquiries.update_status') or has_permission('enquiries.manage'));
create policy "admin delete enquiries" on enquiries
  for delete to authenticated using (has_permission('enquiries.manage'));

-- --------------------------------------------------------------------
-- website_settings (Vol 03 §26 "Only Owner")
-- --------------------------------------------------------------------
create policy "admin update website_settings" on website_settings
  for update to authenticated using (has_permission('settings.manage')) with check (has_permission('settings.manage'));

-- --------------------------------------------------------------------
-- users / roles / permissions / role_permissions
-- --------------------------------------------------------------------
create policy "admin select users" on users
  for select to authenticated using (has_permission('users.manage'));
create policy "admin insert users" on users
  for insert to authenticated with check (has_permission('users.manage'));
create policy "admin update users" on users
  for update to authenticated using (has_permission('users.manage')) with check (has_permission('users.manage'));

create policy "admin select roles" on roles
  for select to authenticated using (has_permission('roles.manage'));
create policy "admin select permissions" on permissions
  for select to authenticated using (has_permission('roles.manage'));
create policy "admin select role_permissions" on role_permissions
  for select to authenticated using (has_permission('roles.manage'));
create policy "admin write role_permissions" on role_permissions
  for all to authenticated
  using (has_permission('roles.manage'))
  with check (has_permission('roles.manage'));

-- --------------------------------------------------------------------
-- activity_logs / notifications
-- --------------------------------------------------------------------
create policy "admin select activity_logs" on activity_logs
  for select to authenticated using (is_admin());

create policy "self select notifications" on notifications
  for select to authenticated using (target_user_id = (select auth.uid()) or target_user_id is null);
create policy "self update notifications" on notifications
  for update to authenticated
  using (target_user_id = (select auth.uid()))
  with check (target_user_id = (select auth.uid()));
