# ApexCloud CCMS

Customer Complaint Management System for **Project 67** — a school finals demo for
ApexCloud Solutions Inc.

This is a **full-stack-like** web app: the screens, roles, validation, API and database
behave like a real product, but everything runs in the browser. There is no server, no
build step, and no external service. The database persists in `localStorage`.

**Repository:** <https://github.com/Bulaong-RuznielM/Project-67-Customer-Complaint-Management-System> (private)
**Live demo:** <https://project-67-apexcloud-ccms.vercel.app>
**Version:** 1.1

That trade-off is deliberate. Vercel's filesystem is read-only and resets between
requests, so a fake database on a serverless host would lose data. Keeping the demo
database in the browser means the app runs offline, survives reloads, and deploys to
Vercel with one click.

---

## Quick start

```bash
npm run dev
```

Open <http://localhost:3000>. Clean URLs such as `/portal/submit` work because the dev
server mirrors the Vercel rewrite.

No dependencies to install. Node 18 or newer.

The app uses root-absolute asset paths and History API routes, so it has to be served over
http(s) from the site root. Opening `index.html` straight from disk will load the HTML but
not its styles or scripts. Any static server with an `index.html` fallback works; the
included `tools/dev-server.js` is one.

---

## Demo accounts

| Role | Email | Password |
|---|---|---|
| Customer | `maria.santos@northfieldlaw.com` | any non-empty value |
| Staff | `agent@apexcloud.com` | any non-empty value |

The login card has **Autofill Customer** and **Autofill Staff** buttons.

Accounts you create through Sign Up use a real salted SHA-256 hash and must log in with
the password you chose. The two seeded demo accounts intentionally accept any password.

Staff sign-up requires the internal code **APEX2026**.

---

## What works

- Three roles with route guards: guest, customer, staff.
- Customer submit form with prefill, 20-character minimum, consent, attachment metadata,
  inline validation and a success alert containing the new ticket ID.
- Customer ticket list with lookup, empty state, and read-only detail modal.
- Staff dashboard with live stats, combined search/status/category filters, no-results
  state, and active-queue scoping (Closed tickets are archived).
- Staff status control. Every change appends a timeline event and updates `updated_at`.
- Responsive layout: table → stacked cards under 860 px, modal → full-screen sheet under
  640 px.
- Demo database inspector: press **Ctrl + Shift + D**.
- Footer **Reset demo data** restores the seeded fixture.

Tickets created in the browser survive reloads. Clearing site data or pressing Reset
restores the fixture.

---

## Project structure

```
index.html               app shell + ordered script tags
css/
  tokens.css             brand colours, type, geometry
  base.css               reset and typography
  shell.css              top bar, tabs, main, footer
  components.css         cards, forms, buttons, table, badges, modal
  responsive.css         breakpoints and table→cards / modal→sheet
js/
  config.js              ALL editable content and settings
  utils.js               formatting and small helpers
  router.js              History API router
  api-client.js          the only API surface views use
  db/                    schema, storage engine, seed fixture
  server/                session, validation, services, mock REST API
  ui/                    components, forms, modal, shell, inspector
  views/                 one file per screen
  app.js                 bootstrap, guards, route table
tools/dev-server.js      zero-dependency static server
docs/                    architecture, data model, UAT, editing guide
```

---

## Where to change things

Start with [`js/config.js`](js/config.js). It holds the brand name, demo accounts, staff
code, categories, priorities, statuses, routes and every user-facing message.

For anything else, see [`docs/EDITING.md`](docs/EDITING.md). For the current project state, the document set and the next actions, see [`docs/PROJECT-STATE.md`](docs/PROJECT-STATE.md).

---

## Deploy to Vercel

The project is linked to this repository, so every push to `main` deploys to production.
To deploy manually: **Add New → Project**, import
`Project-67-Customer-Complaint-Management-System`, leave the framework preset as **Other**.
No build command and no output directory are needed; `vercel.json` already forces the
static preset and rewrites deep links to `index.html`.

If Vercel ever guesses a framework, set **Framework Preset** to `Other`, **Build Command**
to empty, and **Output Directory** to `.`.

---

## Tests and checks

`docs/UAT-CHECKLIST.md` contains the acceptance scenarios from the design
specification, written as manual test steps, plus demo-specific checks. Walk them once
before a demo.

---

## Limitations

- Data lives in one browser profile. Two devices do not share complaints.
- Attachments are metadata only. No file is uploaded.
- Password hashing is real (SHA-256 + salt) but the "server" runs in the same tab, so this
  is not a security boundary. It is a demonstration of the flow.
- Built for an academic demo, not production use.
