# Anek Construction Website — Project Record

*A developer-facing record of this project. The public website itself speaks only for
Anek Construction; this document is not part of the site.*

## Context and purpose

Anek Construction is a Malawi-based construction and civil engineering company (founded
2008, NCIC-registered as stated in its existing information). Its earlier website had real
content but was not functional as a client-facing asset: the contact form only showed a
success alert and sent nothing, project links pointed to routes that did not exist, images
referenced missing assets, the map embed was a placeholder, and every content change needed
a developer editing source code. This project rebuilds the site on the existing Next.js
foundation and turns it into a maintainable company website with its own CMS.

## My responsibilities

The organisation owns the website and its content. Anek's management owns company facts
(services, projects, team, contact details). My role on the project: project direction and
technical oversight as an internal administrator-to-be, requirements and architecture
decisions (including the corrected `docs/architecture/ARCHITECTURE.md`), review of the
implementation approach, and acceptance of the finished system for handover to internal
administration. Parts of the implementation were produced with AI coding assistance under
that direction; I do not claim sole authorship of every line. What I can evidence is the
engineering judgement around the work: stack retention instead of a rewrite, the CMS choice,
the access-control model, and the insistence on verified, honest delivery (real enquiry
storage, real CI, real screenshots, no invented project facts).

## Architecture and technologies

- Next.js 16.2.3 / React 19 / TypeScript strict, App Router, Server Components by default.
- Payload CMS 3.80 embedded in the same Next.js app (`/admin`), PostgreSQL 16 via Drizzle,
  migrations in `migrations/`.
- Tailwind CSS 4, shadcn/ui + Radix, Framer Motion, Lucide icons (existing stack retained).
- Content collections: Projects, Services, Team Members, Testimonials, Media, Enquiries,
  plus a Company Information global. Public pages read through the Payload Local API with a
  seeded-defaults fallback so CI (unseeded DB) still renders a correct site.
- Enquiries: `POST /api/contact` — Zod validation, honeypot, 5/min/IP rate limit, stored via
  Payload with access control on, email notification after storage (Mailpit locally).
- Isolation: app 3107, Postgres 5447, Mailpit 8037/8025 — chosen to avoid other projects.
- CI: GitHub Actions — lint, typecheck, Vitest unit tests, migrations, production build on
  every push/PR, least-privilege permissions.

## Key engineering decisions and challenges

1. **Retain the existing Next.js stack** rather than rewrite. The audit found broken features,
   not a broken foundation.
2. **Payload over alternatives:** it runs inside the existing Next.js app, gives first-class
   role-based access control and migrations against one PostgreSQL database, and avoids a
   second service to operate — the right operational weight for a company website.
3. **`/api/contact`, not `/api/enquiries`:** the obvious name would shadow Payload's own
   collection GET endpoint. Caught in verification and fixed.
4. **Payload CLI `ENOMEM` generating `importMap.js`:** traced to sandbox resource limits
   (tools needing OS account access failed there generally), resolved by running the real CLI
   in a normal environment; the generated map contains only the stock admin mapping because
   the admin UI is uncustomised. Documented in README troubleshooting.
5. **ESM + Payload CLI:** `"type": "module"` plus the CLI's inability to resolve `@/`
   required explicit `.ts` extensions and relative imports on the CMS side.
6. **Turbopack/externals:** `serverExternalPackages` for Payload/Drizzle/esbuild made the
   Next 16 production build reliable.
7. **Imagery honesty:** no usable project photographs were available, so original SVG
   illustrations are generated (`scripts/generate-images.mjs`) and labelled as illustrations
   on the site. They are never presented as photographs of Anek projects, and replacing them
   with genuine photos is a one-step CMS media swap.

## Verified features (evidence, not claims)

- TypeScript strict + ESLint: clean. Vitest: 8/8 unit tests (access matrix, enquiry schema).
- Production build passes with all routes prerendering; migrations apply to a fresh database.
- 34 runtime checks against the production server: all pages 200, valid enquiry 201/stored,
  invalid and honeypot submissions 422, editor delete 403, anonymous enquiry reads 403,
  unpublished content hidden publicly, real map coordinates, no dead project links.
- CI workflow present and scoped (`contents: read`); results on the Actions tab of the repo.
- Details and commands: [`docs/TESTING.md`](../TESTING.md),
  [`docs/SECURITY.md`](../SECURITY.md), [`docs/ROADMAP.md`](../ROADMAP.md).

## Screenshots (genuine captures of the running app)

Stored in [`screenshots/`](screenshots/), captured with headless Chrome from the local
production server during the final milestone:

- `01-home.png` — homepage hero and introduction
- `02-services.png` — services listing
- `03-projects.png` — project portfolio listing
- `04-project-detail.png` — individual project page (Kasungu Trunk and District Roads)
- `05-cms-login.png` — Payload CMS login at `/admin`
- `06-contact.png` — contact page with enquiry form and map
- `07-mobile-home.png` — homepage at mobile width (390px)

## Current status and what remains before production

Implemented and verified locally; pushed to the UTS organisation repository with CI.
Production deployment has **not** occurred and needs approval: hosting/database/media/email
provisioning, domain/DNS/HTTPS, confirming contact details with Anek management,
supplying genuine project/team photographs, and rehearsing a backup restore. All four
seeded project records currently have `status=completed`; management confirmation of
project details and publication permissions remains a separate pending pre-launch
activity and is not implied by that seeded status. That checklist is in the README's
deployment section and `docs/ROADMAP.md`.

## Personal note on scope

This project is additional demonstrable software-delivery experience. My established
professional background is IT systems administration, information systems and infrastructure;
this website does not redefine that, and this record does not inflate it. See
[`CV-LINKEDIN-EVIDENCE.md`](CV-LINKEDIN-EVIDENCE.md) for a concise, evidence-backed summary
suitable for adapting into a CV or LinkedIn profile.
