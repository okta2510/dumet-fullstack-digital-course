# Implementation guide — Simple Teaching MVP

Read README, AGENTS, PROGRESS and docs/DESIGN.md first. Execute sequentially; each phase requires actual lint, typecheck, tests and build evidence before marking complete. Commit each validated checkpoint. Keep code beginner-friendly, one Next.js application. Never commit secrets. This guide is not evidence of implementation.

## M01 — Foundation
Scaffold Next.js App Router, TypeScript, pnpm, Tailwind, shadcn and Lucide. Implement design tokens, official brand assets, responsive public/student/admin layouts, homepage with labeled demo data. Add Turso/Drizzle schema, migrations, seed, environment validation and CI. Verify local startup and build.

## M02 — Authentication
Auth.js Google OAuth, Turso users and sessions, admin/student roles, protected routes and server-side ownership checks. Login, profile, logout, role-aware navigation, Turnstile and rate limiting where applicable. Test unauthorized and cross-user access.

## M03 — Product and course
CRUD categories, digital products, courses, modules, lessons, batches, sessions and coupons. Draft/publish, slug, price, thumbnail, access policy, capacity, meeting/recording URLs. Private R2 uploads. Sanitized Markdown/HTML and video links. Public catalog, filters, detail and batch selection, SEO metadata. Test validation and authorization.

## M04 — Commerce and DOKU
- Verify current official DOKU checkout and webhook contract; use sandbox credentials.
- Require login; calculate IDR prices and discounts server-side; persist immutable order snapshots and unique invoice references.
- Reserve batch seats atomically with expiry; prevent overselling and coupon overuse.
- Create hosted checkout and payment attempts. Show pending/paid/failed/expired/refunded states based on server truth.
- Verify webhook signature, reference, amount and merchant; reject invalid requests. Process duplicate events idempotently; atomically grant entitlements/enrollment on verified payment.
- Reconcile pending payments and expired reservations; route late payments without seats to admin exception workflow.
- Manual audited refund workflow with explicit admin confirmation; revoke access according to approved policy.
- Test success, failure, duplicate and invalid webhook, last-seat concurrency, expiry and late payment. Never enable live payments.

## M05 — Student area
- Dashboard with active classes, upcoming sessions, orders and progress.
- Authorized lesson viewer, curriculum navigation, sanitized content, code copy, video and completion tracking.
- Private meeting and recording links; attendance tracked by admin.
- Assignment submission via GitHub URL or private file, feedback and status.
- Digital downloads through short-lived signed R2 URLs; enforce entitlement and expiry on every request.
- Simple PDF certificate after attendance/task eligibility and admin approval.
- Test expired access, cross-user access, mobile navigation, downloads and certificate authorization.

## M06 — AI and administration
- Configurable OpenAI-compatible provider base URL, key, model, enabled flag and per-product quota.
- Encrypt secrets at rest, mask in UI, keep server-only. Test connection with approved HTTPS hosts, SSRF protection, timeouts and rate limits.
- AI tutor uses only authorized course content; treat retrieved content as untrusted, prevent cross-user leakage, enforce quotas server-side.
- Admin dashboard: paid revenue, orders, students, upcoming batches, date filter, payment exceptions and audit log.
- Configurable SMTP; send receipts and enrollment notices with retry and duplicate prevention.
- Test malicious endpoint, quota, unauthorized context, email failures and report totals.

## M07 — Production
- Replace demo data; review responsive layouts, accessibility, SEO and performance.
- Run lint, typecheck, unit/integration/E2E tests and production build. Record actual results.
- Confirm domain, meeting/recording provider, email, access/refund policies and AI quotas with owner.
- Configure staging Vercel, Cloudflare DNS/TLS, separate production Turso/R2 and OAuth callbacks. Rehearse migrations, backup and restore.
- Store production secrets outside Git. Configure monitoring, reconciliation and rollback runbook.
- Obtain explicit owner approval before enabling DOKU production payments. Verify webhook reachability and approved controlled real payment, receipt, enrollment, download and AI quota.
- Record release commit, deployment URL, evidence and sign-off in PROGRESS.md. If blocked, mark BLOCKED, document reason and continue independent work only.

## Checkpoint template
Date / milestone / commit / commands and actual results / blockers / next task.
Production remains NOT RELEASED until all gates and owner approval are satisfied.
