/* SDD content — ApexCloud CCMS v1.0 */

module.exports = {
  documentControl: [
    ["Project / system name", "ApexCloud Customer Complaint Management System (CCMS)"],
    ["Project code", "Project 67"],
    ["Author", "Chan, Camille Meirou — Developer"],
    ["Reviewers", "Bulaong, Ruzniel (Project Manager), Manalo, Rainzel Dane (Business Analysis), Sanchez, Daphne (Tester)"],
    ["Version / status", "1.1 / Complete"],
    ["Related documents", "BRD, UAT Document, Support Document, Design-spec.md"]
  ],

  requirementsAddressed: [
    ["BR-001", "Authentication and registration", "4.1, 4.4.1"],
    ["BR-002", "Role-based access", "4.1, 4.7"],
    ["BR-003", "Complaint submission", "4.1, 4.4.2"],
    ["BR-004", "Validation and messages", "4.6"],
    ["BR-005", "Unique ticket reference", "4.2, 4.4.2"],
    ["BR-006", "Customer ownership", "4.3, 4.4.3"],
    ["BR-007", "Ticket lookup", "4.3, 4.4.3"],
    ["BR-008", "Customer detail view", "4.1, 4.3"],
    ["BR-009", "Dashboard statistics", "4.1, 4.3"],
    ["BR-010", "Queue filters", "4.3"],
    ["BR-011", "Staff detail and status control", "4.1, 4.4.4"],
    ["BR-012", "Status history", "4.2, 4.4.4"],
    ["BR-013", "Closed archive", "4.5"],
    ["BR-014", "Empty and no-results states", "4.1"],
    ["BR-015", "Responsive layout", "4.1"],
    ["BR-016", "Demo data and reset", "4.2, 4.4.5"],
    ["NFR-001–010", "Security, performance, audit, availability and usability targets", "5, 5.1"]
  ],

  components: [
    ["index.html", "App shell: top bar, tab bar, main, footer, modal and inspector roots", "HTML5"],
    ["js/router.js", "History API routing, route matching, link interception", "Vanilla JavaScript"],
    ["js/views/*.js", "One module per screen: login, signup, submit, complaints, dashboard, ticket detail", "Vanilla JavaScript"],
    ["js/ui/*.js", "Components, form helpers, modal, shell, inspector", "Vanilla JavaScript"],
    ["js/api-client.js", "The only API surface views call", "Vanilla JavaScript"],
    ["js/server/api.js", "Route table, auth middleware, role checks, simulated latency, request log", "Vanilla JavaScript"],
    ["js/server/*-service.js", "Auth and ticket business rules", "Vanilla JavaScript"],
    ["js/db/database.js", "Tables, unique constraints, sequences, transactions, persistence", "Vanilla JavaScript"],
    ["js/db/schema.js", "Table definitions and indexes", "Vanilla JavaScript"],
    ["js/db/seed.js", "Seeded users, tickets and timeline events", "Vanilla JavaScript"],
    ["js/config.js", "Brand, demo accounts, staff code, categories, priorities, statuses, routes, messages", "Vanilla JavaScript"],
    ["Browser localStorage", "Persistent demo database", "Web Storage API"],
    ["tools/dev-server.js", "Zero-dependency static server with SPA fallback", "Node.js 18+"],
    ["Vercel", "Static hosting, HTTPS, SPA rewrite, deployment history", "Vercel platform"],
    ["GitHub", "Source control and production deploy trigger", "GitHub"]
  ],

  stack: [
    ["Presentation", "HTML5, CSS3, vanilla JavaScript (ES2019+)", "No build step; readable and editable by the team"],
    ["Routing", "History API with SPA rewrite", "Clean URLs on Vercel"],
    ["Data storage", "Browser localStorage (JSON snapshot)", "Persists without a server; resettable"],
    ["Development server", "Node.js 18+ built-in http module", "No dependencies to install"],
    ["Hosting", "Vercel static deployment", "Free tier, HTTPS, instant rollback"],
    ["Source control", "Git and GitHub", "Private repo, pull requests, deploy history"],
    ["Testing", "Manual UAT, Lighthouse, browser console", "No test framework required for the demo"]
  ],

  integrations: [
    ["GitHub", "Inbound", "Push to main triggers a Vercel deployment", "On push", "Developer"],
    ["Vercel", "Inbound", "Builds and serves the static site", "On push", "Vercel"],
    ["Browser localStorage", "Internal", "Reads and writes the demo database", "Every request", "Browser"],
    ["Email / SMS", "Out of scope", "Not integrated", "None", "None"],
    ["Payment / billing", "Out of scope", "Billing complaints are recorded only", "None", "None"]
  ],

  decisions: [
    ["Application stack", "Next.js + Prisma + PostgreSQL; static SPA", "Static SPA. Vercel cannot persist a server-side fake database, and the demo must run offline without paid services."],
    ["Persistence", "Server database; browser localStorage", "localStorage. Data survives reloads, resets on demand, and needs no account."],
    ["Backend", "Real REST API; simulated API in the browser", "Simulated API with the same request and response shape. Swapping to a real API changes one client file."],
    ["Routing", "Hash routing; History API", "History API. Clean URLs work through the Vercel rewrite and the local dev server."],
    ["Build tooling", "Bundler; no build", "No build. Fewer moving parts, easier editing, and the source in the repo is the deployed source."],
    ["Authentication", "Server session; browser session token", "Browser session token with an 8-hour expiry. The demo is not a security boundary; this is stated in NFR-001."],
    ["Attachments", "Object storage; metadata only", "Metadata only. No binary upload or storage in version 1."]
  ],

  componentDesign: [
    ["config.js", "Single source for brand, roles, categories, priorities, statuses, routes and messages", "None", "A configuration object"],
    ["database.js", "Miniature relational engine over localStorage", "Table name, row, predicate, transaction callback", "Rows, counts, sequences"],
    ["schema.js", "Table definitions, primary keys, unique fields, indexes, storage version", "None", "Schema object"],
    ["seed.js", "Creates the demo fixture", "Database instance", "Users, tickets, events, counter"],
    ["session.js", "Issues, reads and clears the session", "User on create; token on read", "Session object or null"],
    ["validate.js", "Field rules shared by the UI and the mock server", "Form values", "Field-to-message map"],
    ["auth-service.js", "Login, signup, logout, hashing", "Credentials or registration data", "Public user and session"],
    ["ticket-service.js", "Scoping, stats, creation, status transitions, timeline", "User, filters, ticket reference, payload", "Tickets, events, stats"],
    ["api.js", "Route table, auth middleware, role checks, latency, request log", "Method, path, body", "{ ok, status, data | error }"],
    ["router.js", "Matches paths to view handlers", "Location path and query", "Route context"],
    ["views/*.js", "Renders one screen and binds its events", "Route context and current user", "DOM"],
    ["app.js", "Boots the database, mounts the shell, registers routes and guards", "None", "Running application"]
  ],

  entities: [
    ["User", "id, name, email, passwordHash, role, company, isDemo, createdAt", "Email unique (case-insensitive); role is customer or staff"],
    ["Ticket", "id, ticketNumber, category, subject, description, priority, status, customerId, company, receivedAt, updatedAt", "Ticket number unique; customerId references User; status drives the queue"],
    ["TicketEvent", "id, ticketId, at, actorId, type, message", "Ticket reference; ordered by at"],
    ["Attachment", "id, ticketId, filename, mime, size, url", "Metadata only; url is null"],
    ["Session", "token, userId, role, issuedAt, expiresAt", "Separate key apexcloud.ccms.session.v1, outside the snapshot; 8-hour expiry"],
    ["Counter", "name, value", "Supplies the next ticket sequence"]
  ],

  apiRoutes: [
    ["POST", "/api/auth/login", "Public", "email, password", "user", "400 invalid input, 401 invalid credentials"],
    ["POST", "/api/auth/signup", "Public", "role, name, email, password, company or staffCode", "user", "400 validation, 409 duplicate email"],
    ["POST", "/api/auth/logout", "Session", "None", "ok", "401 no session"],
    ["GET", "/api/auth/me", "Session", "None", "user", "401 no session"],
    ["GET", "/api/tickets", "Session", "search, status, category", "tickets, stats", "401 no session"],
    ["POST", "/api/tickets", "Customer", "name, email, company, category, subject, priority, description, consent, attachment", "ticket", "400 validation, 403 wrong role"],
    ["GET", "/api/tickets/:id", "Session", "Ticket id or number", "ticket, events, attachments", "404 not found or not owned"],
    ["GET", "/api/tickets/:id/events", "Session", "Ticket id or number", "ticket, events, attachments", "404"],
    ["PATCH", "/api/tickets/:id/status", "Staff", "status", "ticket, changed", "400 unknown status, 403 wrong role, 404 missing"]
  ],

  rules: [
    ["RULE-01", "Email addresses are unique and compared case-insensitively", "BR-001", "auth-service.js"],
    ["RULE-02", "Ticket references are unique and follow {category}-YYYY-NNNN", "BR-005", "ticket-service.js"],
    ["RULE-03", "Customers may read only their own tickets", "BR-006", "ticket-service.js"],
    ["RULE-04", "Staff registration requires APEX2026", "BR-001", "auth-service.js"],
    ["RULE-05", "Description must be at least 20 characters", "BR-004", "validate.js"],
    ["RULE-06", "Consent is required before submission", "BR-004", "validate.js"],
    ["RULE-07", "Any status transition is allowed; the same status writes no event", "BR-011, BR-012", "ticket-service.js"],
    ["RULE-08", "Closed tickets are archived from the active queue", "BR-013", "ticket-service.js"],
    ["RULE-09", "Sessions expire after 8 hours; logout clears the session", "BR-001", "session.js"],
    ["RULE-10", "Attachments are metadata only", "BR-003", "ticket-service.js"],
    ["RULE-11", "Priority defaults to Normal", "BR-003", "views/submit.js"],
    ["RULE-12", "Name, email and company prefill from the account", "BR-003", "views/submit.js"]
  ],

  validation: [
    ["Missing name", "Empty after trim", "Reject; no ticket created", "Full name is required."],
    ["Invalid email", "Fails the email pattern", "Reject; focus the field", "Enter a valid email address."],
    ["Missing category", "Empty or not in the category list", "Reject", "Select a complaint category."],
    ["Missing subject", "Empty after trim", "Reject", "Subject is required."],
    ["Short description", "Fewer than 20 characters after trim", "Reject", "Describe the issue in at least 20 characters."],
    ["Consent unchecked", "Checkbox false", "Reject", "You must confirm before submitting."],
    ["Duplicate email", "Case-insensitive match in users", "Reject the signup", "An account with this email already exists."],
    ["Wrong staff code", "Code does not equal APEX2026", "Reject the signup", "Invalid Staff Authorization Code. (Hint: APEX2026)"],
    ["Invalid login", "No matching user or wrong password", "Return 401; no session", "Invalid email or password. Try again or use a demo account."],
    ["Other customer's ticket", "Ticket owner differs from session user", "Return 404, not 403", "No complaint found with that reference number tied to your account."],
    ["Unknown status", "Value not in the status list", "Reject the update", "Unknown status: <value>"]
  ],

  config: [
    ["Brand and company", "Names shown in the shell and documents", "ApexCloud", "js/config.js"],
    ["Demo accounts", "Seeded accounts that accept any non-empty password", "Customer and staff", "js/config.js"],
    ["Staff code", "Gates staff registration", "APEX2026", "js/config.js"],
    ["Session TTL", "Session lifetime in milliseconds", "8 hours", "js/config.js"],
    ["Minimum password", "Self-registration password length", "8 characters", "js/config.js"],
    ["Categories", "Complaint categories and labels", "ACC, FIL, STR, BAK, BIL", "js/config.js"],
    ["Priorities", "Priority values", "Low, Normal, High, Critical", "js/config.js"],
    ["Statuses", "Status values", "Open, In Progress, Resolved, Closed", "js/config.js"],
    ["Storage key", "localStorage key for the database", "apexcloud.ccms.db.v1", "js/db/schema.js"],
    ["Schema version", "Version used to rebuild incompatible data", "1", "js/db/schema.js"]
  ],

  nfrTargets: [
    ["NFR-001", "Security and access", "Role checks on every route and API call; salted SHA-256; 8-hour session; HTTPS", "Guards in app.js and api.js; auth-service.js", "UAT-008 to UAT-010; code review"],
    ["NFR-002", "Performance", "110–260 ms simulated latency; first load under 2 s; filters under 1 s", "Small static assets; debounced search; client-side filtering", "Latency is by construction (110-260 ms); timings were not measured during UAT; no formal load test"],
    ["NFR-003", "Compliance and audit", "Creation and status changes record actor and timestamp", "ticket_events table", "UAT-024"],
    ["NFR-004", "Availability", "99.5% target during the demo; no formal SLA", "Vercel static hosting; local fallback", "Deployment status"],
    ["NFR-005", "Accessibility", "Keyboard operable; visible focus; labelled controls", "Semantic HTML, focus styles, aria attributes", "Lighthouse run during development; not repeated in UAT"],
    ["NFR-006", "Compatibility", "Current Chrome, Edge, Firefox, Safari; 393 px to 1440 px", "Responsive CSS; no vendor-specific APIs", "UAT-027 and UAT-028 at 393 px; Chrome and Edge only; Firefox and Safari untested"],
    ["NFR-007", "Data persistence", "Survives reloads; resets on demand", "localStorage snapshot", "UAT-029, UAT-030"],
    ["NFR-008", "Maintainability", "Layered source; one config file; editing guide", "js/ layers and docs/EDITING.md", "Code review"],
    ["NFR-009", "Usability", "Exact messages; focus first error; confirm reset", "validate.js and form helpers", "UAT-012 to UAT-015"],
    ["NFR-010", "Privacy", "Fictional data only; no real PII", "Seed fixture and README warning", "Data review"]
  ],

  dataProtection: [
    ["Sensitive data", "Demo accounts and fictional complaint records. No real customer data is permitted."],
    ["Encryption in transit", "HTTPS is provided by Vercel for the production URL."],
    ["Encryption at rest", "None. localStorage stores plain JSON. This is a stated demo limitation."],
    ["Credential handling", "Seeded demo accounts accept any non-empty password by design. Self-registered passwords are salted and hashed with SHA-256. No real secrets are stored; the demo staff code APEX2026 is intentionally public in the repository and the UI."],
    ["Retention and disposal", "Data stays in the browser until the user clears site data or presses Reset demo data. There is no server-side retention."],
    ["Access to source and hosting", "GitHub and Vercel accounts are limited to team members; two-factor authentication is recommended."]
  ],

  environments: [
    ["Development", "Build and manual test", "http://localhost:3000", "Seeded demo data", "Developer"],
    ["Test / UAT", "Acceptance testing", "Vercel production URL (same build)", "Seeded demo data", "Tester and business users"],
    ["Production", "Demo and presentation", "project-67-apexcloud-ccms.vercel.app", "Seeded demo data", "Restricted deploy access"]
  ],

  releaseChecklist: [
    "Code reviewed and merged to main",
    "Local smoke test passed (login, submit, list, dashboard, status change)",
    "UAT signed off with no open Critical or High defects",
    "Lighthouse accessibility and best practices checked",
    "Vercel deployment reached READY",
    "Production URL opened and the three roles checked",
    "Support and user documentation updated",
    "Team notified of the go-live URL"
  ],

  risks: [
    ["Browser storage cleared or quota exceeded", "High", "Reset and reseed; run the demo on one prepared machine"],
    ["Stale deployment served after a push", "Medium", "Check the Vercel deployment state and redeploy if needed"],
    ["Demo authentication mistaken for production security", "Medium", "State the limitation in NFR-001 and the Support Document"],
    ["Browser differences in CSS or localStorage", "Low", "Test Chrome and Edge; keep to standard APIs"],
    ["Hosting outage during the demo", "Low", "Run the local dev server as a fallback"],
    ["Scope creep beyond the frozen v1", "Medium", "Use the BRD out-of-scope list; defer to a future phase"]
  ],

  traceability: [
    ["BR-001", "Authentication and registration", "4.1, 4.4.1", "auth-service.js, views/login.js, views/signup.js", "UAT-001 to UAT-007"],
    ["BR-002", "Role-based access", "4.1, 4.7", "app.js, api.js", "UAT-008 to UAT-010"],
    ["BR-003", "Complaint submission", "4.1, 4.4.2", "views/submit.js, ticket-service.js", "UAT-011"],
    ["BR-004", "Validation and messages", "4.6", "validate.js, forms.js", "UAT-012 to UAT-015"],
    ["BR-005", "Ticket reference", "4.2, 4.4.2", "ticket-service.js", "UAT-011"],
    ["BR-006", "Customer ownership", "4.3, 4.4.3", "ticket-service.js", "UAT-016"],
    ["BR-007", "Ticket lookup", "4.3, 4.4.3", "views/complaints.js", "UAT-017, UAT-018"],
    ["BR-008", "Customer detail", "4.1, 4.3", "views/ticket-detail.js", "UAT-019"],
    ["BR-009", "Dashboard statistics", "4.1, 4.3", "views/dashboard.js", "UAT-020"],
    ["BR-010", "Queue filters", "4.3", "views/dashboard.js", "UAT-021"],
    ["BR-011", "Staff detail and status control", "4.1, 4.4.4", "views/ticket-detail.js", "UAT-023"],
    ["BR-012", "Status history", "4.2, 4.4.4", "ticket-service.js", "UAT-024"],
    ["BR-013", "Closed archive", "4.5", "ticket-service.js", "UAT-025"],
    ["BR-014", "Empty and no-results states", "4.1", "views/complaints.js, views/dashboard.js", "UAT-022, UAT-026"],
    ["BR-015", "Responsive layout", "4.1", "css/responsive.css", "UAT-027 and UAT-028 at 393 px; Chrome and Edge only; Firefox and Safari untested"],
    ["BR-016", "Demo data and reset", "4.2, 4.4.5", "seed.js, shell.js", "UAT-029, UAT-030"],
    ["NFR-001", "Security and access", "5.1", "app.js, api.js", "UAT-008 to UAT-010"],
    ["NFR-002", "Performance", "5.1", "mock API, views", "Observed in UAT"],
    ["NFR-003", "Compliance and audit", "5.1", "ticket_events", "UAT-024"],
    ["NFR-004", "Availability", "5.1", "Vercel", "Deployment status"],
    ["NFR-005", "Accessibility", "5.1", "UI kit", "Lighthouse during build"],
    ["NFR-006", "Compatibility", "5.1", "responsive.css", "UAT-027, UAT-028"],
    ["NFR-007", "Data persistence", "5.1", "database.js", "UAT-029, UAT-030"],
    ["NFR-008", "Maintainability", "5.1", "source layers", "Code review"],
    ["NFR-009", "Usability", "5.1", "validate.js, forms.js", "UAT-012 to UAT-015"],
    ["NFR-010", "Privacy", "5.1", "seed.js", "Data review"]
  ],

  glossary: [
    ["SPA", "Single-page application. One HTML document, with views rendered by JavaScript."],
    ["Mock API", "A browser-side module that behaves like a REST API, including status codes and latency."],
    ["localStorage", "Browser storage used as the demo database."],
    ["RBAC", "Role-based access control."],
    ["Session token", "A random string that identifies the signed-in user until it expires."],
    ["Seed", "The fixture that creates demo users, tickets and events."],
    ["Ticket event", "A timestamped entry in a ticket's timeline."],
    ["SPA rewrite", "A hosting rule that serves index.html for unknown paths so deep links work."]
  ]
};
