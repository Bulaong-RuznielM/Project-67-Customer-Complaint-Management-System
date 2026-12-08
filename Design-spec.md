# ApexCloud CCMS — Design Specification

**Project:** Project 67 — Customer Complaint Management System (CCMS)
**Version:** 2.2 (design handoff; implementation v1.1)
**Date:** 2026-11-29
**Design source:** Penpot file `New File 1`
**Behavior reference:** `ApexCloud_Customer-Complaints_Website.html`
**Status:** Design handoff complete. Version 1.1 is implemented in `CCMS Full Stack/` — see `README.md` and `docs/ARCHITECTURE.md`.

---

## 1. Purpose and how to use this document

This is a **structural blueprint**, not the final visual skin. It defines information architecture, layout hierarchy, roles, routes, states, component anatomy, validation rules, and the production token mapping.

Use it in three ways:

1. **Human handoff** — read the screen specs and flows before building.
2. **Penpot handoff** — open the Penpot pages listed below. Every frame stores a JSON spec under the plugin data key `ccms`.
3. **AI reconstruction** — paste the prompt in section 15, or point an AI at this file plus the Penpot file. The prompt is self-contained for an AI without Penpot access.

The wireframe uses gray only. The real product must use the **production tokens** in section 13, not the wireframe grays.

---

## 2. Deliverables

Penpot pages:

| Page | Contents | Status |
|---|---|---|
| `CCMS v2 · Desktop (Low-Fi)` | Wireframe kit + 11 desktop frames + flow arrows | Canonical |
| `CCMS v2 · Handoff & Rules` | 4 spec boards: manifest, roles/data, rules/components, AI brief | Canonical |
| `CCMS v2 · Mobile (Optional)` | 5 mobile frames at 393×852 | Optional |
| `CCMS Wireframes` | Earlier v1 exploration | Archive — do not build from this |

### Deleting the mobile version

The mobile page is deliberately isolated and safe to delete:

1. In Penpot, open the **Pages** panel.
2. Right-click `CCMS v2 · Mobile (Optional)`.
3. Choose **Delete page**, confirm.

Deleting it does not affect the desktop or handoff pages. The same can be done through the plugin API:

```js
penpotUtils.getPageByName("CCMS v2 · Mobile (Optional)").remove();
```

---

## 3. Low-fidelity design rules

### Palette (strict)

| Role | Value |
|---|---|
| Canvas | `#FFFFFF` |
| Secondary surface | `#F4F4F4` |
| Placeholder fill | `#E0E0E0` |
| Border / muted | `#999999` |
| Text | `#111111` |

No brand color, gradients, photos, or shadows in the wireframe. The only allowed opacity is the modal overlay (`#111111` at 35–40%).

### Type tiers (exactly four)

| Tier | Size | Weight | Use |
|---|---|---|---|
| Page / view title | 28px | 700 | Screen titles |
| Section heading | 16px | 600/700 | Card headers, modal subject, section labels |
| Body / UI control | 12px | 400/600 | Copy, inputs, table cells, buttons |
| Metadata | 9px | 400/600/700 | Labels, table headers, annotations, icon tokens |

Typeface: **Inter** in Penpot; **Segoe UI / system-ui** in production.

### Geometry and conventions

- 1px solid borders; 2px only for active tab, focused input, or error emphasis.
- Border radius `0–4px`; circles only for avatars and timeline dots.
- Buttons: primary `#111111` fill with white label; secondary white with 1px border.
- Badges: 1px outlined pills, 4px radius, 9px uppercase. `Critical` may use a dark fill; other badges stay outlined.
- Media is a bordered `#E0E0E0` box with an X and a label, e.g. `[MEDIA: 16:9]`.
- Icons are bracketed tokens, e.g. `[Icon: Search]`, `[Icon: Upload]`, `[Icon: Close]`, `[Icon: Chevron]`.
- Long prose is represented by 2–3 gray text bars plus a bracket annotation describing the content.
- Annotations use `[Note: ...]` at 9px `#999999`.
- No Lorem Ipsum.

### Desktop grid

- Frame: **1440 × 1024**
- Content: **1120px** wide, centered at x=160
- Outer padding: 160px left/right
- Top bar: 64px; tab bar: 44px; footer: 56px
- 12-column intent, 24px gutter

### Mobile grid

- Frame: **393 × 852**
- Side margins: 20px; content width 353px
- Top bar: 56px; tab bar: 40px; footer: 40px
- Single column; full-width actions
- Tables become stacked cards; desktop modals become full-screen sheets

---

## 4. Architecture summary

**Primary archetype:** Web app / dashboard (app shell).
**Secondary archetype:** Focused task (centered auth card).

### Desktop app shell

```
TopBar (brand, user, role, avatar, Log Out)
TabBar (role-dependent)
Main (1120px)
  PageHead (eyebrow, 28px title, description)
  Content card / stats / filters / table
Footer
```

### Auth shell

```
TopBar (brand + [GUEST])
Centered AuthCard (480px)
  Title / subtitle
  Auth tabs: Login | Customer Sign Up | Staff Sign Up
  Fields
  Primary action
  Demo credentials box
Footer
```

### Role-based navigation

| Role | Tabs | Landing |
|---|---|---|
| Guest | none | `/login` |
| Customer | Submit a Complaint, My Complaints | `/portal/submit` |
| Staff | Support Dashboard | `/staff/dashboard` |

---

## 5. Screen inventory

### Desktop (canonical)

| ID | Screen | Route | Role | States | Exits |
|---|---|---|---|---|---|
| SCR-01 | Login | `/login` | guest | default, error | SCR-01S, SCR-01E, SCR-02, SCR-04 |
| SCR-01S | Sign Up | `/signup` | guest | customer, staff | SCR-02, SCR-04 |
| SCR-01E | Login Error | `/login?error=invalid` | guest | error | SCR-01 |
| SCR-02 | Submit a Complaint | `/portal/submit` | customer | default, validation | SCR-03, SCR-02V |
| SCR-02V | Submit Validation | `/portal/submit?state=invalid` | customer | validation | SCR-02 |
| SCR-03 | My Complaints | `/portal/complaints` | customer | populated, empty | SCR-03E, SCR-05 |
| SCR-03E | My Complaints Empty | `/portal/complaints?state=empty` | customer | empty | SCR-02 |
| SCR-04 | Support Dashboard | `/staff/dashboard` | staff | populated, no-results | SCR-04E, SCR-05S |
| SCR-04E | Dashboard No Results | `/staff/dashboard?state=no-results` | staff | no-results | SCR-04 |
| SCR-05 | Ticket Detail — Customer | `/portal/complaints/:id` | customer | default | SCR-03 |
| SCR-05S | Ticket Detail — Staff | `/staff/tickets/:id` | staff | default | SCR-04 |

### Mobile (optional)

| ID | Screen | Route | Role |
|---|---|---|---|
| M-SCR-01 | Login | `/login` | guest |
| M-SCR-02 | Submit a Complaint | `/portal/submit` | customer |
| M-SCR-03 | My Complaints | `/portal/complaints` | customer |
| M-SCR-04 | Support Dashboard | `/staff/dashboard` | staff |
| M-SCR-05 | Ticket Detail | `/staff/tickets/:id` | staff |

Mobile uses the same routes and business rules. It is a responsive adaptation, not a separate product.

---

## 6. Flows

```mermaid
flowchart LR
  L[SCR-01 Login] -->|customer login / sign-up| S[SCR-02 Submit]
  L -->|staff login / sign-up| D[SCR-04 Dashboard]
  S -->|complaint submitted| M[SCR-03 My Complaints]
  M -->|View| T[SCR-05 Ticket Detail - Customer]
  D -->|Open| TS[SCR-05S Ticket Detail - Staff]
  TS -.->|update status| D
```

State variants:

```mermaid
flowchart LR
  L[SCR-01 Login] -.->|invalid credentials| LE[SCR-01E Error]
  LE -.->|retry| L
  L -->|Sign Up tab| LS[SCR-01S Sign Up]
  S[SCR-02 Submit] -.->|invalid input| SV[SCR-02V Validation]
  SV -.->|fix| S
  M[SCR-03 My Complaints] -.->|no records| ME[SCR-03E Empty]
  ME -->|CTA| S
  D[SCR-04 Dashboard] -.->|no matches| DE[SCR-04E No Results]
  DE -.->|clear filters| D
```

---

## 7. Roles and permissions

| Role | View | Create / edit | Update status |
|---|---|---|---|
| Guest | Auth screens only | Sign up, log in | — |
| Customer | Own complaints only | Submit a complaint | — |
| Staff | All active complaints | — | Status + timeline |

Rules:

- Customers may only access `/portal/*`; staff only `/staff/*`.
- Cross-role access redirects to the role landing screen.
- Staff sign-up requires the internal code `APEX2026`.
- Logout clears the session and returns to `/login`.
- Demo accounts: `maria.santos@northfieldlaw.com` (customer), `agent@apexcloud.com` (staff). Any password is accepted in the demo.

---

## 8. Screen specifications

### SCR-01 — Login

- **Layout:** guest top bar, centered 480px card, footer.
- **Card:** title `Welcome to ApexCloud`, subtitle `Sign in to manage your cloud experience`.
- **Tabs:** Login (active) / Customer Sign Up / Staff Sign Up.
- **Fields:** Email Address, Password.
- **Action:** primary `Log In` full width.
- **Demo box:** dashed border; customer/staff accounts and `Password: any`; links `Autofill Customer`, `Autofill Staff`.
- **Behavior:** role determines landing screen. Invalid credentials go to SCR-01E.
- **Components:** `AuthCard`, `Tabs`, `Field`, `Button`.

### SCR-01S — Sign Up

- Same auth shell; Customer Sign Up tab active.
- **Customer fields:** Full Name, Email, Company (optional), Password.
- **Staff variant:** Staff tab replaces Company with `Staff Authorization Code`; code `APEX2026`.
- **Action:** `Create Customer Account` / `Create Staff Account`.
- **Behavior:** customer lands on SCR-02; staff lands on SCR-04.
- **Validation:** unique email, password rules, required name/email/password.

### SCR-01E — Login Error

- Same as login plus a 2px bordered error banner above the fields.
- **Message:** `Invalid email or password. Try again or use a demo account.`
- Link `Use a demo account`.
- **Behavior:** error clears on the next submit; retry returns to SCR-01. No account lockout in the demo.

### SCR-02 — Submit a Complaint

- Customer shell; `Submit a Complaint` tab active.
- **Page head:** eyebrow `Customer portal`; title; 2-line description.
- **Form card:** 1120px, 2-column rows.
- **Fields:** Full Name*, Email*, Company, Category*, Subject*, Priority, Attachment, Description*, consent checkbox.
- **Defaults:** name/email/company prefilled from the account; priority `Normal`.
- **Attachment:** dashed box `[Icon: Upload] Choose file — screenshots or error logs`.
- **Actions:** `Clear Form` (secondary), `Submit Complaint` (primary).
- **Behavior:** success alert returns the new ticket ID (`ACC-2026-0142`) and keeps profile fields prefilled.
- **Validation state:** SCR-02V.

### SCR-02V — Submit Validation

- Same form, with a 2px error summary: `[!] Please fix the highlighted fields before submitting.`
- Inline errors:
  - Email: `Enter a valid email address.`
  - Category: `Select a complaint category.`
  - Subject: `Subject is required.`
  - Description: `Describe the issue in at least 20 characters.`
  - Consent: `You must confirm before submitting.`
- **Behavior:** focus moves to first invalid field; errors clear on input; no data saved.

### SCR-03 — My Complaints

- Customer shell; `My Complaints` tab active.
- **Lookup bar:** ticket ID input + `Look Up`; scoped to the signed-in customer.
- **Table columns:** Ticket ID, Category, Subject, Submitted, Status, View.
- **Rows (3):**
  1. `ACC-2026-0142` — Account and Login — Unable to log in after password reset — 2026-11-28 08:42 — Open
  2. `STR-2026-0135` — Storage and File Management — Files missing after folder synchronization — 2026-11-27 11:08 — Open
  3. `BIL-2026-0129` — Billing and Subscription — Invoice PDF will not download — 2026-11-24 15:10 — **Closed**
- **Behavior:** `View` opens SCR-05 (read-only). No matches → SCR-03E.

### SCR-03E — My Complaints Empty

- Same shell and lookup bar.
- **Empty state:** `[Icon: Inbox]`, heading `You have not submitted any complaints yet.`, supporting line, primary CTA `Submit a Complaint` → SCR-02.

### SCR-04 — Support Dashboard

- Staff shell; `Support Dashboard` tab active.
- **Stats:** Open 2, In Progress 2, Resolved 0, Critical Priority 2 (active queue only).
- **Filters:** search by ID/subject/customer; status; category. Live filtering.
- **Table columns:** Ticket ID, Category, Subject, Customer, Priority, Status, Received, View.
- **Rows (4):**
  1. `ACC-2026-0142` — Account and Login — Unable to log in after password reset — Maria Santos — High — Open
  2. `FIL-2026-0141` — Upload and Download — Uploads fail on files larger than 2 GB — Daniel Reyes — High — In Progress
  3. `BIL-2026-0138` — Billing and Subscription — Duplicate charge on November invoice — Angela Cruz — Critical — In Progress
  4. `STR-2026-0135` — Storage and File Management — Files missing after folder synchronization — Maria Santos — Critical — Open
- **Note:** closed tickets are archived and excluded from the active queue.
- **Behavior:** open a row → SCR-05S. No matches → SCR-04E.

### SCR-04E — Dashboard No Results

- Same stats and filters, with search `billing` and status `Resolved`.
- **Empty state:** `[Icon: Search]`, `No complaints match these filters.`, `Try a different search term, status, or category.`, secondary `Clear Filters`.
- Stats remain global; clearing filters restores SCR-04.

### SCR-05 — Ticket Detail — Customer

- Modal over a dimmed My Complaints screen; 720×570 card.
- **Header:** ticket ID, subject, `[X]`.
- **Meta grid (2 columns):** Category, Status, Customer, Priority, Email, Company, Received, Last Updated.
- **Description:** 3 gray bars + `[Complaint description — 3 sentences…]`.
- **Activity timeline:** 2 events with timestamps.
- **No status control.** Note: customer view is read-only; close returns to SCR-03.

### SCR-05S — Ticket Detail — Staff

- Same modal over the dimmed dashboard.
- **Adds:** `Update status` bar with a select (`Open`) and `Last updated 2026-11-28 08:42`.
- **Behavior:** changing status appends a timeline event and refreshes the dashboard. Staff-only control.

---

## 9. Data model

| Entity | Key fields |
|---|---|
| `User` | id, name, email (unique), password_hash, role (`customer`/`staff`), company |
| `Ticket` | id (`CAT-YYYY-NNNN`), category, subject, description, priority, status, customer_id, company, received_at, updated_at |
| `TicketEvent` | id, ticket_id, at, actor_id, type (`created`/`status_changed`/`comment`), message |
| `Attachment` | id, ticket_id, filename, mime, size, url |

### Enums

- **Category:** `ACC` Account and Login · `FIL` File Upload and Download · `STR` Storage and File Management · `BAK` Backup and Recovery · `BIL` Billing and Subscription
- **Priority:** Low · Normal · High · Critical
- **Status:** Open · In Progress · Resolved · Closed

### Ticket ID

`{CATEGORY}-{YEAR}-{SEQUENCE:04}` — e.g. `ACC-2026-0142`.

### Status lifecycle

`Open → In Progress → Resolved → Closed`

Any transition is allowed by staff. Every change writes a `TicketEvent` and updates `updated_at`. Closed tickets are archived and excluded from the active staff queue.

### Suggested endpoints (stack-agnostic)

```
POST   /api/auth/login
POST   /api/auth/signup
POST   /api/auth/logout
GET    /api/tickets?scope=mine
GET    /api/tickets?scope=all&search=&status=&category=
POST   /api/tickets
GET    /api/tickets/:id
PATCH  /api/tickets/:id/status
GET    /api/tickets/:id/events
POST   /api/tickets/:id/attachments
```

These are suggestions; the stack is still TBD.

---

## 10. Validation and state messages

| Situation | Message |
|---|---|
| Invalid email | `Enter a valid email address.` |
| Missing category | `Select a complaint category.` |
| Missing subject | `Subject is required.` |
| Description too short | `Describe the issue in at least 20 characters.` |
| Consent unchecked | `You must confirm before submitting.` |
| Invalid login | `Invalid email or password. Try again or use a demo account.` |
| Invalid staff code | `Invalid Staff Authorization Code. (Hint: APEX2026)` |
| Duplicate sign-up email | `An account with this email already exists.` |
| Customer empty list | `You have not submitted any complaints yet.` |
| Customer lookup miss | `No complaint found with that reference number tied to your account.` |
| Staff no matches | `No complaints match these filters.` |

State coverage required: default, populated, empty, no-results, validation, error. Loading is not drawn; add a simple skeleton if the real build needs it.

---

## 11. Component inventory

| Component | Anatomy | Variants / states |
|---|---|---|
| TopBar | Brand, role context, name, avatar, Log Out | guest / customer / staff |
| Tabs | 9px uppercase labels, 2px active underline | active / inactive |
| PageHead | Eyebrow, 28px title, description | — |
| AuthCard | Title, subtitle, tabs, fields, action, demo box | login / sign-up / error |
| Field / Text | 9px label, 40px input, placeholder | default / focus / error |
| Field / Select | Same + `[v]` token | default / open / error |
| Textarea | 9px label, 70–110px box | default / focus / error |
| Checkbox | 16px box + consent copy | unchecked / checked / error |
| Button / Primary | `#111111` fill, white 12px label, 40px | default / hover / disabled |
| Button / Secondary | White, 1px border, 12px | default / hover / disabled |
| Badge | 9px uppercase outlined pill | status / priority / dark |
| Table | 40px header, 52px rows, 1px dividers | header + rows + empty |
| Alert | 2px bordered message | error / success / info |
| EmptyState | Icon token, 16px heading, 12px copy, CTA | list / search |
| StatCard | 9px label + 28px value | — |
| Modal / Sheet | Header, meta grid, description, timeline, status bar | desktop modal / mobile sheet |
| Timeline | 1px line, 9px dots, timestamp + text | event list |
| MediaPlaceholder | `#E0E0E0` box, X, label | 16:9 / avatar / logo |

---

## 12. Responsive rules

| Breakpoint | Behavior |
|---|---|
| 1440 | 12-column app shell, 1120px content, two-column forms, full table |
| 768 | Single-column forms; stats 2×2; table may scroll or collapse |
| 393 | Single column, 353px content; tabs compact; stacked complaint cards; full-screen sheet |

Transformations:

- Desktop table → mobile stacked cards with ID, status, subject, meta, View/Open.
- Centered modal → full-screen sheet with `[X]`.
- 8-column dashboard table → 3–4 ticket cards with badges.
- Form actions → full-width, stacked or side-by-side if space allows.
- Stat cards → 2×2 grid.
- Footer stays minimal; omit on dense task screens if needed.

---

## 13. Wireframe → production token mapping

The wireframe is intentionally gray. The full-stack app should use the ApexCloud brand from the original HTML.

| Wireframe role | Wireframe value | Production value |
|---|---|---|
| Canvas | `#FFFFFF` | `#E7ECEF` platinum |
| Surface | `#F4F4F4` | `#FFFFFF` cards / `#F4F7F9` table head |
| Placeholder | `#E0E0E0` | `#E7ECEF` / `#D1D9E0` |
| Border / muted | `#999999` | `#D1D9E0` border / `#5C6B7A` text |
| Text | `#111111` | `#141200` |
| Primary action | `#111111` | `#274C77`, hover `#1B3550` |
| Accent / link | — | `#6096BA` / `#A3CEF1` |
| Status / priority | outlined badges | semantic badge colors from the HTML |
| Typography | Inter | Segoe UI / system-ui stack |

If the group chooses a different production skin, change this table first; it is the single mapping point.

---

## 14. Penpot handoff

### Naming

Penpot normalizes slashes in layer names to ` / ` (spaces around the slash). The logical prefixes are:

- `SCR-` desktop screen
- `M-SCR-` mobile screen
- `REGION/` page region
- `CMP/` component or component part
- `STATE/` state marker
- `NOTE/` annotation
- `FLOW/` arrow or flow label
- `SPEC/` handoff or manifest object

Example: `CMP/Button/Submit` appears in the layers panel as `CMP / Button / Submit`.

### Plugin data

Every desktop and mobile frame stores JSON under key `ccms`:

```json
{
  "id": "SCR-02",
  "title": "Submit a Complaint",
  "route": "/portal/submit",
  "roles": ["customer"],
  "states": ["default", "validation-error"],
  "exits": ["SCR-03", "SCR-02V"],
  "components": ["TopBar", "Tabs", "FormCard", "Field", "Button"]
}
```

Page-level manifests:

- Desktop page: `ccms.manifest`
- Mobile page: `ccms.manifest`
- Handoff page: `ccms.spec` (full spec)

Read a frame from the plugin:

```js
const shape = penpotUtils.findShape(s => s.name.startsWith("SCR-02"));
const spec = JSON.parse(shape.getPluginData("ccms"));
```

Read a page manifest:

```js
const manifest = JSON.parse(penpot.currentPage.getPluginData("ccms.manifest"));
```

The same information is readable in the Handoff page boards and in this file if Penpot is not available.

---

## 15. Copy-ready AI prompt

```text
Build a responsive Customer Complaint Management System (CCMS) for ApexCloud.

Roles: guest, customer, staff. Customers see only their own complaints; staff see all active complaints and can update status. Staff sign-up requires the internal code APEX2026.

Routes: /login, /signup, /portal/submit, /portal/complaints, /portal/complaints/:id, /staff/dashboard, /staff/tickets/:id. Redirect each role to its landing screen and block cross-role routes.

Screens:
1. Login — centered auth card, tabs for Login / Customer Sign Up / Staff Sign Up, demo accounts, invalid-credentials state.
2. Sign Up — customer fields (name, email, company, password); staff tab adds authorization code.
3. Submit a Complaint — prefilled customer profile, required name/email/category/subject/description, priority, attachment, consent, validation state, success alert with ticket ID.
4. My Complaints — ticket lookup, table for the signed-in customer, status badges, empty state, read-only ticket detail.
5. Support Dashboard — Open / In Progress / Resolved / Critical stats, search + status + category filters, active ticket table, no-results state.
6. Ticket Detail — meta grid, description, activity timeline, staff-only status control. Closed tickets are archived and excluded from the active queue.

Data: User, Ticket, TicketEvent, Attachment. Ticket ID CAT-YYYY-NNNN. Categories ACC / FIL / STR / BAK / BIL. Priorities Low / Normal / High / Critical. Statuses Open / In Progress / Resolved / Closed. Every status change appends a timeline event.

Components: TopBar, Tabs, PageHead, AuthCard, Field, Select, Textarea, Checkbox, Button, Badge, Table, Alert, EmptyState, StatCard, Modal/Sheet, Timeline.

States: default, populated, empty, no-results, validation, error. Include role guards, ownership scoping, email validation, consent, staff code, and mobile table→cards / modal→sheet adaptations.

Style: use the production token mapping from the design spec (ApexCloud brand), not the wireframe grays. Typography: Segoe UI / system-ui stack.

Stack: static SPA with a simulated API and browser database (see §17). Suggested endpoints are listed in the design spec; treat them as a starting point, not a mandate.

Acceptance: role-based access works; customers cannot see other customers' tickets; validation messages match; empty and no-results states render; status changes append timeline events; desktop and mobile layouts match the wireframe structure.
```

---

## 16. Acceptance checklist (UAT-aligned)

Use these as UAT scenarios. They map to the teacher templates’ “role and access”, “negative and boundary”, “end-to-end”, and “usability” test types.

- [ ] Guest is redirected to `/login` from any protected route.
- [ ] Customer login lands on `/portal/submit`; staff login lands on `/staff/dashboard`.
- [ ] Customer cannot access `/staff/*`; staff cannot access `/portal/*`.
- [ ] Staff sign-up rejects a wrong authorization code.
- [ ] Sign-up rejects a duplicate email.
- [ ] Submit form rejects missing required fields, invalid email, short description, and unchecked consent.
- [ ] Successful submit generates a ticket ID and shows the success alert.
- [ ] My Complaints lists only the signed-in customer’s tickets.
- [ ] Customer lookup rejects another customer’s ticket ID.
- [ ] Empty My Complaints shows the empty state and CTA.
- [ ] Dashboard stats match the active queue.
- [ ] Dashboard search/status/category filters combine correctly.
- [ ] No matches shows the no-results state and Clear Filters restores the list.
- [ ] Ticket modal shows meta, description, and timeline.
- [ ] Customer ticket view has no status control.
- [ ] Staff status change appends a timeline event and updates the dashboard.
- [ ] Closed tickets are archived and excluded from the active queue.
- [ ] Mobile: table becomes cards; modal becomes a sheet; actions remain reachable.

---

## 17. Decisions (resolved)

The open decisions from the design phase are closed. Version 1.1 is built.

| Decision | Choice | Rationale |
|---|---|---|
| Application stack | Zero-build static SPA: HTML, CSS, vanilla JavaScript | No build step, deploys anywhere, and keeps the demo database in the browser where it persists |
| Persistence | Browser `localStorage` with a simulated relational engine | Survives reloads without a server; resettable seed fixture |
| Authentication | Simulated session token; salted SHA-256 for self-registered accounts | Demo accounts accept any non-empty password by design |
| File storage | Attachment metadata only (filename, MIME type, size) | No binary storage in the demo |
| Production skin | ApexCloud brand tokens from §13 | Small-text colours adjusted for WCAG contrast |
| Deployment | Vercel static hosting with an SPA rewrite | Live at `project-67-apexcloud-ccms.vercel.app` |
| Source control | GitHub repository, private | `Project-67-Customer-Complaint-Management-System` |

Implementation notes, layer boundaries and the route table are in `docs/ARCHITECTURE.md`. The editing guide is `docs/EDITING.md`.

---

## 18. Change log

| Version | Date | Change |
|---|---|---|
| 2.2 | 2026-11-29 | Aligned the implementation version with the app footer and package version (v1.1) |
| 2.1 | 2026-11-29 | Recorded the resolved stack, persistence, auth, storage and deployment decisions; marked v1.0 as implemented |
| 2.0 | 2026-11-29 | Strict low-fi wireframe rebuild; 11 desktop screens, 5 mobile screens, handoff/spec page, plugin metadata, production token mapping |
| 1.0 | 2026-11-29 | Initial mid-fidelity Penpot exploration (archived page `CCMS Wireframes`) |
