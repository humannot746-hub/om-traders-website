-- ====================================================================
-- 1. SEO pages: allow admins with settings.manage to write
--    (public SELECT policy already exists from migration 003)
-- ====================================================================
create policy "admin write seo_pages" on seo_pages
  for insert to authenticated
  with check (has_permission('settings.manage'));

create policy "admin update seo_pages" on seo_pages
  for update to authenticated
  using (has_permission('settings.manage'))
  with check (has_permission('settings.manage'));

create policy "admin delete seo_pages" on seo_pages
  for delete to authenticated
  using (has_permission('settings.manage'));

-- --------------------------------------------------------------------
-- 2. Storage: allow admins to upload/update/delete objects in the
--    products, gallery and hero buckets (buckets themselves were
--    already created as public-read in migration 005).
-- --------------------------------------------------------------------
create policy "admin upload product images" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'products' and has_permission('products.update'));

create policy "admin update product images" on storage.objects
  for update to authenticated
  using (bucket_id = 'products' and has_permission('products.update'))
  with check (bucket_id = 'products' and has_permission('products.update'));

create policy "admin delete product images" on storage.objects
  for delete to authenticated
  using (bucket_id = 'products' and has_permission('products.update'));

create policy "admin upload gallery images" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'gallery' and has_permission('gallery.create'));

create policy "admin update gallery images" on storage.objects
  for update to authenticated
  using (bucket_id = 'gallery' and has_permission('gallery.update'))
  with check (bucket_id = 'gallery' and has_permission('gallery.update'));

create policy "admin delete gallery images" on storage.objects
  for delete to authenticated
  using (bucket_id = 'gallery' and has_permission('gallery.delete'));

create policy "admin upload hero images" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'hero' and has_permission('hero.manage'));

create policy "admin update hero images" on storage.objects
  for update to authenticated
  using (bucket_id = 'hero' and has_permission('hero.manage'))
  with check (bucket_id = 'hero' and has_permission('hero.manage'));

create policy "admin delete hero images" on storage.objects
  for delete to authenticated
  using (bucket_id = 'hero' and has_permission('hero.manage'));

create policy "admin upload logos" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'logos' and has_permission('settings.manage'));

create policy "admin update logos" on storage.objects
  for update to authenticated
  using (bucket_id = 'logos' and has_permission('settings.manage'))
  with check (bucket_id = 'logos' and has_permission('settings.manage'));

create policy "admin delete logos" on storage.objects
  for delete to authenticated
  using (bucket_id = 'logos' and has_permission('settings.manage'));

-- --------------------------------------------------------------------
-- 3. Enquiries: the public Contact / Request Quote / Product enquiry
--    forms need to insert leads without an account. No SELECT policy
--    is granted, so anon still cannot read back submitted enquiries.
-- --------------------------------------------------------------------
create policy "public insert enquiries" on enquiries
  for insert to anon, authenticated
  with check (true);
