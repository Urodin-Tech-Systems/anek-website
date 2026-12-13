# Testing — what is verified, and how

All results below were produced by running the commands shown, on this machine, against the
isolated development stack (Postgres on 127.0.0.1:5447, app on 3107). CI repeats the automated
subset on every push; anything marked "runtime" is local-only unless CI output says otherwise.

## Automated checks

| Check | Command | Recorded result |
|---|---|---|
| TypeScript (strict) | `npm run typecheck` | Passes, no errors |
| ESLint | `npm run lint` | 0 problems |
| Unit tests (Vitest 3.2.4) | `npm test` | 8/8 pass — `tests/access.test.ts` (role matrix) and `tests/enquiry-schema.test.ts` (validation) |
| Database migrations | `npm run payload -- migrate` | Applies `migrations/20261213_151015_initial` cleanly to a fresh database |
| Production build | `npm run build` | Passes; all public routes prerender (home, about, services, service/project slugs, team, company profile, contact) |

CI (`.github/workflows/ci.yml`) runs exactly: `npm ci` → lint → typecheck → test → migrate →
build against an ephemeral Postgres 16 service.

## Runtime verification (34 checks, local production server)

A scripted pass against `npm start -p 3107` confirmed:

- Every public route returns 200; the four seeded projects render, including
  `/projects/kasungu-trunk-and-district-roads`.
- The map embed uses the real coordinates (-13.9568278, 33.7629555); no placeholder map,
  no broken image references, no `/projects/1`-style dead links.
- `POST /api/contact`: valid enquiry → 201 and stored; invalid payload → 422; honeypot
  filled → 422.
- CMS auth: administrator login works and carries the admin role; an editor can create
  content but receives 403 on delete; anonymous enquiry reads are denied (403); an
  unpublished project is invisible on the public site.
- `/admin` returns 200 and renders the Payload login.

## Manual / visual checks

- Screenshots in `docs/portfolio/screenshots/` are genuine headless-Chrome captures of the
  running application (desktop 1440px and mobile 390px), taken during this milestone.
- Responsive layouts were checked at the mobile width in that capture set; tablet/desktop
  rely on the same Tailwind breakpoints exercised by the desktop captures.

## Known limitations in test coverage

- No end-to-end browser test suite (Playwright/Cypress) — runtime checks above are scripted
  HTTP-level assertions plus visual captures. Adding Playwright is a sensible next step
  before production.
- Email delivery is verified only against Mailpit (local capture), not a real SMTP provider.
- Backups/restore are documented, not yet rehearsed against production infrastructure.


## Final refinements pass (December 2026)

- Homepage hero (corrected composition): the earlier text-free version was superseded. `HeroCarousel` now shows a concise marketing composition over the existing featured-project artwork — headline "Building with Purpose. Delivering with Excellence.", a one-sentence capability statement, and "Explore Our Projects" (`/projects`) / "Our Services" (`/services`) pill CTAs — with a subtle left scrim (stronger on mobile) for legibility. Carousel timing (6s), pause-on-hover/focus and slide dots retained; baked-in caption text remains removed from the project illustrations so no stray words appear in the artwork itself. Verified on desktop and 390px mobile across all three slides.
- Projects: all four seeded/CMS projects set to `status=completed` (verified in PostgreSQL and on public pages); public "Ongoing" filter chip removed; CMS status field and `published` control unchanged.
- CMS layout: frontend moved to `app/(frontend)` with its own root layout; Payload keeps `app/(payload)` root layout; top-level `app/layout.tsx` removed. Verified: `/`, `/admin`, `/admin/login` (200, single html/body, no public header/footer in admin markup, no hydration errors in browser console).
- Results: TypeScript typecheck pass, ESLint pass, unit tests 8/8 pass, production build pass (Next.js 16 route table shows separate frontend/Payload trees, `/api/contact` distinct from Payload `/api/[...slug]`).
- Roles regression: Administrator/Editor model untouched; admin and editor logins re-verified after the layout change; editor delete/company-info escalation still denied server-side; anonymous enquiry read still denied.
- Enquiry: valid submission returns 201, is stored in CMS, and a notification is captured in Mailpit (SMTP 8025 / UI 8037).
