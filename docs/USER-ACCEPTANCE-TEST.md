# Anek Construction Website — User Acceptance Test (UAT) Guide

This guide is for **you** (the person testing the finished system) — no terminal
or programming knowledge needed. Follow the steps in order, tick off the
checklist at the end, and note anything that doesn't match the "Expected" text.

**Important:** anything you create for testing must start with **[UAT TEST]** —
for example `[UAT TEST] Boundary Wall` — so genuine company content is never
confused with test content. Section F explains how to remove test records.

---

## A. Accessing the system

| What | Address |
|---|---|
| Public website | http://localhost:3107 |
| CMS administration | http://localhost:3107/admin |
| Test-email inbox (local only) | http://localhost:8037 |

1. Open your browser and go to **http://localhost:3107** — you should see the
   Anek Construction homepage.
2. Go to **http://localhost:3107/admin**. If you are signed out you will see a
   login form ("Sign in"). Enter the **Administrator** email and password from
   the completion report handed to you, then click **Log in**.
3. **Signing out:** click your account/avatar at the top-right of the CMS, then
   choose **Log out**. You should return to the login screen.
4. **If a test password stops working:** sign in as the Administrator, open
   **Users** in the left menu, click the person's name, type a new password in
   the Password field, and Save. (A forgotten *Administrator* password must be
   reset by whoever set up the local system — ask them to re-run the local
   test-account setup. There is deliberately no public "register" or
   self-service sign-up.)

---

## B. Administrator test (≈30 minutes)

You are now signed in as Administrator.

1. **Dashboard** — After login you should see the Payload CMS dashboard listing
   the content collections: **Projects, Services, Team Members, Testimonials,
   Media, Enquiries, Users**, and **Company Information** under Globals.
   *Expected: all of these are visible.*

2. **Create a new project** — Click **Projects → Create**, then fill in:
   - Title: `[UAT TEST] Boundary Wall`
   - Slug: `uat-test-boundary-wall` (lowercase, hyphens only)
   - Category: `Civil Works`; Status: `Ongoing`; Location: `Lilongwe (UAT test)`
   - Summary: `UAT test project — safe to delete.`
   - Description: `Created during user acceptance testing.`
   - Scope: click **Add** and enter `UAT verification only`
   - Image: click the Image field, choose **Upload**, pick any image file from
     your computer (e.g. a photo), and give it a text **Alt** description such
     as `[UAT TEST] sample image`.
   - Image kind: `Illustration` (unless your file is a real Anek photograph)
   - **Leave `Published` unticked for now.** Click **Save/Create**.
   *Expected: a confirmation appears and the project exists in the list.*

3. **Confirm the draft is hidden** — In a separate browser tab (or a private
   window, so you are not signed in), visit
   http://localhost:3107/projects/uat-test-boundary-wall and also
   http://localhost:3107/projects .
   *Expected: the project page shows a "not found" page and the project does
   **not** appear in the Projects listing. Its title must not be visible.*

4. **Publish it** — Back in the CMS, reopen the `[UAT TEST] Boundary Wall`
   project, tick **Published**, and Save. Refresh the public pages from step 3.
   *Expected: the project now appears in the Projects listing and its own page
   opens showing the title, location, summary, scope item and image.*

5. **Edit an existing (real) project** — Open the real project
   **Kasungu Trunk and District Roads**, change nothing except adding
   `[UAT TEST]` to the end of its Summary, Save, refresh the public page, then
   remove the `[UAT TEST]` text again and Save.
   *Expected: the change appears publicly, then disappears after you revert it.*

6. **Upload and assign a project image** — Open **Media → Upload/Create**,
   upload a different image with an Alt text, Save. Then open your
   `[UAT TEST]` project, set its Image to this new media item, Save, and
   refresh the public page.
   *Expected: the public page shows the new image.*

7. **Create and edit a service** — **Services → Create**: Title
   `[UAT TEST] Drainage Cleaning`, Slug `uat-test-drainage`, Short and
   Description one or two sentences, Includes: add one item, Image: pick any
   uploaded image, Order `99`, tick **Published**, Save.
   *Expected: it appears under http://localhost:3107/services and its detail
   page opens. Untick Published, Save, refresh — it should disappear.*

8. **Team members** — **Team Members**: edit any member's Bio by appending
   `[UAT TEST]`, Save, check http://localhost:3107/team , then revert the text.
   *Expected: change visible on /team, then gone after reverting.*

9. **Company information** — Open **Company Information** (Globals). Temporarily
   append `[UAT TEST]` to the Tagline, Save, refresh the homepage/footer area
   where contact details appear, then remove the text and Save again.
   *Expected: the site reflects the edited company details (administrators
   only can edit this).*

10. **Testimonials** — **Testimonials → Create**: Quote
    `[UAT TEST] The team delivered on time.` Attribution `[UAT TEST] Site Agent`.
    Tick **Approved** and **Published**, Save, refresh the homepage.
    *Expected: the testimonial appears only when **both** boxes are ticked.
    Untick one, Save, refresh to confirm it disappears; then delete this test
    testimonial (see Section F).*

11. **Media library** — Open **Media**. *Expected: you can see the uploaded
    images with their Alt text; clicking one shows its details. Remember:
    always provide Alt text — it describes the image for visually impaired
    visitors and search engines.*

12. **Review enquiries** — Submit a test enquiry from the public contact page
    (http://localhost:3107/contact) using your own name and the subject
    `[UAT TEST] enquiry`. Then in the CMS open **Enquiries**.
    *Expected: your enquiry is listed with name, email and subject. Open it,
    change Status to `read`, Save. A copy of the email also appears in the
    local test inbox at http://localhost:8037 — confirming email notification
    works (no real email is sent locally).*

13. **Manage an Editor account** — **Users → Create**: name `[UAT TEST] Editor`,
    an email you control, a password of at least 12 characters, Role =
    **Editor**. Save. Sign out, sign in with this new account and confirm you
    reach the CMS. Sign out and back in as Administrator.
    *Expected: the Editor can sign in but sees fewer controls (Section C).*

---

## C. Editor permission test

Sign out, then sign in with the **Editor** test account (details in the
completion report, or the one you created in B13).

| # | Try this | Expected result |
|---|---|---|
| 1 | Open **Projects**, create a draft `[UAT TEST] Editor draft`, Save | **Allowed** — Editor can create content. It must NOT appear publicly (leave Published unticked). |
| 2 | Try to **delete** any project/service/enquiry/media record | **Not allowed** — there is no working delete option for Editors; deletion is Administrator-only. |
| 3 | Open **Enquiries** | **Allowed to read and update Status** (Editors handle incoming enquiries) — but not to delete them. |
| 4 | Open **Company Information** and try to change a field and Save | **Not allowed** — Company Information is Administrator-only; saving is refused. |
| 5 | Open **Users** | **Not allowed to manage accounts** — you cannot create users, delete users, or change anyone's role. |
| 6 | Open your own account and try to change your Role to Administrator | **Not allowed** — the role cannot be changed by an Editor; you remain Editor after saving/signing in again. |
| 7 | Sign out completely, then visit http://localhost:3107/admin | **Blocked** — you get the login screen; the CMS is staff-only. |
| 8 | (Public check) As a signed-out visitor, try to view CMS data such as http://localhost:3107/api/enquiries | **Blocked (403)** — enquiry data is never public. You don't need to do this by hand; it has been verified automatically, but note it as checked. |

*Expected overall: Editors can do everyday content work (create/edit,
publish/unpublish, handle enquiries, upload media) but cannot delete records,
manage users/roles, or edit company settings. These restrictions are enforced
by the server, not just hidden buttons.*

Sign out when finished, then sign back in as Administrator for Section F.

---

## D. Public website test (signed out)

Open http://localhost:3107 in a normal (signed-out) window.

1. **Homepage & navigation** — Click every menu item: Home, About, Services,
   Projects, Team, Company Profile, Contact. *Expected: every page loads, no
   blank pages or error messages, and the logo links back Home.*
2. **About** — read the page; check mission/vision and team preview display.
3. **Services** — open the Services list, then open one service detail page
   (e.g. Civil Works). *Expected: description, included items and related
   projects show correctly.*
4. **Projects** — open the Projects listing; test the filters (Completed /
   Ongoing, category) if shown; open **Kasungu Trunk and District Roads** and
   one other project. *Expected: each project page shows title, location,
   status badge, summary, scope list and image. Any image labelled
   "Illustration" is original artwork, not a photograph — that is intentional.*
5. **Team** — open /team; *expected: all four team members with names/roles.*
6. **Company Profile** — open /company-profile and click the PDF download.
   *Expected: a PDF downloads and opens correctly.*
7. **Contact details & map** — open /contact; check phone numbers, email,
   address and office hours match the real company details (flag any mismatch
   in the checklist notes). *Expected: the Google Map shows the Lilongwe
   location and "Get directions" opens the real place in Google Maps.*
8. **Enquiry form — happy path** — complete the form properly (subject starting
   `[UAT TEST]`) and submit. *Expected: a success thank-you message appears,
   and the enquiry shows in CMS → Enquiries (Section B12).*
9. **Enquiry form — validation** — submit with an invalid email or missing
   required fields. *Expected: clear error messages next to the fields and
   nothing is submitted.*
10. **Spam protection (honeypot)** — the form contains a hidden field that real
    people never see; automated "bots" that fill every field are rejected.
    *You don't need to trigger this yourself — it has been verified: a
    submission with the hidden field filled is refused.* Normal submissions
    (step 8) must always work.
11. **Mobile layout** — shrink your browser window to phone width (or use a
    phone). *Expected: menu collapses to a hamburger button, pages reflow
    neatly with no sideways scrolling or overlapping text, and photos/text
    remain readable. Tap through the main pages.*
12. **Images & links** — scroll every page; *expected: no broken-image icons,
    no placeholder text, and footer/contact links work.*

---

## E. Completion checklist

Mark each line **Pass**, **Fail**, or **Not tested**, with a short note for
anything unusual.

| # | Test area | Result (Pass/Fail/Not tested) | Notes |
|---|---|---|---|
| A | Can open website, CMS, log in/out as Administrator | | |
| B1 | CMS dashboard shows all collections | | |
| B2–B6 | Create draft project → hidden → publish → visible → edit real project → change image | | |
| B7 | Create/edit service, publish/unpublish | | |
| B8 | Edit team member | | |
| B9 | Edit Company Information | | |
| B10 | Testimonial needs Approved **and** Published | | |
| B11 | Media library upload/view, Alt text | | |
| B12 | Enquiry arrives in CMS + test inbox; status change | | |
| B13 | Create Editor account; Editor can sign in | | |
| C1 | Editor can create draft content | | |
| C2 | Editor cannot delete records | | |
| C3 | Editor can read/update enquiries (not delete) | | |
| C4 | Editor cannot change Company Information | | |
| C5–C6 | Editor cannot manage users or change own role | | |
| C7 | Signed-out visitor cannot open CMS | | |
| D1–D6 | All public pages, project/service detail pages, PDF download | | |
| D7 | Contact details correct; map & directions correct | | |
| D8 | Contact form happy path | | |
| D9 | Contact form validation errors | | |
| D10 | Honeypot spam protection (verified for you) | | |
| D11 | Mobile layout | | |
| D12 | No broken images/links | | |
| F | All `[UAT TEST]` records removed afterwards | | |

---

## F. Cleaning up test records afterwards

Sign in as **Administrator** (only Administrators can delete):

1. **Projects:** delete `[UAT TEST] Boundary Wall` and `[UAT TEST] Editor draft`.
2. **Services:** delete `[UAT TEST] Drainage Cleaning`.
3. **Testimonials:** delete the `[UAT TEST]` testimonial.
4. **Media:** delete media items whose Alt text starts with `[UAT TEST]`.
5. **Enquiries:** delete enquiries with subject containing `[UAT TEST]`.
6. **Users:** delete the `[UAT TEST] Editor` account you created in B13
   (keep the provided local test accounts unless told otherwise).
7. Revert any `[UAT TEST]` text you added to real records (Kasungu project,
   team bio, company tagline).

*Expected: the public website looks exactly as it did before testing, with no
`[UAT TEST]` text anywhere.*

## G. Stopping and restarting the local system

If the site ever stops responding, a developer can restart everything with:

```bash
docker compose up -d     # database (5447) + test email (8037)
npm run dev              # website + CMS on http://localhost:3107
```

To stop: press `Ctrl+C` in the terminal running `npm run dev`, then
`docker compose down` (this keeps your data — do **not** use
`docker compose down -v`, which would delete the database).
