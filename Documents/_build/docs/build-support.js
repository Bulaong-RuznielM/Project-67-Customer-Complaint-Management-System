/* Build the Support Document */

const fs = require("fs");
const path = require("path");
const { Packer } = require("docx");
const K = require("./kit.js");
const C = require("./support.content.js");

const SHOTS = path.join(__dirname, "screenshots");

async function build() {
  let toc = {};
  try { toc = JSON.parse(fs.readFileSync(path.join(__dirname, "support-toc.json"), "utf8")); } catch (e) {}

  const date = K.today();
  const children = [];

  children.push(...K.cover({
    eyebrow: "PROJECT 67",
    titleLines: ["ApexCloud Customer Complaint", "Management System"],
    subtitle: "Support Document",
    versionLine: "Version 1.1   ·   Completed   ·   " + date,
    meta: [
      ["Prepared by", "Banquiray, Gian Freddie — Support"],
      ["Reviewed by", "Bulaong, Ruzniel (Project Manager) · Chan, Camille Meirou (Developer)"],
      ["Company", "ApexCloud Solutions Inc."],
      ["Related documents", "BRD, SDD, UAT Document, README, EDITING.md"],
      ["Environment", "project-67-apexcloud-ccms.vercel.app"],
      ["Support hours", "Mon to Fri, 09:00 to 17:00"]
    ]
  }));

  children.push(K.contentsTitle());
  children.push(...K.tocEntries([
    ["1", "Overview, System Summary and Contacts"],
    ["2", "Support Model: Tiers, Hours and SLAs"],
    ["3", "Incident and Request Management"],
    ["4", "Common Issues and Troubleshooting Guide"],
    ["5", "Operations Runbook: Daily Checks, Monitoring, Backups"],
    ["6", "Escalation Matrix"],
    ["7", "Access, Change Management and Disaster Recovery"],
    ["8", "User Manual (Read Me)"],
    ["9", "Installation Guide"],
    ["10", "Backout Plan"],
    ["11", "Release Management"],
    ["12", "FAQ, Known Issues and Revision History"]
  ], toc));
  children.push(K.pageBreak());

  /* 1 */
  children.push(
    K.h1("1. Overview, System Summary and Contacts"),
    K.p("This guide tells the support team how to operate, monitor and troubleshoot the ApexCloud Customer Complaint Management System (CCMS) version 1.1. It covers the deployed demo, the browser database, the release process and the user manual."),
    K.h2("1.1 System description and architecture summary"),
    K.p("The CCMS is a static single-page application. The browser renders the customer and staff screens, a simulated API enforces roles and business rules, and a small database engine stores users, tickets and events in localStorage. Vercel serves the static files over HTTPS and rewrites deep links to index.html. There is no application server and no external database."),
    K.kvTable(C.systemDetails),
    K.h3("Contacts"),
    K.table(["Name", "Role", "Channel", "Availability"], C.contacts, [2600, 3400, 2600, 1480]),
    K.h3("Components"),
    K.table(["Component", "Purpose", "Location", "Owner"], C.components, [2400, 4200, 1800, 1680]),
    K.h2("1.2 Related documents"),
    K.table(["Document", "Purpose", "Location"], C.relatedDocs, [2200, 5200, 2680])
  );

  /* 2 */
  children.push(
    K.h1("2. Support Model: Tiers, Hours and SLAs"),
    K.p("Support hours are Monday to Friday, 09:00 to 17:00, during term. There is no out-of-hours cover. The team is five students, so the targets below are best effort, not a contractual SLA. During the presentation, the developer and project manager are on call."),
    K.h2("2.1 Tiers"),
    K.table(["Tier", "Handled by", "Scope"], C.tiers, [1600, 3200, 5280]),
    K.h2("2.2 Priorities and targets"),
    K.table(["Priority", "Response target", "Resolution target", "Definition"], C.priorities, [1600, 2000, 2200, 4280]),
    K.p("Targets apply during support hours and are measured from the first report. A P1 outside support hours is handled on a best-effort basis.", { before: 60 })
  );

  /* 3 */
  children.push(
    K.h1("3. Incident and Request Management"),
    K.h2("3.1 Incident handling steps"),
    ...C.incidentSteps.map((step) => K.numbered(step, "inc")),
    K.h2("3.2 Priority examples"),
    K.table(["Priority", "Example for this system"], C.priorityExamples, [1400, 8680]),
    K.p("Every report records the URL, role, browser, time, steps, screenshot and console output. The support member creates a ticket in the group chat with a short ID, for example SUP-001.", { before: 60 })
  );

  /* 4 */
  children.push(
    K.h1("4. Common Issues and Troubleshooting Guide"),
    K.p("Start with the symptom. Reproduce in a private window on the production URL before changing anything."),
    K.table(["Symptom", "Likely cause", "Resolution steps", "Escalate to"], C.troubleshooting, [2200, 2400, 4300, 1180])
  );

  /* 5 */
  children.push(
    K.h1("5. Operations Runbook: Daily Checks, Monitoring, Backups"),
    K.h2("5.1 Daily checks"),
    ...C.dailyChecks.map(K.bullet),
    K.h2("5.2 Monitoring and alerts"),
    K.table(["Tool", "What is monitored", "Alert"], C.monitoring, [2600, 5000, 2480]),
    K.p("A static site has no application functions. Vercel runtime logs show static requests only and are kept for one hour on the Hobby plan. Browser errors never reach Vercel, so the console check and the external uptime check matter."),
    K.h2("5.3 Scheduled jobs and batch processes"),
    K.p("None. The app has no cron jobs, batch processes or scheduled reports. The only recurring task is the daily check in 5.1."),
    K.h2("5.4 Log locations and retention"),
    K.table(["Log", "Location", "Retention", "What to look for"], C.logLocations, [2200, 3200, 1600, 3080]),
    K.h2("5.5 Backup and restore"),
    K.p("Code backup is the GitHub repository and the Vercel deployment history. The browser database has no automatic backup. Export it manually before a demo or before clearing a browser."),
    K.p("Export", { bold: true, before: 80, after: 60 }),
    ...C.backupSteps.map((step) => K.numbered(step, "backup")),
    K.p("Restore", { bold: true, before: 80, after: 60 }),
    ...C.restoreSteps.map((step) => K.numbered(step, "restore")),
    K.p("Limits: about 5 MiB per origin, plaintext JSON, per browser profile, no sync and no audit. A seed reset restores the fixture, not the user's created records.", { before: 60 })
  );

  /* 6 */
  children.push(
    K.h1("6. Escalation Matrix"),
    K.table(["Level", "Contact", "When to escalate", "Method"], C.escalation, [900, 3200, 4000, 1980]),
    K.bullet("Escalate immediately for a P1, suspected data loss or a security concern."),
    K.bullet("Record every escalation with the time, person and outcome."),
    K.bullet("The project manager informs the sponsor of any P1 within 30 minutes and sends updates every hour."),
    K.h2("6.1 Vendor and third-party support"),
    K.table(["Vendor", "Support contact", "Plan", "Response"], C.vendors, [2000, 4600, 2000, 1480])
  );

  /* 7 */
  children.push(
    K.h1("7. Access, Change Management and Disaster Recovery"),
    K.h2("7.1 Access management"),
    K.table(["Area", "Rule"], C.access, [2200, 7880]),
    K.h2("7.2 Change management"),
    K.table(["Step", "Rule"], C.changeManagement, [2200, 7880]),
    K.h2("7.3 Backup and recovery"),
    K.p("Backups are covered in 5.5. In short: GitHub for code, Vercel deployment history for rollback, and a manual JSON export for browser data. There is no server backup because there is no server."),
    K.h2("7.4 Disaster recovery"),
    K.table(["Item", "Target or position"], C.dr, [3000, 7080]),
    K.h2("7.5 Business continuity"),
    K.p("If Vercel is unavailable during the presentation, run the app locally from the repository with npm run dev and use the same demo accounts. The local and production sites are separate origins, so they do not share browser data.")
  );

  /* 8 */
  children.push(
    K.h1("8. User Manual (Read Me)"),
    K.h2("8.1 About the system"),
    K.p("The CCMS lets ApexCloud customers submit and track complaints, and lets support staff triage the queue and update ticket status. Customers see only their own tickets. Staff see the active queue."),
    K.kvTable(C.manualAbout),
    K.h2("8.2 Before you start"),
    ...C.beforeStart.map(K.bullet),
    K.h2("8.3 Getting started"),
    ...C.gettingStarted.map((step) => K.numbered(step, "start")),
    K.h2("8.4 How to: common tasks"),
    K.table(["Task", "Steps"], C.manualTasks, [2200, 7880]),
    ...K.figure(path.join(SHOTS, "login.png"), 500, 356, "Figure 1. Login screen with the demo account autofill."),
    ...K.figure(path.join(SHOTS, "submit.png"), 500, 356, "Figure 2. Submit a Complaint, prefilled from the signed-in account."),
    ...K.figure(path.join(SHOTS, "complaints.png"), 500, 356, "Figure 3. My Complaints, scoped to the signed-in customer."),
    ...K.figure(path.join(SHOTS, "staff-dashboard.png"), 500, 356, "Figure 4. Support Dashboard with stats, filters and the active queue."),
    ...K.figure(path.join(SHOTS, "staff-detail.png"), 500, 356, "Figure 5. Ticket detail with the staff status control."),
    K.h2("8.5 Screens and fields"),
    K.table(["Screen", "Purpose", "Key fields"], C.screens, [2200, 3200, 4680]),
    K.h2("8.6 Messages and error codes"),
    K.table(["Message", "Meaning", "What to do"], C.messages, [3600, 3000, 3480]),
    K.h2("8.7 Tips, limitations and getting help"),
    K.p("Tips", { bold: true, after: 60 }),
    ...C.tips.map(K.bullet),
    K.p("Known limitations", { bold: true, before: 100, after: 60 }),
    ...C.limitations.map(K.bullet),
    K.p("Need help? Contact Banquiray, Gian Freddie in the Project 67 group chat during support hours. Include the screen, the steps you took, the role and any error message.", { before: 80 })
  );

  /* 9 */
  children.push(
    K.h1("9. Installation Guide"),
    K.h2("9.1 Overview and prerequisites"),
    K.p("The app installs as a static site. Local development needs Node.js for the zero-dependency dev server. Production is a Vercel project linked to the GitHub repository."),
    K.table(["Requirement", "Detail"], C.installationPrereqs, [2800, 7280]),
    K.h2("9.2 Pre-installation checklist"),
    K.bullet("Repository access confirmed."),
    K.bullet("Node.js 18 or newer installed."),
    K.bullet("A modern browser available."),
    K.bullet("Vercel and GitHub accounts ready."),
    K.bullet("The team knows the demo accounts and the staff code."),
    K.h2("9.3 Installation steps"),
    ...C.installSteps.map((step) => K.numbered(step, "install")),
    K.h2("9.4 Configuration parameters"),
    K.table(["Parameter", "Purpose", "Default", "Location", "Environment-specific?"], C.configParams.map((row) => [...row, "No"]), [2200, 3400, 2200, 1680, 600]),
    K.h2("9.5 Post-installation verification"),
    ...C.postInstall.map(K.bullet),
    K.h2("9.6 Upgrade and uninstall"),
    K.table(["Task", "Procedure"], C.upgradeUninstall, [2200, 7880])
  );

  /* 10 */
  children.push(
    K.h1("10. Backout Plan"),
    K.h2("10.1 Purpose and triggers"),
    K.p("The backout plan returns the site to its previous working deployment if a release fails or causes unacceptable impact."),
    ...C.backoutTriggers.map(K.bullet),
    K.h2("10.2 Roles and contacts"),
    K.table(["Role", "Name", "Responsibility"], C.backoutRoles, [2400, 3200, 4480]),
    K.h2("10.3 Backout steps"),
    ...C.backoutSteps.map((step) => K.numbered(step, "backout")),
    K.h2("10.4 Verification after backout"),
    ...C.backoutVerify.map(K.bullet),
    K.h2("10.5 Data considerations"),
    K.table(["Item", "Position"], C.backoutData, [2400, 7680]),
    K.h2("10.6 Estimated time and next steps"),
    K.p("Estimated backout time: 15 minutes. Maximum acceptable downtime: 30 minutes. After a backout, record the root cause, fix it on a branch, retest and reschedule the release.")
  );

  /* 11 */
  children.push(
    K.h1("11. Release Management"),
    K.h2("11.1 Purpose and scope"),
    K.p("Release management controls how changes move from development to production, so each release is planned, tested, approved, communicated and reversible."),
    K.h2("11.2 Release types"),
    K.table(["Type", "Description", "Example", "Approval", "Lead time"], C.releaseTypes, [1200, 2800, 2400, 2400, 1280]),
    K.h2("11.3 Versioning and naming"),
    K.table(["Item", "Detail"], C.versioning, [2600, 7480]),
    K.h2("11.4 Roles and responsibilities"),
    K.table(["Role", "Name", "Responsibility"], C.releaseRoles, [2400, 3200, 4480]),
    K.h2("11.5 Release process"),
    ...C.releaseProcess.map((step) => K.numbered(step, "release")),
    K.h2("11.6 Release readiness (go / no-go) checklist"),
    ...C.readiness.map(K.bullet),
    K.h2("11.7 Environment promotion"),
    K.table(["From", "To", "Gate", "Approved by"], C.promotion, [2000, 3000, 3200, 1880]),
    K.h2("11.8 Release calendar and freeze periods"),
    K.table(["Item", "Detail"], C.calendar, [3000, 7080]),
    K.h2("11.9 Release notes template"),
    K.table(["Field", "Content"], C.releaseNotes, [2400, 7680]),
    K.h2("11.10 Emergency and hotfix releases"),
    ...C.emergency.map(K.bullet),
    K.h2("11.11 Communication plan"),
    K.table(["When", "Audience", "Message", "Sent by"], C.communication, [2000, 2600, 3800, 1680]),
    K.h2("11.12 Post-release review and release log"),
    K.table(["Item", "Detail"], C.postRelease, [2400, 7680])
  );

  /* 12 */
  children.push(
    K.h1("12. FAQ, Known Issues and Revision History"),
    K.h2("12.1 FAQ"),
    K.table(["Question", "Answer"], C.faq, [3800, 6280]),
    K.h2("12.2 Known issues"),
    K.table(["Issue", "Workaround or note", "Planned"], C.knownIssues, [3400, 4680, 2000]),
    K.h2("12.3 Revision history"),
    K.table(["Version", "Date", "Author", "Changes"], C.revisions.map((row) => [row[0], row[1] === "Draft" ? "\u2014" : date, row[2], row[3]]), [900, 1600, 2200, 5380])
  );

  const doc = K.documentOptions({
    title: "ApexCloud CCMS — Support Document",
    description: "Project 67 Support Document, version 1.1",
    creator: "Project 67",
    headerText: "ApexCloud CCMS  ·  Support Document",
    footerLabel: "Support v1.1",
    numberings: ["inc", "backup", "restore", "start", "install", "backout", "release"],
    children
  });

  const buffer = await Packer.toBuffer(doc);
  const out = path.join(__dirname, "Support_ApexCloud_CCMS_v1.1.docx");
  fs.writeFileSync(out, buffer);
  console.log("WROTE", out, buffer.length);
}

build().catch((error) => { console.error(error); process.exit(1); });
