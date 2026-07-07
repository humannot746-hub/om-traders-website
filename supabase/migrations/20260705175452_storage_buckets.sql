-- ====================================================================
-- Storage buckets (Vol 03 §28-29): all public-read; writes are only
-- ever performed by Route Handlers using the service-role client,
-- which bypasses storage RLS, so no object-level write policies exist.
-- ====================================================================
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('products', 'products', true, 5242880, array['image/jpeg','image/png','image/webp']),
  ('gallery', 'gallery', true, 5242880, array['image/jpeg','image/png','image/webp']),
  ('hero', 'hero', true, 5242880, array['image/jpeg','image/png','image/webp']),
  ('logos', 'logos', true, 5242880, array['image/jpeg','image/png','image/webp']),
  ('documents', 'documents', true, 5242880, array['application/pdf'])
on conflict (id) do nothing;
