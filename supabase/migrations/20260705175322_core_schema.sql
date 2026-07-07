-- ====================================================================
-- Om Traders — Core Schema (Vol 03)
-- ====================================================================
create extension if not exists "pgcrypto";

-- --------------------------------------------------------------------
-- Reference tables: roles / permissions / role_permissions
-- --------------------------------------------------------------------
create table roles (
  id uuid primary key default gen_random_uuid(),
  name varchar(50) not null unique,
  description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table permissions (
  id uuid primary key default gen_random_uuid(),
  name varchar(100) not null unique,
  description text,
  created_at timestamptz not null default now()
);

create table role_permissions (
  id uuid primary key default gen_random_uuid(),
  role_id uuid not null references roles(id) on delete cascade,
  permission_id uuid not null references permissions(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (role_id, permission_id)
);

-- --------------------------------------------------------------------
-- users: profile row for every admin, mirrors auth.users
-- --------------------------------------------------------------------
create table users (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name varchar(150) not null,
  email varchar(150) not null unique,
  role_id uuid references roles(id) on delete restrict,
  status boolean not null default true,
  last_login_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  created_by uuid references users(id),
  updated_by uuid references users(id)
);

-- --------------------------------------------------------------------
-- categories / subcategories
-- --------------------------------------------------------------------
create table categories (
  id uuid primary key default gen_random_uuid(),
  name varchar(100) not null unique,
  slug varchar(150) not null unique,
  description text,
  image_url text,
  display_order integer not null default 0,
  status boolean not null default true,
  meta_title varchar(60),
  meta_description varchar(160),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  created_by uuid references users(id),
  updated_by uuid references users(id),
  deleted_at timestamptz,
  deleted_by uuid references users(id)
);

create table subcategories (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references categories(id) on delete cascade,
  name varchar(100) not null,
  slug varchar(150) not null unique,
  description text,
  image_url text,
  display_order integer not null default 0,
  status boolean not null default true,
  meta_title varchar(60),
  meta_description varchar(160),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  created_by uuid references users(id),
  updated_by uuid references users(id),
  deleted_at timestamptz,
  deleted_by uuid references users(id)
);

-- --------------------------------------------------------------------
-- products / product_images / product_attributes
-- --------------------------------------------------------------------
create table products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references categories(id) on delete restrict,
  subcategory_id uuid references subcategories(id) on delete set null,
  product_name varchar(150) not null,
  slug varchar(180) not null unique,
  short_description varchar(300),
  description text,
  material varchar(100),
  finish varchar(100),
  color varchar(100),
  size varchar(100),
  thickness varchar(50),
  brand_name varchar(100) not null default 'Om Traders',
  application varchar(150),
  surface varchar(100),
  shape varchar(100),
  availability boolean not null default true,
  featured boolean not null default false,
  new_arrival boolean not null default false,
  popular boolean not null default false,
  status boolean not null default true,
  meta_title varchar(60),
  meta_description varchar(160),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  created_by uuid references users(id),
  updated_by uuid references users(id),
  deleted_at timestamptz,
  deleted_by uuid references users(id)
);

create table product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references products(id) on delete cascade,
  image_url text not null,
  alt_text varchar(200),
  display_order integer not null default 0,
  is_primary boolean not null default false,
  status boolean not null default true,
  created_at timestamptz not null default now()
);

create table product_attributes (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references products(id) on delete cascade,
  attribute_name varchar(100) not null,
  attribute_value varchar(200) not null,
  created_at timestamptz not null default now()
);

-- --------------------------------------------------------------------
-- gallery / gallery_categories
-- --------------------------------------------------------------------
create table gallery_categories (
  id uuid primary key default gen_random_uuid(),
  name varchar(100) not null unique,
  slug varchar(150) not null unique,
  display_order integer not null default 0,
  status boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table gallery (
  id uuid primary key default gen_random_uuid(),
  gallery_category_id uuid references gallery_categories(id) on delete set null,
  title varchar(150) not null,
  location varchar(150),
  description text,
  image_url text not null,
  featured boolean not null default false,
  display_order integer not null default 0,
  status boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  created_by uuid references users(id),
  updated_by uuid references users(id),
  deleted_at timestamptz,
  deleted_by uuid references users(id)
);

-- --------------------------------------------------------------------
-- enquiries
-- --------------------------------------------------------------------
create table enquiries (
  id uuid primary key default gen_random_uuid(),
  customer_name varchar(150) not null,
  mobile varchar(10) not null,
  email varchar(150),
  city varchar(100),
  project_type varchar(100),
  message text,
  product_id uuid references products(id) on delete set null,
  status varchar(20) not null default 'New'
    check (status in ('New','Contacted','Quotation Sent','Converted','Closed')),
  assigned_to uuid references users(id) on delete set null,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  updated_by uuid references users(id)
);

-- --------------------------------------------------------------------
-- website_settings (single row)
-- --------------------------------------------------------------------
create table website_settings (
  id uuid primary key default gen_random_uuid(),
  company_name varchar(150) not null default 'Om Traders',
  logo_url text,
  favicon_url text,
  address text,
  phone varchar(15),
  email varchar(150),
  whatsapp_number varchar(15),
  google_map_url text,
  instagram_url text,
  facebook_url text,
  youtube_url text,
  business_hours jsonb,
  meta_title varchar(60),
  meta_description varchar(160),
  footer_content text,
  copyright_text varchar(200),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  updated_by uuid references users(id)
);

-- --------------------------------------------------------------------
-- hero_sliders / testimonials / faqs / seo_pages / branches
-- --------------------------------------------------------------------
create table hero_sliders (
  id uuid primary key default gen_random_uuid(),
  title varchar(150) not null,
  subtitle varchar(300),
  button_text varchar(50),
  button_url varchar(255),
  image_url text not null,
  mobile_image_url text,
  display_order integer not null default 0,
  status boolean not null default true,
  starts_at timestamptz,
  ends_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  created_by uuid references users(id),
  updated_by uuid references users(id)
);

create table testimonials (
  id uuid primary key default gen_random_uuid(),
  customer_name varchar(150) not null,
  city varchar(100),
  review text not null,
  rating smallint not null check (rating between 1 and 5),
  photo_url text,
  status varchar(20) not null default 'Pending'
    check (status in ('Pending','Approved','Rejected')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table faqs (
  id uuid primary key default gen_random_uuid(),
  question varchar(300) not null,
  answer text not null,
  category varchar(100),
  display_order integer not null default 0,
  status boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table seo_pages (
  id uuid primary key default gen_random_uuid(),
  page_path varchar(255) not null unique,
  meta_title varchar(60),
  meta_description varchar(160),
  canonical_url varchar(255),
  og_image_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  updated_by uuid references users(id)
);

create table branches (
  id uuid primary key default gen_random_uuid(),
  branch_name varchar(150) not null,
  address text,
  phone varchar(15),
  google_map_url text,
  opening_time time,
  closing_time time,
  status boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- --------------------------------------------------------------------
-- activity_logs / notifications
-- --------------------------------------------------------------------
create table activity_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete set null,
  action varchar(100) not null,
  entity_type varchar(50),
  entity_id uuid,
  description text,
  ip_address varchar(45),
  created_at timestamptz not null default now()
);

create table notifications (
  id uuid primary key default gen_random_uuid(),
  type varchar(50) not null,
  title varchar(200) not null,
  message text,
  is_read boolean not null default false,
  target_user_id uuid references users(id) on delete cascade,
  created_at timestamptz not null default now()
);
