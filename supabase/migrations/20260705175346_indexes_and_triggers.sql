-- ====================================================================
-- Indexes (Vol 03 §20)
-- ====================================================================
create index idx_categories_slug on categories(slug);
create index idx_categories_status on categories(status);

create index idx_subcategories_slug on subcategories(slug);
create index idx_subcategories_category_id on subcategories(category_id);
create index idx_subcategories_status on subcategories(status);

create index idx_products_slug on products(slug);
create index idx_products_name on products(product_name);
create index idx_products_category_id on products(category_id);
create index idx_products_subcategory_id on products(subcategory_id);
create index idx_products_status on products(status);
create index idx_products_featured on products(featured);
create index idx_products_created_at on products(created_at);

create index idx_product_images_product_id on product_images(product_id);
create index idx_product_attributes_product_id on product_attributes(product_id);

create index idx_gallery_category_id on gallery(gallery_category_id);
create index idx_gallery_status on gallery(status);
create index idx_gallery_featured on gallery(featured);

create index idx_enquiries_status on enquiries(status);
create index idx_enquiries_created_at on enquiries(created_at);
create index idx_enquiries_product_id on enquiries(product_id);

create index idx_users_role_id on users(role_id);
create index idx_activity_logs_user_id on activity_logs(user_id);
create index idx_activity_logs_created_at on activity_logs(created_at);
create index idx_notifications_target_user_id on notifications(target_user_id);

-- ====================================================================
-- updated_at trigger (Vol 03 §30)
-- ====================================================================
create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

do $$
declare
  t text;
begin
  for t in
    select unnest(array[
      'roles','users','categories','subcategories','products','gallery',
      'gallery_categories','enquiries','website_settings','hero_sliders',
      'testimonials','faqs','seo_pages','branches'
    ])
  loop
    execute format(
      'create trigger trg_%I_updated_at before update on %I
       for each row execute function set_updated_at();', t, t
    );
  end loop;
end $$;

-- ====================================================================
-- slug auto-generation (Vol 03 §30)
-- ====================================================================
create or replace function slugify(input text)
returns text as $$
  select trim(both '-' from regexp_replace(lower(trim(input)), '[^a-z0-9]+', '-', 'g'));
$$ language sql immutable;

create or replace function set_category_slug()
returns trigger as $$
begin
  if new.slug is null or length(trim(new.slug)) = 0 then
    new.slug := slugify(new.name);
  end if;
  return new;
end;
$$ language plpgsql;

create trigger trg_categories_slug before insert on categories
  for each row execute function set_category_slug();

create trigger trg_subcategories_slug before insert on subcategories
  for each row execute function set_category_slug();

create trigger trg_gallery_categories_slug before insert on gallery_categories
  for each row execute function set_category_slug();

create or replace function set_product_slug()
returns trigger as $$
begin
  if new.slug is null or length(trim(new.slug)) = 0 then
    new.slug := slugify(new.product_name);
  end if;
  return new;
end;
$$ language plpgsql;

create trigger trg_products_slug before insert on products
  for each row execute function set_product_slug();

-- ====================================================================
-- activity logging (Vol 03 §30-31)
-- ====================================================================
create or replace function log_activity()
returns trigger as $$
declare
  actor uuid;
  entity_label text;
begin
  begin
    actor := auth.uid();
  exception when others then
    actor := null;
  end;

  entity_label := coalesce(
    (case when TG_OP = 'DELETE' then old.id else new.id end)::text,
    ''
  );

  insert into activity_logs (user_id, action, entity_type, entity_id, description)
  values (
    actor,
    lower(TG_OP),
    TG_TABLE_NAME,
    case when TG_OP = 'DELETE' then old.id else new.id end,
    TG_TABLE_NAME || ' ' || lower(TG_OP) || ' (' || entity_label || ')'
  );

  return coalesce(new, old);
end;
$$ language plpgsql security definer;

do $$
declare
  t text;
begin
  for t in
    select unnest(array[
      'categories','subcategories','products','gallery','hero_sliders',
      'testimonials','faqs','website_settings','users','roles','enquiries'
    ])
  loop
    execute format(
      'create trigger trg_%I_activity after insert or update or delete on %I
       for each row execute function log_activity();', t, t
    );
  end loop;
end $$;
