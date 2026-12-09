/* Support Document content — ApexCloud CCMS v1.0 */

module.exports = {
  systemDetails: [
    ["System name", "ApexCloud Customer Complaint Management System (CCMS)"],
    ["Business sponsor", "Bundang, Angelo"],
    ["Project manager", "Bulaong, Ruzniel"],
    ["Technical owner", "Chan, Camille Meirou — Developer"],
    ["Environments", "Development: http://localhost:3000 · Production: https://project-67-apexcloud-ccms.vercel.app"],
    ["Hosting / platform", "Vercel static hosting (Hobby plan), HTTPS"],
    ["Source / repository", "github.com/Bulaong-RuznielM/Project-67-Customer-Complaint-Management-System (private)"],
    ["Version", "1.1"],
    ["Data store", "Browser localStorage, key apexcloud.ccms.db.v1"]
  ],

  contacts: [
    ["Banquiray, Gian Freddie", "Tier 1 support", "Project 67 group chat", "Mon to Fri, 09:00 to 17:00"],
    ["Chan, Camille Meirou", "Developer on call", "Group chat, GitHub issues", "Mon to Fri, 09:00 to 17:00"],
    ["Manalo, Rainzel Dane", "Business analyst", "Group chat", "Mon to Fri, 09:00 to 17:00"],
    ["Sanchez, Daphne", "Tester", "Group chat", "Mon to Fri, 09:00 to 17:00"],
    ["Bulaong, Ruzniel", "Project manager / incident commander", "Group chat, phone during the demo", "Mon to Fri, 09:00 to 17:00"],
    ["Bundang, Angelo", "Business sponsor", "Class consultation", "By appointment"]
  ],

  components: [
    ["Static site", "Serves the HTML, CSS and JavaScript", "Vercel", "Developer"],
    ["Mock API", "Route table, auth checks, latency and request log", "Browser", "Developer"],
    ["localStorage database", "Stores users, tickets, ticket events, attachments and counters; the session is held separately in apexcloud.ccms.session.v1", "Browser", "Developer"],
    ["GitHub repository", "Source control and deploy trigger", "GitHub", "Project manager"],
    ["Vercel project", "Builds and serves the production site", "Vercel", "Project manager"]
  ],

  relatedDocs: [
    ["BRD", "Business requirements and acceptance criteria", "Documents/BRD_ApexCloud_CCMS_v1.1.pdf"],
    ["SDD", "Architecture, data model, interfaces and workflows", "Documents/SDD_ApexCloud_CCMS_v1.1.pdf"],
    ["UAT", "Test cases, results and sign-off", "Documents/UAT_ApexCloud_CCMS_v1.1.pdf"],
    ["Design-spec", "Screens, routes, tokens and layout", "CCMS Full Stack/Design-spec.md"],
    ["README", "Run, demo accounts and deployment", "CCMS Full Stack/README.md"],
    ["Editing guide", "Where to change each part of the app", "CCMS Full Stack/docs/EDITING.md"]
  ],

  tiers: [
    ["Tier 1", "Support (Banquiray)", "First contact, severity, known fixes, evidence capture, reset guidance"],
    ["Tier 2", "Business analyst (Manalo) and tester (Sanchez)", "Confirm expected behaviour, reproduce, check workarounds and regression"],
    ["Tier 3", "Developer (Chan)", "Code fix, deployment, rollback, root cause"],
    ["Incident commander", "Project manager (Bulaong)", "Priority, go/no-go, communication and access ownership"]
  ],

  priorities: [
    ["P1 Critical", "30 minutes", "4 hours", "Site blank or unusable for every role; no workaround"],
    ["P2 High", "2 hours", "1 business day", "Login, submission or status update broken; workaround difficult"],
    ["P3 Medium", "1 business day", "3 business days", "Partial function or one browser affected; workaround exists"],
    ["P4 Low", "2 business days", "Next release", "Cosmetic or minor usability issue"]
  ],

  priorityExamples: [
    ["P1", "The production URL shows a blank page after a deployment, or every login fails."],
    ["P2", "The submit form rejects valid data, or status changes are not saved."],
    ["P3", "One filter returns the wrong rows, or the layout breaks at one width."],
    ["P4", "A typo, a misaligned label or a colour inconsistency."]
  ],

  incidentSteps: [
    "Log the report: reporter, time, role, browser, URL, steps, expected and actual result, screenshot and console output.",
    "Assign a priority from the table above.",
    "Check the known issues and troubleshooting guide before changing anything.",
    "Reproduce in a private window on the production URL, signed in with the same role.",
    "Fix it, or escalate to the next tier using the escalation matrix.",
    "Confirm the fix with the reporter and close the ticket.",
    "For P1 and P2, record the root cause and the preventive action."
  ],

  troubleshooting: [
    ["Blank page after deploy", "Failed build, missing asset or a JavaScript error", "Open the Vercel deployment, check the build log, open the console, then roll back if the build failed", "Tier 3"],
    ["Deep link returns 404", "The SPA rewrite is missing or the deployment is stale", "Check that vercel.json contains the catch-all rewrite to index.html, then redeploy", "Tier 3"],
    ["Stale site after a push", "Auto-assignment is off after a rollback, or the browser cached the old page", "Compare the production commit with main, promote the latest deployment, hard reload", "Tier 2 / 3"],
    ["Login fails", "Wrong email or password, or no such account", "Confirm the demo email, use Autofill, then clear the session and retry. The staff code affects staff sign-up only.", "Tier 1 / 2"],
    ["Data disappeared", "Browser storage was cleared, a different browser profile is in use, or the tab is incognito", "Confirm the origin, restore a saved export if one exists, otherwise reset to seed", "Tier 1"],
    ["Filters return nothing", "A search term or filter is still applied", "Clear Filters, remove spaces, check the status and category", "Tier 1"],
    ["Status change does not save", "A console error, a full storage quota, or a stale tab", "Reload, check the console, export and reset if storage is full", "Tier 2"],
    ["Storage quota exceeded", "The browser origin is near its 5 MiB limit", "Export the data, remove the app keys, reset to seed", "Tier 2"],
    ["Reset does not run", "The confirm dialog was dismissed, or storage is blocked", "Confirm the dialog, allow storage for the site, clear the key manually", "Tier 2"],
    ["Page feels slow", "Cold CDN request, a large localStorage payload, or a slow device", "Reload once, clear old demo data, test on a second browser", "Tier 3"]
  ],

  dailyChecks: [
    "The production URL returns 200 and shows the login card.",
    "The latest Vercel deployment is READY and matches the latest commit on main.",
    "Customer and staff demo accounts both sign in.",
    "One test ticket can be submitted and one status can be changed.",
    "The browser console shows no errors on login, submit and dashboard.",
    "The seeded stats read Open 2, In Progress 2, Resolved 0, Critical 2 after a reset."
  ],

  monitoring: [
    ["Vercel deployments", "Build state, build logs, production URL", "Email to the Vercel owner on failure"],
    ["Vercel Web Analytics", "Page views and visitors, if enabled", "Not enabled"],
    ["Vercel Speed Insights", "Core Web Vitals, if enabled", "Not enabled"],
    ["UptimeRobot (free)", "HTTP keyword check every 5 minutes, if configured", "Not configured; recommended"],
    ["Browser console", "JavaScript errors during manual checks", "Manual"],
    ["Mock API request log", "Last 40 requests are kept; the newest 12 are shown with Ctrl+Shift+D", "Manual"]
  ],

  logLocations: [
    ["Vercel build log", "Deployment page in Vercel", "Retained by Vercel", "Build failure, missing dependency, invalid configuration"],
    ["Vercel runtime log", "Project logs, Hobby plan", "1 hour", "Static request status; static sites have no functions"],
    ["Browser console", "Developer tools", "Not retained", "JavaScript errors, failed assets"],
    ["Mock API log", "In-app inspector, Ctrl+Shift+D", "Until reload", "Status codes, request paths, latency"],
    ["GitHub history", "Repository commits and pull requests", "Permanent", "Who changed what and when"],
    ["UptimeRobot events", "UptimeRobot dashboard", "Per plan", "Downtime and recovery"]
  ],

  backupSteps: [
    "Open the production URL and sign in.",
    "Open the browser developer tools and select Console.",
    "Create a Blob download of CCMS.db.snapshot(). In Chrome or Edge you can also run copy(JSON.stringify(CCMS.db.snapshot())) in the console; that helper does not exist in Firefox.",
    "Paste the JSON into a file named ccms-backup-YYYY-MM-DD.json.",
    "Store it outside the repository, with access limited to the team.",
    "Record the date and the commit in the support log."
  ],

  restoreSteps: [
    "Export the current state first so the restore can be undone.",
    "Open the Console and parse the saved JSON.",
    "Assign it to CCMS.db.data, call CCMS.db.flush(), then reload.",
    "Verify the ticket count and the stats, then sign in as customer and staff.",
    "If the restore is invalid, reset to seed and re-enter the demo data."
  ],

  escalation: [
    ["1", "Tier 1 support (Banquiray)", "First report of any issue", "Group chat"],
    ["2", "Business analyst and tester (Manalo, Sanchez)", "Not resolved within 2 hours, or P2 and above", "Group chat"],
    ["3", "Developer (Chan)", "Code or design defect, P1", "Group chat, phone"],
    ["4", "Project manager (Bulaong)", "P1 unresolved after 4 hours, or business impact", "Phone"]
  ],

  vendors: [
    ["Vercel", "status.vercel.com and the Vercel community forum", "Hobby plan", "Best effort"],
    ["GitHub", "status.github.com and GitHub support", "Free private repository", "Best effort"],
    ["UptimeRobot", "Support via the UptimeRobot dashboard", "Free plan", "Best effort"]
  ],

  access: [
    ["GitHub", "Private repository. Project manager is admin, developer has write access, BA, tester and support have read access. Two-factor authentication is required."],
    ["Vercel", "One project owner with two-factor authentication. No shared passwords. Only the owner promotes or rolls back a deployment."],
    ["Application roles", "Guest, customer and staff. Staff registration requires APEX2026. Demo accounts accept any non-empty password."],
    ["Secrets", "No API keys or real secrets are stored. The demo staff code APEX2026 is intentionally public in the repository and the UI. The app has no server-side secrets."],
    ["Offboarding", "Remove the collaborator, rotate the staff code if it was shared, and review Vercel access."]
  ],

  changeManagement: [
    ["Branching", "Create a short-lived branch named feat/ or fix/. Keep main deployable."],
    ["Pull request", "Include a summary, test evidence, risk, rollback note and the preview URL."],
    ["Review", "One reviewer (developer or project manager) plus BA or tester sign-off."],
    ["Testing", "Run the smoke test and the affected UAT cases on the preview or locally."],
    ["Merge", "Squash merge to main. Vercel deploys automatically."],
    ["Verify", "Check the deployment is READY, open the production URL in a private window, and run the smoke test."],
    ["Rollback", "If the release fails, use Vercel Instant Rollback and record the incident."],
    ["Freeze", "No non-critical merges in the 24 to 48 hours before the presentation."]
  ],

  dr: [
    ["Recovery time objective", "15 minutes to roll back during support hours; 1 business day for a code fix."],
    ["Recovery point objective (code)", "0 for merged commits. Unmerged local work is not backed up."],
    ["Recovery point objective (browser data)", "Since the last manual export. The seed reset is not a recovery of user-created records."],
    ["Failover", "There is no server failover. If Vercel is unavailable, run the app locally from the repository."],
    ["Data loss", "Browser storage can be cleared by the user or the browser. There is no server copy."],
    ["Business continuity", "Run the demo from the local dev server on a prepared machine if the hosted URL is unavailable."]
  ],

  manualAbout: [
    ["Version", "1.1"],
    ["Intended users", "ApexCloud customers and support staff"],
    ["Access URL", "https://project-67-apexcloud-ccms.vercel.app"],
    ["Supported browsers", "Chromium browsers tested (Chrome and Edge). Firefox and Safari are untested; their layout is checked by CSS inspection only."],
    ["Data", "Demo data only. Do not enter real customer information."]
  ],

  beforeStart: [
    "You have a customer or staff account. The login card lists the demo accounts.",
    "You know your role: customers see only their own tickets; staff see the active queue.",
    "You are using a current browser with localStorage enabled.",
    "You understand that data stays in this browser and does not sync to another device."
  ],

  gettingStarted: [
    "Open the production URL.",
    "Sign in with a demo account or create one.",
    "Use the top tabs to reach Submit a Complaint, My Complaints, or the Support Dashboard.",
    "Start with the task that matches your role."
  ],

  manualTasks: [
    ["Submit a complaint", "1. Open Submit a Complaint. 2. Check the prefilled name, email and company. 3. Choose a category and priority. 4. Enter a subject and at least 20 characters of description. 5. Optionally choose a file; only its metadata is stored. 6. Tick the consent box. 7. Click Submit Complaint. 8. Note the reference in the green alert."],
    ["Track your complaints", "1. Open My Complaints. 2. Scan the table for status. 3. Click View to open the read-only detail. 4. To find one ticket, enter its reference in the lookup bar and click Look Up."],
    ["Review the queue (staff)", "1. Open Support Dashboard. 2. Read the four stat cards. 3. Use search, status and category together. 4. Click View on a row. 5. Review the description and timeline."],
    ["Update a status (staff)", "1. Open a ticket from the dashboard. 2. Choose a new status in Update status. 3. Wait for the timeline to refresh. 4. Close the modal and confirm the queue and stats changed."],
    ["Reset the demo", "1. Scroll to the footer. 2. Click Reset demo data. 3. Confirm the dialog. 4. The seed reloads and the login screen appears."]
  ],

  screens: [
    ["SCR-01 Login", "Sign in or open a sign-up tab", "Email, password, demo autofill"],
    ["SCR-01S Sign Up", "Create a customer or staff account", "Name, email, company or staff code, password"],
    ["SCR-02 Submit a Complaint", "Create a ticket", "Name, email, company, category, subject, priority, attachment, description, consent"],
    ["SCR-03 My Complaints", "Track own tickets", "Lookup, ticket ID, category, subject, submitted, status"],
    ["SCR-04 Support Dashboard", "Triage the active queue", "Stats, search, status, category, ticket rows"],
    ["SCR-05 Customer Detail", "Read a ticket", "Meta, description, timeline"],
    ["SCR-05S Staff Detail", "Review and update a ticket", "Meta, description, timeline, status control"]
  ],

  messages: [
    ["Full name is required.", "The name field is empty.", "Enter the customer's full name."],
    ["Enter a valid email address.", "The email format is wrong.", "Correct the email."],
    ["Select a complaint category.", "No category is selected.", "Choose one of the five categories."],
    ["Subject is required.", "The subject is empty.", "Enter a short summary."],
    ["Describe the issue in at least 20 characters.", "The description is too short.", "Add more detail."],
    ["You must confirm before submitting.", "Consent is unchecked.", "Tick the consent box."],
    ["Invalid email or password. Try again or use a demo account.", "Login failed.", "Use Autofill or check the credentials."],
    ["Invalid Staff Authorization Code. (Hint: APEX2026)", "The staff code is wrong.", "Enter APEX2026."],
    ["An account with this email already exists.", "Duplicate sign-up email.", "Sign in instead, or use another email."],
    ["Password must be at least 8 characters.", "The password is too short.", "Use 8 or more characters."],
    ["You have not submitted any complaints yet.", "The customer has no tickets.", "Use Submit a Complaint."],
    ["No complaint found with that reference number tied to your account.", "Lookup miss or another customer's ticket.", "Check the reference and the account."],
    ["No complaints match these filters.", "Staff filters match nothing.", "Use Clear Filters."],
    ["Please enter a ticket ID.", "Look Up was pressed with an empty field.", "Type a reference first."],
    ["Please fix the highlighted fields before submitting.", "Submit was blocked by validation.", "Correct the highlighted fields."]
  ],

  tips: [
    "Use Autofill Customer and Autofill Staff on the login card to avoid typing demo emails.",
    "Press Ctrl+Shift+D to open the demo database inspector.",
    "Reset the demo before a presentation so the stats start at 2 / 2 / 0 / 2.",
    "Use a private window for a clean session if a role seems stuck."
  ],

  limitations: [
    "Data stays in one browser profile and does not sync across devices.",
    "Attachments store metadata only; no file is uploaded.",
    "There are no email or SMS notifications.",
    "There is one staff role; there is no supervisor or agent tier.",
    "The demo is not a security boundary. Do not enter real customer data.",
    "The browser storage limit is about 5 MiB per origin."
  ],

  installationPrereqs: [
    ["Operating system", "Windows 10 or 11, macOS, or Linux"],
    ["Runtime", "Node.js 18 or newer (only for the local dev server)"],
    ["Tools", "Git, a modern browser, a GitHub account, a Vercel account"],
    ["Hardware", "Any modern laptop or desktop; no server required"],
    ["Software dependencies", "None; Node.js 18+ only for local development"],
    ["Network", "HTTPS access to github.com and vercel.com"],
    ["Accounts and permissions", "GitHub write access and Vercel project access"],
    ["Package location", "github.com/Bulaong-RuznielM/Project-67-Customer-Complaint-Management-System"]
  ],

  installSteps: [
    "Clone the repository: git clone https://github.com/Bulaong-RuznielM/Project-67-Customer-Complaint-Management-System.git",
    "Open the CCMS Full Stack folder.",
    "Run npm run dev. No npm install is needed because there are no dependencies.",
    "Open http://localhost:3000.",
    "Sign in with the customer demo account and submit one ticket.",
    "Sign in as staff and change its status.",
    "Reset the demo from the footer.",
    "For production, import the repository in Vercel, set the framework to Other, and deploy."
  ],

  configParams: [
    ["Brand and company", "Names shown in the shell", "ApexCloud", "js/config.js"],
    ["Staff code", "Gates staff registration", "APEX2026", "js/config.js"],
    ["Session lifetime", "Session expiry", "8 hours", "js/config.js"],
    ["Minimum password", "Self-registration rule", "8 characters", "js/config.js"],
    ["Storage key", "localStorage key", "apexcloud.ccms.db.v1", "js/db/schema.js"],
    ["Schema version", "Rebuild trigger", "1", "js/db/schema.js"]
  ],

  postInstall: [
    "The app starts without errors.",
    "Login works for customer and staff.",
    "A sample ticket completes end to end.",
    "Status change appends a timeline event.",
    "The console shows no errors.",
    "Lighthouse accessibility is 100 on the audited screens."
  ],

  upgradeUninstall: [
    ["Upgrade", "Pull the latest main, run the local smoke test, then push. Vercel deploys automatically. If the schema version changes, the browser database is rebuilt from the seed."],
    ["Uninstall", "Delete the Vercel project, archive or delete the GitHub repository, and clear the site's localStorage on any demo machine."]
  ],

  backoutTriggers: [
    "The production URL shows a blank page or a broken layout.",
    "Login, submission or status update fails for every user.",
    "The deployment fails its smoke test.",
    "The demo data is corrupted beyond a reset.",
    "The presentation window is at risk."
  ],

  backoutRoles: [
    ["Project manager", "Bulaong, Ruzniel", "Calls the backout"],
    ["Developer", "Chan, Camille Meirou", "Executes the rollback"],
    ["Support", "Banquiray, Gian Freddie", "Verifies the restored site"],
    ["Business sponsor", "Bundang, Angelo", "Confirms the impact"]
  ],

  backoutSteps: [
    "Announce the backout in the group chat and pause the demo.",
    "Open Vercel, go to the project, and select the previous READY production deployment.",
    "Use Instant Rollback and confirm. On the Hobby plan only the immediately previous production deployment is eligible.",
    "If the previous deployment is also bad, promote a known good preview or revert the commit and redeploy.",
    "Open the production URL in a private window and run the smoke test.",
    "Reset the demo data if the seed is wrong.",
    "Notify the team that service is restored and record the incident."
  ],

  backoutVerify: [
    "The login page loads without console errors.",
    "Customer and staff can sign in.",
    "A ticket can be submitted and its status changed.",
    "The stats read 2 / 2 / 0 / 2 after a reset."
  ],

  backoutData: [
    ["Browser data", "A code rollback does not change browser data. If the seed is wrong, use Reset demo data."],
    ["Saved exports", "Restore a saved JSON export only if it matches the current schema version."],
    ["Code", "The previous deployment is the code backup. Unmerged work is not covered."]
  ],

  releaseTypes: [
    ["Major", "New role, module or data model", "New supervisor role", "Project manager and sponsor", "1 to 2 weeks"],
    ["Minor", "New screen, filter or report", "New category filter", "Project manager and tester", "2 to 3 days"],
    ["Patch", "Bug fix with limited scope", "Fix a validation message", "Developer and tester", "Same day"],
    ["Emergency", "P1 or security fix", "Restore a broken login", "Project manager", "Same day"]
  ],

  versioning: [
    ["Version format", "MAJOR.MINOR.PATCH, for example 1.0.0"],
    ["Package name", "apexcloud-ccms"],
    ["Source control", "main branch, tags vX.Y.Z"],
    ["Build location", "GitHub repository, deployed by Vercel"],
    ["Release notes", "docs/ or the Support Document revision history"]
  ],

  releaseRoles: [
    ["Release manager", "Bulaong, Ruzniel", "Owns the plan, schedule and go/no-go"],
    ["Developer", "Chan, Camille Meirou", "Builds, tests and documents the release"],
    ["QA / UAT coordinator", "Sanchez, Daphne", "Confirms testing and sign-off"],
    ["Support lead", "Banquiray, Gian Freddie", "Confirms support readiness"],
    ["Business sponsor", "Bundang, Angelo", "Approves scope and timing"]
  ],

  releaseProcess: [
    "Plan: raise a change request with scope, risk, impact, test evidence and rollback.",
    "Build: create a branch, implement, and test locally.",
    "Test: run the smoke test and the affected UAT cases.",
    "Approve: project manager and tester approve the release.",
    "Go / no-go: confirm the readiness checklist.",
    "Deploy: merge to main and let Vercel build.",
    "Verify: check READY, open the production URL and run the smoke test.",
    "Communicate: send release notes to the team.",
    "Review: hold a short post-release review and update the documents."
  ],

  readiness: [
    "Change request approved with the deployment window agreed.",
    "Scope matches the BRD and the SDD.",
    "UAT signed off with no open Critical or High defects.",
    "The build is versioned and the commit is recorded.",
    "A rollback target exists in Vercel.",
    "The smoke test passes locally.",
    "Support and user documentation are updated.",
    "The team is notified."
  ],

  promotion: [
    ["Development", "Preview", "Pull request opened and reviewed", "Developer"],
    ["Preview", "Production", "UAT and go/no-go", "Project manager"]
  ],

  calendar: [
    ["Standard release window", "After class hours, when the team is available"],
    ["Change freeze", "24 to 48 hours before the presentation"],
    ["Lead time for change requests", "1 business day for minor changes"],
    ["Emergency releases", "Same day, with project manager approval"]
  ],

  releaseNotes: [
    ["Version and date", "x.y.z, date"],
    ["Summary", "One or two sentences on what the release delivers"],
    ["New features", "List, with BRD references"],
    ["Fixes", "List, with defect IDs"],
    ["Known issues", "List and workaround"],
    ["User impact", "Downtime, training or workflow changes"],
    ["Backout available", "Yes or no"]
  ],

  emergency: [
    "Raise an emergency change with the incident number and business impact.",
    "The project manager approves. A verbal approval is recorded in the ticket afterwards.",
    "Minimum testing: fix verified locally, then a smoke test on production.",
    "A rollback plan is still required.",
    "Hold a post-release review within two business days."
  ],

  communication: [
    ["24 hours before", "Team and sponsor", "Release date, window and expected impact", "Project manager"],
    ["Start of window", "Team", "Deployment started", "Developer"],
    ["After deployment", "Team and sponsor", "Go-live confirmed and release notes", "Project manager"],
    ["If backout", "Team and sponsor", "Rolled back and next steps", "Project manager"]
  ],

  postRelease: [
    ["Monitoring period", "2 business days of heightened checks"],
    ["Review questions", "Did the release meet its goal, were there incidents, did the rollback plan work, what should change?"],
    ["Record", "Version, date, deployer, result, incidents and lessons in the release log."]
  ],

  faq: [
    ["Why did my data disappear?", "Browser storage was cleared, the browser profile changed, or the tab was incognito. Restore an export or reset to seed."],
    ["Can two devices share data?", "No. The demo database is local to one browser profile."],
    ["Is the password real?", "Demo accounts accept any non-empty password. Accounts created through Sign Up use a salted hash."],
    ["How do I reset the demo?", "Use Reset demo data in the footer and confirm."],
    ["Why does a deep link work?", "Vercel rewrites unknown paths to index.html, and the router renders the matching screen."],
    ["Can I use it offline?", "Only through the local dev server. The hosted URL needs a network connection."],
    ["Where is the database?", "In the browser's localStorage under apexcloud.ccms.db.v1."],
    ["How do I back up the data?", "Export the JSON from the browser console, as described in section 5."]
  ],

  knownIssues: [
    ["Attachments are metadata only", "No file is uploaded", "Future phase"],
    ["No cross-device sync", "Data is local to one browser", "Future phase"],
    ["No email or SMS", "All messages are in-app", "Future phase"],
    ["One staff role", "No supervisor or agent tiers", "Future phase"],
    ["Browser storage limit", "About 5 MiB per origin", "Export and reset when full"]
  ],

  revisions: [
    ["0.1", "Draft", "Support", "Initial outline."],
    ["1.1", "Current date", "Support", "Completed the support model, runbook, user manual, installation, backout and release sections."]
  ]
};
