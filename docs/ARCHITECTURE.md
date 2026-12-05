# Architecture

The app is a static single-page application. It imitates a four-layer web stack so the
code reads like a real project and the boundaries stay clear.

```
views/ + ui/            presentation
      ↓
api-client.js           HTTP-shaped client
      ↓
server/api.js           route table, auth middleware, RBAC, latency, request log
      ↓
server/*-service.js     business rules
      ↓
db/database.js          tables, unique constraints, sequences, transactions
      ↓
localStorage            JSON snapshot
```

## Why no framework

The original technical specification named Next.js, Prisma and PostgreSQL. Two problems
for this demo:

1. Vercel cannot persist a fake database on its filesystem between requests.
2. A real PostgreSQL instance needs a hosted account, which makes the project fragile to
   demo offline.

A static SPA keeps the fake database where it actually persists — the browser — and
removes the build step. The layered structure is preserved, so the defence can still walk
through client → API → service → database.

## Request lifecycle

Example: a staff member changes a ticket to Resolved.

1. `views/ticket-detail.js` calls
   `CCMS.api.patch('/api/tickets/ACC-2026-0143/status', { status: 'Resolved' })`.
2. `api-client.js` forwards to `CCMS.Api.request`.
3. `server/api.js` simulates 110–260 ms of latency, matches the route, resolves the
   session, and checks `roles: ['staff']`.
4. `ticket-service.js` loads the ticket, validates the status value, opens a transaction,
   updates the row, appends a `ticket_events` row, and commits.
5. The response returns `{ ok, status, data }`. The view re-fetches the ticket and repaints
   the modal body and timeline.

Every call is recorded in `CCMS.Api.log` and shown in the inspector
(**Ctrl + Shift + D**).

## Session

`js/server/session.js` stores a token, user id, role and expiry in
`localStorage` under `apexcloud.ccms.session.v1`. It is the stand-in for a signed cookie.

- 8-hour expiry, configurable in `js/config.js`.
- Logout removes it.
- `Router` guards check it before every protected render.
- The API checks it again and returns 401 or 403 on its own, so a view cannot bypass the
  rules by calling a service directly.

## Ownership scoping

Customers only ever read rows where `ticket.customerId === session.userId`. The service
returns **404**, not 403, for another customer's ticket so the API does not confirm that
the ticket exists. The same rule covers lookup by ticket number.

## Persistence

`js/db/database.js` writes a debounced JSON snapshot to `localStorage`. It supports:

- primary keys and unique constraints (email, ticket number)
- secondary indexes declared in the schema
- monotonic sequences for ticket IDs
- `transaction(fn)` with rollback on error
- schema version checks, with a rebuild when the stored version does not match

If `localStorage` is unavailable, the engine falls back to an in-memory store and the
inspector reports `memory · this tab only`.

## Swapping in a real backend

`js/api-client.js` is the seam. Replace its three methods with `fetch` calls that return
the same shape:

```js
{ ok: true,  status: 200, data: ... }
{ ok: false, status: 400, error: { message, fields } }
```

Keep `server/api.js` as the route contract. The views, guards and components do not need
to change.

## Routing

`js/router.js` runs in two modes:

- **history** over http(s): clean paths such as `/portal/complaints`, with
  `vercel.json` and `tools/dev-server.js` rewriting unknown paths to `index.html`
- **hash** on `file://`: `#/portal/complaints`, so double-clicking the file still works

`index.html` adds `<base href="/">` only over http(s) so deep links resolve their assets
from the site root.

## Guards

`js/app.js` wraps each protected route in `route(handler, roles)`.

- no session → `/login`
- wrong role → that role's landing screen
- unknown URL → landing screen, or `/login` for guests

## Inspector

`js/ui/inspector.js` subscribes to database writes and API calls. It is a demo tool, not
part of the product UI, and is only reachable by keyboard shortcut.
