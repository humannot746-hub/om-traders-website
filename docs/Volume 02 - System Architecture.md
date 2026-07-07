# Volume 02 - System Architecture

# OM TRADERS AI DEVELOPMENT BIBLE

# Volume 02 – System Architecture & Technical Stack

Version: 1.0

---

# 1. SYSTEM OVERVIEW

The Om Traders platform is a modern, high-performance web application built using a Jamstack architecture.

The system must prioritize:

- Performance
- Scalability
- Security
- Maintainability
- SEO
- User Experience

The application should be designed to support future business expansion without major architectural changes.

---

# 2. ARCHITECTURE

Architecture Type

Modern Full Stack Architecture

Frontend

Next.js 15

Backend

Supabase

Database

PostgreSQL

Authentication

Supabase Auth

Storage

Supabase Storage

Hosting

Vercel

Source Control

GitHub

Programming Language

TypeScript

Styling

Tailwind CSS

Animation

Framer Motion

Form Validation

React Hook Form

Validation Library

Zod

Icons

Lucide React

Image Optimization

Next/Image

---

# 3. HIGH LEVEL SYSTEM FLOW

Customer

↓

Website

↓

Next.js

↓

Supabase API

↓

PostgreSQL Database

↓

Supabase Storage

↓

Response

↓

Website

---

# 4. APPLICATION LAYERS

Presentation Layer

Responsible for:

- UI
- Components
- Animations
- Responsive Layout

Business Layer

Responsible for:

- Product Logic
- Search
- Gallery
- Quote Requests
- Admin Operations

Data Layer

Responsible for:

- PostgreSQL
- Storage
- Authentication

Infrastructure Layer

Responsible for:

- Deployment
- CDN
- Hosting
- Backups

---

# 5. FRONTEND ARCHITECTURE

Use Next.js App Router.

All pages must use Server Components wherever possible.

Use Client Components only when required.

Follow Atomic Design principles.

Component hierarchy:

UI Components

↓

Shared Components

↓

Feature Components

↓

Layouts

↓

Pages

Never duplicate components.

Always create reusable components.

---

# 6. BACKEND ARCHITECTURE

Supabase will manage:

Authentication

Database

Storage

API

Realtime (Future)

Edge Functions (Future)

Business logic should remain clean and modular.

---

# 7. FOLDER STRUCTURE

app/

components/

features/

layouts/

hooks/

lib/

services/

utils/

types/

constants/

styles/

public/

assets/

docs/

Every folder must have a single responsibility.

---

# 8. STATE MANAGEMENT

Use React Context only for global UI state.

Examples:

Theme

Wishlist

Search Filters

Avoid unnecessary global state.

---

# 9. DATA FETCHING

Use Server Components by default.

Use Client Components only when interaction is required.

Cache static content.

Lazy load heavy content.

Implement loading skeletons.

---

# 10. IMAGE STRATEGY

Use Next/Image.

Images should:

Lazy Load

Compress Automatically

Use WebP where possible

Maintain Aspect Ratio

Support Responsive Sizes

Never load full-resolution images unnecessarily.

---

# 11. RESPONSIVE DESIGN

Support:

Mobile

Tablet

Laptop

Desktop

Ultra Wide Displays

Breakpoints should follow Tailwind CSS defaults.

---

# 12. PERFORMANCE TARGETS

Largest Contentful Paint

< 2 seconds

First Contentful Paint

< 1 second

Cumulative Layout Shift

Near zero

Google Lighthouse

95+

SEO Score

100

Accessibility

100

Best Practices

100

---

# 13. SECURITY PRINCIPLES

Never expose secrets.

Never expose service keys.

Use environment variables.

Validate all user input.

Sanitize all forms.

Protect Admin Routes.

Use Row Level Security in Supabase.

Implement secure authentication.

---

# 14. ERROR HANDLING

Every page should include:

Loading State

Empty State

Error State

Retry Action

404 Page

500 Page

Graceful fallback UI

---

# 15. LOGGING

Development:

Detailed Logs

Production:

Minimal Logs

Never expose sensitive information.

---

# 16. CODE STANDARDS

Use TypeScript Strict Mode.

Follow ESLint rules.

Use Prettier formatting.

Write reusable functions.

Keep components small.

Avoid duplicate code.

Write meaningful comments only where necessary.

---

# 17. SCALABILITY

The system should support:

100,000+ monthly visitors

50,000+ products

100,000+ gallery images

Multiple branches

Future mobile application

ERP integration

CRM integration

AI-powered search

---

# 18. DEVELOPMENT RULES

Never generate placeholder code.

Never leave TODO comments.

Always build production-ready components.

Always optimize performance.

Always optimize SEO.

Always use semantic HTML.

Always follow accessibility standards.

Always create reusable components.

Never compromise code quality.

---

END OF VOLUME 02