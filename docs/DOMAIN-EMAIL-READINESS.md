# Domain and Email Readiness - Anek Construction

Planning only. **Nothing has been purchased, registered or configured live.**
Decisions in section 9 require Anek approval before any spend.

## 1. Existing `anek.mw` references - investigation result

`anek.mw` appears in this project only as placeholder company information:
`info@anek.mw` (company email in `lib/content/defaults.ts`), `website@anek.mw`
and `info@anek.mw` defaults in the enquiry notification code
(`cms/collections/Enquiries.ts`), the generated company-profile PDF, and
documentation that records the domain as "TBC".

**Ownership is NOT verified.** No evidence in the project shows Anek controls
registration of `anek.mw`, and live DNS/WHOIS lookup was not available from
the preparation environment. Do not assume `anek.mw` is registered to Anek or
available. First step (no cost): check the current status with the Malawi
registry (.mw ccTLD, MWIX) or an accredited .mw registrar, and ask Anek
management whether any historic registration exists.

## 2. Domain recommendations

| Option | Role | Rationale | Indicative cost* |
|---|---|---|---|
| `anek.mw` | Primary target **if verified available or already Anek-controlled** | Shortest, national identity, matches existing stationery references | Confirm with .mw registrar; budget roughly US$30-60/year |
| `anekconstruction.com` | Alternative / recommended defensive second registration | Unambiguous full company name worldwide; strongest perceived professionalism for email; portable between registrars | Typically US$12-18/year first year and renewal at major registrars |

*Indicative only - confirm live price at registration; do not treat as a quote.

Recommendation: verify `anek.mw` first. If it is unavailable, controlled by a
third party, or priced unreasonably, adopt `anekconstruction.com` as primary.
Whichever is primary, registering the other defensively (if budget allows)
prevents confusion and protects email identity. Availability of either name
is **not claimed** in this document - verify at a registrar checkout before
presenting availability to Anek.

Registrar recommendation: register the .com (if chosen) through the same
provider that will manage DNS (below) so registration, DNS and renewal sit in
one Anek-owned account. For a .mw name use an MWIX-accredited registrar.
The account must be created in **Anek's** name with Anek-controlled email
recovery; UTS is given delegated admin access only.

## 3. Separation of concerns (target architecture)

- **Domain registration** - Anek-owned registrar account (renewals paid by Anek).
- **DNS management** - centrally in that registrar/DNS account (recommended:
  Cloudflare free-tier DNS, which supports DNSSEC and is registrar-portable).
  Cloudflare is also a .com registrar option if Anek wants one account.
- **Website hosting** - independent of both (see `docs/PRODUCTION-READINESS.md`):
  managed app hosting (Option A, recommended) or a VPS with Caddy (Option B).
- **Business email** - independent provider (section 5), so email survives a
  hosting change and vice versa.
- **UTS role** - authorised technical administrator (delegated access only);
  UTS never owns the domain, DNS zone or mailboxes.

## 4. DNS record checklist (values supplied by chosen providers - not invented here)

| Record | Purpose | Supplied by |
|---|---|---|
| A / CNAME (apex + `www`) | Website + HTTPS | Website host |
| CAA | Restrict certificate issuance to chosen CAs (recommended) | Host/DNS admin at go-live |
| MX (3 records typical) | Business email routing | Email provider |
| TXT SPF (`v=spf1 include:... -all`) | Anti-spoofing for outbound mail | Email provider |
| TXT DKIM selectors (provider-generated) | Mail signing | Email provider |
| TXT DMARC (`_dmarc`, start `p=none` monitoring, move to quarantine/reject) | Alignment/enforcement policy | Anek decision, DNS admin applies |
| Provider verification TXT (Workspace/365/host) | Domain ownership proof | Each provider at setup |
| Autodiscover/SRV (if provider requires, e.g. Outlook) | Mail client auto-config | Email provider |

Apply in order: verify domain with email provider -> publish MX/SPF/DKIM ->
send test mail -> publish DMARC `p=none` -> review reports 2-4 weeks ->
tighten DMARC. Never publish guessed record values.

## 5. Business email structure

Recommended provider: **Google Workspace Business Starter** if Anek wants
Gmail familiarity, Drive and calendar (indicative US$7/user/month billed
annually; confirm current pricing). Lower-cost alternative: **Zoho Mail
Standard** (indicative US$1-4/user/month) or Microsoft 365 Business Basic
if Anek already uses Microsoft tools. Decision required (section 9).

Suggested initial arrangement on the chosen domain:

| Address | Type | Why |
|---|---|---|
| `info@<domain>` | Independent mailbox (paid seat) | Public contact address; must be monitored |
| `enquiries@<domain>` | Independent mailbox (paid seat) **or** alias to info@ at launch | Website notifications land here (`ENQUIRY_NOTIFY_EMAIL`); separate seat once volume/confidentiality needs grow |
| `accounts@<domain>` | Alias/forward to the accounts mailbox holder | Avoids a seat for a low-volume functional address |
| `admin@<domain>` | Alias to the domain/DNS admin mailbox | Receives registrar/provider notices; never a person's only copy |

Initial paid seats: 2 (info + enquiries, or info + accounts owner) =
about US$14/month on Google Workspace Starter, less on Zoho. Add seats per
person as needed; aliases are free on all three providers above.

## 6. Website enquiry integration (already implemented, provider-replaceable)

The database (`enquiries` collection) is the authoritative record. Email is
notification only: if sending fails, the enquiry is still stored and logged.
Locally, Mailpit (SMTP 127.0.0.1:8025, UI http://127.0.0.1:8037) captures all
notification mail - no real email is sent in development.

Environment variables (see `.env.example`):

| Variable | Purpose |
|---|---|
| `SMTP_HOST`, `SMTP_PORT` | Provider SMTP endpoint (Mailpit locally) |
| `SMTP_USER`, `SMTP_PASS` | Authenticated sending mailbox credentials (optional locally) |
| `SMTP_SECURE` | `true` for implicit TLS (port 465); STARTTLS otherwise |
| `SMTP_FROM` (alias `EMAIL_FROM`) | Sender on the company domain, e.g. `website@<domain>` - must pass SPF/DKIM |
| `ENQUIRY_NOTIFY_EMAIL` | Inbox receiving notifications, e.g. `enquiries@<domain>` |
| `ENQUIRY_REPLY_TO` (alias `SMTP_REPLY_TO`) | Reply-to for notification mail |

At go-live this is pointed at the section 5 provider with app-specific
credentials; no code change is needed to switch providers.

## 7. Cost summary (indicative, USD, confirm at purchase)

| Item | Estimate |
|---|---|
| Domain (.com) | US$12-18/year |
| Domain (.mw, if adopted) | ~US$30-60/year, confirm |
| DNS (Cloudflare) | US$0 (free tier) |
| Email, 2 seats | Google Workspace ~US$14/month; Zoho ~US$2-8/month |
| Year 1 domain+email | roughly US$150-250 (Workspace) or US$50-120 (Zoho), excl. hosting (see PRODUCTION-READINESS) |

## 8. Recommended implementation sequence (after approval)

1. Verify `anek.mw` status; check availability/pricing of primary + defensive names.
2. Create registrar + DNS accounts in Anek's name; register chosen domain(s); enable registrar lock + MFA.
3. Delegate UTS admin access in writing; UTS does not take ownership.
4. Buy email seats; create mailboxes/aliases (section 5); verify domain.
5. Publish MX/SPF/DKIM; test sending/receiving; publish DMARC `p=none`.
6. Point website host DNS (A/CNAME) + HTTPS; set section 6 env vars to the real provider (staging first).
7. End-to-end enquiry test to the real `enquiries@` inbox; keep DB as record of truth.
8. Monitor DMARC reports 2-4 weeks, then tighten to quarantine/reject.

## 9. Decisions requiring Anek approval

1. Primary domain after availability check (`anek.mw` vs `anekconstruction.com`), and whether to register both.
2. Registrar/DNS account holder details (must be Anek-owned) and renewal payer.
3. Email provider (Google Workspace vs Zoho vs Microsoft 365) and initial paid seats.
4. Who owns/monitors `info@`, `enquiries@`, `accounts@`, `admin@`.
5. DMARC tightening timetable.
6. Budget approval for the figures in section 7 (no spend before this).
