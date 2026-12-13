# Simple Teaching MVP Roadmap

One Next.js app, Turso/Drizzle, Google OAuth, DOKU, Cloudflare R2/Turnstile, configurable AI, SMTP, Vercel. No microservices, Redis, Docker or separate backend. All core features retained with simple implementation.

## M01 — Foundation
- [ ] Next.js, TypeScript, Tailwind, shadcn layouts
- [ ] Turso Drizzle schema and seed
- [ ] env validation and CI
- [ ] Validate, record evidence and commit checkpoint

## M02 — Authentication
- [ ] Google OAuth
- [ ] admin/student roles
- [ ] server RBAC
- [ ] Turnstile
- [ ] auth tests
- [ ] Validate, record evidence and commit checkpoint

## M03 — Product & Course
- [ ] Catalog and CRUD products, courses, batches, sessions
- [ ] sanitized Markdown/HTML
- [ ] meeting/video URLs
- [ ] R2 assets
- [ ] coupons
- [ ] Validate, record evidence and commit checkpoint

## M04 — Commerce
- [ ] Server-priced orders
- [ ] coupons
- [ ] seat reservations
- [ ] DOKU sandbox checkout
- [ ] verified idempotent webhook
- [ ] atomic grants
- [ ] expiry/reconciliation
- [ ] audited manual refunds
- [ ] concurrency tests
- [ ] Validate, record evidence and commit checkpoint

## M05 — Student Area
- [ ] Dashboard
- [ ] protected lessons
- [ ] attendance
- [ ] assignments via GitHub URL or private file
- [ ] progress
- [ ] signed downloads
- [ ] expiry
- [ ] simple PDF certificates with admin approval
- [ ] Validate, record evidence and commit checkpoint

## M06 — AI & Administration
- [ ] AI URL/key/model and quotas
- [ ] encrypted secrets
- [ ] authorized context
- [ ] SSRF/privacy tests
- [ ] sales/student reports
- [ ] SMTP notifications
- [ ] audit logs
- [ ] Validate, record evidence and commit checkpoint

## M07 — Production
- [ ] Lint/typecheck/test/build
- [ ] staging
- [ ] backup/rollback
- [ ] legal policies
- [ ] production secrets
- [ ] explicit owner approval
- [ ] production OAuth and controlled DOKU payment verification
- [ ] Validate, record evidence and commit checkpoint

See PROGRESS.md for canonical status. M00–M07 supersedes M00–M11. No production activation without approval.
