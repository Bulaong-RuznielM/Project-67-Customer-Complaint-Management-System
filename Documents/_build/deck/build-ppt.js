/* ============================================================
   ApexCloud CCMS - Project 67 presentation
   15 slides, 16:9, ApexCloud brand, speaker notes on every slide.
   ============================================================ */

const path = require("path");
const pptxgen = require("pptxgenjs");

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.333 x 7.5
pres.author = "Project 67";
pres.company = "ApexCloud Solutions Inc.";
pres.title = "ApexCloud CCMS - Project 67";
pres.subject = "Customer Complaint Management System";

const F = "Arial";

const C = {
  bg: "E7ECEF",
  card: "FFFFFF",
  navy: "274C77",
  navyDark: "1B3550",
  steel: "6096BA",
  ice: "A3CEF1",
  ink: "141200",
  muted: "5C6B7A",
  border: "D1D9E0",
  light: "F4F7F9",
  green: "166534"
};

const A = path.join(__dirname, "assets");

/* ---------- helpers ---------- */

function txt(slide, text, options) {
  slide.addText(text, Object.assign({
    fontFace: F,
    margin: 0,
    isTextBox: true,
    valign: "top",
    fit: "shrink",
    color: C.ink
  }, options));
}

function card(slide, x, y, w, h, fill) {
  slide.addShape(pres.ShapeType.roundRect, {
    x: x,
    y: y,
    w: w,
    h: h,
    rectRadius: 0.05,
    fill: { color: fill || C.card },
    line: { color: C.border, width: 1 }
  });
}

function header(slide, section, titleText) {
  txt(slide, section.toUpperCase(), {
    x: 1.12, y: 0.47, w: 8.0, h: 0.2,
    fontSize: 10, bold: true, color: C.steel, charSpacing: 1.6
  });
  txt(slide, titleText, {
    x: 0.55, y: 0.82, w: 12.25, h: 0.85,
    fontSize: 30, bold: true, color: C.navy, valign: "middle"
  });
}

function stat(slide, x, y, w, value, label) {
  card(slide, x, y, w, 1.5);
  txt(slide, value, {
    x: x + 0.24, y: y + 0.12, w: w - 0.48, h: 0.85,
    fontSize: 44, bold: true, color: C.navy
  });
  txt(slide, label, {
    x: x + 0.24, y: y + 1.02, w: w - 0.48, h: 0.3,
    fontSize: 11, color: C.muted
  });
}

function lineItem(slide, x, y, w, marker, markerColor, text, size, color) {
  txt(slide, [
    { text: marker + "  ", options: { color: markerColor, bold: true, fontSize: size } },
    { text: text, options: { color: color || C.ink, fontSize: size } }
  ], { x: x, y: y, w: w, h: 0.32, fontSize: size, color: C.ink });
}

function source(slide, text, y) {
  txt(slide, text, {
    x: 0.55, y: y || 6.72, w: 9.0, h: 0.2,
    fontSize: 9.5, color: C.muted
  });
}

function notes(slide, text) {
  slide.addNotes(text);
}

/* ---------- layouts ---------- */

pres.defineSlideMaster({
  title: "TITLE",
  background: { color: C.navy }
});

pres.defineSlideMaster({
  title: "CONTENT",
  background: { color: C.bg },
  objects: [
    {
      rect: {
        x: 0.55, y: 0.42, w: 0.4, h: 0.4,
        fill: { color: C.navy },
        line: { color: C.navy, width: 1 }
      }
    },
    {
      text: {
        text: "A",
        options: {
          x: 0.55, y: 0.42, w: 0.4, h: 0.4,
          fontFace: F, fontSize: 17, bold: true, color: C.ice,
          align: "center", valign: "middle", margin: 0
        }
      }
    },
    {
      text: {
        text: "Project 67  ·  ApexCloud CCMS",
        options: {
          x: 0.55, y: 7.12, w: 6.0, h: 0.2,
          fontFace: F, fontSize: 9.5, color: C.muted, margin: 0
        }
      }
    }
  ],
  slideNumber: {
    x: 12.3, y: 7.12, w: 0.5, h: 0.2,
    fontFace: F, fontSize: 9.5, color: C.muted, align: "right", margin: 0
  }
});

pres.defineSlideMaster({
  title: "CLOSING",
  background: { color: C.navy }
});

/* ---------- 1. title ---------- */

{
  const s = pres.addSlide({ masterName: "TITLE" });

  s.addShape(pres.ShapeType.roundRect, {
    x: 0.9, y: 0.9, w: 0.62, h: 0.62,
    rectRadius: 0.08,
    fill: { color: C.ice }, line: { color: C.ice }
  });
  txt(s, "A", { x: 0.9, y: 0.9, w: 0.62, h: 0.62, fontSize: 26, bold: true, color: C.navy, align: "center", valign: "middle" });

  txt(s, "PROJECT 67", { x: 1.72, y: 0.95, w: 4.0, h: 0.25, fontSize: 11, bold: true, color: C.ice, charSpacing: 2.2 });

  txt(s, "ApexCloud Customer Complaint Management System", {
    x: 0.9, y: 1.75, w: 11.6, h: 1.7,
    fontSize: 40, bold: true, color: C.card, lineSpacing: 46
  });

  txt(s, "Business requirements, design, testing and a working portal", {
    x: 0.9, y: 3.6, w: 11.2, h: 0.45,
    fontSize: 17, color: C.ice
  });

  const team = [
    ["Bulaong, Ruzniel", "Project Manager"],
    ["Manalo, Rainzel Dane", "Business Analysis"],
    ["Chan, Camille Meirou", "Developer"],
    ["Sanchez, Daphne", "Tester"],
    ["Banquiray, Gian Freddie", "Support"]
  ];
  team.forEach((member, index) => {
    const x = 0.9 + index * 2.38;
    txt(s, member[0], { x: x, y: 5.35, w: 2.2, h: 0.28, fontSize: 11, bold: true, color: C.card });
    txt(s, member[1], { x: x, y: 5.64, w: 2.2, h: 0.24, fontSize: 9.5, color: C.ice });
  });

  txt(s, "Live demo  project-67-apexcloud-ccms.vercel.app", {
    x: 0.9, y: 6.85, w: 7.0, h: 0.24,
    fontSize: 9.5, color: C.ice
  });

  txt(s, "Version 1.1   ·   December 2026", {
    x: 9.2, y: 6.85, w: 3.2, h: 0.24,
    fontSize: 9.5, color: C.ice, align: "right"
  });

  notes(s, "This is the ApexCloud complaint portal, built for Project 67. The deck covers the four documents first, then the working site. The team is listed by role; introduce each person as we go. Version 1.1 is the version deployed on Vercel today.");
}

/* ---------- 2. at a glance ---------- */

{
  const s = pres.addSlide({ masterName: "CONTENT" });
  header(s, "Overview", "Built to 16 requirements, tested in 30 cases");

  stat(s, 0.55, 1.85, 3.95, "16", "business requirements, each with acceptance criteria");
  stat(s, 4.69, 1.85, 3.95, "30", "UAT cases executed and passed");
  stat(s, 8.83, 1.85, 3.95, "100%", "pass rate, zero open defects");

  txt(s, "Part 1  ·  Documents", { x: 0.55, y: 3.85, w: 5.6, h: 0.32, fontSize: 17, bold: true, color: C.navy });
  txt(s, "BRD  ·  SDD  ·  UAT  ·  Support Document", { x: 0.55, y: 4.3, w: 5.6, h: 0.35, fontSize: 13, color: C.muted });
  txt(s, "The business case, the design, the test record and the support plan. All four are at version 1.1.", {
    x: 0.55, y: 4.75, w: 5.55, h: 1.05, fontSize: 12, color: C.muted
  });

  txt(s, "Part 2  ·  Working portal", { x: 6.9, y: 3.85, w: 5.8, h: 0.32, fontSize: 17, bold: true, color: C.navy });
  txt(s, "Customer  ·  Staff  ·  Phone", { x: 6.9, y: 4.3, w: 5.8, h: 0.35, fontSize: 13, color: C.muted });
  txt(s, "Submit, track, triage and update a ticket. The same routes and rules at desktop and phone width.", {
    x: 6.9, y: 4.75, w: 5.85, h: 1.05, fontSize: 12, color: C.muted
  });

  txt(s, "Version 1.1  ·  all four documents complete  ·  deployed on Vercel", {
    x: 0.55, y: 6.35, w: 12.2, h: 0.25,
    fontSize: 10.5, color: C.muted
  });

  notes(s, "Three numbers sum up the project: 16 business requirements, 30 UAT cases, 100 percent pass. The first half of the deck is the paper trail: BRD, SDD, UAT and support. The second half is the portal itself: customer, staff and phone.");
}

/* ---------- 3. problem ---------- */

{
  const s = pres.addSlide({ masterName: "CONTENT" });
  header(s, "The problem", "Complaints live in email, chat and spreadsheets");

  txt(s, "Today", { x: 0.55, y: 1.78, w: 5.4, h: 0.35, fontSize: 19, bold: true, color: C.navy });
  const today = [
    "Email, chat and spreadsheets hold the record.",
    "No shared reference, so the same issue is logged twice.",
    "Customers call or email to ask for status.",
    "Closed cases are archived inconsistently."
  ];
  today.forEach((text, index) => {
    txt(s, [
      { text: (index + 1) + ".   ", options: { bold: true, color: C.steel, fontSize: 14.5 } },
      { text: text, options: { color: C.ink, fontSize: 14.5 } }
    ], {
      x: 0.55, y: 2.45 + index * 0.95, w: 5.45, h: 0.55
    });
  });

  txt(s, "In the portal", { x: 6.95, y: 1.78, w: 5.4, h: 0.35, fontSize: 19, bold: true, color: C.navy });
  const withPortal = [
    "The form captures the complaint and the triage data.",
    "Every ticket gets a reference, ACC-2026-0143.",
    "Customers see the status the staff set.",
    "The timeline stays after the ticket closes."
  ];
  withPortal.forEach((text, index) => {
    txt(s, text, {
      x: 6.95, y: 2.45 + index * 0.95, w: 5.45, h: 0.55,
      fontSize: 14.5, color: C.ink
    });
  });

  source(s, "Source: BRD §2.3 and §2.4.");
  notes(s, "Each complaint arrives in a different place: email, chat, a spreadsheet, someone's inbox. That is why the same issue gets logged twice and why customers call for status. The portal gives every complaint a single form, a reference number and a status customers can see. Point to the reference number; it is the customer's handle on the case.");
}

/* ---------- 4. scope ---------- */

{
  const s = pres.addSlide({ masterName: "CONTENT" });
  header(s, "Scope", "What version 1 includes, and what it leaves out");

  txt(s, "In version 1", { x: 0.55, y: 1.78, w: 5.4, h: 0.35, fontSize: 19, bold: true, color: C.navy });
  const inScope = [
    "Customer submission and tracking",
    "Staff queue with search and filters",
    "Status updates and a timeline",
    "Ownership scoping and role guards",
    "Empty and no-results states",
    "Responsive desktop and phone layouts"
  ];
  inScope.forEach((text, index) => {
    lineItem(s, 0.55, 2.4 + index * 0.58, 5.5, "✓", C.green, text, 14);
  });

  txt(s, "Not in version 1", { x: 6.95, y: 1.78, w: 5.4, h: 0.35, fontSize: 19, bold: true, color: C.navy });
  const outScope = [
    "Email, social, phone and chat intake",
    "NLP or machine-learning triage",
    "Agent assignment and workload",
    "SLA timers and escalation",
    "Surveys, analytics and root cause",
    "Compensation approvals and templates",
    "Real file upload and storage"
  ];
  outScope.forEach((text, index) => {
    lineItem(s, 6.95, 2.4 + index * 0.52, 5.5, "·", C.steel, text, 12.5, C.muted);
  });

  txt(s, "Source: BRD §4.1 and §4.2. The exclusions are recorded there; the three still-open questions are in SDD §9.3.", {
    x: 0.55, y: 6.45, w: 12.2, h: 0.25,
    fontSize: 10, color: C.muted
  });

  notes(s, "State the scope before anyone asks. Version 1 covers submission, tracking, the staff queue, status changes and the phone layout. Everything on the right is named in BRD §4.2 as out of scope and deferred in SDD §9.3. None of it is claimed in the demo.");
}

/* ---------- 5. users and access ---------- */

{
  const s = pres.addSlide({ masterName: "CONTENT" });
  header(s, "Users and access", "Who can see what");

  const head = (text) => ({
    text: text,
    options: { bold: true, color: C.card, fill: { color: C.navy }, fontSize: 10.5 }
  });
  const role = (text) => ({
    text: text,
    options: { bold: true, color: C.navy, fontSize: 13 }
  });
  const route = (text) => ({
    text: text,
    options: { color: C.muted, fontSize: 11.5 }
  });
  const body = (text) => ({
    text: text,
    options: { color: C.ink, fontSize: 12 }
  });

  const rows = [
    [head("Role"), head("Routes"), head("Can do"), head("Cannot do")],
    [role("Guest"), route("/login, /signup"), body("Log in or create an account"), body("Open the portal")],
    [role("Customer"), route("/portal/*"), body("Submit, track and read own tickets"), body("See another customer's tickets")],
    [role("Staff"), route("/staff/*"), body("View the active queue, search, filter, change status"), body("See closed tickets in the queue")]
  ];

  s.addTable(rows, {
    x: 0.55, y: 1.55, w: 12.23,
    colW: [2.0, 2.45, 4.0, 3.78],
    rowH: [0.45, 0.95, 0.95, 0.95],
    fontFace: F, fontSize: 12, color: C.ink,
    border: { type: "solid", pt: 0.75, color: C.border },
    fill: { color: C.card },
    margin: 0.12,
    valign: "middle",
    autoPage: false
  });

  card(s, 0.55, 5.25, 12.23, 0.8, C.light);
  txt(s, "Route guards  ·  ownership scoping  ·  staff code APEX2026  ·  8-hour session", {
    x: 0.85, y: 5.48, w: 11.6, h: 0.3,
    fontSize: 12, bold: true, color: C.navy
  });

  source(s, "Source: BRD §6.8, SDD §4.7.");
  notes(s, "Guests reach only login and registration. Customers see their own tickets. Staff see the active queue. The route guard enforces the first rule, the ownership check the second, and the staff code keeps staff registration closed. The session lasts eight hours.");
}

/* ---------- 6. requirements ---------- */

{
  const s = pres.addSlide({ masterName: "CONTENT" });
  header(s, "Requirements", "The 16 requirements, grouped by job");

  const reqs = [
    ["BR-001 to 002", "Access and identity", "Login, sign-up, staff code, route guards, session."],
    ["BR-003 to 005", "Submission", "One form, validation, a unique reference."],
    ["BR-006 to 008", "Tracking", "Own list, lookup, read-only detail with timeline."],
    ["BR-009 to 010", "Staff queue", "Stats, search, status and category filters."],
    ["BR-011 to 013", "Status and history", "Status control, timeline event, closed archive."],
    ["BR-014 to 016", "States and fit", "Empty, no-results, responsive, demo reset."]
  ];
  reqs.forEach((req, index) => {
    const col = index % 3;
    const row = Math.floor(index / 3);
    const x = 0.55 + col * 4.14;
    const y = 1.6 + row * 2.1;
    card(s, x, y, 3.95, 1.9);
    txt(s, req[0], { x: x + 0.25, y: y + 0.2, w: 3.45, h: 0.22, fontSize: 9.5, bold: true, color: C.steel, charSpacing: 1.0 });
    txt(s, req[1], { x: x + 0.25, y: y + 0.5, w: 3.45, h: 0.35, fontSize: 15, bold: true, color: C.navy });
    txt(s, req[2], { x: x + 0.25, y: y + 0.95, w: 3.45, h: 0.75, fontSize: 12, color: C.muted });
  });

  txt(s, "22 Must-have test cases  ·  8 Should or Could cases  ·  all 16 requirements traced", {
    x: 0.55, y: 6.1, w: 12.2, h: 0.25,
    fontSize: 10.5, color: C.muted
  });
  source(s, "Source: BRD §6.1, SDD §8.", 6.45);

  notes(s, "Do not read all sixteen requirements. These six groups cover them. Every BR has an ID, a priority and an acceptance criterion; SDD §8 maps each one to a UAT case. That mapping is what makes the 30 passes checkable.");
}

/* ---------- 7. architecture ---------- */

{
  const s = pres.addSlide({ masterName: "CONTENT" });
  header(s, "Architecture", "A static SPA with a simulated backend");

  card(s, 0.55, 1.72, 7.45, 5.2);
  s.addImage({ path: path.join(A, "architecture.png"), x: 0.7, y: 1.82, w: 7.1, h: 4.97 });

  const points = [
    ["The browser runs the app", "Views, router and API client load as static files."],
    ["Data stays in localStorage", "Tickets survive reloads without a server database."],
    ["Vercel serves, GitHub deploys", "A push to main publishes the site."]
  ];
  points.forEach((point, index) => {
    const y = 1.72 + index * 1.0;
    txt(s, point[0], { x: 8.2, y: y, w: 4.55, h: 0.28, fontSize: 13.5, bold: true, color: C.navy });
    txt(s, point[1], { x: 8.2, y: y + 0.3, w: 4.55, h: 0.5, fontSize: 12, color: C.muted });
  });

  card(s, 8.2, 4.65, 4.55, 1.75, C.light);
  txt(s, "Why static", { x: 8.43, y: 4.82, w: 4.1, h: 0.25, fontSize: 12, bold: true, color: C.navy });
  txt(s, "A server-side demo database would reset on each deploy and need paid hosting. localStorage keeps the data in the browser, so the whole site runs on Vercel's free tier.", {
    x: 8.43, y: 5.12, w: 4.1, h: 1.15, fontSize: 11, color: C.muted
  });

  source(s, "Source: SDD §3, Figure 1.", 6.55);
  notes(s, "Walk the diagram from the top: views, router, API client, mock API and services, database engine, localStorage. Vercel serves the static files and GitHub triggers the deploy. The callout explains why there is no application server or external database.");
}

/* ---------- 8. data and status ---------- */

{
  const s = pres.addSlide({ masterName: "CONTENT" });
  header(s, "Data and workflow", "What happens to a ticket");

  card(s, 0.55, 1.72, 4.55, 0.95);
  txt(s, "ACC-2026-0143", { x: 0.8, y: 1.85, w: 4.0, h: 0.45, fontFace: "Courier New", fontSize: 20, bold: true, color: C.navy });
  txt(s, "category  ·  year  ·  sequence", { x: 0.8, y: 2.32, w: 4.0, h: 0.22, fontSize: 9.5, color: C.muted });

  const steps = [
    ["Open", "New, not yet picked up."],
    ["In Progress", "A staff member is working it."],
    ["Resolved", "A fix is confirmed."],
    ["Closed", "Archived from the active queue."]
  ];
  steps.forEach((step, index) => {
    const x = 0.55 + index * 2.85;
    card(s, x, 2.95, 2.55, 1.05);
    txt(s, step[0], { x: x + 0.18, y: 3.12, w: 2.2, h: 0.3, fontSize: 13, bold: true, color: C.navy });
    txt(s, step[1], { x: x + 0.18, y: 3.45, w: 2.2, h: 0.45, fontSize: 9.5, color: C.muted });
    if (index < 3) {
      txt(s, "→", { x: x + 2.58, y: 3.25, w: 0.25, h: 0.25, fontSize: 16, color: C.steel });
    }
  });

  const blocks = [
    ["Timeline", "Actor, status and time are recorded."],
    ["Queue", "Closed tickets drop out of stats and filters."],
    ["Archive", "Customers keep closed tickets in My Complaints."]
  ];
  blocks.forEach((block, index) => {
    const x = 0.55 + index * 4.14;
    txt(s, block[0], { x: x, y: 4.65, w: 3.8, h: 0.3, fontSize: 14, bold: true, color: C.navy });
    txt(s, block[1], { x: x, y: 5.0, w: 3.75, h: 0.8, fontSize: 11.5, color: C.muted });
  });

  source(s, "Source: SDD §4.2 and §4.4.4.");
  notes(s, "The ticket ID is the customer's handle; the status is the staff's. Each status change writes a timeline event with the actor and time. Closing removes the ticket from the active queue and from the stats, but the customer keeps it in My Complaints.");
}

/* ---------- 9. testing ---------- */

{
  const s = pres.addSlide({ masterName: "CONTENT" });
  header(s, "Testing", "All 30 UAT cases passed");

  const stats = [
    ["30", "test cases"],
    ["30", "passed"],
    ["22", "Must-have cases"],
    ["0", "open defects"]
  ];
  stats.forEach((item, index) => {
    stat(s, 0.55 + index * 3.11, 1.65, 2.9, item[0], item[1]);
  });

  txt(s, "What we tested", { x: 0.55, y: 3.55, w: 5.4, h: 0.3, fontSize: 16, bold: true, color: C.navy });
  const tested = [
    "Functional requirements",
    "Negative and boundary inputs",
    "Role and access rules",
    "End-to-end submission and status change",
    "Empty and no-results states",
    "Usability at desktop and phone widths"
  ];
  tested.forEach((item, index) => {
    lineItem(s, 0.55, 4.05 + index * 0.38, 5.4, "·", C.steel, item, 12.5);
  });

  txt(s, "Fixed before UAT", { x: 6.95, y: 3.55, w: 5.4, h: 0.3, fontSize: 16, bold: true, color: C.navy });
  txt(s, "Critical", { x: 6.95, y: 4.05, w: 5.4, h: 0.25, fontSize: 11.5, bold: true, color: C.navy });
  txt(s, "Deep links loaded assets from the wrong path on Vercel. Root-absolute paths and history-only routing fixed it.", {
    x: 6.95, y: 4.32, w: 5.4, h: 0.6, fontSize: 11.5, color: C.muted
  });
  txt(s, "High", { x: 6.95, y: 5.1, w: 5.4, h: 0.25, fontSize: 11.5, bold: true, color: C.navy });
  txt(s, "A rejected async login escaped the API wrapper and left the button disabled. The API now returns a structured error.", {
    x: 6.95, y: 5.37, w: 5.4, h: 0.6, fontSize: 11.5, color: C.muted
  });

  source(s, "Source: UAT v1.1, §5.2; 30 cases.");
  notes(s, "Thirty cases, thirty passes, no open defects. The two defects on the right were found before UAT and fixed; both are recorded in the UAT document. The pass rate reflects those fixes, and the record shows what changed.");
}

/* ---------- 10. support ---------- */

{
  const s = pres.addSlide({ masterName: "CONTENT" });
  header(s, "Support", "Support for a five-person team");

  const tiers = [
    ["Tier 1", "Support", "First contact, known fixes, evidence."],
    ["Tier 2", "BA + Tester", "Expected behaviour, reproduce, regress."],
    ["Tier 3", "Developer", "Fix, deploy, roll back."]
  ];
  tiers.forEach((tier, index) => {
    const x = 0.55 + index * 4.14;
    txt(s, tier[0], { x: x, y: 1.65, w: 3.8, h: 0.22, fontSize: 10, bold: true, color: C.steel, charSpacing: 1.0 });
    txt(s, tier[1], { x: x, y: 1.95, w: 3.8, h: 0.35, fontSize: 16, bold: true, color: C.navy });
    txt(s, tier[2], { x: x, y: 2.42, w: 3.7, h: 0.7, fontSize: 12, color: C.muted });
  });

  txt(s, "Targets", { x: 0.55, y: 3.85, w: 5.4, h: 0.3, fontSize: 16, bold: true, color: C.navy });
  const targets = [
    ["P1", "30 min response  ·  4 h resolution"],
    ["P2", "2 h response  ·  1 business day"],
    ["P3", "1 business day  ·  3 business days"]
  ];
  targets.forEach((target, index) => {
    txt(s, target[0], { x: 0.55, y: 4.35 + index * 0.45, w: 0.5, h: 0.25, fontSize: 11.5, bold: true, color: C.steel });
    txt(s, target[1], { x: 1.1, y: 4.35 + index * 0.45, w: 5.0, h: 0.25, fontSize: 11.5, color: C.muted });
  });

  card(s, 6.95, 3.85, 5.85, 2.3, C.light);
  txt(s, "Known limits", { x: 7.2, y: 4.05, w: 5.35, h: 0.3, fontSize: 16, bold: true, color: C.navy });
  const limits = [
    "No 24/7 cover: support hours only.",
    "Hobby runtime logs keep one hour.",
    "No native uptime alerts; manual checks.",
    "No encryption at rest in the demo."
  ];
  limits.forEach((item, index) => {
    lineItem(s, 7.2, 4.55 + index * 0.38, 5.3, "·", C.steel, item, 11.5, C.muted);
  });

  source(s, "Source: Support Document §2, §5 and §12.2.");
  notes(s, "Tier 1 is the support member, Tier 2 the BA and tester, Tier 3 the developer. P1 targets a 30-minute response and a four-hour resolution. The limits on the right are recorded in the support document: no 24/7 cover, one-hour logs on Hobby, no uptime alerts, no encryption at rest.");
}

/* ---------- 11. customer walkthrough ---------- */

{
  const s = pres.addSlide({ masterName: "CONTENT" });
  header(s, "Customer walkthrough", "Submit a complaint, then track it");

  card(s, 0.55, 1.72, 5.7, 4.0);
  s.addImage({ path: path.join(A, "submit.png"), x: 0.65, y: 1.82, w: 5.5, h: 3.91 });
  txt(s, "SCR-02  ·  Submit a Complaint", { x: 0.55, y: 5.78, w: 5.7, h: 0.22, fontSize: 9.5, color: C.muted });

  card(s, 6.95, 1.72, 5.7, 4.0);
  s.addImage({ path: path.join(A, "complaints.png"), x: 7.05, y: 1.82, w: 5.5, h: 3.91 });
  txt(s, "SCR-03  ·  My Complaints", { x: 6.95, y: 5.78, w: 5.7, h: 0.22, fontSize: 9.5, color: C.muted });

  const steps = [
    ["1", "Submit", "Prefilled profile, category, priority, consent."],
    ["2", "Note the reference", "The success alert returns the ticket ID."],
    ["3", "Track", "Status and timeline, read-only."]
  ];
  steps.forEach((step, index) => {
    const x = 0.55 + index * 4.14;
    txt(s, step[0], { x: x, y: 6.05, w: 0.3, h: 0.3, fontSize: 14, bold: true, color: C.steel });
    txt(s, step[1], { x: x + 0.35, y: 6.03, w: 3.6, h: 0.25, fontSize: 11.5, bold: true, color: C.navy });
    txt(s, step[2], { x: x + 0.35, y: 6.3, w: 3.6, h: 0.35, fontSize: 9.5, color: C.muted });
  });

  source(s, "Source: live app at 1440 × 1024.", 6.85);
  notes(s, "The form arrives prefilled with the customer's profile. They choose a category and priority and confirm consent. The success message returns the ticket ID, and My Complaints shows only their tickets, including closed ones.");
}

/* ---------- 12. staff walkthrough ---------- */

{
  const s = pres.addSlide({ masterName: "CONTENT" });
  header(s, "Staff walkthrough", "How staff work a ticket");

  card(s, 0.55, 1.72, 5.7, 4.0);
  s.addImage({ path: path.join(A, "staff-dashboard.png"), x: 0.65, y: 1.82, w: 5.5, h: 3.91 });
  txt(s, "SCR-04  ·  Support Dashboard", { x: 0.55, y: 5.78, w: 5.7, h: 0.22, fontSize: 9.5, color: C.muted });

  card(s, 6.95, 1.72, 5.7, 4.0);
  s.addImage({ path: path.join(A, "staff-detail.png"), x: 7.05, y: 1.82, w: 5.5, h: 3.91 });
  txt(s, "SCR-05S  ·  Ticket Detail", { x: 6.95, y: 5.78, w: 5.7, h: 0.22, fontSize: 9.5, color: C.muted });

  const steps = [
    ["1", "Filter", "Search, status and category combine."],
    ["2", "Open", "Meta, description and timeline."],
    ["3", "Update", "Status change writes an event."]
  ];
  steps.forEach((step, index) => {
    const x = 0.55 + index * 4.14;
    txt(s, step[0], { x: x, y: 6.05, w: 0.3, h: 0.3, fontSize: 14, bold: true, color: C.steel });
    txt(s, step[1], { x: x + 0.35, y: 6.03, w: 3.6, h: 0.25, fontSize: 11.5, bold: true, color: C.navy });
    txt(s, step[2], { x: x + 0.35, y: 6.3, w: 3.6, h: 0.35, fontSize: 9.5, color: C.muted });
  });

  source(s, "Source: live app at 1440 × 1024.", 6.85);
  notes(s, "The four stats show the workload. Search and the two filters narrow the queue. Opening a ticket shows the description and timeline; changing the status adds an event. If the live app is up, do this in the app instead of the screenshot.");
}

/* ---------- 13. responsive ---------- */

{
  const s = pres.addSlide({ masterName: "CONTENT" });
  header(s, "Responsive", "The same rules on a phone");

  card(s, 0.85, 1.72, 2.3, 4.65);
  s.addImage({ path: path.join(A, "mobile-dashboard.png"), x: 0.95, y: 1.82, w: 2.1, h: 4.55 });
  txt(s, "393 × 852", { x: 0.85, y: 6.45, w: 2.3, h: 0.2, fontSize: 9.5, color: C.muted, align: "center" });

  const rules = [
    ["Below 860 px", "Tables become labelled cards. No horizontal scrolling."],
    ["Below 640 px", "The ticket modal becomes a full-screen sheet."],
    ["Every width", "Actions stay reachable: submit, filter, status, close."]
  ];
  rules.forEach((rule, index) => {
    const y = 1.8 + index * 1.45;
    txt(s, rule[0], { x: 3.5, y: y, w: 9.2, h: 0.3, fontSize: 16, bold: true, color: C.navy });
    txt(s, rule[1], { x: 3.5, y: y + 0.42, w: 9.2, h: 0.5, fontSize: 13, color: C.muted });
  });

  source(s, "Source: SDD §4.1; UAT-027 and UAT-028.");
  notes(s, "The phone uses the same routes and permissions; only the layout changes. Below 860 pixels tables become labelled cards, and below 640 the ticket modal becomes a full-screen sheet. Submit, filter, status and close stay reachable at every width.");
}

/* ---------- 14. future ---------- */

{
  const s = pres.addSlide({ masterName: "CONTENT" });
  header(s, "Future work", "What comes after version 1");

  const future = [
    ["Omnichannel intake", "Email, social, phone and chat in one queue."],
    ["NLP triage", "Sentiment, topic and urgency at intake."],
    ["Assignment", "Teams, workload and ownership."],
    ["SLA and escalation", "Timers, supervisors and alerts."],
    ["Surveys and analytics", "Closure feedback, trends, root cause."],
    ["Real file storage", "Binary uploads and retention."]
  ];
  future.forEach((item, index) => {
    const col = index % 2;
    const row = Math.floor(index / 2);
    const x = 0.55 + col * 6.2;
    const y = 1.7 + row * 1.45;
    txt(s, item[0], { x: x, y: y, w: 5.8, h: 0.3, fontSize: 16.5, bold: true, color: C.navy });
    txt(s, item[1], { x: x, y: y + 0.42, w: 5.75, h: 0.5, fontSize: 13, color: C.muted });
  });

  txt(s, "Source: BRD §4.2 and SDD §2.3. None of these is in version 1.", {
    x: 0.55, y: 6.2, w: 12.2, h: 0.25,
    fontSize: 10.5, color: C.muted
  });

  notes(s, "These are the items we deliberately did not build. They are recorded as out of scope in the BRD and deferred in the SDD. None of them is claimed in the demo. If the panel asks what next, this is the list, in no particular order.");
}

/* ---------- 15. close ---------- */

{
  const s = pres.addSlide({ masterName: "CLOSING" });

  txt(s, "Notes for the next team", {
    x: 0.9, y: 1.1, w: 7.6, h: 0.6,
    fontSize: 30, bold: true, color: C.card
  });

  const lessons = [
    ["We cut scope in the BRD", "Every deferred item sits in BRD §4.2 with a reason. Nobody expects it in the demo."],
    ["Every requirement has a test", "All 16 BRs map to UAT cases; 22 of the 30 were Must-have."],
    ["The limits are in the support document", "One-hour logs, no 24/7 cover, no encryption at rest. The document says so first."]
  ];
  lessons.forEach((lesson, index) => {
    const y = 2.1 + index * 1.25;
    txt(s, lesson[0], { x: 0.9, y: y, w: 7.4, h: 0.32, fontSize: 16, bold: true, color: C.card });
    txt(s, lesson[1], { x: 0.9, y: y + 0.38, w: 7.4, h: 0.65, fontSize: 11.5, color: C.ice });
  });

  card(s, 9.1, 1.4, 3.2, 4.0, C.card);
  s.addImage({ path: path.join(A, "qr.png"), x: 9.35, y: 1.65, w: 2.7, h: 2.7 });
  txt(s, "Live demo", { x: 9.1, y: 4.5, w: 3.2, h: 0.25, fontSize: 11, bold: true, color: C.navy, align: "center" });
  txt(s, "project-67-apexcloud-ccms.vercel.app", { x: 9.2, y: 4.8, w: 3.0, h: 0.45, fontSize: 8, color: C.muted, align: "center" });

  txt(s, "Questions", { x: 0.9, y: 5.85, w: 7.0, h: 0.45, fontSize: 22, bold: true, color: C.ice });
  txt(s, "Project 67  ·  ApexCloud Solutions Inc.  ·  Version 1.1", {
    x: 0.9, y: 6.55, w: 8.0, h: 0.25,
    fontSize: 9.5, color: C.ice
  });

  notes(s, "Close with the three notes: scope cut in the BRD, every requirement mapped to a test, and limits recorded in the support document. Then point at the QR code. The demo is live if the network holds; if not, the screenshots on slides 11 to 13 carry the same story. Take questions.");
}

/* ---------- build ---------- */

const output = path.join(__dirname, "ApexCloud_CCMS_Presentation_v1.1.pptx");
pres.writeFile({ fileName: output }).then(() => {
  console.log("WROTE", output);
}).catch((error) => {
  console.error(error);
  process.exit(1);
});
