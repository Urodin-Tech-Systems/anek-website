# Anek Construction Website

Official website for **Anek Construction** (Malawi) — Next.js 16 + Payload CMS 3 + PostgreSQL.
Full specification: [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md).

## Quick start (local, isolated dev stack)

Ports (chosen to avoid other local projects): app **3107**, PostgreSQL **5447**,
Mailpit UI **8037** (SMTP capture **8025**).

```bash
docker compose up -d          # Postgres 16 + Mailpit, containers anek-website-*
cp .env.example .env.local    # then set PAYLOAD_SECRET (see below)
npm ci
npm run payload -- migrate    # create schema (or: npx payload migrate:create initial)
npm run seed                  # company info, services, projects, team + media
ADMIN_NAME="Your Name" ADMIN_EMAIL=you@example.mw ADMIN_PASSWORD="min-12-chars" npm run create-admin
npm run dev                   # http://localhost:3107  ·  CMS: http://localhost:3107/admin
```

Generate `PAYLOAD_SECRET`: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`.
Mailpit inbox (captured enquiry emails): http://localhost:8037 — no real email is sent in dev.

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Dev server on port 3107 |
| `npm run build` / `npm start` | Production build / serve |
| `npm run lint` · `npm run typecheck` · `npm test` | ESLint · `tsc --noEmit` · Vitest |
| `npm run payload -- migrate` | Apply DB migrations |
| `npm run seed` | Idempotent seed from `lib/content/defaults.ts` |
| `npm run create-admin` | Bootstrap first administrator from env vars |
| `npm run ensure-test-users` | Create/reset local Administrator + Editor test accounts from `.env.local` |
| `npm run generate:images` | Regenerate SVG illustrations (`scripts/generate-images.mjs`) |
| `npm run generate:profile` | Regenerate `public/company-profile.pdf` |

## Environment variables

See [`.env.example`](.env.example): `DATABASE_URI`, `PAYLOAD_SECRET`,
`NEXT_PUBLIC_SITE_URL`, `SMTP_HOST/PORT/FROM`, `ENQUIRY_NOTIFY_EMAIL`,
`ADMIN_NAME/EMAIL/PASSWORD` (bootstrap only). Never commit `.env.local`.

## CMS guide (short)

- Sign in at `/admin`. **Administrators** manage everything including users,
  settings and deletions. **Editors** create/edit content and handle enquiries.
- Content: Projects, Services, Team Members, Testimonials, Media, Enquiries,
  and the Company Information global. Rows with `Published` unticked are
  invisible to the public site.
- Project images: set *Image kind* = Illustration unless the file is a genuine
  photograph of that Anek project. Always add alt text in the media library.
- Enquiries arrive in the Enquiries collection (and by email when SMTP is set).

## Production deployment (checklist — requires approval before executing)

1. Provision: app hosting (Node) + managed PostgreSQL + persistent media storage
   (volume or S3-compatible bucket) + transactional SMTP for the domain.
2. Set production env vars (strong `PAYLOAD_SECRET`, production `DATABASE_URI`,
   `NEXT_PUBLIC_SITE_URL=https://<domain>`). Run `npm run payload -- migrate`, then `npm run seed` once.
3. Create the administrator via `npm run create-admin` in the server environment, then unset `ADMIN_PASSWORD`.
4. Point DNS (apex + `www`), enable HTTPS, verify `/sitemap.xml`, `/robots.txt`, map, forms and `/admin`.
5. Backups: schedule nightly `pg_dump` + media backup off-server; test a restore on staging.

Suggested managed combo: Vercel (app) + Neon/Supabase (Postgres) + S3/R2 (media)
— or a single small VPS with Docker Compose if the company prefers ownership.
Estimated entry cost: near-zero on free tiers; confirm budget before purchasing.

## Repository notes

- UTS remote: `uts` → `https://github.com/Urodin-Tech-Systems/anek-website` (history preserved from the original project).
- Personal repository `fortunembwana/anek-construction` remains intact and untouched by this work.
- CI: `.github/workflows/ci.yml` (lint, typecheck, tests, migrations, build with ephemeral Postgres).

## Project overview

This repository contains the official website for **Anek Construction**, a Malawi-based
construction and civil engineering company founded in 2008 and registered with the National
Construction Industry Council (NCIC), as stated in the company's existing information.
The site is built for three audiences: prospective clients evaluating the company, partners
and procurement staff looking for capability information, and authorised internal staff who
maintain content through the CMS.

The previous representation of the company was a static site whose contact form
did not submit anywhere, whose project links had no matching pages, and whose
content could only be changed by editing source code. This rebuild keeps the
existing Next.js foundation and adds a CMS-backed site with server-side enquiry
handling (validated, stored in the database, and emailed to the company inbox),
working project pages, a downloadable company profile, and CI that runs the
production build on every push.

The public website speaks only for Anek Construction. It is not a UTS advertisement and not a
personal portfolio; developer-facing evidence lives in [`docs/`](docs/), not on the site itself.

## Project status (honest, as of December 2026)

- **Development complete; production deployment not performed.** The remaining items
  below are provisioning, company-approval and go-live activities, not unfinished
  development.
- **Implemented and verified locally:** public site (Home, About, Services, Projects with
  individual pages, Team, Contact, Company Profile), Payload CMS with administrator/editor
  roles enforced server-side, persistent enquiries with email notification (captured by Mailpit
  in development — no real mail is sent), Google Maps embed and directions for the company's
  Lilongwe location, generated company-profile PDF, and GitHub Actions CI.
- **Verification evidence:** typecheck, ESLint, 8 unit tests, production build, and a 34-check
  runtime verification (all routes 200, invalid/honeypot enquiries rejected, editor
  delete denied with 403, unpublished content hidden publicly). See
  [`docs/TESTING.md`](docs/TESTING.md). Results are reproduced in CI; see the Actions tab.
  CI runs lint, typecheck, unit tests, migrations and the production build; it is
  not a Playwright browser-test suite, and no such suite is claimed.
- **Not deployed:** production hosting, production database, persistent media
  storage, transactional email, domain registration/ownership confirmation and DNS
  all remain pending. Configuration is documented in
  [`docs/PRODUCTION-READINESS.md`](docs/PRODUCTION-READINESS.md) and
  [`docs/DOMAIN-EMAIL-READINESS.md`](docs/DOMAIN-EMAIL-READINESS.md); nothing has
  been purchased or deployed, by approval requirement.
- **Seeded projects:** all four seeded project records currently have
  `status=completed`. Management confirmation of project details and publication
  permissions remains pending and is a separate pre-launch activity — the seeded
  completion status does not by itself confirm that approval (see
  [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md) §13).
- **Deferred until company input:** replacement of SVG illustrations with genuine
  project and team photographs (and publication permissions for them), confirmation
  of contact details, and a licence decision for this repository (none applied yet —
  ownership decision pending).

## Architecture in brief

- **Frontend:** Next.js 16.2.3 (App Router) with React 19 and TypeScript in strict mode.
  Public pages are Server Components reading content through the Payload Local API
  (`lib/data.ts`), falling back to the seeded defaults in `lib/content/defaults.ts` when the
  database is empty or unreachable, so the site renders in CI before seeding.
- **CMS:** Payload CMS 3.80, running inside the same Next.js application at `/admin`
  (no separate server). Collections: Users, Media, Projects, Services, Team Members,
  Testimonials, Enquiries; plus a Company Information global. See
  [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md) and
  [`docs/SECURITY.md`](docs/SECURITY.md) for access control.
- **Database:** PostgreSQL 16 via Payload's Drizzle adapter; migrations in `migrations/`
  (`npm run payload -- migrate`).
- **Auth:** Payload email/password accounts. The first user is forced to administrator;
  later accounts are created by administrators in the CMS. Bootstrap is env-only
  (`scripts/create-admin.ts`); there is no public registration and no hardcoded credential.
- **Enquiries:** `POST /api/contact` validates with Zod, applies a honeypot field and a
  5/minute/IP rate limit, stores the enquiry through Payload with access control applied,
  and only then notifies by email. The UI shows success only after the API accepts the
  submission (201).
- **Media:** Payload upload collection. Files live on local disk in development
  (`/media/`, git-ignored); production guidance is a persistent volume or S3-compatible bucket.
- **Imagery:** original, purpose-built SVG illustrations generated by
  `scripts/generate-images.mjs`, labelled as illustrations on the site — never presented as
  photographs of Anek projects. Real project photographs should replace them when the company
  supplies them.
- **CI/CD:** `.github/workflows/ci.yml` runs lint → typecheck → tests → migrations →
  production build against an ephemeral Postgres, with least-privilege `contents: read`
  permissions.

## Troubleshooting notes (from actual build experience)

- **Node ENOMEM / `uv_os_get_passwd` in restricted sandboxes:** run `payload`, `vitest`,
  `tsx` and `next build` outside the sandbox; these tools need normal OS account access.
- **ESM:** `package.json` sets `"type": "module"`. CMS-side imports use explicit `.ts`
  extensions and relative paths (`allowImportingTsExtensions` is enabled); the Payload CLI
  cannot resolve the `@/` alias, so `cms/` and `scripts/` avoid it.
- **Import map:** `app/(payload)/admin/importMap.js` is generated by the Payload CLI
  (`npm run payload importmap` / during `payload generate:types`). If generation fails with
  ENOMEM, free memory and rerun; this project uses the stock admin UI, so the generated map
  contains only the stock CollectionCards mapping.
- **Vitest is pinned to 3.2.4:** Vitest 5 peer-conflicts with `@types/node@20` in this project.

## Documentation

- [Architecture](docs/architecture/ARCHITECTURE.md) — specification, decisions, open confirmations
- [Roadmap](docs/ROADMAP.md) — completed, in-progress and deferred work
- [Testing](docs/TESTING.md) — what is tested and the recorded local results
- [Security](docs/SECURITY.md) — roles, enquiry protection, secrets, backups
- [User Acceptance Test](docs/USER-ACCEPTANCE-TEST.md) — guided hands-on test guide for the owner
- [Domain and Email Readiness](docs/DOMAIN-EMAIL-READINESS.md) — domain, DNS and email options; decisions requiring approval (nothing purchased)
- [Production Readiness](docs/PRODUCTION-READINESS.md) — costed hosting options and go-live checklist (planning only)
- [Portfolio project record](docs/portfolio/ANEK-WEBSITE-PROJECT.md)
- [CV / LinkedIn evidence summary](docs/portfolio/CV-LINKEDIN-EVIDENCE.md)
- [Screenshots](docs/portfolio/screenshots/) — genuine captures from the running application
