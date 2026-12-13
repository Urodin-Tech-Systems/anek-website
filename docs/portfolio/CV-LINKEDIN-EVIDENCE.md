# CV / LinkedIn Evidence Summary — Anek Construction Website

*For my own use when updating my CV or LinkedIn. Nothing here has been posted anywhere;
each line maps to something verifiable in this repository.*

## Role framing (keep accurate)

Project direction, technical oversight and internal administration for a client website
build delivered with AI-assisted implementation. My established professional background
remains IT systems administration, information systems and infrastructure; this project is
additional, demonstrable software engineering and delivery experience.

## Evidence-backed achievement lines

- Directed and technically oversaw the rebuild of Anek Construction's official website
  (Next.js 16, React 19, TypeScript) from a broken static site into a maintainable,
  CMS-driven application — retaining the existing codebase rather than rewriting it.
- Integrated Payload CMS with PostgreSQL into the Next.js application, including database
  migrations, an idempotent seed, and content collections for projects, services, team,
  testimonials, media and enquiries.
- Designed and verified server-side role-based access control (administrator/editor),
  including env-only administrator bootstrap with no hardcoded credentials; editor-delete
  and anonymous-access denials confirmed by runtime tests (403 responses).
- Replaced a non-functional contact form with a genuine enquiry pipeline: Zod validation,
  honeypot anti-spam, per-IP rate limiting, database persistence, and email notification.
- Configured GitHub Actions CI (least-privilege permissions) running lint, typecheck,
  unit tests, database migrations and a production build against ephemeral PostgreSQL.
- Verified delivery with strict TypeScript, ESLint, 8 unit tests, a passing production
  build, 34 runtime checks, and genuine application screenshots — see
  `docs/TESTING.md` and `docs/portfolio/ANEK-WEBSITE-PROJECT.md` in the repository.

## Suggested one-line LinkedIn / CV entry

"Technical oversight of the Anek Construction website rebuild (Next.js, Payload CMS,
PostgreSQL): CMS integration with role-based access control, secure enquiry handling,
CI/CD and verified production build. Urodin Tech Systems."

## What not to claim

- Do not claim sole authorship of all code (AI-assisted implementation under my direction).
- Do not claim production deployment, business outcomes, user numbers, or client
  testimonials — none exist yet; deployment awaits approval and provisioning.
- Do not describe software engineering as my primary professional identity; frame it as
  additional delivery experience alongside IT systems administration.
