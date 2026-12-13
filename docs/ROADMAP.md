# Roadmap — Anek Construction Website

Status is recorded honestly: "done" means implemented **and** verified (see
`docs/TESTING.md`). Production deployment has not happened and requires separate approval.

## Completed

- [x] Discovery and architecture (`docs/architecture/ARCHITECTURE.md` v2.0)
- [x] Repository foundation: isolated Docker dev stack (app 3107, Postgres 5447, Mailpit 8037),
  environment template, strict TypeScript, ESLint clean
- [x] Public website: Home, About, Services (+ detail pages), Projects (+ detail pages),
  Team, Contact, Company Profile (web + downloadable PDF) — all routes verified 200
- [x] Existing Anek logo integrated (nav, footer, favicon)
- [x] Original purpose-built SVG imagery (labelled illustrations, not photographs)
- [x] Google Maps embed + directions using the company's actual Lilongwe coordinates
- [x] Payload CMS: Projects, Services, Team Members, Testimonials, Media, Enquiries,
  Company Information global; administrator/editor roles enforced server-side
- [x] Genuine enquiry handling: `/api/contact` validation, honeypot, rate limiting,
  persistence, email notification via SMTP (Mailpit locally)
- [x] Database migrations + idempotent seed (`npm run seed`)
- [x] Administrator bootstrap script (env-only, no hardcoded credentials)
- [x] Severity-ordered fixes from the earlier audit: dead `/projects/[id]` links removed,
  client-only fake contact form replaced, placeholder map replaced, generic blue gradients replaced
- [x] CI workflow (lint, typecheck, tests, migrate, build) with least-privilege permissions
- [x] Genuine screenshots from the running application (`docs/portfolio/screenshots/`)

## Completed since first writing

- [x] GitHub: `uts` remote added, history-preserving `main` pushed to
  `Urodin-Tech-Systems/anek-website` (personal repository untouched), repository
  description/topics set
- [x] CI green on GitHub after fixing a lockfile gap (`yaml` peer of Vite/Vitest was
  missing from the lockfile; added as an explicit devDependency — no checks disabled)
- [x] Final documentation reconciliation (this file, README, TESTING, SECURITY, portfolio record)

## Remaining before production (requires approval / paid services)

- [x] **Local launch re-activated and re-verified** (Postgres 5447 + Mailpit 8037 + app/CMS 3107): fresh local Administrator/Editor test accounts verified by real logins, editor-permission probes, draft-invisibility, media upload/retrieval, enquiry 201/422 + Mailpit capture — see `docs/TESTING.md`. Owner UAT guide: `docs/USER-ACCEPTANCE-TEST.md`
- [x] Production-readiness plan with costed hosting options written (`docs/PRODUCTION-READINESS.md`) — decisions there still require owner approval; nothing purchased or deployed
- [x] **Final refinements:** marketing hero over the existing featured-project imagery (headline, supporting statement, Explore Our Projects / Our Services CTAs; 6s carousel retained), all four projects marked Completed, Payload/Next.js root-layout separation (`app/(frontend)` + `app/(payload)`) fixing `/admin` hydration/nesting — see `docs/TESTING.md`
- [x] Domain and email readiness plan written (`docs/DOMAIN-EMAIL-READINESS.md`) — primary/alternative domain options, DNS/email architecture, costs; nothing purchased

- [ ] Provision hosting, managed PostgreSQL, persistent media storage, transactional SMTP
- [ ] Domain + DNS + HTTPS; set production environment variables; create production administrator
- [ ] Confirm contact details and seeded project statuses with Anek management
- [ ] Replace illustrative imagery with genuine Anek project/team photographs when supplied
- [ ] Nightly backup schedule (`pg_dump` + media) and a tested restore
- [ ] Licence decision for this public repository (owner decision pending; none applied yet)

## Deferred / possible later

- [ ] Rich-text project case studies and downloadable capability statements per service
- [ ] Public testimonials (collection exists; none published without a genuine source)
- [ ] Multi-language content (no requirement identified)
