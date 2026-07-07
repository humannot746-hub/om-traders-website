# Volume 03 - Database Architecture

Version: 1.0

====================================================

1. DATABASE OVERVIEW

Database Engine

PostgreSQL

Platform

Supabase

Architecture

Relational Database

Primary Key

UUID

Timestamp

UTC

Naming Convention

snake_case

Every table must include:

id

created_at

updated_at

created_by

updated_by

status

Soft delete should be used wherever appropriate.

====================================================

2. DATABASE PRINCIPLES

The database must be:

Normalized

Scalable

Fast

Secure

Maintainable

Future Proof

Every relationship must use Foreign Keys.

Every frequently searched column must have indexes.

Never duplicate data.

====================================================

3. MAIN TABLES

The application will contain the following tables.

01 categories

02 subcategories

03 products

04 product_images

05 product_attributes

06 gallery

07 gallery_categories

08 enquiries

09 users

10 roles

11 permissions

12 role_permissions

13 website_settings

14 hero_sliders

15 testimonials

16 faqs

17 seo_pages

18 branches

19 activity_logs

20 notifications

====================================================

4. TABLE : categories

Purpose

Stores all main product categories.

Columns

id

uuid

Primary Key

name

varchar(100)

Unique

slug

varchar(150)

Unique

description

text

display_order

integer

status

boolean

created_at

timestamp

updated_at

timestamp

====================================================

Default Categories

Tiles

Granite

Marble

Artificial Stone

Natural Stone

Quartz

Nano Stone

Sanitary Ware

Bath Fittings

Construction Solutions

====================================================

5. TABLE : subcategories

Purpose

Stores subcategories.

Examples

Floor Tiles

Wall Tiles

Kitchen Tiles

Parking Tiles

Italian Marble

Black Granite

White Granite

Columns

id

category_id

name

slug

description

display_order

status

created_at

updated_at

====================================================

Relationship

One Category

↓

Many Subcategories

====================================================

6. TABLE : products

Purpose

Stores all products.

Columns

id

category_id

subcategory_id

product_name

slug

short_description

description

material

finish

color

size

thickness

brand_name

application

surface

shape

availability

featured

new_arrival

popular

status

meta_title

meta_description

created_at

updated_at

====================================================

Relationship

One Product

↓

Many Images

↓

Many Attributes

↓

Many Enquiries

====================================================

7. TABLE : product_images

Columns

id

product_id

image_url

alt_text

display_order

is_primary

status

created_at

====================================================

8. TABLE : product_attributes

Examples

Material

Finish

Color

Thickness

Size

Application

Water Resistance

Slip Resistance

Gloss Level

Columns

id

product_id

attribute_name

attribute_value

====================================================

9. TABLE : gallery

Purpose

Completed Projects

Showroom Photos

Customer Installations

Columns

id

title

category

location

description

image_url

featured

display_order

created_at

====================================================

10. TABLE : enquiries

Purpose

Customer Lead Generation

Columns

id

customer_name

mobile

email

city

project_type

message

product_id

status

created_at

====================================================

Enquiry Status

New

Contacted

Quotation Sent

Converted

Closed

====================================================

11. TABLE : website_settings

Purpose

Dynamic Website Settings

Columns

Company Name

Logo

Address

Phone

Email

WhatsApp Number

Google Map URL

Instagram URL

Facebook URL

YouTube URL

Business Hours

Meta Title

Meta Description

====================================================

12. TABLE : hero_sliders

Purpose

Homepage Banner

Columns

Title

Subtitle

Button Text

Button URL

Image URL

Display Order

Status

====================================================

13. TABLE : testimonials

Customer Name

City

Review

Rating

Photo

Status

====================================================

14. TABLE : FAQ

Question

Answer

Display Order

====================================================

15. TABLE : SEO

Page

Meta Title

Meta Description

Canonical URL

OpenGraph Image

====================================================

16. TABLE : BRANCHES

Branch Name

Address

Phone

Google Map

Opening Time

Closing Time

====================================================

17. TABLE : ACTIVITY LOGS

Purpose

Track Admin Activity

Examples

Product Added

Product Updated

Gallery Deleted

Admin Login

Settings Changed

====================================================

18. TABLE : NOTIFICATIONS

Admin Notifications

New Enquiry

New Product

System Alerts

====================================================

19. DATABASE RELATIONSHIPS

Category

↓

Subcategory

↓

Products

↓

Product Images

↓

Product Attributes

↓

Customer Enquiries

Gallery

↓

Gallery Categories

Users

↓

Roles

↓

Permissions

====================================================

20. INDEXES

Create indexes on

slug

product_name

category_id

subcategory_id

status

featured

created_at

====================================================

21. SOFT DELETE

Never permanently delete data.

Use

deleted_at

deleted_by

====================================================

22. BACKUP STRATEGY

Daily Automatic Backup

Weekly Full Backup

Monthly Archive

====================================================

23. FUTURE DATABASE SUPPORT

Inventory

Orders

Billing

Invoices

Purchase

Suppliers

Dealer Login

Architect Login

Mobile App

AI Recommendation Engine

====================================================
24. SUPABASE AUTHENTICATION ARCHITECTURE
====================================================

Authentication Provider

Supabase Auth

Supported Login Methods

- Email + Password
- Magic Link (Future)
- Google OAuth (Future)
- Phone OTP (Future)

Current Implementation

Admin Login Only

Public customers will NOT create accounts.

Customers can submit enquiries without logging in.

====================================================
25. USER ROLES
====================================================

ROLE

Owner

Permissions

- Full System Access

----------------------------------

ROLE

Administrator

Permissions

- Products
- Gallery
- Categories
- Hero Slider
- Website Settings
- Enquiries

----------------------------------

ROLE

Manager

Permissions

- Products
- Gallery
- Enquiries

----------------------------------

ROLE

Sales Executive

Permissions

- View Products
- View Enquiries
- Update Enquiry Status

----------------------------------

ROLE

Content Editor

Permissions

- Upload Images
- Update Product Description
- Manage Gallery

====================================================
26. PERMISSION MATRIX
====================================================

Products

Owner
Create
Read
Update
Delete

Administrator
CRUD

Manager
CRUD

Sales
Read Only

Content Editor
Update

------------------------------------

Gallery

Owner
CRUD

Administrator
CRUD

Manager
CRUD

Content Editor
CRUD

Sales
Read

------------------------------------

Website Settings

Only Owner

====================================================
27. ROW LEVEL SECURITY (RLS)
====================================================

Enable RLS on ALL tables.

Rules

Public Users

Can Read

- Products
- Categories
- Gallery
- Hero Slider
- FAQ

Cannot Read

- Admin Users
- Activity Logs
- Notifications

Cannot Write

Anything

------------------------------------

Authenticated Admin

Can access tables according to role permissions.

====================================================
28. STORAGE BUCKETS
====================================================

Bucket Name

products

Purpose

Product Images

Public

Yes

------------------------------------

gallery

Purpose

Gallery Images

Public

Yes

------------------------------------

hero

Purpose

Hero Slider Images

Public

Yes

------------------------------------

logos

Purpose

Company Logos

Public

Yes

------------------------------------

documents

Purpose

PDF Catalogs

Public

Optional

====================================================
29. IMAGE RULES
====================================================

Allowed Formats

JPG

JPEG

PNG

WEBP

Maximum Size

5 MB

Automatic Compression

Enabled

Automatic Resize

Enabled

Lazy Loading

Enabled

====================================================
30. DATABASE TRIGGERS
====================================================

Automatically update

updated_at

Whenever record changes.

Automatically generate

slug

When product name is created.

Automatically log

Admin Activities.

====================================================
31. AUDIT LOGGING
====================================================

Track

Login

Logout

Product Added

Product Updated

Gallery Uploaded

Settings Changed

Role Changed

Deleted Records

====================================================
32. SEARCH STRATEGY
====================================================

Products searchable by

Name

Category

Subcategory

Color

Material

Finish

Size

Application

Search must support partial matching.

====================================================
33. PAGINATION
====================================================

Products

12 per page

Gallery

24 per page

Admin Tables

20 rows per page

====================================================
34. API DESIGN PRINCIPLES
====================================================

RESTful API

JSON Responses

Consistent Error Format

Validation before database operation

Never expose internal database structure.

====================================================
35. VALIDATION RULES
====================================================

Product Name

Required

Maximum

150 Characters

------------------------------------

Slug

Unique

------------------------------------

Image

Required

Primary Image Required

------------------------------------

Phone Number

Indian Format

10 Digits

------------------------------------

Email

RFC Standard Validation

====================================================
36. SECURITY RULES
====================================================

Use HTTPS Everywhere.

Never expose service_role key.

Store secrets only in environment variables.

Validate every request.

Sanitize all inputs.

Protect against SQL Injection.

Protect against XSS.

Protect against CSRF where applicable.

====================================================
37. PERFORMANCE OPTIMIZATION
====================================================

Indexes

Frequently Used Columns

Caching

Static Pages

Image Optimization

Automatic

Lazy Loading

Enabled

Database Queries

Optimized

====================================================
38. FUTURE DATABASE MODULES
====================================================

Inventory Management

Supplier Management

Purchase Orders

Stock Tracking

Quotation Generator

Invoice Generator

GST Billing

WhatsApp Automation

ERP Integration

CRM Integration

AI Recommendation Engine

====================================================
39. DATABASE DEVELOPMENT RULES
====================================================

Never duplicate data.

Never hardcode IDs.

Always use UUID.

Always use Foreign Keys.

Always use Indexes.

Always use Transactions for multiple updates.

Always validate before insert.

Never bypass RLS.

Never expose sensitive data.

====================================================

END OF VOLUME 03