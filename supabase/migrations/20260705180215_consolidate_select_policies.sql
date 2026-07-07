-- ====================================================================
-- Consolidate overlapping public + admin SELECT policies into single
-- policies per table (fixes "multiple_permissive_policies" perf lint).
-- Write policies (insert/update/delete) stay admin-only and separate.
-- ====================================================================

-- categories
drop policy "admin manage categories" on categories;
drop policy "public read categories" on categories;
create policy "select categories" on categories
  for select to anon, authenticated
  using ((status = true and deleted_at is null) or has_permission('categories.manage'));
create policy "insert categories" on categories
  for insert to authenticated with check (has_permission('categories.manage'));
create policy "update categories" on categories
  for update to authenticated using (has_permission('categories.manage')) with check (has_permission('categories.manage'));
create policy "delete categories" on categories
  for delete to authenticated using (has_permission('categories.manage'));

-- subcategories
drop policy "admin manage subcategories" on subcategories;
drop policy "public read subcategories" on subcategories;
create policy "select subcategories" on subcategories
  for select to anon, authenticated
  using ((status = true and deleted_at is null) or has_permission('categories.manage'));
create policy "insert subcategories" on subcategories
  for insert to authenticated with check (has_permission('categories.manage'));
create policy "update subcategories" on subcategories
  for update to authenticated using (has_permission('categories.manage')) with check (has_permission('categories.manage'));
create policy "delete subcategories" on subcategories
  for delete to authenticated using (has_permission('categories.manage'));

-- gallery_categories
drop policy "admin select gallery_categories" on gallery_categories;
drop policy "public read gallery_categories" on gallery_categories;
create policy "select gallery_categories" on gallery_categories
  for select to anon, authenticated
  using (status = true or has_permission('gallery.read'));

-- gallery
drop policy "admin select gallery" on gallery;
drop policy "public read gallery" on gallery;
create policy "select gallery" on gallery
  for select to anon, authenticated
  using ((status = true and deleted_at is null) or has_permission('gallery.read'));

-- hero_sliders
drop policy "admin manage hero_sliders" on hero_sliders;
drop policy "public read hero_sliders" on hero_sliders;
create policy "select hero_sliders" on hero_sliders
  for select to anon, authenticated
  using (
    (status = true and (starts_at is null or starts_at <= now()) and (ends_at is null or ends_at >= now()))
    or has_permission('hero.manage')
  );
create policy "insert hero_sliders" on hero_sliders
  for insert to authenticated with check (has_permission('hero.manage'));
create policy "update hero_sliders" on hero_sliders
  for update to authenticated using (has_permission('hero.manage')) with check (has_permission('hero.manage'));
create policy "delete hero_sliders" on hero_sliders
  for delete to authenticated using (has_permission('hero.manage'));

-- product_attributes (public policy was already unconditional `true`)
drop policy "admin manage product_attributes" on product_attributes;
drop policy "public read product_attributes" on product_attributes;
create policy "select product_attributes" on product_attributes
  for select to anon, authenticated using (true);
create policy "insert product_attributes" on product_attributes
  for insert to authenticated with check (has_permission('products.update'));
create policy "update product_attributes" on product_attributes
  for update to authenticated using (has_permission('products.update')) with check (has_permission('products.update'));
create policy "delete product_attributes" on product_attributes
  for delete to authenticated using (has_permission('products.update'));

-- product_images
drop policy "admin manage product_images" on product_images;
drop policy "public read product_images" on product_images;
create policy "select product_images" on product_images
  for select to anon, authenticated using (status = true or has_permission('products.update'));
create policy "insert product_images" on product_images
  for insert to authenticated with check (has_permission('products.update'));
create policy "update product_images" on product_images
  for update to authenticated using (has_permission('products.update')) with check (has_permission('products.update'));
create policy "delete product_images" on product_images
  for delete to authenticated using (has_permission('products.update'));

-- products
drop policy "admin select products" on products;
drop policy "public read products" on products;
create policy "select products" on products
  for select to anon, authenticated
  using ((status = true and deleted_at is null) or has_permission('products.read'));

-- testimonials
drop policy "admin manage testimonials" on testimonials;
drop policy "public read approved testimonials" on testimonials;
create policy "select testimonials" on testimonials
  for select to anon, authenticated using (status = 'Approved' or has_permission('testimonials.manage'));
create policy "insert testimonials" on testimonials
  for insert to authenticated with check (has_permission('testimonials.manage'));
create policy "update testimonials" on testimonials
  for update to authenticated using (has_permission('testimonials.manage')) with check (has_permission('testimonials.manage'));
create policy "delete testimonials" on testimonials
  for delete to authenticated using (has_permission('testimonials.manage'));

-- faqs
drop policy "admin manage faqs" on faqs;
drop policy "public read faqs" on faqs;
create policy "select faqs" on faqs
  for select to anon, authenticated using (status = true or has_permission('faqs.manage'));
create policy "insert faqs" on faqs
  for insert to authenticated with check (has_permission('faqs.manage'));
create policy "update faqs" on faqs
  for update to authenticated using (has_permission('faqs.manage')) with check (has_permission('faqs.manage'));
create policy "delete faqs" on faqs
  for delete to authenticated using (has_permission('faqs.manage'));

-- role_permissions (the FOR ALL policy already covers select)
drop policy "admin select role_permissions" on role_permissions;

-- users
drop policy "admin select users" on users;
drop policy "self read users" on users;
create policy "select users" on users
  for select to authenticated
  using (has_permission('users.manage') or (select auth.uid()) = id);
