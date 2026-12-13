# Security — access control, abuse protection, operations

## Roles (enforced server-side in Payload access functions, `cms/access.ts`)

| Capability | Administrator | Editor | Public (no account) |
|---|:-:|:-:|:-:|
| Read published projects/services/team/testimonials | Yes | Yes | Yes |
| Read drafts/unpublished content | Yes | Yes (via CMS) | **No** |
| Create/update content | Yes | Yes | No |
| Delete content | Yes | **No (403)** | No |
| Manage users / roles | Yes | No | No (no public registration) |
| Company Information global | Yes | Read-only | Read (published values only) |
| Read/handle enquiries | Yes | Yes | No (403 verified) |
| Media upload/manage | Yes | Yes | No |

Rules worth knowing:

- The **first** user created through the CMS is forced to administrator. After that,
  accounts are created only by administrators inside `/admin`; there is no public sign-up.
- `scripts/create-admin.ts` bootstraps an administrator from environment variables only
  (`ADMIN_NAME/EMAIL/PASSWORD`, gated by `ANEK_BOOTSTRAP_ADMIN=1` set inside the script).
  No credential is hardcoded anywhere; `.env.local` is git-ignored and must never be committed.
- Hiding buttons in the UI is never treated as security: every rule above is a Payload
  access-control function evaluated on the server, and the runtime verification confirmed
  editor-delete (403) and anonymous-enquiry-read (403) behaviour.

## Enquiry abuse protection (`POST /api/contact`)

- Server-side Zod validation of every field; failures return 422 with field errors.
- Honeypot field: bots that fill it are rejected with 422.
- Rate limit: 5 submissions/minute/IP.
- The handler creates the enquiry through Payload with `overrideAccess: false`, so CMS
  access rules apply to the write path as well.
- Success is shown to the visitor only after the API returns 201. Email notification is
  sent only after the enquiry is stored; in development SMTP points at Mailpit
  (127.0.0.1:8025) and no external mail is sent.

## Secrets and configuration

- `PAYLOAD_SECRET` and `DATABASE_URI` come from the environment (`.env.example` documents
  every variable). CI uses a throwaway secret against an ephemeral database.
- GitHub Actions runs with `permissions: contents: read`; no workflow prints secrets.
- Before committing, `git status` was checked so `.env.local`, `.logs/` and uploaded
  `/media/` files stay out of the repository.

## Backups and recovery (to be rehearsed before production)

1. Nightly `pg_dump` of the production database, copied off-server.
2. Backup of the media store (volume or bucket) on the same schedule.
3. Restore drill on staging: `payload migrate`, restore dump, re-seed/fallback check,
   then verify `/admin` login and a test enquiry.
4. Migrations are versioned in `migrations/`; rollback = restore pre-migration dump.

## Known limitations

- The public site navigation/footer also renders around the Payload admin login screen
  (root layout shared). It is cosmetic only; admin authorisation is unaffected. Tidying this
  is cosmetic post-production work.
- No production WAF/rate-limiting at the edge yet — that arrives with the hosting choice.
- Password policy beyond Payload defaults (length enforced by Payload) is not customised.
