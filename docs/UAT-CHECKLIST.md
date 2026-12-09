# UAT checklist

Manual acceptance tests for the demo. Each row maps to the acceptance criteria in the
design specification.

Test data after a reset:

- Customer — `maria.santos@northfieldlaw.com`, any password
- Staff — `agent@apexcloud.com`, any password
- Staff code — `APEX2026`

Use the footer **Reset demo data** before starting so the counts match.

---

## Access and roles

- [ ] **Guest is redirected**
  Open `/portal/submit` while signed out.
  *Expected:* redirect to `/login`. No portal content flashes.

- [ ] **Role landing**
  Sign in as the customer, then as staff.
  *Expected:* customer lands on `/portal/submit`; staff lands on `/staff/dashboard`.

- [ ] **Cross-role block**
  While signed in as the customer, open `/staff/dashboard`. Then sign in as staff and open
  `/portal/complaints`.
  *Expected:* each redirects to the other role's landing screen.

- [ ] **Sign-up: wrong staff code**
  Open `/signup?role=staff`, fill every field, use a wrong code.
  *Expected:* `Invalid Staff Authorization Code. (Hint: APEX2026)` under the code field.

- [ ] **Sign-up: duplicate email**
  Try to register with the customer demo email.
  *Expected:* `An account with this email already exists.`

- [ ] **Logout**
  Press **Log Out**.
  *Expected:* session cleared, redirect to `/login`, back button does not restore the app.

## Submission

- [ ] **Required fields**
  Submit the complaint form empty.
  *Expected:* error summary plus inline errors for name, email, category, subject,
  description and consent. Focus moves to the first invalid field.

- [ ] **Email format**
  Enter `maria.santos@`.
  *Expected:* `Enter a valid email address.`

- [ ] **Short description**
  Enter fewer than 20 characters.
  *Expected:* `Describe the issue in at least 20 characters.`

- [ ] **Consent**
  Leave the checkbox unchecked.
  *Expected:* `You must confirm before submitting.`

- [ ] **Successful submit**
  Fill a valid complaint and submit.
  *Expected:* green alert with a new `{category}-YYYY-NNNN` reference. Name, email and company
  stay prefilled; the other fields clear.

- [ ] **Errors clear on input**
  Trigger a validation error, then type in that field.
  *Expected:* the error and red border disappear as you type.

## Customer views

- [ ] **Ownership**
  Sign in as the customer. Open **My Complaints**.
  *Expected:* exactly three seeded tickets, including the closed `BIL` ticket. No tickets
  belonging to Daniel or Angela.

- [ ] **Lookup miss**
  Enter `FIL-2026-0141` in the lookup bar and press **Look Up**.
  *Expected:* `No complaint found with that reference number tied to your account.` No modal
  opens.

- [ ] **Lookup hit**
  Enter `ACC-2026-0142`.
  *Expected:* the read-only detail modal opens.

- [ ] **Empty state**
  Open `/portal/complaints?state=empty`.
  *Expected:* inbox icon, `You have not submitted any complaints yet.`, and a
  **Submit a Complaint** button that routes to the form.

- [ ] **Read-only detail**
  Open a ticket from My Complaints.
  *Expected:* meta grid, description, activity timeline. No status control.

## Staff views

- [ ] **Stats**
  Sign in as staff.
  *Expected:* Open 2, In Progress 2, Resolved 0, Critical Priority 2.

- [ ] **Combined filters**
  Search `invoice`, then set status `In Progress`, then category `BIL`.
  *Expected:* rows narrow with each filter; stats do not change.

- [ ] **No results**
  Search `invoice` and set status `Resolved`.
  *Expected:* `No complaints match these filters.` with a **Clear Filters** button. Clearing
  restores the full queue.

- [ ] **Ticket detail**
  Open any row.
  *Expected:* meta grid with customer, priority, email, company and timestamps; full
  description; activity timeline; **Update status** bar.

- [ ] **Status change**
  Change a ticket from `Open` to `In Progress`.
  *Expected:* a new timeline event appears with the current time, `Last updated` changes,
  and the dashboard row and stats update after closing.

- [ ] **Archive on close**
  Change a ticket to `Closed`, then close the modal.
  *Expected:* the row leaves the queue and the Open/In Progress/Resolved counts adjust.
  The owning customer still sees it in **My Complaints**.

## Responsive and demo tooling

- [ ] **Table becomes cards**
  Narrow the window below 860 px.
  *Expected:* each row becomes a card with visible field labels. No horizontal scrolling.

- [ ] **Modal becomes a sheet**
  Below 640 px, open a ticket.
  *Expected:* full-screen sheet, close button reachable, status control usable.

- [ ] **Persistence**
  Create a ticket, reload the page.
  *Expected:* the ticket is still listed.

- [ ] **Reset**
  Use the footer **Reset demo data** and confirm.
  *Expected:* the fixture returns, stats are 2 / 2 / 0 / 2, and the session ends at `/login`.

- [ ] **Inspector**
  Press **Ctrl + Shift + D**.
  *Expected:* table row counts and the recent API request log are visible. Close with the
  same shortcut or the close button.
