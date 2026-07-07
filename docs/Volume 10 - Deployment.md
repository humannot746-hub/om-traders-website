# Volume 10 - Deployment

# OM TRADERS AI DEVELOPMENT BIBLE

# Volume 10 – Deployment & Hosting

Version: 1.0

====================================================================
1. DEPLOYMENT OVERVIEW
====================================================================

The Om Traders website must be deployed using a modern cloud architecture.

Platform Stack

Frontend

Next.js

Hosting

Vercel

Database

Supabase PostgreSQL

Storage

Supabase Storage

Version Control

GitHub

Domain

omtraders.in

SSL

Automatic HTTPS

====================================================================
2. PROJECT ENVIRONMENTS
====================================================================

Development

Local Computer

----------------------------------

Staging

Vercel Preview Deployment

----------------------------------

Production

Live Website

====================================================================
3. GITHUB STRUCTURE
====================================================================

Repository Name

om-traders-website

Default Branch

main

Development Branch

develop

Feature Branch Example

feature/admin-panel

feature/gallery

feature/products

====================================================================
4. VERCEL DEPLOYMENT
====================================================================

Connect GitHub Repository

Import Project

Framework

Next.js

Build Command

npm run build

Output

Automatic

Deploy on every push to main

====================================================================
5. ENVIRONMENT VARIABLES
====================================================================

NEXT_PUBLIC_SUPABASE_URL

NEXT_PUBLIC_SUPABASE_ANON_KEY

SUPABASE_SERVICE_ROLE_KEY

NEXT_PUBLIC_SITE_URL

GOOGLE_MAPS_API_KEY

GOOGLE_ANALYTICS_ID

Never expose secret keys in frontend code.

====================================================================
6. DOMAIN CONFIGURATION
====================================================================

Primary Domain

omtraders.in

Redirect

www.omtraders.in

↓

omtraders.in

Enable HTTPS

Automatic

====================================================================
7. SSL
====================================================================

HTTPS

Enabled

TLS

Latest Version

Automatic Renewal

Enabled

====================================================================
8. SUPABASE CONFIGURATION
====================================================================

Project

Production

Enable

Database Backup

Storage

Authentication

Row Level Security

====================================================================
9. IMAGE STORAGE
====================================================================

Store Images

Supabase Storage

Folders

products/

gallery/

hero/

logos/

documents/

====================================================================
10. CACHE STRATEGY
====================================================================

Static Pages

Cache

Images

CDN

API

Revalidate

====================================================================
11. PERFORMANCE
====================================================================

Enable

Image Optimization

Compression

Caching

Lazy Loading

Code Splitting

====================================================================
12. SEO DEPLOYMENT CHECKLIST
====================================================================

robots.txt

sitemap.xml

favicon

manifest.json

Open Graph Images

Canonical URLs

====================================================================
13. SECURITY CHECKLIST
====================================================================

HTTPS Enabled

RLS Enabled

Environment Variables Configured

Admin Routes Protected

Secure Headers Enabled

====================================================================
14. BACKUP STRATEGY
====================================================================

Daily Database Backup

Weekly Storage Backup

Monthly Export

Verify Restore Process Quarterly

====================================================================
15. MONITORING
====================================================================

Monitor

Website Uptime

Deployment Status

Database Health

Storage Usage

====================================================================
16. ERROR MONITORING
====================================================================

Log

Server Errors

API Errors

Authentication Failures

Image Upload Failures

====================================================================
17. ANALYTICS
====================================================================

Google Analytics 4

Google Search Console

Microsoft Clarity

Future

Meta Pixel

====================================================================
18. ROLLBACK PLAN
====================================================================

If deployment fails

Rollback to previous successful deployment

Verify database integrity

Test critical pages

====================================================================
19. POST DEPLOYMENT CHECKLIST
====================================================================

Homepage Working

Products Working

Gallery Working

Admin Login Working

Enquiry Form Working

WhatsApp Button Working

Google Map Working

SEO Verified

Mobile Responsive

Performance Tested

====================================================================
20. DEVELOPMENT RULES
====================================================================

Never deploy without testing.

Always use GitHub.

Never edit production database directly.

Always backup before major changes.

Always verify deployment after release.

====================================================================

END OF VOLUME 10