/* ============================================================
   BRD content — ApexCloud CCMS, Project 67
   Kept separate from build.js so text can be edited safely.
   ============================================================ */

module.exports = {
  meta: {
    project: "ApexCloud Customer Complaint Management System (CCMS)",
    projectCode: "Project 67",
    company: "ApexCloud Solutions Inc.",
    version: "1.1",
    status: "Complete",
    owner: "Manalo, Rainzel Dane — Business Analysis",
    sponsor: "Bundang, Angelo",
    related:
      "SDD, UAT Document, Support Document, Design-spec.md",
    repository:
      "github.com/Bulaong-RuznielM/Project-67-Customer-Complaint-Management-System",
    demo: "project-67-apexcloud-ccms.vercel.app"
  },

  documentControl: [
    ["Project name", "ApexCloud Customer Complaint Management System (CCMS)"],
    ["Project code", "Project 67"],
    ["Document owner", "Manalo, Rainzel Dane — Business Analysis"],
    ["Business sponsor", "Bundang, Angelo"],
    ["Version / status", "1.1 / Complete"],
    ["Related documents", "SDD, UAT Document, Support Document, Design-spec.md"],
    ["Repository", "github.com/Bulaong-RuznielM/Project-67-Customer-Complaint-Management-System"],
    ["Live demo", "project-67-apexcloud-ccms.vercel.app"]
  ],

  objectives: [
    ["OBJ-01", "One intake path for complaints", "% of demo complaints submitted through the portal", "0% (manual channels)", "100%"],
    ["OBJ-02", "Every complaint has a unique reference", "% of tickets with a category-prefixed reference", "0%", "100%"],
    ["OBJ-03", "Customers can see status without asking", "% of own tickets with a visible status and timeline", "0%", "100%"],
    ["OBJ-04", "Every complaint is triaged at intake", "% of tickets with category, priority and status", "0%", "100%"],
    ["OBJ-05", "Status changes are accountable", "% of status changes with actor and timestamp", "0%", "100%"],
    ["OBJ-06", "Staff can narrow the active queue", "Time to isolate a category or status", "Manual scan", "Under 2 seconds"],
    ["OBJ-07", "Customer data stays isolated", "Cross-account ticket views found in UAT", "Not enforced", "0"],
    ["OBJ-08", "The portal works on phones and desktops", "UAT screens passing at 393 px and 1440 px", "Not tested", "All screens"]
  ],

  benefits: [
    ["Fewer duplicate logs", "Quality", "Not measured in the demo", "Unique ticket references"],
    ["Fewer status questions", "Time", "Removes manual status replies", "UAT walkthrough"],
    ["Complete complaint history", "Compliance", "Every status change recorded", "Timeline inspection"],
    ["One queue instead of inboxes", "Cost", "One dashboard for active work", "Demo"],
    ["Reusable requirement set", "Delivery", "SDD and UAT trace to the same IDs", "Traceability table"]
  ],

  inScope: [
    ["Authentication", "Login, customer sign-up, staff sign-up with authorization code, logout, 8-hour session"],
    ["Customer portal", "Submit a complaint, My Complaints list, lookup by reference, read-only detail"],
    ["Staff console", "Dashboard, four stat cards, search and filters, ticket detail, status update"],
    ["Data", "Users, tickets, ticket events, attachment metadata; five categories; four priorities; four statuses"],
    ["Business rules", "Ownership scoping, closed-ticket archive, validation, unique email and reference"],
    ["Interface", "Responsive desktop, tablet and phone layouts; empty and no-results states"],
    ["Demo tooling", "Seeded accounts and tickets, reset action, database inspector"]
  ],

  outOfScope: [
    ["Email, social media, phone and chat intake", "Future phase. Version 1 is the web portal only."],
    ["NLP or machine-learning classification and auto-routing", "Future phase. No model is included."],
    ["Agent assignment, teams and workload balancing", "Future phase. There is one staff queue and no assignee field."],
    ["SLA timers and automatic escalation", "Future phase. No in-app timer, supervisor role or automatic escalation exists."],
    ["Knowledge base, decision support and authority limits", "Future phase. No internal tooling is included."],
    ["Compensation approvals and response templates", "Future phase. No financial or template features exist."],
    ["Customer satisfaction surveys at closure", "Future phase. Closing is a status change only."],
    ["Analytics, trends and root-cause reporting", "Future phase. Version 1 has four stat cards only."],
    ["Real file upload and storage", "Version 1 records attachment metadata only."],
    ["Production database and authentication provider", "Version 1 is a browser demo with a simulated API and localStorage."],
    ["Payment or billing integration", "Out of scope. Billing complaints are recorded, not processed."],
    ["Multi-tenant or enterprise administration", "Out of scope for the academic demo."]
  ],

  systems: [
    ["Web portal (this application)", "Yes", "Primary interface for customers and staff"],
    ["Browser localStorage", "Yes", "Demo database; one browser profile"],
    ["Vercel static hosting", "Yes", "Production hosting and HTTPS"],
    ["GitHub repository", "Yes", "Source control and deployment trigger"],
    ["Email or SMS gateway", "No", "Not integrated; no notifications are sent"],
    ["Payment or billing system", "No", "Billing complaints are recorded only"],
    ["External CRM or helpdesk", "No", "Not integrated"]
  ],

  stakeholders: [
    ["Bundang, Angelo", "Business sponsor", "The project meets the academic requirements", "Approves scope and sign-off"],
    ["Bulaong, Ruzniel", "Project manager", "Delivery, scope and coordination", "Plan, track, chair sign-off"],
    ["Manalo, Rainzel Dane", "Business analysis", "Clear, testable requirements", "Owns this BRD"],
    ["Chan, Camille Meirou", "Developer", "Feasibility and build quality", "Builds the application"],
    ["Sanchez, Daphne", "Tester", "Requirements that can be tested", "Writes and runs UAT"],
    ["Banquiray, Gian Freddie", "Support", "A system that can be supported", "Support document and handover"],
    ["ApexCloud customers", "End users", "Easy submission and status visibility", "Submit and track complaints"],
    ["ApexCloud support staff", "End users", "One queue and a clear history", "Triage and update tickets"]
  ],

  raci: {
    headers: ["Activity", "Sponsor", "Project manager", "Business analyst", "Developer", "Tester", "Support"],
    rows: [
      ["Approve requirements", "A", "R", "C", "I", "I", "I"],
      ["Design and build", "I", "C", "C", "A/R", "I", "I"],
      ["UAT", "I", "A", "R", "C", "R", "I"],
      ["Go-live decision", "A", "R", "C", "C", "C", "C"],
      ["Ongoing support", "I", "A", "I", "C", "I", "R"]
    ]
  },

  brs: [
    ["BR-001", "The system shall provide login for registered users, customer self-registration, staff registration with the internal code APEX2026, and logout.", "Only identified users may submit or handle complaints; staff registration must be controlled.", "Must", "Valid credentials open the role landing screen; invalid credentials show the error state; a wrong staff code is rejected; logout returns to /login and clears the session."],
    ["BR-002", "The system shall restrict guests to authentication screens, customers to /portal/*, and staff to /staff/*.", "Complaint data is role-sensitive; cross-role access must be blocked.", "Must", "A guest opening a protected URL is redirected to /login; a customer opening /staff/* is redirected to /portal/submit; staff opening /portal/* are redirected to /staff/dashboard."],
    ["BR-003", "The system shall let a signed-in customer submit a complaint with name, email, company, category, subject, priority, optional attachment metadata, description and consent.", "One structured intake replaces scattered messages and captures triage data at source.", "Must", "The form prefills name, email and company; priority defaults to Normal; a valid submission creates a ticket."],
    ["BR-004", "The system shall reject missing required fields, invalid email, a description under 20 characters, and missing consent, using the exact messages in section 6.6.", "Incomplete complaints cannot be triaged and create follow-up work.", "Must", "Each rule shows its exact message inline; focus moves to the first invalid field; errors clear on input; no ticket is created."],
    ["BR-005", "The system shall assign every ticket a unique reference in the format {category}-YYYY-NNNN, for example ACC-2026-0143, and show it in a success alert.", "A single reference lets customers and staff discuss the same record without ambiguity.", "Must", "The reference matches the pattern; no two tickets share a number; the success alert names the new reference."],
    ["BR-006", "The system shall list only the signed-in customer's complaints, newest first, including closed ones.", "Customers must not see other customers' data.", "Must", "A customer sees exactly their own tickets; another customer's ticket is absent from the list and returns not found by lookup or direct URL."],
    ["BR-007", "The system shall let a customer look up a complaint by reference number within their own account.", "Customers with several complaints need a direct path to one record.", "Should", "A valid own reference opens the detail; an unknown or other-customer reference shows the scoped not-found message."],
    ["BR-008", "The system shall show the customer a read-only detail view with category, status, priority, email, company, received, last updated, description and timeline.", "Status visibility reduces requests for updates.", "Must", "All listed fields render; the timeline is in order; no status control is present for customers."],
    ["BR-009", "The system shall show staff a dashboard with counts for Open, In Progress, Resolved and Critical priority, calculated over active tickets only.", "Staff need a workload snapshot before opening individual tickets.", "Must", "Seeded data shows 2 / 2 / 0 / 2; closing a ticket updates the counts."],
    ["BR-010", "The system shall let staff combine a text search (reference, subject or customer), a status filter and a category filter.", "The queue must be narrowable without scanning every row.", "Must", "Filters combine with AND logic; results update live; the stat cards remain global."],
    ["BR-011", "The system shall let staff open any active ticket and change its status to Open, In Progress, Resolved or Closed.", "Status is the operational state of the complaint; staff own it.", "Must", "The detail shows meta, description and timeline; the control lists the four statuses; only staff see it."],
    ["BR-012", "The system shall append a timestamped event with the actor and new status on every status change, and update the ticket's last-updated time.", "The timeline is the audit trail for the complaint.", "Must", "After a change the timeline shows the new status with the current time; last updated changes; the same status writes nothing."],
    ["BR-013", "The system shall exclude Closed tickets from the staff queue, stats and status filter while keeping them visible to the owning customer.", "Closed work should not distort the active workload.", "Must", "A closed ticket leaves the staff queue and counts; it remains in the customer's list; staff can still open it by direct URL."],
    ["BR-014", "The system shall show a dedicated empty state when a customer has no complaints and a no-results state when staff filters match nothing.", "Blank tables are ambiguous; a state must explain what happened and what to do next.", "Should", "The customer empty state shows the inbox message and a Submit a Complaint button; the staff no-results state offers Clear Filters and restores the queue."],
    ["BR-015", "The system shall adapt tables to stacked cards below 860 px and the detail modal to a full-screen sheet below 640 px.", "Staff and customers may use phones; horizontal scrolling on a complaint table is unusable.", "Should", "At phone width, each row is a labelled card; the detail sheet fills the screen; all actions remain reachable."],
    ["BR-016", "The system shall ship with seeded users and tickets and a reset action that restores the fixture.", "A demo must be repeatable without manual setup.", "Could", "Reset restores 4 users, 5 tickets and stats 2 / 2 / 0 / 2; the session returns to /login."]
  ],

  nfrs: [
    ["NFR-001", "Security and access", "Role checks run on every route and every API call. Self-registered passwords use salted SHA-256. Sessions expire after 8 hours. Transport is HTTPS on Vercel. The demo stores data unencrypted in localStorage and must not hold real customer data."],
    ["NFR-002", "Performance", "Simulated API latency is 110–260 ms. First load target is under 2 seconds on broadband. Filter changes complete under 1 second."],
    ["NFR-003", "Compliance and audit", "Ticket creation and status changes record actor, timestamp and message. Logins and field edits are not audited. A real deployment would fall under the Data Privacy Act of 2012 (RA 10173) and need a retention policy."],
    ["NFR-004", "Availability", "Static hosting on Vercel; target 99.5% during the demo period; no formal SLA. The local dev server is the fallback."],
    ["NFR-005", "Accessibility", "Keyboard operable, visible focus, labelled controls, live regions for asynchronous messages. Target: Lighthouse accessibility 100 on the audited screens."],
    ["NFR-006", "Compatibility", "Current Chrome and Edge tested; Firefox and Safari by CSS inspection only; 393 px to 1440 px; no Internet Explorer support."],
    ["NFR-007", "Data persistence", "Data persists in browser localStorage across reloads. Clearing site data resets it. No cross-device sync."],
    ["NFR-008", "Maintainability", "Layered source (config, database, server, UI, views), one configuration file for brand, roles, categories and messages, and an editing guide in docs/EDITING.md."],
    ["NFR-009", "Usability", "Every validation message states the fix. Focus moves to the first error. Reset asks for confirmation."],
    ["NFR-010", "Privacy", "Seeded data is fictional. No real personal data may be entered into the demo."]
  ],

  stories: [
    ["US-001", "Guest", "sign in or register", "I can reach my role's area", "BR-001, BR-002"],
    ["US-002", "Customer", "submit a complaint in one form", "it is logged and tracked", "BR-003, BR-004"],
    ["US-003", "Customer", "get a reference number", "I can find my complaint later", "BR-005, BR-007"],
    ["US-004", "Customer", "see only my complaints", "my data stays private", "BR-006"],
    ["US-005", "Customer", "see status and history", "I do not need to ask for updates", "BR-008"],
    ["US-006", "Staff member", "work from one queue with filters", "I can triage quickly", "BR-009, BR-010"],
    ["US-007", "Staff member", "update a ticket's status", "the record matches reality", "BR-011, BR-012"],
    ["US-008", "Staff member", "keep closed tickets out of my queue", "I focus on active work", "BR-013"]
  ],

  traceability: [
    ["BR-001", "Authentication and registration", "SCR-01, SCR-01S, SCR-01E — /login, /signup", "Role landing; wrong staff code; duplicate email; logout"],
    ["BR-002", "Role-based access", "All shells and routes", "Guest redirect; cross-role block"],
    ["BR-003", "Complaint submission", "SCR-02 — /portal/submit", "Successful submit"],
    ["BR-004", "Validation and messages", "SCR-02V — /portal/submit?state=invalid", "Required fields; email format; short description; consent; errors clear"],
    ["BR-005", "Ticket reference", "SCR-02 success alert", "Successful submit"],
    ["BR-006", "Customer ownership", "SCR-03 — /portal/complaints", "Ownership"],
    ["BR-007", "Ticket lookup", "SCR-03 lookup bar", "Lookup miss; lookup hit"],
    ["BR-008", "Customer detail", "SCR-05 — /portal/complaints/:id", "Read-only detail"],
    ["BR-009", "Dashboard stats", "SCR-04 — /staff/dashboard", "Stats"],
    ["BR-010", "Queue filters", "SCR-04", "Combined filters"],
    ["BR-011", "Staff detail and status control", "SCR-05S — /staff/tickets/:id", "Ticket detail"],
    ["BR-012", "Status history", "SCR-05S", "Status change"],
    ["BR-013", "Closed archive", "SCR-04", "Archive on close"],
    ["BR-014", "Empty and no-results states", "SCR-03E, SCR-04E", "Empty state; no results"],
    ["BR-015", "Responsive layout", "All screens", "Table becomes cards; modal becomes sheet"],
    ["BR-016", "Demo data and reset", "Footer reset; seeded fixture", "Persistence; reset"]
  ],

  rules: [
    ["RULE-01", "Email addresses are unique and compared case-insensitively.", "Account integrity"],
    ["RULE-02", "Ticket references are unique and follow {category}-YYYY-NNNN.", "Traceability"],
    ["RULE-03", "Customers may read only their own tickets; other references return not found.", "Privacy"],
    ["RULE-04", "Staff registration requires APEX2026.", "Access control"],
    ["RULE-05", "A description must contain at least 20 characters.", "Triage quality"],
    ["RULE-06", "Consent is required before submission.", "Data use"],
    ["RULE-07", "Staff may move a ticket to any status; the same status writes no event.", "Workflow"],
    ["RULE-08", "Closed tickets are archived from the active queue.", "Workload accuracy"],
    ["RULE-09", "Sessions expire after 8 hours; logout clears the session.", "Access control"],
    ["RULE-10", "Attachments are metadata only; no binary is stored.", "Demo constraint"],
    ["RULE-11", "Priority defaults to Normal.", "Form default"],
    ["RULE-12", "Name, email and company prefill from the signed-in account.", "Usability"]
  ],

  data: [
    ["User", "Registration or seed", "Name, email, role, company, password hash, demo flag", "4 seeded", "Internal"],
    ["Ticket", "Customer form", "ID, reference, category, subject, description, priority, status, customer, company, received, updated", "5 seeded plus created", "Confidential (fictional)"],
    ["Ticket event", "System", "Ticket, timestamp, actor, type, message", "1 or more per ticket", "Internal"],
    ["Attachment", "Customer form", "Filename, MIME type, size", "0–1 per ticket", "Internal"],
    ["Session", "Login", "Token, user, role, expiry", "1 per session", "Sensitive"]
  ],

  reports: [
    ["Dashboard stats", "Staff", "Open, In Progress, Resolved, Critical", "Live", "Stat cards"],
    ["Ticket list", "Customer, staff", "Scoped and filtered tickets", "On demand", "Table or cards"],
    ["Ticket timeline", "Customer, staff", "Events in order", "On demand", "Modal or sheet"],
    ["Database inspector", "Developer, demo", "Table counts and API request log", "On demand", "Panel"]
  ],

  access: [
    ["Guest", "Authentication screens", "Account", "—"],
    ["Customer", "Own tickets", "Complaint, own profile", "—"],
    ["Staff", "All active tickets; closed tickets by direct URL", "Status and timeline", "Status changes"]
  ],

  assumptions: [
    "The demo runs in one browser profile; data does not sync across devices.",
    "Seeded data is fictional and no real customer data is entered.",
    "Staff are trusted to set statuses; version 1 has no approval step.",
    "The five complaint categories cover the demo scenarios.",
    "Reviewers accept a simulated API and browser database for the academic demo.",
    "The live demo runs on Vercel's free tier."
  ],

  constraints: [
    "Academic deadline and limited team availability.",
    "Static hosting only: no server, production database or file storage.",
    "Browser localStorage quota limits the demo dataset.",
    "The interface must follow the ApexCloud brand and the Penpot layout.",
    "No budget for paid services, APIs or infrastructure."
  ],

  dependencies: [
    "GitHub repository and Vercel project for source control and hosting.",
    "A modern browser with localStorage enabled.",
    "Design-spec and UAT checklist for design and test traceability.",
    "Team availability for UAT and the final demo."
  ],

  communication: [
    ["Team", "Scope, requirement IDs and owners", "Requirements sign-off", "Business analyst"],
    ["Sponsor", "Draft for review and open questions", "This version", "Project manager"],
    ["Tester", "Acceptance criteria and UAT mapping", "Before UAT", "Business analyst"],
    ["Support", "Handover pack and known limitations", "Before go-live", "Support"]
  ],

  risks: [
    ["Browser data cleared or storage quota exceeded", "M", "H", "Reset and reseed; run the demo on one prepared machine"],
    ["Demo authentication mistaken for production security", "H", "M", "NFR-001 states the limitation; no real data is used"],
    ["Scope creep into enterprise features", "H", "M", "Out-of-scope list; move requests to future work"],
    ["Single-browser data with no sync", "H", "L", "Demo on one machine; note the limitation in the README"],
    ["Browser or operating-system differences", "L", "M", "Test Chrome and Edge; run the responsive checks"],
    ["Team availability near deadlines", "M", "M", "Named owners and a buffer before the demo"],
    ["Hosting outage during the demo", "L", "M", "Local dev server fallback"]
  ],

  milestones: [
    ["Requirements sign-off", "Completed", "Business analyst / project manager"],
    ["Design complete (SDD)", "Completed", "Developer"],
    ["Build complete", "Completed", "Developer"],
    ["UAT complete", "Completed", "Tester"],
    ["Go-live and demo", "Presentation day", "Project manager"]
  ],

  approvals: [
    ["Bundang, Angelo", "Business sponsor"],
    ["Bulaong, Ruzniel", "Project manager"],
    ["Manalo, Rainzel Dane", "Business analyst"]
  ],

  glossary: [
    ["Active queue", "Tickets with status Open, In Progress or Resolved."],
    ["Archived", "A Closed ticket removed from the staff queue but still visible to its owner."],
    ["BRD", "Business Requirements Document. States what the business needs, not how it is built."],
    ["CCMS", "Customer Complaint Management System."],
    ["Demo account", "A seeded account that accepts any non-empty password."],
    ["localStorage", "Browser storage used as the demo database."],
    ["MoSCoW", "Prioritisation: Must, Should, Could, Won't for this release."],
    ["RBAC", "Role-based access control."],
    ["SDD", "Software Design Document. States how the system is built."],
    ["Ticket", "One complaint and its record."],
    ["Ticket event", "A timestamped entry in a ticket's timeline."],
    ["UAT", "User Acceptance Testing."]
  ],

  openQuestions: [
    ["1", "Should real file storage replace attachment metadata in a future phase?", "Developer", "\u2014", "Deferred"],
    ["2", "Should staff roles split into agent and supervisor?", "Business analyst", "\u2014", "Deferred"],
    ["3", "Should email notifications be added for submission and status changes?", "Project manager", "\u2014", "Deferred"],
    ["4", "Should a data retention period be defined for a real deployment?", "Business analyst", "\u2014", "Deferred"],
    ["5", "Should analytics include root-cause categories?", "Business analyst", "\u2014", "Deferred"]
  ],

  revisions: [
    ["0.1", "Draft date", "Business analysis", "Initial draft."],
    ["1.1", "Current date", "Business analysis", "Restructured to the BRD template; scoped version 1 to the built system; added requirement IDs, acceptance criteria, data, NFR, risk and traceability sections; corrected references."]
  ],

  refs: [
    {
      key: "anagun",
      query: "Deep learning-based customer complaint management Anagun Bolel Isik Ozkan",
      text: "Anagun, Y., Bolel, N. S., Isik, S., & Ozkan, S. E. (2022). Deep learning-based customer complaint management. Journal of Organizational Computing and Electronic Commerce, 32(3–4), 217–231. https://doi.org/{{DOI}}"
    },
    {
      key: "bazzan",
      query: "A data-driven customer complaint management model for residential building companies Bazzan",
      text: "Bazzan, J., Echeveste, M., Formoso, C. T., & Kowalski, J. de S. (2024). A data-driven customer complaint management model for residential building companies. Architectural Engineering and Design Management, 20(6), 1381–1402. https://doi.org/{{DOI}}"
    },
    {
      key: "ben",
      query: "They forgot me exclusionary effects among complaining consumers Ben Shukla",
      text: "Ben, Z., & Shukla, P. (2024). They forgot me! The exclusionary effects among complaining consumers when others receive a response. Psychology & Marketing, 41(11), 2741–2756. https://doi.org/{{DOI}}"
    },
    {
      key: "cambra",
      query: "Can complaint-handling efforts promote customer engagement Cambra-Fierro Melero-Polo Sese",
      text: "Cambra-Fierro, J., Melero-Polo, I., & Sese, F. J. (2016). Can complaint-handling efforts promote customer engagement? Service Business, 10(4), 847–866. https://doi.org/{{DOI}}"
    },
    {
      key: "helmy",
      query: "The role of effective complaint handling for business sustainability Helmy Ashraf Abdelhamid",
      text: "Helmy, Y., Ashraf, M., & Abdelhamid, L. (2023). The role of effective complaint handling for business sustainability: A review paper. International Journal of Global Business and Competitiveness, 18(S1), 54–65. https://doi.org/{{DOI}}"
    },
    {
      key: "phabmixay",
      query: "Organizational antecedents to designing a comprehensive complaint management system Phabmixay",
      text: "Phabmixay, C. S., Rodríguez-Escudero, A. I., & Rodríguez-Pinto, J. (2021). Organizational antecedents to designing a comprehensive complaint management system. Journal of Management & Organization, 27(3), 481–506. https://doi.org/{{DOI}}"
    },
    {
      key: "tahsin",
      query: "Combining natural language processing and federated learning for consumer complaint analysis laptops Tahsin",
      text: "Tahsin, M. U., Shanto, M. S. H., & Rahman, R. M. (2023). Combining natural language processing and federated learning for consumer complaint analysis: A case study on laptops. SN Computer Science, 4(5), Article 537. https://doi.org/{{DOI}}"
    },
    {
      key: "zairi",
      query: "Managing customer dissatisfaction through effective complaints management systems Zairi",
      text: "Zairi, M. (2000). Managing customer dissatisfaction through effective complaints management systems. The TQM Magazine, 12(5), 331–337. https://doi.org/{{DOI}}"
    }
  ]
};
