-- ====================================================================
-- Enable RLS on every table (Vol 03 §27, Vol 08 §5)
-- Default posture: deny everything; explicit allow-list below.
-- All writes (public + admin) go through server-side Route Handlers
-- using the service-role client, which bypasses RLS entirely.
-- ====================================================================
alter table roles enable row level security;
alter table permissions enable row level security;
alter table role_permissions enable row level security;
alter table users enable row level security;
alter table categories enable row level security;
alter table subcategories enable row level security;
alter table products enable row level security;
alter table product_images enable row level security;
alter table product_attributes enable row level security;
alter table gallery_categories enable row level security;
alter table gallery enable row level security;
alter table enquiries enable row level security;
alter table website_settings enable row level security;
alter table hero_sliders enable row level security;
alter table testimonials enable row level security;
alter table faqs enable row level security;
alter table seo_pages enable row level security;
alter table branches enable row level security;
alter table activity_logs enable row level security;
alter table notifications enable row level security;

-- --------------------------------------------------------------------
-- Public read access (Vol 03 §27 "Public Users Can Read")
-- --------------------------------------------------------------------
create policy "public read categories" on categories
  for select to anon, authenticated using (status = true and deleted_at is null);

create policy "public read subcategories" on subcategories
  for select to anon, authenticated using (status = true and deleted_at is null);

create policy "public read products" on products
  for select to anon, authenticated using (status = true and deleted_at is null);

create policy "public read product_images" on product_images
  for select to anon, authenticated using (status = true);

create policy "public read product_attributes" on product_attributes
  for select to anon, authenticated using (true);

create policy "public read gallery_categories" on gallery_categories
  for select to anon, authenticated using (status = true);

create policy "public read gallery" on gallery
  for select to anon, authenticated using (status = true and deleted_at is null);

create policy "public read hero_sliders" on hero_sliders
  for select to anon, authenticated using (
    status = true
    and (starts_at is null or starts_at <= now())
    and (ends_at is null or ends_at >= now())
  );

create policy "public read faqs" on faqs
  for select to anon, authenticated using (status = true);

create policy "public read approved testimonials" on testimonials
  for select to anon, authenticated using (status = 'Approved');

create policy "public read branches" on branches
  for select to anon, authenticated using (status = true);

create policy "public read seo_pages" on seo_pages
  for select to anon, authenticated using (true);

-- website_settings has no confidential columns (company info shown in every
-- page footer), so a plain public SELECT policy is simplest; writes remain
-- exclusively through the service-role Route Handler.
create policy "public read website_settings" on website_settings
  for select to anon, authenticated using (true);

-- Admins can read their own profile row (needed by middleware/session checks)
create policy "self read users" on users
  for select to authenticated using ((select auth.uid()) = id);

-- Note: enquiries, roles, permissions, role_permissions, activity_logs,
-- notifications have NO anon/authenticated policies at all — fully locked
-- at the RLS layer, accessible only via the service-role client.
