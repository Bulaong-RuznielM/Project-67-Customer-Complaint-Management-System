# Editing guide

One concern, one file. Find the thing you want to change in the table, open that file, edit
it, reload the page. There is no build step and no bundler.

| I want to change… | Edit |
|---|---|
| Brand name, company, tagline, demo note | `js/config.js` → `app` |
| Demo accounts, staff code, session length, minimum password length | `js/config.js` → `auth` |
| Categories, priorities, statuses | `js/config.js` → `data` |
| Routes and landing screens | `js/config.js` → `routes`, `landing` + `js/app.js` |
| Validation and empty-state wording | `js/config.js` → `messages` |
| Colours, type, radius, shadows | `css/tokens.css` |
| Top bar, tabs, footer layout | `css/shell.css` |
| Buttons, fields, table, badges, modal | `css/components.css` |
| Breakpoints and card/sheet behaviour | `css/responsive.css` |
| Seed users, tickets and timeline events | `js/db/seed.js` |
| Tables and constraints | `js/db/schema.js` |
| Database behaviour | `js/db/database.js` |
| API routes and role checks | `js/server/api.js` |
| Ticket rules, stats, status transitions | `js/server/ticket-service.js` |
| Login, sign-up, hashing | `js/server/auth-service.js` |
| Field rules | `js/server/validate.js` |
| A screen's markup and behaviour | the matching file in `js/views/` |
| Shared HTML builders | `js/ui/components.js` |
| The inspector | `js/ui/inspector.js` |

---

## Change the brand

`js/config.js`:

```js
app: {
  brand: 'ApexCloud',
  company: 'ApexCloud Solutions Inc.',
  product: 'Customer Complaint Management System',
  tagline: 'Sign in to manage your cloud experience',
  demoNote: 'Demo build v1.1 (RBAC) \u2014 academic use only'
}
```

The logo is an inline `A` mark in `js/ui/shell.js` (`brandMarkup`). The favicon is a data
URI in `index.html`.

## Change the colours

`css/tokens.css`. Every component reads these variables, so changing `--dusk-blue` updates
the top bar, primary buttons and links at once.

## Change a category

1. Edit the label in `js/config.js` → `data.categories`.
2. Keep the code in `data.categoryOrder`, or add a new one and add a matching case to
   `CONFIG.data.categories` plus the seed data.

`BAK` is already present but has no seeded ticket. That is intentional: it proves the
dropdown is complete without padding the demo queue.

## Add a field to the complaint form

1. Add the control in `js/views/submit.js` inside the `.form-grid`.
2. Add the rule in `js/server/validate.js` → `ticket`.
3. Persist it in `js/server/ticket-service.js` → `create`.
4. Add the column to the table in `js/views/complaints.js` or `dashboard.js` if it should
   be visible.
5. Show it in the modal meta grid in `js/views/ticket-detail.js`.

## Add a screen

1. Create `js/views/reports.js` following the shape of `dashboard.js`:
   `CCMS.Views.reports = function (context) { ... }`.
2. Add `<script src="/js/views/reports.js"></script>` to `index.html` before `js/app.js`.
3. Add the path to `js/config.js` → `routes`.
4. Register it in `js/app.js`:
   `.add('/staff/reports', route(function (context) { CCMS.Views.reports(context); }, ['staff']))`
5. Add a tab in `js/ui/shell.js` → `tabsFor`.

## Add an API endpoint

1. Add a service function in `js/server/ticket-service.js`.
2. Add a `define('GET', '/api/...', { roles: [...] }, handler)` entry in
   `js/server/api.js`.
3. Call it with `CCMS.api.get('/api/...')` from the view.

The route table is the contract. Keep the `{ ok, status, data | error }` response shape so
the client and views stay unchanged.

## Add a database table

1. Add the table to `js/db/schema.js` with its `pk`, `unique` and `indexes`.
2. Insert fixture rows in `js/db/seed.js`.
3. Read it with `CCMS.db.table('name').all()` or `.where(fn)`.

Bump `version` in `schema.js` whenever the shape changes. Stored data with an older version
is discarded and rebuilt, which is the demo's migration strategy.

## Adjust the responsive behaviour

`css/responsive.css` has three layers:

- `860px` — stats 2×2, single-column forms, table becomes cards
- `640px` — modal becomes a full-screen sheet, stacked form actions
- `420px` — compact auth card and filters

The table-to-card transform relies on the `data-label` attribute that `UI.td()` writes on
every cell. If you add a column by hand, include `data-label` or the mobile card will lose
its field name.

## Remove the mobile sheet behaviour

Delete the `.modal` / `.modal-card` block inside the `640px` media query. The modal will
stay centred at all widths.

## Reset or inspect the demo data

- Footer **Reset demo data** — confirms, clears storage, re-seeds, reloads.
- **Ctrl + Shift + D** — live table counts and the API request log.
- Browser console: `CCMS.db.snapshot()` returns the whole database as JSON.
