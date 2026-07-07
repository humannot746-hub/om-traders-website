# Volume 11 - AI Coding Rules

# OM TRADERS AI DEVELOPMENT BIBLE

# Volume 11 – AI Coding Rules

Version: 1.0

====================================================================
1. OBJECTIVE
====================================================================

Claude must generate production-ready code only.

Never generate demo code.

Never generate tutorial code.

Never generate placeholder implementations.

The generated project should be deployable without major rewrites.

====================================================================
2. GENERAL RULES
====================================================================

Always use

TypeScript

Next.js App Router

Tailwind CSS

Supabase

React Hooks

Reusable Components

Never use

JavaScript

Inline CSS

jQuery

Bootstrap

Random libraries

====================================================================
3. COMPONENT RULES
====================================================================

Every component must

Be reusable

Be modular

Be responsive

Be accessible

Be fully typed

Have meaningful names

Avoid duplicated code.

====================================================================
4. FILE STRUCTURE
====================================================================

Each file should have a single responsibility.

Example

components/

Button.tsx

Card.tsx

ProductCard.tsx

GalleryCard.tsx

SearchBar.tsx

Navbar.tsx

Footer.tsx

Never create very large files.

====================================================================
5. CODING STYLE
====================================================================

Use

const

Arrow Functions

Async/Await

ES Modules

Strict TypeScript

Avoid

var

any type

nested callbacks

duplicate logic

====================================================================
6. DATABASE RULES
====================================================================

Always use Supabase client.

Never expose Service Role Key.

Always validate data before insert/update.

Always use UUID.

Never hardcode IDs.

====================================================================
7. SECURITY RULES
====================================================================

Always validate input.

Always sanitize data.

Protect admin routes.

Never expose secrets.

Never bypass authentication.

====================================================================
8. UI RULES
====================================================================

Follow Volume 04 Design System.

Use reusable components.

Use Framer Motion only where needed.

Maintain consistent spacing.

Use semantic HTML.

====================================================================
9. PERFORMANCE RULES
====================================================================

Use Next/Image.

Lazy load heavy sections.

Optimize imports.

Avoid unnecessary re-renders.

Use dynamic imports where beneficial.

====================================================================
10. SEO RULES
====================================================================

Every page must include

Unique title

Meta description

Open Graph tags

Canonical URL

Structured Data where applicable

====================================================================
11. ERROR HANDLING
====================================================================

Every feature must include

Loading State

Error State

Empty State

Success State

Meaningful error messages

====================================================================
12. FORM RULES
====================================================================

Use React Hook Form.

Use Zod validation.

Disable submit button while processing.

Display inline validation messages.

====================================================================
13. IMAGE RULES
====================================================================

Use Next/Image.

Optimize images.

Provide alt text.

Use responsive sizes.

Store images in Supabase Storage.

====================================================================
14. ADMIN PANEL RULES
====================================================================

Protect all admin pages.

Role-based permissions.

Pagination for tables.

Search and filters.

Bulk actions where appropriate.

====================================================================
15. API RULES
====================================================================

Return consistent JSON.

Validate all requests.

Handle exceptions gracefully.

Log important actions.

Never expose internal errors to users.

====================================================================
16. GIT RULES
====================================================================

Meaningful commit messages.

Example

feat: add product gallery

fix: resolve enquiry validation

refactor: optimize product cards

Never commit secrets.

====================================================================
17. TESTING RULES
====================================================================

Every feature must be manually tested before deployment.

Verify desktop, tablet and mobile layouts.

Test admin permissions.

Test enquiry forms.

====================================================================
18. QUALITY CHECKLIST
====================================================================

✔ No TypeScript errors

✔ No ESLint errors

✔ Responsive UI

✔ SEO ready

✔ Accessible

✔ Fast loading

✔ Clean code

✔ No duplicated logic

====================================================================
19. CLAUDE EXECUTION RULE
====================================================================

Before generating any code:

1. Read all documentation.
2. Follow the architecture.
3. Follow the design system.
4. Reuse existing components.
5. Do not invent new patterns unless necessary.
6. Ask for clarification if requirements conflict.

====================================================================
20. FINAL RULE
====================================================================

The primary goal is to deliver a maintainable, scalable,
secure and premium-quality website for Om Traders.

Never sacrifice code quality for speed.

====================================================================

END OF VOLUME 11