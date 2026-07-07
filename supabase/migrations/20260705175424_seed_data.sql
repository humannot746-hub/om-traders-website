-- ====================================================================
-- Seed: roles, permissions, role_permissions (Vol 03 §25-26)
-- ====================================================================
insert into roles (name, description) values
  ('Owner', 'Full system access'),
  ('Administrator', 'Website management: products, gallery, categories, hero slider, settings, enquiries'),
  ('Manager', 'Product, gallery and enquiry management'),
  ('Sales Executive', 'View products, view and update enquiries'),
  ('Content Editor', 'Upload images, update product descriptions, manage gallery');

insert into permissions (name, description) values
  ('products.create', 'Create products'),
  ('products.read', 'View products'),
  ('products.update', 'Update products'),
  ('products.delete', 'Delete products'),
  ('categories.manage', 'Manage categories and subcategories'),
  ('gallery.create', 'Upload gallery items'),
  ('gallery.read', 'View gallery items'),
  ('gallery.update', 'Update gallery items'),
  ('gallery.delete', 'Delete gallery items'),
  ('hero.manage', 'Manage hero slider'),
  ('testimonials.manage', 'Manage testimonials'),
  ('faqs.manage', 'Manage FAQs'),
  ('enquiries.read', 'View enquiries'),
  ('enquiries.update_status', 'Update enquiry status'),
  ('enquiries.manage', 'Full enquiry management including delete/export'),
  ('settings.manage', 'Manage website settings'),
  ('users.manage', 'Manage admin users'),
  ('roles.manage', 'Manage roles and permissions');

insert into role_permissions (role_id, permission_id)
select r.id, p.id from roles r cross join permissions p where r.name = 'Owner';

insert into role_permissions (role_id, permission_id)
select r.id, p.id from roles r, permissions p
where r.name = 'Administrator'
  and p.name in (
    'products.create','products.read','products.update','products.delete',
    'categories.manage','gallery.create','gallery.read','gallery.update','gallery.delete',
    'hero.manage','testimonials.manage','faqs.manage',
    'enquiries.read','enquiries.update_status','enquiries.manage','settings.manage'
  );

insert into role_permissions (role_id, permission_id)
select r.id, p.id from roles r, permissions p
where r.name = 'Manager'
  and p.name in (
    'products.create','products.read','products.update','products.delete',
    'gallery.create','gallery.read','gallery.update','gallery.delete',
    'enquiries.read','enquiries.update_status','enquiries.manage'
  );

insert into role_permissions (role_id, permission_id)
select r.id, p.id from roles r, permissions p
where r.name = 'Sales Executive'
  and p.name in ('products.read','enquiries.read','enquiries.update_status');

insert into role_permissions (role_id, permission_id)
select r.id, p.id from roles r, permissions p
where r.name = 'Content Editor'
  and p.name in ('products.update','gallery.create','gallery.read','gallery.update','gallery.delete');

-- ====================================================================
-- Seed: default categories (Vol 01 §4, Vol 03 §4)
-- ====================================================================
insert into categories (name, slug, display_order, status) values
  ('Tiles', 'tiles', 1, true),
  ('Granite', 'granite', 2, true),
  ('Marble', 'marble', 3, true),
  ('Artificial Stone', 'artificial-stone', 4, true),
  ('Natural Stone', 'natural-stone', 5, true),
  ('Quartz', 'quartz', 6, true),
  ('Nano Stone', 'nano-stone', 7, true),
  ('Sanitary Ware', 'sanitary-ware', 8, true),
  ('Bath Fittings', 'bath-fittings', 9, true),
  ('Construction Solutions', 'construction-solutions', 10, true);

-- ====================================================================
-- Seed: single website_settings row (Vol 03 §11)
-- ====================================================================
insert into website_settings (company_name, phone, whatsapp_number, email, address, meta_title, meta_description)
values (
  'Om Traders',
  '+91 98765 43210',
  '919876543210',
  'info@omtraders.in',
  'Anand, Gujarat',
  'Om Traders | Premium Tiles, Granite, Marble & Sanitary Ware',
  'Om Traders is a premium building materials showroom offering tiles, granite, marble, natural stone, sanitary ware and bath fittings.'
);
