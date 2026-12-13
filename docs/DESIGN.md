# Yanginibeda Academy — DESIGN.md

Version: 1.0 | Status: proposed design baseline | Scope: Simple Teaching MVP (M00–M07)

## 1. Design direction
A modern, approachable coding academy and digital product store for absolute beginners. Clean editorial typography, generous whitespace, clear pricing, practical project previews and restrained developer-inspired accents. Avoid excessive gradients, animation, glassmorphism and complex custom widgets. One shared design system across storefront, student workspace and admin. Indonesian copy by default; architecture permits future localization.

## 2. Brand and tokens
Use official original logo assets from https://www.yanginibeda.com/marketing-kit. Landscape logo for navigation, stacked for compact placements, official white variant on dark backgrounds. Academy descriptor is separate text; do not redraw the logo. Proposed palette (not verified official):
| Token | Light | Dark |
|---|---|---|
| background | #F8FAFC | #0B1220 |
| surface | #FFFFFF | #111827 |
| foreground | #0F172A | #F1F5F9 |
| muted foreground | #475569 | #94A3B8 |
| primary | #2563EB | #60A5FA |
| primary foreground | #FFFFFF | #0F172A |
| accent | #22C55E | #4ADE80 |
| border | #E2E8F0 | #334155 |
| danger | #B91C1C | #FCA5A5 |
Use semantic CSS variables with Tailwind/shadcn. Green accent is decorative or status; use dark green text on pale green for accessible contrast. Verify contrast for actual combinations.
Typography: Geist or Inter; JetBrains Mono for code. H1 40–56 desktop / 32 mobile, H2 28–36, H3 20–24, body 16, metadata 13–14. Spacing scale 4/8/12/16/24/32/48/64/96px. Radius 8px controls, 12px cards. Subtle shadows only. Lucide icons, 20px default.

## 3. Layout
Public max width 1200px, padding 16 mobile / 24 tablet / 32 desktop. Breakpoints 640/768/1024/1280. Public header 64px, logo, Kelas, Produk Digital, Tentang, Masuk; mobile sheet navigation. Footer brand, navigation, contact and legal links.
Student/admin: desktop sidebar 240px, top bar 64px, content fluid; mobile sidebar sheet. Student navigation: Ringkasan, Kelas Saya, Jadwal, Tugas, Download, Sertifikat, Pesanan, Profil. Admin navigation: Ringkasan, Produk, Kelas, Batch, Siswa, Pesanan, Pengaturan. Avoid separate nested menus until necessary.

## 4. Public landing page
| Section | Content | CTA |
|---|---|---|
| Header | Logo, navigation, login | Masuk |
| Hero | Belajar Fullstack dari Nol; supporting copy about building real projects; code/project preview | Lihat Kelas |
| Trust strip | Live mentoring, project-based, beginner-friendly; no invented statistics | — |
| Featured class | Course image, level, batch date, price, seat availability | Detail Kelas |
| Learning journey | 4 steps: dasar, frontend, backend, deploy | Lihat Kurikulum |
| Digital products | 3–4 product cards with type, price, access | Lihat Produk |
| Instructor | Real instructor photo and verified bio | Tentang Pengajar |
| FAQ | Prerequisites, schedule, access, payment, refund | — |
| Closing CTA | Mulai belajar dengan project nyata | Pilih Kelas |
No fake testimonials, countdowns, discounts or student counts. Use actual catalog data or explicitly labeled demo fixtures.

## 5. Screen specifications
### Catalog /courses and /products
Page heading, search, simple category filter, responsive 1/2/3-column cards. Course card: image, title, level, format, next batch, price and availability. Product card: image, title, type, file/access summary, price. Empty search state and reset action.
### Course detail /courses/[slug]
Breadcrumb; two-column overview with sticky purchase card on desktop. Title, outcomes, prerequisites, instructor, curriculum accordion, batch selector, schedule, access duration, FAQ. Purchase card shows selected batch, remaining seats, total IDR and CTA. Mobile uses inline summary and optional sticky bottom CTA. Disable unavailable batches with explanation.
### Digital product detail /products/[slug]
Preview, description, contents, format, version, compatibility, access policy and price. Clear download eligibility after verified payment.
### Login /login
Centered simple card, official logo, Google sign-in, terms/privacy links. Turnstile where applicable. No password form for Google-only MVP.
### Checkout /checkout
Order summary, selected batch/product, coupon field, subtotal/discount/total, access policy, terms acknowledgment, Bayar dengan DOKU. Server calculates prices. Loading prevents repeated submit. Payment happens on hosted provider page.
### Payment /payment/[invoice]
Pending: waiting for verified confirmation, refresh status. Paid: receipt and access CTA. Failed/expired: retry or return to catalog. Refunded: status and support details. Never show paid based only on redirect.
### Student dashboard /dashboard
Greeting, next live session, active classes, progress and downloads. Useful empty state for new students with catalog CTA.
### Learning workspace /learn/[course]/[lesson]
Desktop curriculum sidebar, main lesson article, optional AI drawer/panel. Header course title and progress. Lesson: objectives, Markdown/HTML sanitized content, code blocks with copy, video URL, assignment, previous/next, mark complete. Mobile curriculum and AI open as sheets. Meeting/recording URLs shown only to entitled students. Expired access shows renewal/support action.
### Schedule, assignments, downloads, certificates, orders
Schedule grouped by date with WIB time and join action. Assignment form supports GitHub URL or private upload, status and feedback. Downloads show file type/size/access expiry and authorized download. Certificates show eligibility and approved PDF. Orders show invoice, amount, date and status.
### Admin
Dashboard: paid revenue, paid orders, active students and upcoming batches (real data, clear date range). CRUD tables with search/filter/pagination and create/edit forms. Product fields: title, slug, type, price, access policy, status, image, asset/course. Course editor: modules and ordered lessons; batch editor: dates, capacity, price, sessions. Orders: status, reference, audit timeline and reconciliation/refund actions with confirmation. AI settings: provider URL, masked key, model, quota, enabled toggle and test connection; never display stored secret. Settings: email, storage and payment configuration status, no raw secrets.

## 6. Component inventory
Button, Input, Select, Textarea, Label, Card, Badge, Tabs, Accordion, Dialog, Sheet, DropdownMenu, Table, Skeleton, Alert, Progress, Separator, Toast. Build reusable AppHeader, AppSidebar, PageHeader, ProductCard, CourseCard, Price, StatusBadge, EmptyState, ErrorState, ConfirmDialog, LessonRenderer, CheckoutSummary. Prefer shadcn primitives and simple composition over custom frameworks.

## 7. States and accessibility
Every async screen has loading, empty, error and success states. Status labels: Draft, Published, Pending, Paid, Failed, Expired, Refunded, Active, Completed; pair color with text. Keyboard navigation, visible focus, labels, aria-live for payment status, reduced-motion support, 44px touch targets where practical. Target WCAG 2.2 AA; validate rather than claim compliance. No sensitive values in client UI or logs. Forms show field-level errors and preserve valid input.

## 8. Motion and imagery
Use subtle 150–200ms transitions, no scroll hijacking. Optional hero illustration or real app screenshot, course project thumbnails with consistent 16:9 ratio. Use optimized Next Image with meaningful alt text. No decorative images inside admin tables. Respect reduced motion.

## 9. Implementation order
M01: tokens, shared layouts, component primitives, demo landing shell.
M02: login and role-aware navigation.
M03: catalog, detail, admin CRUD.
M04: checkout and payment states.
M05: student dashboard, lesson workspace, assignments/downloads/certificates.
M06: AI panel, admin reports/settings.
M07: responsive, accessibility, performance and production QA.
Keep mock data clearly labeled and replace with database-backed content before launch.

## 10. Design acceptance checklist
- [ ] Official brand assets used; proposed palette reviewed.
- [ ] Public, student and admin layouts at 375, 768 and 1440px.
- [ ] All MVP screens include loading/empty/error states.
- [ ] Keyboard navigation and contrast verified.
- [ ] Payment and entitlement states reflect server truth.
- [ ] AI keys masked and never sent to client.
- [ ] No fake marketing claims or production credentials.
- [ ] Screens reviewed before production release.

This document is a design specification, not an implemented UI or approved visual mockup.
