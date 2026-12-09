# Data model

Defined in `js/db/schema.js`. Fixtures live in `js/db/seed.js`.

## Tables

### users

| Field | Type | Notes |
|---|---|---|
| `id` | string | primary key |
| `name` | string | |
| `email` | string | unique, case-insensitive |
| `passwordHash` | string \| null | `sha256$<salt>$<hex>`, or `null` for seeded demo accounts |
| `role` | `customer` \| `staff` | |
| `company` | string \| null | |
| `isDemo` | boolean | demo accounts accept any non-empty password |
| `createdAt` | string | `YYYY-MM-DDTHH:mm` |

### tickets

| Field | Type | Notes |
|---|---|---|
| `id` | string | primary key |
| `ticketNumber` | string | unique, `{category}-YYYY-NNNN` |
| `category` | `ACC` \| `FIL` \| `STR` \| `BAK` \| `BIL` | |
| `subject` | string | |
| `description` | string | minimum 20 characters |
| `priority` | `Low` \| `Normal` \| `High` \| `Critical` | |
| `status` | `Open` \| `In Progress` \| `Resolved` \| `Closed` | |
| `customerId` | string | foreign key → `users.id` |
| `company` | string \| null | snapshot at submission time |
| `receivedAt` | string | |
| `updatedAt` | string | |

### ticket_events

| Field | Type | Notes |
|---|---|---|
| `id` | string | primary key |
| `ticketId` | string | foreign key → `tickets.id` |
| `at` | string | |
| `actorId` | string | foreign key → `users.id` |
| `type` | `created` \| `status_changed` \| `comment` | |
| `message` | string | rendered in the timeline |

### attachments

| Field | Type | Notes |
|---|---|---|
| `id` | string | primary key |
| `ticketId` | string | foreign key → `tickets.id` |
| `filename` | string | |
| `mime` | string | |
| `size` | number | bytes |
| `url` | string \| null | always `null` in this demo |

### sessions

| Field | Type | Notes |
|---|---|---|
| `token` | string | primary key |
| `userId` | string | |
| `role` | string | |
| `issuedAt` | number | epoch ms |
| `expiresAt` | number | epoch ms |

### counters

| Field | Type | Notes |
|---|---|---|
| `name` | string | primary key |
| `value` | number | next value to hand out |

`ticket_sequence` starts at **144**, so the first ticket created in a fresh demo is
`0144` (for example `FIL-2026-0144`).

## Ticket number

```
{category}-{year}-{sequence:04}
ACC-2026-0143
```

The sequence is global, not per category, matching the fixture (`0104`, `0107`, `0116`,
`0117`, `0143`).

## Status rules

- Any status may move to any other status.
- Only staff may change it.
- A change to the same value writes nothing.
- A real change updates `tickets.updatedAt` and inserts a `ticket_events` row with
  `type: "status_changed"` and the message `Status changed to <value>.`
- `Closed` tickets are archived: excluded from the staff queue, the stats cards and the
  status filter. The owning customer still sees them, and staff can open one by direct URL.

## Seed fixture

| Ticket | Category | Customer | Priority | Status |
|---|---|---|---|---|
| `ACC-2026-0142` | ACC | Maria Santos | High | Open |
| `FIL-2026-0141` | FIL | Daniel Reyes | High | In Progress |
| `BIL-2026-0138` | BIL | Angela Cruz | Critical | In Progress |
| `STR-2026-0135` | STR | Maria Santos | Critical | Open |
| `BIL-2026-0129` | BIL | Maria Santos | Normal | Closed |

Active-queue stats: **Open 2 · In Progress 2 · Resolved 0 · Critical 2**.

Maria's list shows three rows, including the closed ticket.

## Reset

The footer action clears the snapshot and re-runs the seed. The inspector's table counts
after reset are: `users 4`, `tickets 5`, `ticket_events 13`, `attachments 0`,
`sessions 0` (the session token lives in `apexcloud.ccms.session.v1`), `counters 1`.
