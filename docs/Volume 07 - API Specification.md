# Volume 07 - API Specification

# OM TRADERS AI DEVELOPMENT BIBLE

# Volume 07 – API Specification

Version: 1.0

====================================================================
1. API OVERVIEW
====================================================================

The Om Traders platform will use Supabase as the backend service.

The frontend communicates with Supabase using secure APIs.

Architecture

Client

↓

Next.js

↓

API Layer

↓

Supabase

↓

PostgreSQL

====================================================================
2. API DESIGN PRINCIPLES
====================================================================

RESTful Architecture

JSON Request

JSON Response

Version Ready

Secure

Scalable

Fast

Consistent

====================================================================
3. STANDARD RESPONSE FORMAT
====================================================================

Success Response

{
  success: true,
  message: "",
  data: {}
}

----------------------------------

Error Response

{
  success: false,
  message: "",
  errors: []
}

====================================================================
4. AUTHENTICATION
====================================================================

POST

/api/auth/login

Purpose

Admin Login

----------------------------------

POST

/api/auth/logout

Purpose

Logout

----------------------------------

GET

/api/auth/me

Purpose

Current User

====================================================================
5. CATEGORY API
====================================================================

GET

/api/categories

Get all categories

----------------------------------

GET

/api/categories/{slug}

Single Category

----------------------------------

POST

/api/categories

Create Category

----------------------------------

PUT

/api/categories/{id}

Update Category

----------------------------------

DELETE

/api/categories/{id}

Delete Category

====================================================================
6. SUBCATEGORY API
====================================================================

GET

/api/subcategories

GET

/api/subcategories/{slug}

POST

/api/subcategories

PUT

/api/subcategories/{id}

DELETE

/api/subcategories/{id}

====================================================================
7. PRODUCT API
====================================================================

GET

/api/products

List Products

----------------------------------

GET

/api/products/{slug}

Product Details

----------------------------------

POST

/api/products

Create Product

----------------------------------

PUT

/api/products/{id}

Update Product

----------------------------------

DELETE

/api/products/{id}

Delete Product

====================================================================
8. PRODUCT SEARCH API
====================================================================

GET

/api/products/search

Parameters

query

category

material

color

finish

size

page

limit

sort

====================================================================
9. PRODUCT IMAGE API
====================================================================

POST

/api/products/image

Upload Image

----------------------------------

DELETE

/api/products/image/{id}

Delete Image

----------------------------------

PUT

/api/products/image/order

Update Display Order

====================================================================
10. GALLERY API
====================================================================

GET

/api/gallery

GET

/api/gallery/{id}

POST

/api/gallery

PUT

/api/gallery/{id}

DELETE

/api/gallery/{id}

====================================================================
11. HERO SLIDER API
====================================================================

GET

/api/hero

POST

/api/hero

PUT

/api/hero/{id}

DELETE

/api/hero/{id}

====================================================================
12. TESTIMONIAL API
====================================================================

GET

/api/testimonials

POST

/api/testimonials

PUT

/api/testimonials/{id}

DELETE

/api/testimonials/{id}

====================================================================
13. FAQ API
====================================================================

GET

/api/faqs

POST

/api/faqs

PUT

/api/faqs/{id}

DELETE

/api/faqs/{id}

====================================================================
14. ENQUIRY API
====================================================================

POST

/api/enquiry

Public Customer Enquiry

----------------------------------

GET

/api/admin/enquiries

Admin List

----------------------------------

PUT

/api/admin/enquiries/{id}

Update Status

====================================================================
15. WEBSITE SETTINGS API
====================================================================

GET

/api/settings

PUT

/api/settings

====================================================================
16. USER API
====================================================================

GET

/api/users

POST

/api/users

PUT

/api/users/{id}

DELETE

/api/users/{id}

====================================================================
17. ROLE API
====================================================================

GET

/api/roles

POST

/api/roles

PUT

/api/roles/{id}

DELETE

/api/roles/{id}

====================================================================
18. FILE UPLOAD API
====================================================================

Upload Destination

Supabase Storage

Allowed Types

jpg

jpeg

png

webp

pdf

Maximum Size

5 MB

====================================================================
19. VALIDATION RULES
====================================================================

Every API must validate

Required Fields

Data Type

Length

Duplicate Records

Image Type

Image Size

Phone Number

Email

====================================================================
20. ERROR CODES
====================================================================

200

Success

201

Created

400

Bad Request

401

Unauthorized

403

Forbidden

404

Not Found

409

Duplicate

422

Validation Error

429

Too Many Requests

500

Server Error

====================================================================
21. SECURITY
====================================================================

JWT Authentication

Role Based Access

HTTPS Only

Environment Variables

Rate Limiting

Input Sanitization

SQL Injection Protection

XSS Protection

====================================================================
22. API PERFORMANCE
====================================================================

Pagination

Caching

Optimized Queries

Lazy Loading

Compression

====================================================================
23. LOGGING
====================================================================

Log Every

Login

Logout

Create

Update

Delete

Failed Requests

====================================================================
24. DEVELOPMENT RULES
====================================================================

Always validate request

Always sanitize inputs

Never expose database

Never expose secrets

Always return consistent responses

Always log important actions

====================================================================
END OF VOLUME 07