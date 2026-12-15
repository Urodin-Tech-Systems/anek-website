# Production Readiness — Anek Construction Website

Planning only. **Nothing in this document has been purchased or deployed.**
The application remains Next.js 16 + Payload CMS 3.80 (integrated at `/admin`)
+ PostgreSQL 16. Since the final-refinements pass, the frontend and Payload
use **separate Next.js root layouts** (`app/(frontend)` for the public site,
`app/(payload)` for `/admin`) so the two document shells never nest — this
removed the admin hydration mismatch and public header/footer leakage. All
four seeded projects are now marked **Completed** (CMS `status` field kept
for future records; `published` remains the separate publication control).
This plan only decides *where* that single application runs.

## 1. What has to be hosted

| Piece | Requirement |
|---|---|
| App (Next.js/Payload, one Node process) | Persistent Node runtime; builds with `npm run build`; serves site + `/admin` + API |
| PostgreSQL 16 | Managed or containerised Postgres; Payload migrations run at deploy |
| Media uploads | Payload local-disk storage by default → needs a *persistent* volume, or move to S3-compatible storage (one config change in `payload.config.ts`, `@payloadcms/storage-s3`) |
| Transactional email | SMTP for the company domain (enquiry notifications); local Mailpit is dev-only |
| Domain + DNS + HTTPS | Apex + `www`, TLS certificate, `NEXT_PUBLIC_SITE_URL=https://<domain>` |
| Backups | Nightly `pg_dump` + media backup, off-server copy, tested restore |

## 2. Options compared

Costs are indicative USD/month at entry tiers (excl. tax), checked against
published list pricing; confirm at purchase time. All options support
PostgreSQL and HTTPS; they differ in media persistence, backup automation and
how much maintenance falls on Anek/UTS.

| | A. Managed combo (recommended entry) | B. Single VPS + Docker Compose | C. All-in-one PaaS (Render/Railway-style) |
|---|---|---|---|
| Shape | Vercel (app) + Neon or Supabase (Postgres) + Cloudflare R2 or S3 (media) + Resend/SES (email) | One Hetzner/Contabo/DigitalOcean VPS running the existing `docker-compose.yml` pattern: app + Postgres + Caddy (HTTPS) + volume for media | One platform account running app + managed Postgres + disk/bucket add-ons |
| Est. recurring cost | ~US$20–45/mo (Vercel Pro ~$20/seat; Neon Launch ~$19 or free tier to start; R2/S3 ~$1–5 at this traffic; Resend free tier 3,000 emails/mo, then ~$20) | ~US$6–15/mo (small VPS) + email free tier | ~US$15–35/mo (app + Postgres instances) |
| PostgreSQL | Managed, point-in-time restore on paid tiers, automated backups | Self-managed — backups are *your* cron job (`pg_dump` script in §5) | Managed, scheduled backups |
| Media storage | S3-compatible bucket (durable, off-server by design) | Persistent disk volume on the VPS — must be included in backups | Attached disk or bucket add-on |
| SSL/HTTPS | Automatic (Vercel / platform) | Automatic via Caddy/Let's Encrypt | Automatic |
| Email delivery | Resend/SES with domain SPF/DKIM | Same SMTP provider needed (a VPS IP alone lands in spam) | Same SMTP provider needed, or platform SMTP add-on |
| Monitoring/maintenance | Provider dashboards, automatic platform patching; app dependencies still yours to update | OS patching, Docker updates, log review, firewall — all yours (or UTS-managed) | Platform patching; instances restart automatically |
| Restore capability | PITR/w backups per provider | Restore drill required (documented in `docs/SECURITY.md`) | Provider snapshots |
| Malawi practicalities | Needs USD card for subscriptions; excellent reliability/uptime; no local server/power issues | Cheapest; data on "your" machine; needs someone to maintain it and a reliable power/connection story if hosted locally — a foreign VPS (EU) avoids local power/ISP issues but adds latency (~150–250 ms, acceptable for this site) | Simple billing, USD card needed |
| Trade-off | More moving parts/accounts, but each is best-in-class and independently replaceable | Lowest cost and simplest mental model; single point of failure and maintenance burden | Middle ground; less control over Postgres/media specifics |

**Recommendation:** **Option A to start** if a USD card is available — Vercel +
Neon (free tier initially, upgrade when enquiry volume grows) + Cloudflare R2
for media + Resend free tier for email ≈ **US$0–25/mo** at launch, scaling to
~US$45/mo. Choose **Option B** instead if Anek prefers owning one server and
UTS will manage updates/backups — ≈ **US$6–15/mo** plus a few hours/month of
maintenance. Either way the domain, database and admin accounts stay in
Anek's name.

## 3. Domain and DNS (decision required) — see `docs/DOMAIN-EMAIL-READINESS.md` for the full domain/DNS/email plan

- **No domain has been purchased.** Confirm the name first (the code assumes
  `anek.mw` as a placeholder in example values only).
- `.mw` registration is handled through Malawi's domain registry channels
  (confirm current registrar pricing/eligibility); a `.com` equivalent is
  typically US$12–18/year. Budget ~US$15–60/year depending on TLD chosen.
- DNS records needed: `A`/`CNAME` for apex + `www` → host, `MX`/`TXT` for
  email (SPF + DKIM from the chosen SMTP provider), TLS certificate via the
  host (automatic on Vercel/Caddy).

## 4. Production environment variables (names only)

From `.env.example` — values are set in the host's secret store, never in Git:

| Variable | Purpose | Notes |
|---|---|---|
| `DATABASE_URI` | PostgreSQL connection string | From Neon/Supabase/VPS Postgres; include SSL params if required |
| `PAYLOAD_SECRET` | Payload session/encryption secret | Fresh random 64-char hex, different from local |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL for metadata/sitemap | `https://<domain>` |
| `SMTP_HOST`, `SMTP_PORT` | Transactional email server | Resend/SES SMTP endpoint |
| `SMTP_FROM` (alias `EMAIL_FROM`) | From address on the company domain | Must pass SPF/DKIM |
| `SMTP_USER`, `SMTP_PASS`, `SMTP_SECURE` | Authenticated provider SMTP credentials / implicit TLS | Set only in production host secrets |
| `ENQUIRY_REPLY_TO` (alias `SMTP_REPLY_TO`) | Reply-to on notification mail | Optional; defaults to provider behaviour |
| `ENQUIRY_NOTIFY_EMAIL` | Inbox receiving enquiry notifications | Confirm the real monitored inbox |
| `ADMIN_NAME/EMAIL/PASSWORD` | One-time bootstrap only | Used once via `npm run create-admin`, then **unset** |

If media moves to R2/S3, add the storage adapter's variables
(`S3_BUCKET`, `S3_REGION`, `S3_ENDPOINT`, `S3_ACCESS_KEY_ID`,
`S3_SECRET_ACCESS_KEY`) at that point — not needed for the VPS/volume option.

## 5. Deployment sequence (when approved)

1. Create accounts (host, database, bucket, email) **in Anek's name**; set §4 env vars in the host UI.
2. Point the domain DNS at the host; wait for HTTPS to issue.
3. Deploy: build `npm run build`, run `npm run payload -- migrate`, then `npm run seed` once.
4. `npm run create-admin` in the server environment; verify `/admin` login; unset `ADMIN_PASSWORD`.
5. Switch media to the bucket/volume; upload approved project/team photographs (`imageKind=photograph`); replace placeholder illustrations.
6. Verify: sitemap, robots, map, enquiry flow end-to-end (real email to the real inbox), `/admin` roles.
7. Backups: enable provider backups **and** schedule nightly `pg_dump` + media sync off-server; perform one full restore drill on a staging instance before calling it done.

## 6. Security & operations checklist (production)

- [ ] Strong unique `PAYLOAD_SECRET`; admin passwords ≥12 chars, stored in a password manager; no public registration (already enforced by the app).
- [ ] Editor/Admin roles already enforced server-side (verified locally — see `docs/TESTING.md`); re-verify on staging.
- [ ] Enquiry endpoint: Zod validation, honeypot, 5/min/IP rate limit already implemented; add host/CDN rate-limiting as a second layer.
- [ ] HTTPS everywhere; security headers from the host (HSTS etc.).
- [ ] Database not publicly exposed (managed Postgres / VPS firewall; app-only access).
- [ ] Dependency updates monthly (`npm audit`, Payload/Next upgrades tested on staging first).
- [ ] Uptime + error monitoring (e.g. host analytics + a free uptime check on `/` and a database backup-success alert).
- [ ] Logs retained off-server per host defaults; review enquiry/admin login failures weekly at first.

## 7. Content confirmations before go-live (from ARCHITECTURE §13)

- [ ] Contact details: phones (+265 999 300 826, +265 888 917 233), email `info@anek.mw`, P.O. Box X92 Lilongwe, office hours Mon–Fri 08:00–17:00 CAT — **confirm all**.
- [ ] Seeded project publication details — all four seeded projects currently have
  `status=completed` (CMS `status` field retained for future records); management
  confirmation of project details and publication permissions is still pending.
- [ ] Genuine project photographs + publication permissions; approved team photographs (replace labelled placeholders).
- [ ] NCIC registration details if to be published; any certifications.
- [ ] Approved company-profile PDF to replace the generated one.
- [ ] Licence decision for this repository (owner decision pending).

## 8. Decisions still requiring approval

1. Domain name and TLD (`.mw` vs `.com`), and who registers/pays.
2. Hosting option A vs B (and the USD payment method for subscriptions).
3. Database + media + email providers (recommendations in §2).
4. Real notification inbox for enquiries and who receives Editor accounts.
5. Go-live content confirmations in §7.

Estimated year-one cost at launch tiers: **domain US$15–60 + hosting
US$0–300** (managed free/low tiers) or **~US$70–180** (VPS). No spend is
recommended until the decisions above are confirmed.
