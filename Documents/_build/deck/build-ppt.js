/* ============================================================
   ApexCloud CCMS - Project 67 presentation
   15 slides, 16:9, ApexCloud brand, speaker notes on every slide.
   App-first: three document slides, then the working portal.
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

function source(slide, text, y) {
  txt(slide, text, {
    x: 0.55, y: y || 6.72, w: 10.5, h: 0.2,
    fontSize: 9.5, color: C.muted
  });
}

function notes(slide, text) {
  slide.addNotes(text);
}

function cell(text, options) {
  return {
    text: text,
    options: Object.assign({
      fontFace: F, fontSize: 11, color: C.ink,
      margin: 0.08, valign: "middle"
    }, options)
  };
}

/* ---------- layouts ---------- */

pres.defineSlideMaster({ title: "TITLE", background: { color: C.navy } });

pres.defineSlideMaster({
  title: "CONTENT",
  background: { color: C.bg },
  objects: [
    {
      rect: {
        x: 0.55, y: 0.42, w: 0.4, h: 0.4,
        fill: { color: C.navy }, line: { color: C.navy, width: 1 }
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

pres.defineSlideMaster({ title: "CLOSING", background: { color: C.navy } });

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

  txt(s, "A working complaint portal, and the four documents behind it", {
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

  notes(s, "This is the ApexCloud complaint portal, built for Project 67. Most of this deck is the working site: what a customer does, what staff do, and the decisions behind it. The four documents get one slide at the start and a reminder at the end. The team is listed by role.");
}

/* ---------- 2. what we built, and the documents ---------- */

{
  const s = pres.addSlide({ masterName: "CONTENT" });
  header(s, "What we built", "A working portal, documented four ways");

  txt(s, "Customers submit complaints and track them. Staff triage, filter and update them. One reference number ties both sides together.", {
    x: 0.55, y: 1.72, w: 5.3, h: 1.35, fontSize: 15, color: C.ink, lineSpacing: 22
  });

  stat(s, 0.55, 3.35, 1.65, "16", "requirements");
  stat(s, 2.35, 3.35, 1.65, "30", "test cases");
  stat(s, 4.15, 3.35, 1.65, "2", "live roles");

  txt(s, "Static single-page app on Vercel. No server to run, no database to provision.", {
    x: 0.55, y: 5.15, w: 5.3, h: 0.6, fontSize: 11.5, color: C.muted, lineSpacing: 16
  });

  const docs = [
    ["BRD", "Business Requirements", "15 pages · what the business needs"],
    ["SDD", "Software Design", "19 pages · how it is built"],
    ["UAT", "User Acceptance Testing", "12 pages · proof that it works"],
    ["Support", "Support Document", "19 pages · how it is run"]
  ];
  docs.forEach((doc, index) => {
    const y = 1.72 + index * 1.2;
    card(s, 6.35, y, 6.4, 1.05, C.light);
    txt(s, doc[0], { x: 6.55, y: y + 0.2, w: 1.3, h: 0.4, fontSize: 19, bold: true, color: C.navy });
    txt(s, doc[1], { x: 7.95, y: y + 0.13, w: 4.5, h: 0.3, fontSize: 13, bold: true, color: C.ink });
    txt(s, doc[2], { x: 7.95, y: y + 0.45, w: 4.5, h: 0.3, fontSize: 10.5, color: C.muted });
  });

  source(s, "Source: BRD v1.1, SDD v1.1, UAT v1.1, Support v1.1");
  notes(s, "One sentence on what exists: a complaint portal that runs in a browser. The numbers are the spine of the documents: 16 requirements, 30 test cases, two roles. The four documents are the paper trail, not the product. Point at them once, then move to the app.");
}

/* ---------- 3. the problem ---------- */

{
  const s = pres.addSlide({ masterName: "CONTENT" });
  header(s, "The problem", "Complaints arrive everywhere. None of them connect.");

  const items = [
    ["The same issue is logged twice", "Email, chat and a shared spreadsheet. No common reference, so duplicates look like new work."],
    ["Nobody knows the status", "Customers chase updates. Staff rebuild the picture from memory before every call."],
    ["Nothing is auditable", "No actor, no timestamp, no record of what changed or when."]
  ];
  items.forEach((item, index) => {
    const x = 0.55 + index * 4.05;
    card(s, x, 1.85, 3.85, 2.9, C.card);
    txt(s, item[0], { x: x + 0.3, y: 2.1, w: 3.28, h: 0.9, fontSize: 17, bold: true, color: C.navy, lineSpacing: 22 });
    txt(s, item[1], { x: x + 0.3, y: 3.05, w: 3.28, h: 1.5, fontSize: 12.5, color: C.ink, lineSpacing: 18 });
  });

  txt(s, "The fix is not a form. It is one reference number that both sides can quote.", {
    x: 0.55, y: 5.15, w: 12.2, h: 0.4, fontSize: 15, bold: true, color: C.navy
  });

  source(s, "Source: BRD §2.1 to §2.3");
  notes(s, "Keep this short. The panel already knows complaint handling is messy. The three points set up the product: one intake, one status, one history. Do not read the cards.");
}

/* ---------- 4. roles ---------- */

{
  const s = pres.addSlide({ masterName: "CONTENT" });
  header(s, "Users and access", "Three roles, three route boundaries");

  const head = { bold: true, color: C.card, fill: C.navy, fontSize: 11.5 };
  const rows = [
    [cell("Role", head), cell("Routes", head), cell("Can do", head), cell("Cannot do", head)],
    [
      cell("Guest", { bold: true, color: C.navy }),
      cell("/login, /signup"),
      cell("Log in or create an account"),
      cell("Open the portal")
    ],
    [
      cell("Customer", { bold: true, color: C.navy }),
      cell("/portal/*"),
      cell("Submit, track and read own tickets"),
      cell("See another customer's tickets")
    ],
    [
      cell("Staff", { bold: true, color: C.navy }),
      cell("/staff/*"),
      cell("View the active queue, search, filter, change status"),
      cell("See closed tickets in the queue")
    ]
  ];

  s.addTable(rows, {
    x: 0.55, y: 1.8, w: 12.2,
    colW: [2.4, 3.1, 3.9, 2.8],
    border: { type: "solid", color: C.border, pt: 1 },
    fill: { color: C.card },
    rowH: 0.62,
    valign: "middle"
  });

  txt(s, "Route guard before render · API check on every call · ownership scoping returns 404 · staff code APEX2026 · 8-hour session", {
    x: 0.55, y: 4.55, w: 12.2, h: 0.7, fontSize: 12, color: C.muted, lineSpacing: 18
  });

  txt(s, "The guard stops the screen. The API stops the call. Both are needed.", {
    x: 0.55, y: 5.35, w: 12.2, h: 0.35, fontSize: 13, bold: true, color: C.navy
  });

  source(s, "Source: BR-001, BR-002, UAT-008 to UAT-010");
  notes(s, "Two stored roles, plus the guest state. The important line is the last one: the route guard is not the security boundary; the API check is the enforcement point in this browser demo. A customer who types a staff URL is redirected, and a customer who calls the API directly gets 404 for another customer's ticket.");
}

/* ---------- 5. submit ---------- */

{
  const s = pres.addSlide({ masterName: "CONTENT" });
  header(s, "Customer flow", "Submit once. Get a reference you can quote.");

  s.addImage({ path: path.join(A, "submit.png"), x: 0.55, y: 1.8, w: 5.6, h: 3.98 });

  const steps = [
    ["Profile prefilled", "Name, email and company come from the account."],
    ["Category and priority", "Five categories. Priority defaults to Normal."],
    ["Description and consent", "20 characters minimum. Consent is required."],
    ["Reference returned", "{CAT}-YYYY-NNNN, shown in a success alert."]
  ];
  steps.forEach((step, index) => {
    const y = 1.9 + index * 0.9;
    txt(s, step[0], { x: 6.55, y: y, w: 6.0, h: 0.28, fontSize: 13.5, bold: true, color: C.navy });
    txt(s, step[1], { x: 6.55, y: y + 0.28, w: 6.0, h: 0.3, fontSize: 11.5, color: C.ink });
  });

  txt(s, "Validation messages are inline, with focus on the first invalid field.", {
    x: 6.55, y: 5.55, w: 6.0, h: 0.6, fontSize: 11.5, color: C.muted, lineSpacing: 16
  });

  source(s, "Source: BR-003 to BR-005, UAT-011 to UAT-015");
  notes(s, "This is the primary screen. Name and email are read-only because they come from the account. Category and priority capture triage at source. The reference number is what makes the ticket discussable, so say it out loud when it appears.");
}

/* ---------- 6. track ---------- */

{
  const s = pres.addSlide({ masterName: "CONTENT" });
  header(s, "Customer flow", "Every ticket, its status and its history");

  s.addImage({ path: path.join(A, "complaints.png"), x: 0.55, y: 1.75, w: 5.5, h: 3.91 });
  s.addImage({ path: path.join(A, "customer-detail.png"), x: 7.05, y: 1.75, w: 5.5, h: 3.91 });

  txt(s, "Only your own tickets, newest first.", { x: 0.55, y: 5.82, w: 5.5, h: 0.3, fontSize: 11.5, bold: true, color: C.navy });
  txt(s, "Closed tickets stay in the list.", { x: 7.05, y: 5.82, w: 5.5, h: 0.3, fontSize: 11.5, bold: true, color: C.navy });
  txt(s, "Lookup by reference opens the same read-only detail. Another customer's ticket returns not found, not a permission error.", {
    x: 0.55, y: 6.15, w: 12.0, h: 0.4, fontSize: 11, color: C.muted
  });

  source(s, "Source: BR-006 to BR-008, UAT-016 to UAT-019");
  notes(s, "Two screens, one story: the list is scoped to the signed-in account, and the detail is read-only. The lookup bar matters because it answers the question a customer actually asks, which is where is my ticket. Closed tickets staying visible is deliberate.");
}

/* ---------- 7. staff queue ---------- */

{
  const s = pres.addSlide({ masterName: "CONTENT" });
  header(s, "Staff flow", "Four stats, three filters, one queue");

  s.addImage({ path: path.join(A, "staff-dashboard.png"), x: 0.55, y: 1.8, w: 5.5, h: 3.91 });

  const points = [
    ["Stats over active tickets", "Open, In Progress, Resolved and Critical priority."],
    ["Search three fields", "Reference, subject or customer name."],
    ["Filters combine", "Status and category narrow the list with AND."],
    ["Closed leaves the queue", "The owning customer still sees it."]
  ];
  points.forEach((point, index) => {
    const y = 1.95 + index * 0.92;
    txt(s, point[0], { x: 6.55, y: y, w: 6.0, h: 0.28, fontSize: 13.5, bold: true, color: C.navy });
    txt(s, point[1], { x: 6.55, y: y + 0.28, w: 6.0, h: 0.32, fontSize: 11.5, color: C.ink });
  });

  source(s, "Source: BR-009, BR-010, BR-013; UAT-020, UAT-021, UAT-025");
  notes(s, "Stats are computed over active tickets only, so closing a ticket moves the numbers. Filters combine rather than replace, which is the difference between a demo and something usable. Point at the four cards, then the filter bar, then stop.");
}

/* ---------- 8. triage ---------- */

{
  const s = pres.addSlide({ masterName: "CONTENT" });
  header(s, "Staff flow", "The status change is the audit trail");

  s.addImage({ path: path.join(A, "staff-detail.png"), x: 0.55, y: 1.8, w: 5.5, h: 3.91 });

  const points = [
    ["Any status to any status", "Only staff see the control."],
    ["Every change writes an event", "Actor, time and the new status in the timeline."],
    ["Last updated moves", "The queue and the stats refresh on close."]
  ];
  points.forEach((point, index) => {
    const y = 1.95 + index * 1.05;
    txt(s, point[0], { x: 6.55, y: y, w: 6.0, h: 0.3, fontSize: 13.5, bold: true, color: C.navy });
    txt(s, point[1], { x: 6.55, y: y + 0.3, w: 6.0, h: 0.4, fontSize: 11.5, color: C.ink, lineSpacing: 16 });
  });

  txt(s, "Setting the same status again writes nothing. That is what keeps the timeline honest.", {
    x: 6.55, y: 5.35, w: 6.0, h: 0.6, fontSize: 11.5, color: C.muted, lineSpacing: 16
  });

  source(s, "Source: BR-011, BR-012, UAT-023, UAT-024");
  notes(s, "This screen is the audit trail. Each status change is recorded with an actor and a timestamp. Re-selecting the same status writes nothing, so the timeline does not fill with noise. This is the behaviour BR-012 describes.");
}

/* ---------- 9. edge cases ---------- */

{
  const s = pres.addSlide({ masterName: "CONTENT" });
  header(s, "The details", "The states that decide whether it feels finished");

  s.addImage({ path: path.join(A, "submit-validation.png"), x: 0.55, y: 1.8, w: 3.9, h: 2.77 });
  s.addImage({ path: path.join(A, "complaints-empty.png"), x: 4.72, y: 1.8, w: 3.9, h: 2.77 });
  s.addImage({ path: path.join(A, "dashboard-no-results.png"), x: 8.89, y: 1.8, w: 3.9, h: 2.77 });

  txt(s, "Validation: four inline errors", { x: 0.55, y: 4.65, w: 3.9, h: 0.28, fontSize: 11, bold: true, color: C.navy });
  txt(s, "Customer empty state", { x: 4.72, y: 4.65, w: 3.9, h: 0.28, fontSize: 11, bold: true, color: C.navy });
  txt(s, "Staff no-results state", { x: 8.89, y: 4.65, w: 3.9, h: 0.28, fontSize: 11, bold: true, color: C.navy });

  txt(s, "Blank tables are ambiguous. Each state says what happened and what to do next, and each one is a test case.", {
    x: 0.55, y: 5.2, w: 12.2, h: 0.5, fontSize: 13, color: C.ink
  });

  source(s, "Source: BR-004, BR-014, UAT-012 to UAT-015, UAT-022, UAT-026");
  notes(s, "These are the screens that separate a finished product from a prototype. Errors are inline and focused, the empty state offers the next action, and the no-results state offers a way back. All three are specified and tested, not improvised. This is the normal empty submit; name and email are read-only profile fields, so the email rule is covered by the forced-invalid preview in UAT-013.");
}

/* ---------- 10. responsive ---------- */

{
  const s = pres.addSlide({ masterName: "CONTENT" });
  header(s, "Responsive", "Same routes, same rules, at phone width");

  s.addImage({ path: path.join(A, "mobile-dashboard.png"), x: 0.9, y: 1.75, w: 2.1, h: 4.55 });

  const points = [
    ["860 px", "Tables become labelled cards. No horizontal scrolling."],
    ["640 px", "The detail modal becomes a full-screen sheet."],
    ["Same code", "One set of routes and guards, not a separate mobile build."]
  ];
  points.forEach((point, index) => {
    const y = 1.95 + index * 1.35;
    txt(s, point[0], { x: 3.6, y: y, w: 2.0, h: 0.4, fontSize: 22, bold: true, color: C.navy });
    txt(s, point[1], { x: 5.8, y: y + 0.05, w: 6.9, h: 0.6, fontSize: 12.5, color: C.ink, lineSpacing: 17 });
  });

  source(s, "Source: BR-015, UAT-027, UAT-028");
  notes(s, "This is one deck trick worth thirty seconds: the same dashboard at phone width. The table becomes cards, the modal becomes a sheet, and there is no second codebase. The breakpoints are CSS, not a separate app.");
}

/* ---------- 11. architecture ---------- */

{
  const s = pres.addSlide({ masterName: "CONTENT" });
  header(s, "Design", "Four layers, one browser tab");

  s.addImage({ path: path.join(A, "architecture.png"), x: 6.5, y: 1.75, w: 6.2, h: 4.34 });

  txt(s, "Views, router and UI", { x: 0.55, y: 1.85, w: 5.6, h: 0.28, fontSize: 12.5, bold: true, color: C.navy });
  txt(s, "Screen modules, role guards and shared components.", { x: 0.55, y: 2.12, w: 5.6, h: 0.28, fontSize: 11, color: C.ink });
  txt(s, "API client", { x: 0.55, y: 2.55, w: 5.6, h: 0.28, fontSize: 12.5, bold: true, color: C.navy });
  txt(s, "The only surface the views can call.", { x: 0.55, y: 2.82, w: 5.6, h: 0.28, fontSize: 11, color: C.ink });
  txt(s, "Simulated server", { x: 0.55, y: 3.25, w: 5.6, h: 0.28, fontSize: 12.5, bold: true, color: C.navy });
  txt(s, "Route table, role checks, business rules, latency.", { x: 0.55, y: 3.52, w: 5.6, h: 0.28, fontSize: 11, color: C.ink });
  txt(s, "Database engine", { x: 0.55, y: 3.95, w: 5.6, h: 0.28, fontSize: 12.5, bold: true, color: C.navy });
  txt(s, "Tables, constraints, sequences, transactions, localStorage.", { x: 0.55, y: 4.22, w: 5.6, h: 0.28, fontSize: 11, color: C.ink });

  txt(s, "Why a static SPA", { x: 0.55, y: 4.75, w: 5.6, h: 0.3, fontSize: 12.5, bold: true, color: C.navy });
  txt(s, "Vercel cannot persist a server database between requests. A hosted one needs an account, which breaks the demo offline. The browser is the only place the data really persists.", {
    x: 0.55, y: 5.05, w: 5.6, h: 1.1, fontSize: 10.5, color: C.muted, lineSpacing: 15
  });

  source(s, "Source: SDD §3 and §3.5, Figure 1");
  notes(s, "The stack is deliberately shaped like a real one: views, an API client, a server, and a database. The difference is where it runs. Be honest about the trade: Vercel cannot persist a fake server database, so the data lives in the browser and the demo works offline. The diagram splits presentation into views and router, so it draws five boxes for four layers.");
}

/* ---------- 12. testing ---------- */

{
  const s = pres.addSlide({ masterName: "CONTENT" });
  header(s, "Testing", "30 cases, 30 passes, 0 open defects");

  stat(s, 0.55, 1.85, 2.8, "30", "test cases");
  stat(s, 3.55, 1.85, 2.8, "30", "passed");
  stat(s, 6.55, 1.85, 2.8, "22", "Must-have cases");
  stat(s, 9.55, 1.85, 2.8, "0", "open defects");

  card(s, 0.55, 3.85, 6.0, 1.55, C.light);
  txt(s, "Fixed before UAT: Critical", { x: 0.8, y: 4.0, w: 5.5, h: 0.28, fontSize: 12.5, bold: true, color: C.navy });
  txt(s, "Deep links loaded assets from the wrong path on Vercel. Root-absolute paths and history routing fixed it.", {
    x: 0.8, y: 4.3, w: 5.5, h: 0.9, fontSize: 11, color: C.ink, lineSpacing: 15
  });

  card(s, 6.75, 3.85, 6.0, 1.55, C.light);
  txt(s, "Fixed before UAT: High", { x: 7.0, y: 4.0, w: 5.5, h: 0.28, fontSize: 12.5, bold: true, color: C.navy });
  txt(s, "A rejected async login escaped the API wrapper and left the button disabled. The API now returns a structured error.", {
    x: 7.0, y: 4.3, w: 5.5, h: 0.9, fontSize: 11, color: C.ink, lineSpacing: 15
  });

  txt(s, "Every case names the requirement it proves. Nothing is marked passed without a recorded result.", {
    x: 0.55, y: 5.7, w: 12.2, h: 0.35, fontSize: 12.5, color: C.ink
  });

  source(s, "Source: UAT v1.1 §5.2, §6");
  notes(s, "Four numbers, then two defects worth telling. Both were found before UAT and fixed, and the UAT records them rather than hiding them. The point is the trace: every case names the requirement it proves. If asked, the defect table is UAT section 5.2.");
}

/* ---------- 13. scope limits ---------- */

{
  const s = pres.addSlide({ masterName: "CONTENT" });
  header(s, "Scope", "What it does not do, and why");

  card(s, 0.55, 1.8, 6.0, 3.7, C.card);
  txt(s, "Not in this build", { x: 0.85, y: 2.0, w: 5.4, h: 0.35, fontSize: 15, bold: true, color: C.navy });
  const no = [
    "Email, chat or phone intake",
    "Real file storage; metadata only",
    "Agent assignment and workload",
    "SLA timers or automatic escalation",
    "A server database outside the browser"
  ];
  no.forEach((item, index) => {
    txt(s, "·  " + item, { x: 0.85, y: 2.55 + index * 0.52, w: 5.4, h: 0.4, fontSize: 12, color: C.ink });
  });

  card(s, 6.75, 1.8, 6.0, 3.7, C.card);
  txt(s, "Deferred to a later phase", { x: 7.05, y: 2.0, w: 5.4, h: 0.35, fontSize: 15, bold: true, color: C.navy });
  const later = [
    "Omnichannel intake",
    "NLP or machine-learning triage",
    "Assignment and workload balancing",
    "Surveys, analytics and root cause",
    "Compensation approvals and templates"
  ];
  later.forEach((item, index) => {
    txt(s, "·  " + item, { x: 7.05, y: 2.55 + index * 0.52, w: 5.4, h: 0.4, fontSize: 12, color: C.ink });
  });

  txt(s, "Every exclusion is written down in BRD 4.2, so nobody assumes it was forgotten.", {
    x: 0.55, y: 5.7, w: 12.2, h: 0.35, fontSize: 12.5, color: C.ink
  });

  source(s, "Source: BRD §4.2, SDD §2.3, Support §12.2");
  notes(s, "Say plainly what the demo does not do. The spec asked for a full stack; we built a static one and documented why. Every exclusion is in BRD 4.2 with a reason, and the support document lists the operational limits. Nobody is surprised later.");
}

/* ---------- 14. live demo ---------- */

{
  const s = pres.addSlide({ masterName: "CONTENT" });
  header(s, "Live demo", "Two minutes, two roles");

  txt(s, "Customer", { x: 0.55, y: 1.85, w: 5.0, h: 0.3, fontSize: 13.5, bold: true, color: C.navy });
  txt(s, "Log in, submit a complaint, note the reference, open My Complaints.", {
    x: 0.55, y: 2.18, w: 5.6, h: 0.7, fontSize: 12, color: C.ink, lineSpacing: 17
  });

  txt(s, "Staff", { x: 0.55, y: 3.2, w: 5.0, h: 0.3, fontSize: 13.5, bold: true, color: C.navy });
  txt(s, "Log in, find the new ticket, change the status, show the timeline event.", {
    x: 0.55, y: 3.53, w: 5.6, h: 0.7, fontSize: 12, color: C.ink, lineSpacing: 17
  });

  txt(s, "If the network fails, slides 5 to 10 carry the same story.", {
    x: 0.55, y: 4.6, w: 5.6, h: 0.4, fontSize: 11.5, color: C.muted
  });

  s.addImage({ path: path.join(A, "qr.png"), x: 9.4, y: 1.85, w: 2.6, h: 2.6 });
  txt(s, "project-67-apexcloud-ccms.vercel.app", {
    x: 7.0, y: 4.6, w: 5.8, h: 0.35, fontSize: 11, color: C.muted, align: "center"
  });

  source(s, "Live demo: https://project-67-apexcloud-ccms.vercel.app");
  notes(s, "Switch to the live site here. Customer first: submit, quote the reference, show the list. Staff second: find the same ticket, move it to In Progress, show the new timeline event. If the network drops, stay on slides 5 to 9 and walk the screenshots instead.");
}

/* ---------- 15. close ---------- */

{
  const s = pres.addSlide({ masterName: "CLOSING" });

  txt(s, "Questions", { x: 0.9, y: 1.9, w: 11.5, h: 1.0, fontSize: 44, bold: true, color: C.card });

  txt(s, "A working portal, four documents, and one requirement set traced end to end.", {
    x: 0.9, y: 3.05, w: 11.0, h: 0.5, fontSize: 17, color: C.ice
  });

  txt(s, "project-67-apexcloud-ccms.vercel.app", {
    x: 0.9, y: 4.05, w: 11.0, h: 0.35, fontSize: 15, bold: true, color: C.card
  });

  txt(s, "Project 67   ·   ApexCloud Solutions Inc.   ·   Version 1.1", {
    x: 0.9, y: 6.75, w: 11.0, h: 0.25, fontSize: 10, color: C.ice
  });

  notes(s, "Close on the app, not the paperwork. The portal is live and the QR code is on the previous slide. Invite questions about the behaviour first; the documents are there for anything about process or scope.");
}

/* ---------- write ---------- */

const output = path.join(__dirname, "ApexCloud_CCMS_Presentation_v1.1.pptx");
pres.writeFile({ fileName: output }).then(() => {
  console.log("WROTE", output);
});
