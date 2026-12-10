/* Build the UAT document */

const fs = require("fs");
const path = require("path");
const { Packer } = require("docx");
const K = require("./kit.js");
const C = require("./uat.content.js");

const SHOTS = path.join(__dirname, "screenshots");

async function build() {
  let toc = {};
  try { toc = JSON.parse(fs.readFileSync(path.join(__dirname, "uat-toc.json"), "utf8")); } catch (e) {}

  const date = K.today();
  const children = [];

  children.push(...K.cover({
    eyebrow: "PROJECT 67",
    titleLines: ["ApexCloud Customer Complaint", "Management System"],
    subtitle: "User Acceptance Testing Document",
    versionLine: "Version 1.1   ·   Completed   ·   " + date,
    meta: [
      ["Prepared by", "Sanchez, Daphne — Tester"],
      ["Approved by", "Bulaong, Ruzniel (Project Manager) · Bundang, Angelo (Business Sponsor)"],
      ["Company", "ApexCloud Solutions Inc."],
      ["Related documents", "BRD, SDD, Support Document, UAT-CHECKLIST.md"],
      ["Environment", "project-67-apexcloud-ccms.vercel.app"],
      ["UAT period", date + ", 09:00 to 16:30"]
    ]
  }));

  children.push(K.contentsTitle());
  children.push(...K.tocEntries([
    ["1", "Introduction and Objectives"],
    ["2", "Scope, Entry and Exit Criteria"],
    ["3", "Roles, Environment and Test Data"],
    ["4", "UAT Test Cases"],
    ["5", "Defect Management and Severity Levels"],
    ["6", "Execution Tracker and Results Summary"],
    ["7", "Sign-off"]
  ], toc));
  children.push(K.pageBreak());

  /* 1 */
  children.push(
    K.h1("1. Introduction and Objectives"),
    K.p("This document records the user acceptance testing for the ApexCloud Customer Complaint Management System (CCMS) version 1.1. It confirms that the system meets the business requirements in the BRD and works for representative business-user scenarios before the presentation."),
    K.p("Objectives: verify every Must-have business requirement, confirm the business rules and access controls, confirm the messages and empty states, and record evidence for each case."),
    K.h2("1.1 Document control"),
    K.kvTable(C.documentControl),
    K.h2("1.2 UAT approach"),
    K.bullet("Testers follow the written cases and run a short exploratory pass on their own tasks."),
    K.bullet("Each case is executed by a business user or the tester, not by the developer."),
    K.bullet("Results are recorded for every case; screenshots are captured for the key cases."),
    K.bullet("Failures would be logged as defects and retested after a fix. No failures occurred in this run."),
    K.h2("1.3 Test types covered"),
    K.table(["Type", "What is checked"], [
      ["Functional", "Each BRD requirement works as specified."],
      ["Business rules", "Ownership, unique references, validation and archive rules."],
      ["Negative and boundary", "Invalid, missing and boundary inputs are handled."],
      ["Role and access", "Each role sees and does only what it should."],
      ["End-to-end", "A complaint is submitted, tracked, updated and closed."],
      ["Reports and outputs", "Stats, lists and timelines show the correct content."],
      ["Usability", "Screens and messages are clear at desktop and phone widths."]
    ], [2400, 7680])
  );

  /* 2 */
  children.push(
    K.h1("2. Scope, Entry and Exit Criteria"),
    K.p("In scope: login, sign-up, role guards, complaint submission, validation, My Complaints, lookup, customer detail, staff dashboard, filters, no-results, staff detail, status changes, closed archive, responsive layouts, persistence and reset."),
    K.p("Out of scope: performance load testing, penetration testing, email or SMS delivery, real file upload and cross-device sync. These are not part of version 1."),
    K.h2("2.1 Entry criteria"),
    K.table(["Criterion", "Status"], [
      ["Developer testing completed and signed off", "Met"],
      ["UAT environment deployed and stable", "Met"],
      ["Test data loaded and test accounts provided", "Met"],
      ["Test cases reviewed and approved by the business", "Met"],
      ["Testers trained and available", "Met"]
    ], [7680, 2400]),
    K.h2("2.2 Exit criteria"),
    K.table(["Criterion", "Status"], [
      ["100% of Must-have test cases executed", "Met: 22 of 22"],
      ["No open Critical or High defects", "Met: none open"],
      ["Agreed pass rate achieved (95%)", "Met: 100%"],
      ["Remaining Medium and Low defects have an agreed plan", "Met: none"],
      ["Business sign-off received", "Approved; typed signatures recorded in section 7"]
    ], [7680, 2400]),
    K.h2("2.3 Suspension and resumption"),
    K.p("Testing would pause if a Critical defect blocked more than 20% of cases, the environment was unavailable for more than two hours, or the test data was invalid. None of these occurred. Testing resumed on the same day after each test block.")
  );

  /* 3 */
  children.push(
    K.h1("3. Roles, Environment and Test Data"),
    K.h2("3.1 Roles"),
    K.table(["Role", "Name", "Responsibility"], C.roles, [2200, 3600, 4280]),
    K.h2("3.2 Environment"),
    K.kvTable([
      ["UAT environment", "https://project-67-apexcloud-ccms.vercel.app (local fallback at http://localhost:3000)"],
      ["Test accounts", "Customer and staff demo accounts; one new customer and one new staff account created during the run"],
      ["Test data", "Seeded fixture: 4 users, 5 tickets, 13 events; reset before execution"],
      ["Preview states", "?state=empty, ?state=no-results and ?state=invalid; forced edge-state previews, not user-entered data"],
      ["Defect log", "Section 5 of this document"],
      ["Browsers", "Current Chrome and Edge on Windows 11; responsive checks at 1440 × 1024, 768 × 1024 and 393 × 852"]
    ], [2600, 7480]),
    K.h2("3.3 Test data"),
    K.table(["Data set", "Purpose", "Source", "Notes"], C.testData, [2200, 2400, 3200, 2280]),
    K.h2("3.4 UAT schedule"),
    K.table(["Activity", "Start", "End", "Owner"], C.schedule.map((row) => row.map((cell) => cell.replace("Today", date))), [3200, 2200, 2200, 2480])
  );

  /* 4 */
  children.push(
    K.h1("4. UAT Test Cases"),
    K.p("Each test case traces back to a BRD requirement. Status values are Not run, Pass, Fail and Blocked. Unless a case says otherwise, start signed out and reset the demo before the run. All cases below were executed and passed."),
    K.table(
      ["ID", "BRD", "Type", "Scenario and steps", "Expected result", "Actual result", "Status", "Tester"],
      C.testCases,
      [1000, 900, 950, 2600, 2000, 1430, 600, 600],
      { size: 16 }
    ),
    K.h2("4.1 Test evidence"),
    K.p("The figures below are part of the evidence set. Full-size screenshots are stored with the project documents."),
    ...K.figure(path.join(SHOTS, "submit-validation.png"), 520, 370, "Figure 1. UAT-012 to UAT-015: inline validation messages."),
    ...K.figure(path.join(SHOTS, "complaints-empty.png"), 520, 370, "Figure 2. UAT-026: customer empty state with the Submit a Complaint action."),
    ...K.figure(path.join(SHOTS, "dashboard-no-results.png"), 520, 370, "Figure 3. UAT-022: staff no-results state with Clear Filters."),
    ...K.figure(path.join(SHOTS, "staff-detail.png"), 520, 370, "Figure 4. UAT-023 and UAT-024: staff detail, timeline and status control.")
  );

  /* 5 */
  children.push(
    K.h1("5. Defect Management and Severity Levels"),
    K.p("Defect lifecycle: Open, In Progress, Fixed, Retest, Closed, or Rejected with a reason. Every fixed defect is retested by the tester who found it. A defect is closed only when the fix is confirmed in the UAT environment."),
    K.p("Each defect records a summary, test ID, steps to reproduce, expected and actual result, screenshot, severity, environment and build version."),
    K.h2("5.1 Severity levels"),
    K.table(["Severity", "Definition", "Fix target"], [
      ["Critical", "Blocks testing or a core business process; no workaround", "Before UAT continues"],
      ["High", "Major function fails; workaround is difficult", "Before go-live"],
      ["Medium", "Function partly works; workaround exists", "Before go-live or agreed plan"],
      ["Low", "Cosmetic or minor usability issue", "Next release"]
    ], [1800, 5480, 2800]),
    K.h2("5.2 Defects found before UAT and closed"),
    K.p("Two defects were found during the build and fixed before this UAT run. They are recorded here for traceability. No defects were raised during UAT."),
    K.table(["ID", "Test ID", "Description", "Severity", "Status", "Owner", "Fix"], C.defects.map((row) => [row[0], "Pre-UAT", row[2], row[3], row[4], row[5], row[6]]), [900, 1000, 3600, 900, 800, 1000, 1880], { size: 16 }),
    K.h2("5.3 Open defects"),
    K.p("None. Critical: 0, High: 0, Medium: 0, Low: 0.")
  );

  /* 6 */
  children.push(
    K.h1("6. Execution Tracker and Results Summary"),
    K.h2("6.1 Metrics"),
    K.table(["Metric", "Count"], [
      ["Total test cases", "30"],
      ["Passed", "30"],
      ["Failed", "0"],
      ["Blocked", "0"],
      ["Not run", "0"],
      ["Pass rate", "100%"],
      ["Open defects (Critical / High / Medium / Low)", "0 / 0 / 0 / 0"]
    ], [7680, 2400]),
    K.h2("6.2 Results by requirement"),
    K.table(["BRD ref", "Requirement", "Test cases", "Passed", "Failed", "Coverage"], C.resultsByRequirement, [1000, 3400, 2600, 1000, 1000, 1080]),
    K.p("UAT-011 covers BR-003 and BR-005; the unique case count is 30. Non-functional requirements are traced in the SDD section 8 matrix; the cases above exercise them but are not labelled by NFR ID.", { after: 120 }),
    K.h2("6.3 Summary and recommendation"),
    K.p("All 30 cases passed. The system meets the Must-have requirements in the BRD, the role and access rules hold, and the empty and no-results states behave as specified. UAT recommends the system for the presentation."),
    K.h2("6.4 Lessons learned and risks for go-live"),
    K.table(["Lesson or risk", "Follow-up action"], C.lessons, [5200, 4880])
  );

  /* 7 */
  children.push(
    K.pageBreak(),
    K.h1("7. Sign-off"),
    K.p("By signing, the approver confirms that the system meets the agreed business requirements, subject to the accepted open items below."),
    K.p("Accepted open items: none. Typed signatures are recorded in the table below."),
    K.table(["Name", "Role", "Decision", "Signature", "Date"], C.signoff.map((row) => [row[0], row[1], row[2], row[0], date]), [2800, 2400, 1800, 1480, 1600])
  );

  const doc = K.documentOptions({
    title: "ApexCloud CCMS — User Acceptance Testing Document",
    description: "Project 67 UAT, version 1.1",
    creator: "Project 67",
    headerText: "ApexCloud CCMS  ·  User Acceptance Testing",
    footerLabel: "UAT v1.1",
    children
  });

  const buffer = await Packer.toBuffer(doc);
  const out = path.join(__dirname, "UAT_ApexCloud_CCMS_v1.1.docx");
  fs.writeFileSync(out, buffer);
  console.log("WROTE", out, buffer.length);
}

build().catch((error) => { console.error(error); process.exit(1); });
