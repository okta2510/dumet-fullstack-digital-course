# Teaching MVP Progress

- [x] M00 documentation baseline (1c044b4)

M01 and M02 partially implemented; M03–M07 not started. Supersedes earlier milestone numbering.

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

Record date, commit SHA, actual validation results, blockers and next task. Production NOT RELEASED. Explicit owner approval required before live payments.

## M01 partial implementation
Initial Next.js scaffold, homepage shell, database schema and CI added. Status IN PROGRESS / validation blocked locally by GitHub DNS. No dependency install, lint, typecheck or build verified. Missing official assets, shadcn, dark mode, full layouts, migrations, seed and env validation. CI results pending. M02–M07 not started.

### M01 checkpoint 2
CI run 49118882575 succeeded for 6857717 (install, lint, typecheck, basic test, build). Added initial SQL migration, local-only draft seed, and database env schema. New checkpoint requires CI and migration smoke test. Official assets, shadcn and authenticated layouts still pending. M01 remains in progress.

### M01 checkpoint 3
CI 49122173272 passed for 5ed8fd3. Added in-memory migration test and responsive student/admin preview layouts without privileged data or actions. New CI pending. Authentication required before adding protected features. Official logo and shadcn remain pending.

### M02 initial authentication checkpoint
CI 49122954894 passed for 27367b7. Added Google Auth.js sign-in, verified email requirement, Turso user provisioning, JWT session, server-side role lookup and protected dashboard layouts. JWT sessions are an interim choice; database sessions, admin provisioning, authorization tests, Turnstile and OAuth live verification remain pending. M01 branding/shadcn outstanding. New CI pending. No production deployment.

### M02 checkpoint 2
CI 49155395502 passed for 14e2db4. Added explicit server-side authorization helpers, protected profile, role-aware navigation and operator-only admin grant CLI (existing Google user required). New CI pending. Database sessions, OAuth end-to-end, Turnstile and authorization integration tests still pending. Admin grant is manual, not automatic from email allowlist.

### M02 checkpoint 3
CI 49157566837 passed for 13ecea0. Added Auth.js Drizzle adapter, database sessions, account schema and tracked transactional migrations. New CI pending. Existing JWT-only users may require operator-reviewed account linking; automatic email linking deliberately disabled. OAuth runtime, migration upgrade test, Turnstile and authorization integration tests pending. No deployment.

## Codex handoff
Latest application commit: 2d70ceeec03b3159d7c726d2ad69fba5d7d42543. CI run 49157690991 completed successfully (lint, typecheck, basic tests, build). This is not OAuth runtime or production acceptance. Continue from main: finish M01 branding/shadcn and environment integration; finish M02 migration upgrade, Google OAuth, authorization and Turnstile tests; then implement M03–M07 sequentially using docs/IMPLEMENTATION.md and AGENTS.md. Commit and validate each checkpoint. Use Node 22 and pnpm; configure .env.local from .env.example, run pnpm db:migrate, then pnpm dev. Grant admin only after Google login via pnpm admin:grant <email>. Never commit credentials. Production NOT RELEASED; no live DOKU or production deployment without explicit approval.
