# ANEK CONSTRUCTION WEBSITE — ARCHITECTURE & FUNCTIONAL REQUIREMENTS

**Version:** 2.0 (corrected after repository discovery, 2026-12-13)
**Status:** Implemented and verified locally — production deployment has not been
performed and remains pending separate approval and provisioning (see §10 and §13)
**Local directory:** `C:\Users\fortu\UTS\Projects\anek-website`
**GitHub (UTS):** `https://github.com/Urodin-Tech-Systems/anek-website`
**Personal repository (preserved, untouched):** `https://github.com/fortunembwana/anek-construction`

> Corrections from v1.1: project associations below are the verified company records
> (see §2.2) — they are presented as Anek projects without generic "unverified"
> disclaimers. Missing details (dates, values, endorsements) are simply not published.
> Document directory is `docs/architecture/`. The supplied Google Maps coordinates
> and short place URL replace the former placeholder embeds. Kasungu Trunk and
> District Roads is a first-class project record (v1 code mentioned it only as a
> service example and omitted it from the portfolio).

---

## 1. Project overview

The Anek Construction website is the company's official public platform:
corporate identity, services, project portfolio, team, company profile and
enquiry handling — administered through a CMS by authorised internal staff
with no code changes for routine content updates.

Business objectives: credible corporate presence; clear services; organised
completed portfolio (all four current projects Completed) with individual project pages; accessible
quotation/enquiry channel with genuine backend processing; search visibility;
content maintainable by internal administrators/editors.

Principles: Server Components by default; server-enforced permissions;
no fabricated facts (no contract values, dates, endorsements or invented
qualifications); original imagery labelled honestly (illustrations are never
presented as documentary photographs); sustainable, low-cost operations.

## 2. Verified company content foundation

- **Founded:** 2008. **Registered:** National Construction Industry Council (NCIC), as stated in existing company information.
- **Mission:** Safely deliver projects on time and within budget while benefiting customers, employees and communities.
- **Vision:** Become Malawi's most trusted construction partner, recognised for excellence, innovation and reliability.
- **Team:** Andy Koloko (Managing Director); Allan Kaukonde (Quantity Surveyor); Emmanuel Thawani (Contracts Manager); Evance Nkorongo (Quantity Surveyor). Descriptions are limited to the existing record; no qualifications are invented. Team visuals are labelled placeholders pending approved photographs.

### 2.1 Services (existing verified catalogue)

1. **Civil Works** — earthworks, concrete works, sewer systems, roads and bridges.
2. **Building Construction** — commercial buildings, schools, institutional infrastructure.
3. **Steel Container Installations** — plinth construction, steel container installation.
4. **Road Maintenance** — drainage, grading, road repairs.
5. **Supply and Installation** — quarry stone, sand, structural components.

Each service has `/services` (list) and `/services/[slug]` (detail) pages.

### 2.2 Projects (verified records)

| Slug | Project | Category | Location |
|---|---|---|---|
| `lilongwe-water-board-data-center` | Lilongwe Water Board Data Center — steel container plinth | Steel Container Installations | Lilongwe |
| `sewerage-network-projects` | Sewerage Network Projects | Civil Works | Malawi |
| `girls-secondary-school-chiwembu` | Girls Secondary School at Chiwembu Village | Building Construction | Chiwembu Village |
| `kasungu-trunk-and-district-roads` | Kasungu Trunk and District Roads | Road Maintenance | Kasungu |

Each project supports title, slug, category, status (Completed/Ongoing in CMS; all four
seeded projects currently have `status: "completed"` in `lib/content/defaults.ts`,
which `scripts/seed.ts` writes unchanged), location, client (only where publication
is authorised — currently Lilongwe Water Board), summary, description, scope of work,
main image with an explicit `imageKind` (illustration vs photograph), featured flag,
publication flag and display order. Financial amounts and confidential details are
never published. Management confirmation of project details and publication
permissions remains a separate pre-launch activity (see §13); the seeded
`status=completed` values do not imply that all company approvals have been obtained.

### 2.3 Contact (to confirm before production)

P.O. Box X92, Lilongwe, Malawi · +265 999 300 826 · +265 888 917 233 · info@anek.mw
Office hours Mon–Fri 08:00–17:00 CAT (confirm). Location:
Google Maps place `Anek+Construction`, coordinates **-13.9568278, 33.7629555**
(place URL v1.1 §3.6). The site embeds `maps?q=<lat>,<lng>&z=17&output=embed`
and links "Get directions" to the supplied place URL.

### 2.4 Company profile

`/company-profile` web page **and** downloadable PDF (`/company-profile.pdf`,
generated by `npm run generate:profile`). The CMS media library is the system
of record for future approved profile files; replace the public PDF when a new
approved version is issued.

## 3. Public website structure

| Route | Purpose |
|---|---|
| `/` | Hero (featured-project carousel, pause-on-hover, keyboard-accessible dots), introduction, services, featured projects, mission/vision, approved testimonials, CTA |
| `/about` | Background, mission/vision, values, team preview |
| `/services`, `/services/[slug]` | Service catalogue and detail pages with related projects |
| `/projects`, `/projects/[slug]` | Portfolio with a Completed status filter chip and category filters (`?status=completed`, `?category=` supported server-side), detail pages with scope, JSON-LD |
| `/team` | Dedicated team page (v1 embedded team only inside About) |
| `/company-profile` | Profile page + PDF download |
| `/contact` | Contact details, map + directions, genuine enquiry form |
| `/admin` | Payload CMS (staff only) |

Navigation: Home, About, Services, Projects, Team, Company Profile, Contact.
Unknown routes render `app/(frontend)/not-found.tsx`; `app/(frontend)/loading.tsx`
provides skeletons. The Payload admin uses its own separate root layout under
`app/(payload)/`, so the public header/footer do not render around `/admin`.

## 4. CMS (Payload CMS + PostgreSQL)

### 4.1 Decision

**Payload CMS 3.80 integrated into the same Next.js 16 application**, with
PostgreSQL via `@payloadcms/db-postgres`. Rationale: single deployable app,
typed collections, built-in auth with server-side access control, local API
for seeding/enquiries, no separate CMS service to operate or pay for.
Alternatives considered: Directus/Strapi (accurate but a second service to
host/patch), Sanity (hosted, recurring cost + vendor lock-in for uploads),
Keystatic/Tina (git-based — poor fit for enquiry persistence and non-technical
enquiry handling), WordPress headless (heavier attack surface and ops burden).
Payload was verified against Next 16.2.3/React 19 during implementation.

Collections (`cms/collections/`): **Users** (auth, role), **Media** (alt text
required, credit field), **Projects**, **Services**, **Team Members**,
**Testimonials**, **Enquiries**. Global: **Company Information**.
Media is stored on local disk in development (`media/` volume in production —
mount a persistent volume or adopt S3-compatible storage before scaling).

### 4.2 Roles and access control (server-side, Payload access functions)

- **Administrator** (`role=admin`): full access — all collections CRUD, delete,
  user management and role assignment, company-info/settings updates, media delete.
- **Editor** (`role=editor`): create/update content collections and media,
  read/manage enquiries; cannot delete records, manage users, or change
  system/company settings.
- **Public:** read only `published=true` records (enforced via
  `publishedOnlyWhere` in `lib/access.ts`); create enquiries only.
- **First administrator:** Payload's first-user flow forces `admin` when no
  users exist. `scripts/create-admin.ts` (env vars `ADMIN_NAME/ADMIN_EMAIL/
  ADMIN_PASSWORD`, min 12 chars, refuses overwrites) is the supported
  bootstrap. No credentials are hardcoded; public registration is disabled
  after the first user (create access requires admin or zero users), and
  non-admin creation is forced to `editor`.

### 4.3 Enquiries

`POST /api/contact` (a dedicated route, deliberately separate from Payload's
`GET /api/enquiries` admin endpoint so the two do not shadow each other)
validates server-side with Zod (`lib/enquiry-schema.ts`:
name, email, optional phone/organisation, category incl. quotation, subject,
message limits), honeypot spam field, per-IP in-memory rate limit (5/min —
replace with a shared store if scaled horizontally), then creates the Payload
`enquiries` record with `overrideAccess:false` (public create access + hooks).
An after-change hook emails the enquiry via SMTP when configured (Mailpit in
dev) — email failure never loses the stored enquiry. The UI shows success
**only** after the API returns 201.

## 5. Technical architecture

| Layer | Choice |
|---|---|
| Framework | Next.js 16.2.3 App Router, React 19.2.4, TypeScript strict |
| Styling | Tailwind CSS 4, shadcn/ui (button/card/dialog), Radix, lucide-react |
| Animation | framer-motion installed for restrained client animations (carousel is CSS/React-state based) |
| CMS/API | Payload CMS 3.80 (REST + Local API), lexical editor available |
| Database | PostgreSQL 16 (`public` schema), Drizzle via Payload adapter, committed migrations |
| Images | `next/image`; original SVG illustrations in `public/images/`; CMS media via Payload/sharp |
| Validation | Zod server-side |
| Tests | Vitest unit tests (`tests/`); ESLint (core-web-vitals + TS); `tsc --noEmit` |

Server Components are the default. Client Components are limited to:
`Navbar` (mobile menu), `HeroCarousel`, `ContactForm`, shadcn primitives.
Dynamic routes use Next 16 form: `params: Promise<{ slug: string }>` with
`await params`, plus `generateStaticParams`/`generateMetadata`
(per installed docs under `node_modules/next/dist/docs/`).

Content data layer (`lib/data.ts`): reads Payload via the Local API with
`overrideAccess:true` after applying the same published-only constraints;
falls back to checked-in seed-equivalent defaults (`lib/content/defaults.ts`)
when no database is configured so builds/previews never hard-fail. The
database is the production source of truth.

## 6. Visual identity & imagery

- Palette: deep navy `#0b2f4a`, construction orange `#f26b1d`, warm cream
  `#f7f2e7`, white. No generic blue gradients (retained only as subtle scrims
  over hero imagery for legibility).
- **Logo:** `components/Anek word logo.png` (500×500, white wordmark on navy)
  moved to `public/images/anek-logo.png` and `app/icon.png` (favicon); used in
  navbar, footer, profile and metadata icons.
- **Imagery:** 15 original flat-style SVG illustrations generated by
  `scripts/generate-images.mjs` (hero, about, 5 services, 4 projects, 4 team
  placeholder initials). Project illustrations are labelled "Illustration" on
  cards and detail pages and are never presented as photographs. Replace with
  real Anek photographs (uploaded via CMS media, `imageKind=photograph`) when
  supplied. Team placeholders carry "Photo to be replaced" text.

## 7. Contact & enquiry processing

Fields: name*, email*, phone, organisation, category (general/quotation/
partnership/other), subject*, message*. Quotation requests use the same form
with category=quotation; document uploads are **not** offered until validated
secure upload storage exists. See §4.3 for processing guarantees.

## 8. SEO, performance, accessibility

- Per-page metadata (title template, descriptions), Open Graph, `metadataBase`
  from `NEXT_PUBLIC_SITE_URL`, XML sitemap (`app/sitemap.ts`, includes CMS
  slugs), `robots.ts` (disallows `/admin`, `/api`), project JSON-LD, descriptive
  alt text everywhere, lazy-loaded below-fold images, responsive `sizes`.
- Accessibility: semantic landmarks, skip-visible focus states (Tailwind/
  shadcn defaults), labelled form controls with `aria-live` feedback, carousel
  pause-on-hover + labelled controls, `aria-current` navigation, WCAG 2.2 AA
  contrast targets (navy/cream/orange checked).

## 9. Security & operations

- Secrets only via env vars (`.env.local`, gitignored); `.env.example` documents
  every variable. `PAYLOAD_SECRET` required. HTTPS + security headers at the
  hosting layer (see deployment notes in README). Uploads: Payload/sharp
  processing, alt text required; enquiry uploads not accepted. Passwords:
  Payload auth hashing; admin passwords min 12 chars at bootstrap.
- Backups: scheduled `pg_dump` of the `anek` database + media volume snapshot;
  restore drill documented in README. Monitor `/admin` login failures via host logs.
- Environments: local Docker (Postgres `127.0.0.1:5447`, Mailpit UI
  `127.0.0.1:8037`/SMTP `8025`, app `3107`) isolated by project/container names
  `anek-website-*`; CI uses an ephemeral Postgres service; production is a
  separate deployment (owner-managed hosting, domain `anek.mw` TBC).

## 10. Hosting recommendation (pending approval — nothing deployed)

Single-origin deployment: Next.js/Payload app + managed PostgreSQL (e.g.
Neon/Supabase/RDS free-to-low tier) + persistent media volume or S3-compatible
bucket, transactional email via the domain's SMTP/SES/Resend, domain DNS at the
registrar with HTTPS. Estimated running cost: near-zero on entry tiers; the
company retains ownership of domain, database and admin accounts. Do not deploy
or buy services without written approval.

## 11. Quality assurance

CI (`.github/workflows/ci.yml`, least-privilege `contents: read`): npm ci →
lint → typecheck → Vitest → Payload migrations against ephemeral Postgres →
production build, on pushes to `main` and pull requests.
Manual QA: responsive layouts, CMS CRUD + role matrix, enquiry happy/spam/error
paths, map/directions, PDF download, sitemap/robots, broken-link sweep.

## 12. GitHub strategy (executed)

Local `main` kept `origin` = personal repo untouched; UTS added as
second remote `uts`; history pushed non-force to the empty
`Urodin-Tech-Systems/anek-website` `main`. No force-push, no history rewrite,
no duplicate repositories. Subsequent work: feature branches + PRs to `main`.

## 13. Outstanding confirmations (content, not blockers for build)

1. Contact details (phones, email, postal address, office hours) — confirm before production.
2. Project publication details — all four seeded projects currently have
   `status: "completed"`; management confirmation of project details (including any
   dates, locations, clients and scope beyond the verified records) and publication
   permissions is still pending. Do not treat the seeded completion status as company
   approval to publish.
3. Approved team photographs; actual project photographs + permissions.
4. NCIC registration number/details if to be published; any certifications.
5. Domain/DNS ownership (`anek.mw`?), hosting + database + email provider choices and budget approval.
6. Approved company-profile PDF source file to replace the generated one.

## 14. Acceptance criteria

1. All routes in §3 render responsively with working navigation and no broken image references.
2. CMS administrators/editors manage every collection at `/admin` without code changes; permissions enforced server-side.
3. Enquiries persist in the database, notify by email when SMTP is configured, and success is shown only after acceptance.
4. Map embed + directions use the supplied coordinates/place URL.
5. `npm run lint`, `npm run typecheck`, `npm run test`, migrations and `npm run build` pass; GitHub Actions green.
6. Personal repository unchanged; UTS repository contains the project with history preserved.

## 15. Architectural decisions

| Decision | Status |
|---|---|
| Retain existing Next.js app (no rewrite) | Implemented |
| Payload CMS 3.80 + PostgreSQL in-app | Implemented (verified on Next 16.2.3) |
| Existing Anek logo as public asset + favicon | Implemented |
| Original generated illustrations, honestly labelled | Implemented |
| Dedicated `/team` and `/company-profile` (+PDF download) | Implemented |
| File-based content fallback when DB unavailable | Implemented (dev/build safety) |
| Production hosting/domain/email provider | Pending approval (§10, §13) |
| Contact/project-status confirmations | Pending management (§13) |
