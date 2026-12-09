/* Build the SDD */

const fs = require("fs");
const path = require("path");
const { Packer } = require("docx");
const K = require("./kit.js");
const C = require("./sdd.content.js");

const SHOTS = path.join(__dirname, "screenshots");

const DEPENDS = [
  "Browser", "Browser / History API", "UI kit, API client", "Utils + DOM", "Mock API",
  "Services, DB engine", "DB engine", "Schema", "None", "DB engine",
  "None", "Browser", "None", "GitHub", "None"
];

const VERSIONS = [
  "HTML5, CSS3, ES2020", "History API", "Web Storage",
  "Node 18+", "Vercel", "Git", "Manual"
];

async function build() {
  let toc = {};
  try { toc = JSON.parse(fs.readFileSync(path.join(__dirname, "sdd-toc.json"), "utf8")); } catch (e) {}

  const date = K.today();
  const children = [];

  children.push(...K.cover({
    eyebrow: "PROJECT 67",
    titleLines: ["ApexCloud Customer Complaint", "Management System"],
    subtitle: "Software Design Document",
    versionLine: "Version 1.1   ·   Complete   ·   " + date,
    meta: [
      ["Prepared by", "Chan, Camille Meirou — Developer"],
      ["Reviewed by", "Bulaong, Ruzniel (Project Manager) · Manalo, Rainzel Dane (Business Analysis) · Sanchez, Daphne (Tester)"],
      ["Company", "ApexCloud Solutions Inc."],
      ["Related documents", "BRD, UAT Document, Support Document, Design-spec.md"],
      ["Repository", "github.com/Bulaong-RuznielM/Project-67-Customer-Complaint-Management-System"],
      ["Live demo", "project-67-apexcloud-ccms.vercel.app"]
    ]
  }));

  children.push(K.contentsTitle());
  children.push(...K.tocEntries([
    ["1", "Introduction"],
    ["2", "System Overview"],
    ["3", "Architecture"],
    ["4", "Detailed Design"],
    ["5", "Non-Functional Design"],
    ["6", "Deployment, Testing and Rollout"],
    ["7", "Risks, Open Issues and Revision History"],
    ["8", "Requirements Traceability Matrix"],
    ["9", "Appendices and Approval"]
  ], toc));
  children.push(K.pageBreak());

  /* 1 */
  children.push(
    K.h1("1. Introduction"),
    K.p("This document describes how the ApexCloud Customer Complaint Management System (CCMS) version 1.1 is designed and built. It translates the business requirements in the BRD into components, data structures, interfaces and workflows. It does not restate the business case."),
    K.p("Scope: the static web portal used by customers and staff, including authentication, complaint submission, ticket tracking, the staff queue, status updates and the seeded demo data. Out of scope: email or social intake, NLP classification, assignment, SLA escalation, surveys, compensation, analytics and real file storage."),
    K.p("Audience: the developer maintaining the code, the tester deriving UAT cases, the project manager tracking scope, and the support member operating the deployed demo."),
    K.h2("1.1 Document control"),
    K.kvTable(C.documentControl),
    K.h2("1.2 Conventions"),
    K.p("Requirement IDs (BR-xxx and NFR-xxx) come from the BRD and are referenced throughout this design. Screen IDs (SCR-xx) come from Design-spec.md. Business rules use RULE-xx, and UAT test IDs use UAT-xxx."),
    K.bullet("BR-xxx is a business requirement from the BRD."),
    K.bullet("NFR-xxx is a non-functional requirement from the BRD."),
    K.bullet("RULE-xx is a business rule implemented in the code."),
    K.bullet("UAT-xxx is the acceptance test that verifies the requirement."),
    K.bullet("Section 8 maps every requirement to a design section and a component, and to a UAT case where one applies.")
  );

  /* 2 */
  children.push(
    K.h1("2. System Overview"),
    K.p("ApexCloud receives complaints about account access, uploads and downloads, storage, backup and billing. The current process is manual and spread across email, chat and spreadsheets. The CCMS gives customers one form and one reference number, and gives staff one queue with a shared status model."),
    K.h3("Goals"),
    K.bullet("Give customers one place to submit and track a complaint."),
    K.bullet("Give staff one active queue with clear status and history."),
    K.bullet("Enforce role-based access and ownership scoping."),
    K.bullet("Keep the demo runnable offline with no server or paid service."),
    K.h3("Users and stakeholders"),
    K.bullet("Customers: submit and track their own complaints."),
    K.bullet("Support staff: triage the queue and update status."),
    K.bullet("Project team: build, test, document and support the demo."),
    K.bullet("Business sponsor: approves scope and sign-off."),
    K.h3("Assumptions"),
    K.bullet("The demo runs in one browser profile with fictional data."),
    K.bullet("Reviewers accept a simulated API and a browser database."),
    K.bullet("Staff are trusted to change statuses; there is no approval step."),
    K.h3("Constraints"),
    K.bullet("Academic deadline, five-person team and no budget."),
    K.bullet("Static hosting only; no server, production database or file storage."),
    K.bullet("The interface must follow the ApexCloud brand and the Penpot layout."),
    K.h2("2.1 Current and proposed solution"),
    K.p("Current process: complaints arrive through several channels, a staff member records them by hand, no standard reference is issued, customers ask for status, and closed cases are archived inconsistently."),
    K.p("Proposed solution: a static single-page application. Customers sign in, submit a complaint and track it. Staff work from a dashboard with counts and filters, open a ticket and update its status. A simulated API and a browser database reproduce the behaviour of a server without requiring one."),
    K.h2("2.2 Requirements addressed"),
    K.table(["BRD ref", "Requirement summary", "Design section"], C.requirementsAddressed, [1600, 6000, 2480]),
    K.h2("2.3 Out of scope"),
    K.bullet("Email, social media, phone and chat intake."),
    K.bullet("NLP or machine-learning classification and automatic routing."),
    K.bullet("Agent assignment, teams and workload balancing."),
    K.bullet("SLA timers and automatic escalation."),
    K.bullet("Knowledge base, decision support and compensation approvals."),
    K.bullet("Customer satisfaction surveys and analytics."),
    K.bullet("Real file upload, production database, external authentication provider and payment integration.")
  );

  /* 3 */
  children.push(
    K.h1("3. Architecture"),
    K.p("The application is a static single-page application with four internal layers: presentation, a fetch-like API client, a simulated server, and a database engine over localStorage. The same document contains every layer, so the demo needs no server process. The boundaries are kept explicit so a real backend can replace the simulated one."),
    ...K.figure(path.join(SHOTS, "architecture.png"), 620, 434, "Figure 1. System architecture. The browser holds the UI, the simulated API, the services and the demo database."),
    K.h2("3.1 Components"),
    K.table(["Component", "Responsibility", "Technology", "Depends on"], C.components.map((row, index) => [...row, DEPENDS[index]]), [2200, 4400, 1800, 1680]),
    K.h2("3.2 Technology stack"),
    K.table(["Layer", "Technology", "Version", "Rationale"], C.stack.map((row, index) => [row[0], row[1], VERSIONS[index], row[2]]), [2000, 3000, 1400, 3680]),
    K.h2("3.3 Integration points"),
    K.table(["System", "Direction", "Method", "Frequency", "Owner"], C.integrations, [1800, 1400, 3600, 1600, 1680]),
    K.h2("3.4 Data flow"),
    K.p("A user action travels through the layers in one direction, and the response returns through the same path."),
    K.numbered("The user acts in a view: sign in, submit, filter or change a status.", "flow"),
    K.numbered("The view calls CCMS.api, which forwards the request to the mock API.", "flow"),
    K.numbered("The API matches the route, resolves the session, checks the role and simulates 110–260 ms of latency.", "flow"),
    K.numbered("The service applies business rules and calls the database engine.", "flow"),
    K.numbered("The engine reads or writes the relevant tables, enforces constraints and schedules a JSON snapshot.", "flow"),
    K.numbered("The API returns { ok, status, data } or { ok, status, error }.", "flow"),
    K.numbered("The view renders the result, an empty state or an inline error.", "flow"),
    K.h2("3.5 Architectural decisions"),
    K.table(["Decision", "Options considered", "Choice and reason"], C.decisions, [2400, 3600, 4080])
  );

  /* 4 */
  children.push(
    K.h1("4. Detailed Design"),
    K.h2("4.1 Component design"),
    K.table(["Component", "Purpose", "Inputs", "Outputs"], C.componentDesign, [2200, 4200, 2200, 1480]),
    K.h2("4.2 Data model"),
    K.p("The database is a JSON snapshot with five used tables. The engine enforces primary keys and unique fields, and supports transactions with rollback. The live session is held separately under apexcloud.ccms.session.v1, outside the snapshot."),
    K.table(["Entity", "Key fields", "Notes"], C.entities, [1800, 5600, 2680]),
    K.p("Enumerations", { bold: true, before: 120, after: 80 }),
    K.table(["Set", "Values"], [
      ["Category", "ACC Account and Login Issues · FIL File Upload and Download Issues · STR Storage and File Management Issues · BAK Backup and Recovery Issues · BIL Billing and Subscription Issues"],
      ["Priority", "Low · Normal · High · Critical"],
      ["Status", "Open · In Progress · Resolved · Closed"],
      ["Role", "customer · staff"]
    ], [2000, 8080]),
    K.p("Relationships: a User owns many Tickets; a Ticket has many TicketEvents and zero or one Attachment; a Session belongs to one User. Ticket references follow {category}-YYYY-NNNN with a global sequence that starts at 0144 in a fresh demo.", { before: 100 }),
    K.h2("4.3 Interfaces and APIs"),
    K.table(["Method", "Path", "Access", "Input", "Output", "Errors"], C.apiRoutes, [900, 2500, 1300, 2200, 1600, 1580]),
    K.h2("4.4 Key workflows"),
    K.h3("4.4.1 Login"),
    K.numbered("The user submits email and password.", "wf1"),
    K.numbered("The API validates the field shapes and looks up the user by email, case-insensitively.", "wf1"),
    K.numbered("Demo accounts accept any non-empty password; self-registered accounts are verified against the salted hash.", "wf1"),
    K.numbered("On success the session is created with an 8-hour expiry and the user is sent to the role landing screen.", "wf1"),
    K.numbered("On failure the API returns 400 for an invalid input shape or 401 for unknown credentials, and the login error state is shown. No session is created.", "wf1"),
    K.h3("4.4.2 Submit a complaint"),
    K.numbered("The customer opens the form, which is prefilled with name, email and company.", "wf2"),
    K.numbered("The browser validates required fields, email format, the 20-character description minimum and consent.", "wf2"),
    K.numbered("The API revalidates the same rules, then opens a transaction.", "wf2"),
    K.numbered("The engine takes the next sequence value, builds the reference and inserts the ticket and a created event.", "wf2"),
    K.numbered("Attachment metadata is stored if a file was chosen. No binary is uploaded.", "wf2"),
    K.numbered("The transaction commits, the success alert names the reference, and the form resets to the profile values.", "wf2"),
    K.h3("4.4.3 Customer list and lookup"),
    K.numbered("The list request returns only tickets whose customerId matches the session user.", "wf3"),
    K.numbered("Tickets are sorted newest first and include closed ones.", "wf3"),
    K.numbered("A lookup resolves by ticket number or id, then applies the same ownership check.", "wf3"),
    K.numbered("A miss returns 404 and the scoped not-found message; the API does not confirm that another customer's ticket exists.", "wf3"),
    K.h3("4.4.4 Status change"),
    K.numbered("Staff open a ticket and choose a new status.", "wf4"),
    K.numbered("The API checks the staff role, the ticket and the status value.", "wf4"),
    K.numbered("If the value is unchanged, nothing is written.", "wf4"),
    K.numbered("Otherwise a transaction updates the ticket and its updatedAt, and inserts a status_changed event with the actor and time.", "wf4"),
    K.numbered("The modal refreshes, the dashboard reloads, and a closed ticket leaves the active queue.", "wf4"),
    K.h3("4.4.5 Reset demo data"),
    K.numbered("The user confirms the reset action in the footer.", "wf5"),
    K.numbered("The session is cleared and the storage key is removed.", "wf5"),
    K.numbered("The seed runs again with four users, five tickets and thirteen events.", "wf5"),
    K.numbered("The page reloads to the login screen with stats at 2 / 2 / 0 / 2.", "wf5"),
    K.h2("4.5 Business rules"),
    K.table(["Rule", "Description", "BRD ref", "Implemented in"], C.rules, [900, 5200, 1700, 2280]),
    K.h2("4.6 Validation and exception handling"),
    K.table(["Scenario", "Detection", "System behaviour", "User message"], C.validation, [1800, 2600, 2600, 3080]),
    K.h2("4.7 Configuration and security settings"),
    K.table(["Parameter", "Purpose", "Default", "Location"], C.config, [2200, 4200, 2200, 1480])
  );

  /* 5 */
  children.push(
    K.h1("5. Non-Functional Design"),
    K.p("Security. Role checks run twice: once in the router guard before a screen renders, and again in the mock API before a handler runs. Passwords for self-registered accounts use a per-user salt and SHA-256. Sessions expire after eight hours. Transport is HTTPS on Vercel."),
    K.p("Performance. Assets are small static files. Filtering and search run in the browser. The mock API adds 110–260 ms of latency so loading states behave like a real request. The first load target is under two seconds on broadband."),
    K.p("Reliability. The database engine wraps multi-row writes in transactions and restores the previous snapshot if a write fails. A corrupted or older stored snapshot is rebuilt from the seed."),
    K.p("Logging and monitoring. The mock API keeps an in-memory request log of the last 40 calls, visible in the inspector with Ctrl+Shift+D. There is no server log. Vercel provides deployment status and static request logs."),
    K.p("Maintainability. The source is split by layer, all editable content is in js/config.js, and docs/EDITING.md maps each change to the file that owns it."),
    K.h2("5.1 Non-functional targets"),
    K.table(["NFR", "Category", "Target", "How it is met", "How it is verified"], C.nfrTargets, [900, 1500, 3000, 3000, 1680]),
    K.h2("5.2 Data protection"),
    K.table(["Topic", "Design position"], C.dataProtection, [2400, 7680])
  );

  /* 6 */
  children.push(
    K.h1("6. Deployment, Testing and Rollout"),
    K.p("Deployment is a Git push. The repository is linked to Vercel, so a push to main builds the static site and publishes it to the production URL. There is no build command and no output directory; vercel.json forces the static preset and rewrites unknown paths to index.html."),
    K.p("Testing combines manual UAT against the BRD acceptance criteria, Lighthouse checks for accessibility and best practices, and a smoke test after each deployment. The UAT document records the cases and results."),
    K.p("Rollout is a single production deployment for the presentation. The team verifies both roles on the live URL before the demo."),
    K.h2("6.1 Environments"),
    K.table(["Environment", "Purpose", "Location", "Data used", "Access"], C.environments, [1700, 2400, 3000, 1800, 1180]),
    K.h2("6.2 Release checklist"),
    ...C.releaseChecklist.map(K.bullet),
    K.h2("6.3 Rollback plan"),
    K.p("A bad deployment is rolled back in Vercel by promoting the previous READY production deployment. The database is browser-local, so a rollback does not migrate or restore server data. If the demo data is wrong, the footer reset restores the seed."),
    K.bullet("Trigger: the production URL shows a blank page, a broken layout or a failed smoke test."),
    K.bullet("Decision maker: the project manager or the developer on duty."),
    K.bullet("Action: Vercel project → Deployments → previous READY deployment → Promote to Production."),
    K.bullet("Verify: open /login, sign in as customer and staff, submit one ticket and change one status."),
    K.bullet("Record: note the incident and the rolled-back deployment in the support log.")
  );

  /* 7 */
  children.push(
    K.h1("7. Risks, Open Issues and Revision History"),
    K.table(["Risk or open issue", "Impact", "Mitigation or next step"], C.risks, [4200, 1200, 4680]),
    K.p("Open issues", { bold: true, before: 120, after: 80 }),
    K.bullet("Real file storage is not implemented; attachments are metadata only."),
    K.bullet("The demo has one staff role; supervisor and agent tiers are future work."),
    K.bullet("There is no server-side audit log; the ticket timeline is the only audit trail."),
    K.bullet("The browser database does not sync across devices."),
    K.p("Revision history", { bold: true, before: 120, after: 80 }),
    K.table(["Version", "Date", "Author", "Changes"], [
      ["0.1", "\u2014", "Developer", "Initial design notes and component map."],
      ["1.1", date, "Developer", "Completed architecture, data model, interfaces, workflows, NFR design, deployment and traceability."]
    ], [900, 1600, 2200, 5380])
  );

  /* 8 */
  children.push(
    K.h1("8. Requirements Traceability Matrix"),
    K.p("Every business requirement maps to a design section, the component that implements it, and the UAT cases that verify it."),
    K.table(["BRD ref", "Requirement", "Design section", "Component", "UAT test ID"], C.traceability, [900, 2500, 1600, 3200, 1880])
  );

  /* 9 */
  children.push(
    K.h1("9. Appendices and Approval"),
    K.h2("9.1 Glossary"),
    K.table(["Term", "Definition"], C.glossary, [2400, 7680]),
    K.h2("9.2 Screens"),
    K.p("The figures below are captured from the production build at 1440 × 1024, with the mobile view at 393 × 852. This appendix illustrates a subset of the screens; Design-spec.md defines all eleven SCR identifiers."),
    ...K.figure(path.join(SHOTS, "login.png"), 560, 398, "Figure 2. SCR-01 Login, guest state."),
    ...K.figure(path.join(SHOTS, "submit.png"), 560, 398, "Figure 3. SCR-02 Submit a Complaint, prefilled for the signed-in customer."),
    ...K.figure(path.join(SHOTS, "complaints.png"), 560, 398, "Figure 4. SCR-03 My Complaints, scoped to the signed-in customer."),
    ...K.figure(path.join(SHOTS, "staff-dashboard.png"), 560, 398, "Figure 5. SCR-04 Support Dashboard with stats, filters and the active queue."),
    ...K.figure(path.join(SHOTS, "staff-detail.png"), 560, 398, "Figure 6. SCR-05S Ticket Detail with the staff status control and timeline."),
    ...K.figure(path.join(SHOTS, "mobile-dashboard.png"), 220, 477, "Figure 7. SCR-04 at phone width. Stats are 2 × 2 and rows become cards."),
    K.h2("9.3 Open questions and decisions log"),
    K.table(["#", "Question or decision", "Owner", "Status"], [
      ["1", "Should real file storage replace attachment metadata?", "Developer", "Deferred"],
      ["2", "Should staff roles split into agent and supervisor?", "Business analyst", "Deferred"],
      ["3", "Should email notifications be added?", "Project manager", "Deferred"],
      ["4", "Static SPA chosen over Next.js and PostgreSQL", "Developer", "Decided"],
      ["5", "History API chosen over hash routing", "Developer", "Decided"]
    ], [500, 6000, 2200, 1380]),
    K.h2("9.4 Approval"),
    K.p("Sign-off confirms that this design implements the agreed requirements for version 1.1."),
    K.table(["Reviewer", "Role", "Signature", "Date"], [
      ["Bundang, Angelo", "Business sponsor", "Bundang, Angelo", date],
      ["Bulaong, Ruzniel", "Project manager", "Bulaong, Ruzniel", date],
      ["Manalo, Rainzel Dane", "Business analyst", "Manalo, Rainzel Dane", date],
      ["Sanchez, Daphne", "Tester", "Sanchez, Daphne", date]
    ], [3000, 3000, 2080, 2000])
  );

  const doc = K.documentOptions({
    title: "ApexCloud CCMS — Software Design Document",
    description: "Project 67 SDD, version 1.1",
    creator: "Project 67",
    headerText: "ApexCloud CCMS  ·  Software Design Document",
    footerLabel: "SDD v1.1",
    numberings: ["flow", "wf1", "wf2", "wf3", "wf4", "wf5"],
    children
  });

  const buffer = await Packer.toBuffer(doc);
  const out = path.join(__dirname, "SDD_ApexCloud_CCMS_v1.1.docx");
  fs.writeFileSync(out, buffer);
  console.log("WROTE", out, buffer.length);
}

build().catch((error) => { console.error(error); process.exit(1); });
