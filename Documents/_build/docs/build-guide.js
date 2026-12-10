/* Build the presentation guide for Project 67. */

const fs = require("fs");
const path = require("path");
const { Packer } = require("docx");
const K = require("./kit.js");

const date = K.today();

const runOfShow = [
  ["1", "Title", "0:30", "0:30", "Names, roles, live URL, one sentence on the portal."],
  ["2", "What we built", "1:00", "1:30", "16 requirements, 30 test cases, two roles. Name the four documents once."],
  ["3", "The problem", "0:45", "2:15", "Duplicate logs, unknown status, no audit trail. One reference ties both sides."],
  ["4", "Users and access", "1:00", "3:15", "Guest, customer, staff. Route guard stops the screen; API check stops the call."],
  ["5", "Submit", "1:30", "4:45", "Profile prefilled. Category, priority, 20-character description, consent. Read the reference."],
  ["6", "Track it", "1:00", "5:45", "Own tickets only, newest first. Closed stays visible. Lookup by reference."],
  ["7", "Staff queue", "1:30", "7:15", "Stats over active tickets. Search three fields. Filters combine. Closed leaves the queue."],
  ["8", "Triage", "1:30", "8:45", "Any status to any status. Each change writes actor, time and new status. Same status writes nothing."],
  ["9", "Edge states", "1:00", "9:45", "Four inline errors. Customer empty state. Staff no-results state."],
  ["10", "Responsive", "0:45", "10:30", "860 px cards, 640 px sheet. Same routes, same guards."],
  ["11", "Design", "1:30", "12:00", "Four layers in one browser tab. Why the demo is static."],
  ["12", "Testing", "1:00", "13:00", "30 cases, 30 passes, 22 Must-have cases, 0 open defects."],
  ["13", "Scope", "0:45", "13:45", "Name the exclusions. Point to BRD section 4.2."],
  ["14", "Live demo", "0:30", "14:15", "Handoff line only. Demo script below. Return here for the QR."],
  ["15", "Close", "0:30", "14:45", "Invite questions on behaviour first. The QR was on slide 14."]
];

const numbers = [
  ["Requirements", "16 total: 12 Must, 3 Should, 1 Could"],
  ["UAT cases", "30 total: 22 Must-mapped, 6 Should, 2 Could. 30 passed, 0 open defects."],
  ["Seeded data", "4 users, 5 tickets, 13 events"],
  ["Stats after reset", "Open 2, In Progress 2, Resolved 0, Critical Priority 2"],
  ["Closed in the database", "1 ticket. Do not say “Closed 2”; the fourth card is Critical priority."],
  ["Roles", "Guest, customer, staff. Two stored roles."],
  ["Categories", "ACC, FIL, STR, BAK, BIL"],
  ["Ticket reference", "{CAT}-YYYY-NNNN, for example BAK-2026-0144"],
  ["Documents", "BRD 15, SDD 19, UAT 12, Support 19. Deck 15. Summary 6."],
  ["Version and URL", "Version 1.1. project-67-apexcloud-ccms.vercel.app"]
];

const notSay = [
  "“Closed 2.” Say “Critical Priority 2.” The fourth card counts critical-priority active tickets.",
  "“Real users tested it.” The UAT was team-executed by named testers acting as business users.",
  "“Production security.” The checks are client-side over readable localStorage; the demo is not a security boundary.",
  "“Add a comment.” There is no comment UI. The timeline shows system events and status changes.",
  "“Every NFR has a UAT case.” NFRs trace to design sections; UAT cases are not labelled by NFR ID.",
  "“Lighthouse 100 on every screen.” The live entry screen scored 100; it was not a full multi-screen audit.",
  "“Full backend.” It is a static SPA with a simulated API and a browser database.",
  "“Email, upload, SLA or escalation.” All are deferred; attachments are metadata only."
];

const questionsA = [
  ["Why a static SPA with no server?", "Vercel cannot persist a server database between requests, and the demo must run offline with no paid account. The SDD keeps four logical layers so a real backend can replace the simulated one later."],
  ["Is client-side auth secure?", "No, and the documents say so. NFR-001 states the limit: a browser session with 8-hour expiry, route guards, API role checks and ownership scoping, but not a security boundary. Demo accounts accept any non-empty password; self-registered accounts use a salted hash."],
  ["Did real users test it?", "No. UAT was run by the team in named tester roles on seeded accounts in Chrome and Edge on Windows 11. Firefox, Safari, real devices and screen readers remain untested."],
  ["Why 30 cases for 12 Must requirements?", "The BRD has 16 requirements: 12 Must, 3 Should, 1 Could. A requirement can need several cases for positive, negative, boundary and role checks. 22 of the 30 cases cover Must requirements."],
  ["How are the NFRs covered?", "There are 10 NFRs with targets or stated limits. The SDD traces each to a design section. UAT section 6.2 says cases exercise the NFRs but are not labelled by NFR ID, so do not claim per-NFR pass labels."],
  ["Where are comments on a ticket?", "There is no comment UI in version 1. The timeline records system events: created, assigned where applicable, and each status change with actor and timestamp. Do not demo a comment step."]
];

const questionsB = [
  ["What happens if localStorage is cleared?", "That browser origin loses its demo data. Data sits under apexcloud.ccms.db.v1 and the session under apexcloud.ccms.session.v1, with about 5 MiB per origin. Use Reset demo data in the footer, or re-import a manual export."],
  ["Can status jump from any status to any other?", "Yes. RULE-07 allows any transition, and re-selecting the current status writes no event. Closed leaves the staff active queue but stays visible to the owning customer."],
  ["Where is the Lighthouse report?", "Accessibility scored 100 on the live entry screen. The report is in _audit/reports/LIGHTHOUSE-live-2026-12-10.json. It is an entry-screen audit, not a claim that every screen was audited."],
  ["Who did what on the team?", "Bulaong is Project Manager. Manalo is Business Analysis. Chan is Developer. Sanchez is Tester. Banquiray is Support. Bundang is sponsor and approver, not a document author."],
  ["What is deferred?", "Omnichannel intake, NLP or machine-learning triage, assignment and workload, SLA timers and escalation, surveys and analytics, compensation approvals, and real file storage. Attachment metadata is stored; the file is not."],
  ["Did you test phones and other browsers?", "Responsive checks ran at 1440 by 1024, 768 by 1024 and 393 by 852 in the UAT environment. Real devices, Firefox, Safari and screen readers were not tested, and the documents state that limit."]
];

const checklist = [
  "Reset demo data. Confirm Open 2, In Progress 2, Resolved 0, Critical Priority 2, and 5 tickets.",
  "Live tab open at the production login, logged out. Test Autofill Customer and Autofill Staff once.",
  "Localhost tab open at http://localhost:3000 with the dev server running, as the offline fallback.",
  "Deck PPTX open in presenter view. Notes visible on all 15 slides; slide numbers bottom right.",
  "Deck PDF open locally as backup. Slides 5 to 10 legible at projection size.",
  "Slide 14 QR scanned with a phone. It opens the live URL.",
  "Demo values ready: BAK, subject line, 20+ character description, consent tick. Reference readback rehearsed.",
  "Staff path rehearsed once: search the reference, select In Progress, timeline event appears. No comment step.",
  "Network checked on venue Wi-Fi. Phone hotspot ready. Laptop charged or plugged in.",
  "Cue sheet printed or on a second screen. Timer visible. Emergency cuts marked: slides 11, 13, 9."
];

const files = [
  ["Deck", "Documents/ApexCloud_CCMS_Presentation_v1.1.pptx and .pdf"],
  ["BRD", "Documents/BRD_ApexCloud_CCMS_v1.1.docx and .pdf"],
  ["SDD", "Documents/SDD_ApexCloud_CCMS_v1.1.docx and .pdf"],
  ["UAT", "Documents/UAT_ApexCloud_CCMS_v1.1.docx and .pdf"],
  ["Support", "Documents/Support_ApexCloud_CCMS_v1.1.docx and .pdf"],
  ["Summary", "Documents/ApexCloud_CCMS_Document_Summary_v1.1.pdf and .pptx"],
  ["Cue sheet", "_audit/PRESENTATION-CUE-SHEET.md"],
  ["Gate report", "_audit/reports/ROUND2.md"],
  ["Live demo", "project-67-apexcloud-ccms.vercel.app"],
  ["This guide", "Documents/Presentation_Guide_ApexCloud_CCMS_v1.1.pdf"]
];

async function build() {
  const children = [];

  children.push(...K.cover({
    eyebrow: "PROJECT 67  ·  PRESENTATION GUIDE",
    titleLines: ["Presenting ApexCloud CCMS"],
    subtitle: "Run of show, demo script and panel answers",
    versionLine: "Version 1.1   ·   15 minutes + 2-minute demo   ·   " + date,
    meta: [
      ["Deck", "15 slides, 16:9, speaker notes on every slide"],
      ["Live demo", "project-67-apexcloud-ccms.vercel.app"],
      ["Team", "Bulaong, Manalo, Chan, Sanchez, Banquiray"],
      ["Documents", "BRD 15 · SDD 19 · UAT 12 · Support 19"],
      ["Prepared", date]
    ]
  }));

  /* 1 */
  children.push(
    K.h1("1. The 15-minute shape"),
    K.p("The deck is built for 14:45 of speaking and a 2:00 demo. The demo runs after slide 13. Slide 14 is the handoff and the QR. Do not read the slides; use the times as checkpoints."),
    K.table(["#", "Slide", "Time", "Cum.", "What you say or do"], runOfShow, [520, 2200, 780, 780, 5800]),
    K.h2("If the panel signals 15 minutes total"),
    K.p("Cut 1:50 of speaking: slide 11 from 1:30 to 0:45, slide 13 from 0:45 to 0:20, slide 9 from 1:00 to 0:20. Speaking drops to 12:55; with the 2:00 demo that is 14:55. Keep the demo."),
    K.h2("Before you start"),
    K.bullet("Reset the demo first, then verify the stats. Do not trust the state left by the last run."),
    K.bullet("Keep a localhost tab open at http://localhost:3000. The hosted URL and localhost are separate browser databases."),
    K.bullet("Keep the deck PDF open as backup. If the live app fails, slides 5 to 10 carry the same story.")
  );

  /* 2 */
  children.push(
    K.pageBreak(),
    K.h1("2. The two-minute demo"),
    K.p("Reset first. Do not improvise extra steps. The app has no comment UI, so there is no comment step in this script."),
    K.numbered("Reset demo data. Confirm Open 2, In Progress 2, Resolved 0, Critical Priority 2, and 5 tickets.", "demo"),
    K.numbered("Customer: click Autofill Customer, then Log In. You land on Submit a Complaint with name, email and company prefilled.", "demo"),
    K.numbered("Choose BAK. Subject: “Export button fails after login.” Description: “Since Tuesday the export button fails after login and no file downloads.” Priority stays Normal. Tick consent. Submit.", "demo"),
    K.numbered("Read the reference in the success alert. Click My Complaints, open the ticket, and point to status Open.", "demo"),
    K.numbered("Log out. Click Autofill Staff, then Log In. Search the reference on the staff dashboard. Open the ticket.", "demo"),
    K.numbered("In Update status, choose In Progress. Show the new timeline event with actor and time.", "demo"),
    K.numbered("Return to slide 14. Point to the QR and the URL. Say: “That is the same ticket, moved by staff, with the event written to its timeline.”", "demo"),
    K.h2("If it breaks"),
    K.bullet("Live site down: stay on slides 5 to 10. Say the hosted demo is offline and walk the same screens from the captured evidence. Keep the narration and timing."),
    K.bullet("Network down but laptop healthy: run npm run dev in CCMS Full Stack and open http://localhost:3000. Say “same build, running locally.” Recreate the ticket; localhost is a separate database."),
    K.bullet("Dirty localStorage: Footer → Reset demo data → confirm. Verify the stats before continuing."),
    K.bullet("Status change does not save: pick a different status. Re-selecting the same status writes nothing. Wait about a second, close the modal, and check the queue. If it still fails, show slide 8 and cite UAT-024."),
    K.bullet("Cap live debugging at 30 seconds. Then switch to the screenshots and take questions.")
  );

  /* 3 */
  children.push(
    K.pageBreak(),
    K.h1("3. Numbers to remember"),
    K.table(["Fact", "Number"], numbers, [2800, 7280]),
    K.h2("What not to say"),
    ...notSay.map((item) => K.bullet(item))
  );

  /* 4 */
  children.push(
    K.pageBreak(),
    K.h1("4. Panel questions"),
    K.p("Answer the question, then stop. The documents have the detail; do not recite them."),
    K.table(["Question", "Answer"], questionsA, [3000, 7080]),
    K.h2("Questions, continued"),
    K.table(["Question", "Answer"], questionsB, [3000, 7080])
  );

  /* 5 */
  children.push(
    K.pageBreak(),
    K.h1("5. Pre-flight checklist"),
    ...checklist.map((item) => K.p("[ ]  " + item, { after: 40 })),
    K.h2("Where everything is"),
    K.table(["Item", "Path"], files, [2200, 7880]),
    K.h2("Last word"),
    K.p("Lead with the working portal. Use the documents for process and scope questions. If you do not know an answer, say so and point to the section that covers it."),
    K.p("Sources: PPT-PLAN.md, PROJECT-STATE.md, UAT v1.1, BRD v1.1 and the presentation cue sheet.", { size: 16, color: K.MUTED, italics: true })
  );

  const doc = K.documentOptions({
    title: "ApexCloud CCMS - Presentation Guide",
    description: "Project 67 presentation guide, version 1.1",
    creator: "Project 67",
    headerText: "ApexCloud CCMS  ·  Presentation Guide",
    footerLabel: "Presentation Guide v1.1",
    numberings: ["demo"],
    children
  });

  const buffer = await Packer.toBuffer(doc);
  const out = path.join(__dirname, "Presentation_Guide_ApexCloud_CCMS_v1.1.docx");
  fs.writeFileSync(out, buffer);
  console.log("WROTE", out, buffer.length);
}

build().catch((error) => { console.error(error); process.exit(1); });
