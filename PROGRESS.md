# Production Progress Checklist — Yanginibeda Academy

Updated: 2026-12-13 | Branch: main | Status: M00 complete; implementation not started.

This is the canonical execution checklist. Check items only after evidence is recorded. M11 is an explicit launch checkpoint added after the existing M10 readiness phase. No live payment or production activation without explicit owner approval.

## Milestone dashboard

| Phase | Status |
|---|---|
| M00 Documentation | COMPLETE |
| M01 Foundation | NOT STARTED |
| M02 Infrastructure & identity | NOT STARTED |
| M03 Commerce | NOT STARTED |
| M04 DOKU | NOT STARTED |
| M05 Digital delivery | NOT STARTED |
| M06 Live classes | NOT STARTED |
| M07 Learning workspace | NOT STARTED |
| M08 AI mentor | NOT STARTED |
| M09 Operations | NOT STARTED |
| M10 Production readiness | NOT STARTED |
| M11 Production launch & verification | NOT STARTED |

## M00 — Documentation
- [x] Initial README and planning documents pushed (commit 1c044b448e9ac5fe9965b43219a65436c8bdb7b9)
- [x] Environment placeholders and gitignore committed

## M01 — Foundation

- [ ] Scaffold Next.js App Router, TypeScript, pnpm
- [ ] Tailwind and shadcn/ui; official brand assets
- [ ] Public/student/admin responsive layouts
- [ ] Environment schema and .env.example
- [ ] CI lint, typecheck, unit test and build
- [ ] Record validation evidence and commit milestone

## M02 — Infrastructure & identity

- [ ] Turso sandbox database and Drizzle migrations
- [ ] Google OAuth callback and session configuration
- [ ] Server-side admin/student RBAC and ownership checks
- [ ] Turnstile verification and rate limiting
- [ ] Seed data and migration/authorization tests
- [ ] Record validation evidence and commit milestone

## M03 — Commerce

- [ ] Product/category CRUD and publication
- [ ] SEO catalog and product detail
- [ ] Server-calculated IDR pricing and immutable order snapshots
- [ ] Checkout UI and authenticated order history
- [ ] Order state and validation tests
- [ ] Record validation evidence and commit milestone

## M04 — DOKU

- [ ] Verify official DOKU API contract and sandbox credentials
- [ ] Hosted checkout and payment attempt persistence
- [ ] Webhook signature and amount/reference validation
- [ ] Idempotent events and atomic entitlement fulfillment
- [ ] Reconciliation, expiry, late payment and failure recovery
- [ ] Sandbox E2E success/failure/replay tests
- [ ] Record validation evidence and commit milestone

## M05 — Digital delivery

- [ ] Private R2 storage and asset management
- [ ] Entitlement and expiration checks
- [ ] Short-lived signed downloads and audit logs
- [ ] Cross-user and expired access tests
- [ ] Record validation evidence and commit milestone

## M06 — Live classes

- [ ] Reusable course curriculum and batch CRUD
- [ ] Session schedule and private meeting links
- [ ] Atomic seat reservations and expiry
- [ ] Paid enrollment and late payment exception handling
- [ ] Last-seat concurrency and duplicate enrollment tests
- [ ] Record validation evidence and commit milestone

## M07 — Learning workspace

- [ ] Student dashboard and authorized lesson viewer
- [ ] Markdown/code rendering with sanitization
- [ ] Attendance, assignments and progress
- [ ] Recording links and access controls
- [ ] Mobile and learning E2E tests
- [ ] Record validation evidence and commit milestone

## M08 — AI mentor

- [ ] Configurable provider URL/key/model and test connection
- [ ] Encrypted server-only credentials
- [ ] Authorized course context and prompt-injection defenses
- [ ] SSRF allowlist, timeout, quotas and usage audit
- [ ] Privacy, quota and malicious endpoint tests
- [ ] Record validation evidence and commit milestone

## M09 — Operations

- [ ] Admin sales and payment exception dashboard
- [ ] Email receipt and enrollment notification with retries
- [ ] Audit logs and operational reports
- [ ] Refund workflow and approved policies
- [ ] Decide coupon/certificate scope or defer explicitly
- [ ] Record validation evidence and commit milestone

## M10 — Production readiness

- [ ] Resolve domain, meeting, recordings, email and AI quota decisions
- [ ] Approve terms, privacy, refund and data retention policies
- [ ] Production database migration, backup and restore rehearsal
- [ ] Vercel staging deploy and Cloudflare DNS/TLS review
- [ ] Configure production secrets outside Git
- [ ] Full lint/typecheck/unit/integration/E2E/build pass
- [ ] Security, accessibility, SEO and performance review
- [ ] Monitoring, alerts and rollback runbook
- [ ] Obtain explicit approval for live payment activation
- [ ] Record validation evidence and commit milestone

## M11 — Production launch & verification

- [ ] Deploy approved release and verify domain/HTTPS
- [ ] Verify Google OAuth production callbacks
- [ ] Verify DOKU production configuration and webhook reachability
- [ ] Enable live payments only after explicit approval
- [ ] Perform approved controlled real payment and verify fulfillment
- [ ] Verify email, protected downloads, course access and AI quota
- [ ] Review logs, reconciliation and rollback readiness
- [ ] Record release tag, commit, deployment URL and sign-off
- [ ] Record validation evidence and commit milestone

## Checkpoint protocol
For every milestone: inspect current branch and prior evidence; implement scoped changes; run applicable lint/typecheck/tests/build; record exact commands and results, commit SHA, blockers, next task and deployment status. Never mark untested work complete. Use BLOCKED or IN PROGRESS as needed. Keep ROADMAP.md synchronized. Do not skip failed gates or force-push.

## Evidence log
| Date | Phase | Commit | Validation | Blockers / next |
|---|---|---|---|---|
| 2026-12-13 | M00 | 1c044b4 | GitHub documentation push succeeded | M01 next; no application tests yet |

## Release sign-off
- Owner approval: pending
- Release commit/tag: pending
- Production URL: pending
- DOKU live transaction evidence: pending (redacted)
- Rollback target: pending
- Production status: NOT RELEASED
