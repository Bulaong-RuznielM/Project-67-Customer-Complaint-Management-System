/* UAT content — ApexCloud CCMS v1.0 */

module.exports = {
  documentControl: [
    ["Project / system name", "ApexCloud Customer Complaint Management System (CCMS)"],
    ["Project code", "Project 67"],
    ["Document owner", "Sanchez, Daphne — Tester"],
    ["Business approver", "Bulaong, Ruzniel — Project Manager"],
    ["Business sponsor", "Bundang, Angelo"],
    ["Version / status", "1.1 / Completed"],
    ["Related documents", "BRD, SDD, Support Document, UAT-CHECKLIST.md"]
  ],

  roles: [
    ["UAT coordinator", "Sanchez, Daphne", "Plans UAT, records results, tracks defects"],
    ["Business testers", "Manalo, Rainzel Dane; Banquiray, Gian Freddie", "Execute cases, confirm expected business behaviour"],
    ["Developer / fixer", "Chan, Camille Meirou", "Investigates and fixes defects"],
    ["Business approver", "Bulaong, Ruzniel", "Signs off the results"],
    ["Business sponsor", "Bundang, Angelo", "Accepts the final document"]
  ],

  testData: [
    ["Valid customer account", "Seeded demo account", "maria.santos@northfieldlaw.com", "Login and ownership checks"],
    ["Valid staff account", "Seeded demo account", "agent@apexcloud.com", "Dashboard and status checks"],
    ["Seeded tickets", "List, filters, detail, archive", "js/db/seed.js", "5 tickets, 13 events"],
    ["Invalid inputs", "Prepared by tester", "Bad email, short description, no consent", "Negative and boundary cases"],
    ["New customer", "Created during UAT", "Generated example.com address", "Customer sign-up case"],
    ["New staff", "Created during UAT", "Generated example.com address", "Staff sign-up case"]
  ],

  schedule: [
    ["Test case review and approval", "Today, 09:00", "Today, 09:30", "Sanchez, Manalo"],
    ["UAT kick-off and tester briefing", "Today, 09:30", "Today, 10:00", "Bulaong"],
    ["Test execution, round 1", "Today, 10:00", "Today, 14:00", "Sanchez, Manalo, Banquiray"],
    ["Defect fixing", "Not required", "Not required", "Chan"],
    ["Retest and regression", "Not required", "Not required", "Sanchez"],
    ["Sign-off", "Today, 16:00", "Today, 16:30", "Bulaong, Bundang"]
  ],

  testCases: [
    ["UAT-001", "BR-001", "Functional", "Sign in with the customer demo account. Steps: open /login, click Autofill Customer, click Log In. Then press Log Out and try the browser Back button.", "Customer lands on /portal/submit with name and role in the top bar. Log Out clears the session, returns to /login, and Back does not restore the app.", "Landed on /portal/submit as Maria Santos, role Customer. Log Out returned to /login and Back did not restore the app.", "Pass", "Sanchez, D."],
    ["UAT-002", "BR-001", "Functional", "Sign in with the staff demo account. Steps: open /login, click Autofill Staff, click Log In.", "Staff lands on /staff/dashboard. Role reads Support Agent.", "Landed on /staff/dashboard as J. Dela Cruz, role Support Agent.", "Pass", "Sanchez, D."],
    ["UAT-003", "BR-001", "Negative", "Sign in with an unknown email and any password.", "Error state appears. No session is created.", "Banner: Invalid email or password. Try again or use a demo account.", "Pass", "Sanchez, D."],
    ["UAT-004", "BR-001", "Functional", "Create a customer account with a unique email, company and 8-character password.", "Account is created and the user lands on /portal/submit.", "Account created for UAT Customer; landed on /portal/submit.", "Pass", "Manalo, R."],
    ["UAT-005", "BR-001", "Negative", "Create a customer account with an email that already exists.", "Signup is rejected with the duplicate-email message.", "Inline message: An account with this email already exists.", "Pass", "Manalo, R."],
    ["UAT-006", "BR-001", "Negative", "Create a staff account with a wrong authorization code.", "Signup is rejected. No staff account is created.", "Inline message: Invalid Staff Authorization Code. (Hint: APEX2026)", "Pass", "Manalo, R."],
    ["UAT-007", "BR-001", "Functional", "Create a staff account with code APEX2026.", "Staff account is created and lands on /staff/dashboard.", "Staff account created; dashboard loaded.", "Pass", "Manalo, R."],
    ["UAT-008", "BR-002", "Role and access", "While signed out, open /portal/submit directly.", "Redirect to /login. No portal content is shown.", "Redirected to /login.", "Pass", "Banquiray, G."],
    ["UAT-009", "BR-002", "Role and access", "While signed in as customer, open /staff/dashboard.", "Redirect to /portal/submit.", "Redirected to /portal/submit.", "Pass", "Banquiray, G."],
    ["UAT-010", "BR-002", "Role and access", "While signed in as staff, open /portal/complaints.", "Redirect to /staff/dashboard.", "Redirected to /staff/dashboard.", "Pass", "Banquiray, G."],
    ["UAT-011", "BR-003, BR-005", "End-to-end", "Submit a valid complaint with category BAK, subject, 20+ character description and consent.", "Ticket is created, a category-prefixed reference is shown, and the form resets with profile fields kept.", "Reference generated; success alert shown; profile fields kept.", "Pass", "Sanchez, D."],
    ["UAT-012", "BR-004", "Negative", "Submit the form with the four editable required fields empty, then type in the Subject field.", "Four inline errors appear and focus moves to the first invalid field. Typing clears that field's error.", "Errors shown for category, subject, description and consent. Focus moved to Category. Typing in Subject cleared its error.", "Pass", "Sanchez, D."],
    ["UAT-013", "BR-004", "Negative", "Open /portal/submit?state=invalid, which forces the profile email to maria.santos@, and submit.", "Email error appears; no ticket is created.", "Enter a valid email address. Ticket count stayed at 5.", "Pass", "Sanchez, D."],
    ["UAT-014", "BR-004", "Boundary", "Enter a 19-character description and submit.", "Description error appears; no ticket is created.", "Describe the issue in at least 20 characters.", "Pass", "Sanchez, D."],
    ["UAT-015", "BR-004", "Negative", "Fill valid fields but leave consent unchecked.", "Consent error appears; no ticket is created.", "You must confirm before submitting.", "Pass", "Sanchez, D."],
    ["UAT-016", "BR-006", "Role and access", "Open My Complaints as the customer.", "Only the customer's own tickets are listed, including closed ones.", "Three tickets listed, including BIL-2026-0107 Closed.", "Pass", "Banquiray, G."],
    ["UAT-017", "BR-007", "Negative", "Look up FIL-2026-0116 as the customer.", "Scoped not-found message appears. No modal opens.", "No complaint found with that reference number tied to your account.", "Pass", "Banquiray, G."],
    ["UAT-018", "BR-007", "Functional", "Look up ACC-2026-0143 as the customer.", "Read-only detail opens.", "Detail modal opened with the correct reference.", "Pass", "Banquiray, G."],
    ["UAT-019", "BR-008", "Functional", "Open a customer ticket and inspect the fields.", "Meta, description and timeline are present. No status control.", "All fields present; no status control for the customer.", "Pass", "Sanchez, D."],
    ["UAT-020", "BR-009", "Functional", "Reset demo data, then open the staff dashboard.", "Open 2, In Progress 2, Resolved 0, Critical 2.", "Counts read 2 / 2 / 0 / 2.", "Pass", "Sanchez, D."],
    ["UAT-021", "BR-010", "Functional", "Search invoice, set status In Progress and category BIL.", "One row remains: BIL-2026-0117.", "One row returned: BIL-2026-0117.", "Pass", "Sanchez, D."],
    ["UAT-022", "BR-014", "Functional", "Search billing and set status Resolved.", "No-results state appears. Clear Filters restores the queue.", "Empty state shown; Clear Filters restored four rows.", "Pass", "Sanchez, D."],
    ["UAT-023", "BR-011", "Functional", "Open a staff ticket.", "Meta, description, timeline and a four-option status control are present.", "All elements present; options are Open, In Progress, Resolved, Closed.", "Pass", "Sanchez, D."],
    ["UAT-024", "BR-012", "Functional", "Change ACC-2026-0143 from Open to In Progress.", "Timeline gains a status event with the current time; last updated changes.", "Event added: Status changed to In Progress. Last updated changed.", "Pass", "Sanchez, D."],
    ["UAT-025", "BR-013", "Functional", "With UAT-024 already applied and no reset, change STR-2026-0104 to Closed, then close the modal.", "Ticket leaves the staff queue and the stats adjust. The customer still sees it.", "Row removed; Open 0, In Progress 3, Resolved 0 and Critical 1; the customer list still shows the ticket.", "Pass", "Sanchez, D."],
    ["UAT-026", "BR-014", "Functional", "Open /portal/complaints?state=empty (preview state).", "Preview empty state with the note and a Submit a Complaint button.", "Preview empty state and CTA shown.", "Pass", "Sanchez, D."],
    ["UAT-027", "BR-015", "Usability", "Open the staff dashboard at 393 px width.", "Table rows become labelled cards. No horizontal scroll.", "Cards shown with field labels; no horizontal scroll.", "Pass", "Sanchez, D."],
    ["UAT-028", "BR-015", "Usability", "Open a ticket at 393 px width.", "Detail becomes a full-screen sheet. Close and status control remain reachable.", "Sheet filled 393 × 852; controls reachable.", "Pass", "Sanchez, D."],
    ["UAT-029", "BR-016", "End-to-end", "Create a ticket, then reload the page.", "The ticket is still listed.", "Ticket persisted after reload.", "Pass", "Sanchez, D."],
    ["UAT-030", "BR-016", "End-to-end", "Use Reset demo data and confirm.", "Seed restored. Stats 2 / 2 / 0 / 2. Session returns to /login.", "Seed restored; stats correct; login screen shown.", "Pass", "Sanchez, D."]
  ],

  defects: [
    ["DEF-001", "Pre-UAT", "Deep-linked pages requested assets from the wrong path on Vercel, causing a slow first load.", "Critical", "Closed", "Developer", "Root-absolute asset paths and history-only routing."],
    ["DEF-002", "Pre-UAT", "A rejected async login promise escaped the API error wrapper and left the button disabled.", "High", "Closed", "Developer", "The API now resolves every request to a structured error response."]
  ],

  resultsByRequirement: [
    ["BR-001", "Authentication and registration", "UAT-001 to UAT-007", "7", "0", "Covered"],
    ["BR-002", "Role-based access", "UAT-008 to UAT-010", "3", "0", "Covered"],
    ["BR-003", "Complaint submission", "UAT-011", "1", "0", "Covered"],
    ["BR-004", "Validation and messages", "UAT-012 to UAT-015", "4", "0", "Covered"],
    ["BR-005", "Ticket reference", "UAT-011", "1", "0", "Covered"],
    ["BR-006", "Customer ownership", "UAT-016", "1", "0", "Covered"],
    ["BR-007", "Ticket lookup", "UAT-017, UAT-018", "2", "0", "Covered"],
    ["BR-008", "Customer detail", "UAT-019", "1", "0", "Covered"],
    ["BR-009", "Dashboard statistics", "UAT-020", "1", "0", "Covered"],
    ["BR-010", "Queue filters", "UAT-021", "1", "0", "Covered"],
    ["BR-011", "Staff detail and status control", "UAT-023", "1", "0", "Covered"],
    ["BR-012", "Status history", "UAT-024", "1", "0", "Covered"],
    ["BR-013", "Closed archive", "UAT-025", "1", "0", "Covered"],
    ["BR-014", "Empty and no-results states", "UAT-022, UAT-026", "2", "0", "Covered"],
    ["BR-015", "Responsive layout", "UAT-027, UAT-028", "2", "0", "Covered"],
    ["BR-016", "Demo data and reset", "UAT-029, UAT-030", "2", "0", "Covered"]
  ],

  lessons: [
    ["Deep links need explicit asset paths on a static host", "The Vercel deployment now uses root-absolute paths and a history-only router."],
    ["Async errors must resolve, not reject, at the API boundary", "The API returns a structured error for every request, so the UI never hangs."],
    ["Demo data must be resettable before every run", "The footer reset restores the seed and the expected stats."],
    ["Screenshots make acceptance evidence faster to review", "The UAT evidence set is stored with the documents."]
  ],

  signoff: [
    ["Bundang, Angelo", "Business sponsor", "Approved"],
    ["Bulaong, Ruzniel", "Project manager", "Approved"],
    ["Sanchez, Daphne", "UAT coordinator", "Approved"]
  ]
};
