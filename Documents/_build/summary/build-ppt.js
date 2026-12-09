/* ============================================================
   ApexCloud CCMS - Four-document summary deck
   8 slides, 16:9, ApexCloud brand, speaker notes.
   ============================================================ */

const path = require("path");
const pptxgen = require("pptxgenjs");

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";
pres.author = "Project 67";
pres.company = "ApexCloud Solutions Inc.";
pres.title = "ApexCloud CCMS - Document Summary";
pres.subject = "Summary of the BRD, SDD, UAT and Support Document";

const F = "Arial";

const C = {
  bg: "E7ECEF",
  card: "FFFFFF",
  navy: "274C77",
  steel: "6096BA",
  ice: "A3CEF1",
  ink: "141200",
  muted: "5C6B7A",
  border: "D1D9E0",
  light: "F4F7F9",
  green: "166534",
  red: "991B1B"
};

const A = path.join(__dirname, "assets");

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
    rectRadius: 0.04,
    fill: { color: fill || C.card },
    line: { color: C.border, width: 1 }
  });
}

function header(slide, section, title) {
  txt(slide, section.toUpperCase(), {
    x: 1.0, y: 0.47, w: 8.0, h: 0.2,
    fontSize: 9.5, bold: true, color: C.steel, charSpacing: 1.5
  });
  txt(slide, title, {
    x: 0.55, y: 0.8, w: 12.25, h: 0.78,
    fontSize: 30, bold: true, color: C.navy, valign: "middle"
  });
}

function source(slide, text, y) {
  txt(slide, text, {
    x: 0.55, y: y || 6.72, w: 9.0, h: 0.2,
    fontSize: 8.5, color: C.muted
  });
}

function notes(slide, text) {
  slide.addNotes(text);
}

/* ---------- masters ---------- */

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
        x: 0.55, y: 0.46, w: 0.28, h: 0.28,
        fill: { color: C.navy }, line: { color: C.navy, width: 1 }
      }
    },
    {
      text: {
        text: "A",
        options: {
          x: 0.55, y: 0.46, w: 0.28, h: 0.28,
          fontFace: F, fontSize: 12, bold: true, color: C.ice,
          align: "center", valign: "middle", margin: 0
        }
      }
    },
    {
      text: {
        text: "Project 67  ·  Document Summary",
        options: {
          x: 0.55, y: 7.12, w: 6.0, h: 0.2,
          fontFace: F, fontSize: 9, color: C.muted, margin: 0
        }
      }
    }
  ],
  slideNumber: {
    x: 12.3, y: 7.12, w: 0.5, h: 0.2,
    fontFace: F, fontSize: 9, color: C.muted, align: "right", margin: 0
  }
});

pres.defineSlideMaster({
  title: "CLOSING",
  background: { color: C.navy }
});

/* ---------- 1. cover ---------- */

{
  const s = pres.addSlide({ masterName: "TITLE" });

  s.addShape(pres.ShapeType.roundRect, {
    x: 0.9, y: 0.9, w: 0.62, h: 0.62,
    rectRadius: 0.08,
    fill: { color: C.ice }, line: { color: C.ice }
  });
  txt(s, "A", { x: 0.9, y: 0.9, w: 0.62, h: 0.62, fontSize: 26, bold: true, color: C.navy, align: "center", valign: "middle" });

  txt(s, "PROJECT 67  ·  SUMMARY", {
    x: 1.72, y: 0.95, w: 6.0, h: 0.25,
    fontSize: 10.5, bold: true, color: C.ice, charSpacing: 1.8
  });

  txt(s, "What the four documents establish", {
    x: 0.9, y: 1.7, w: 11.4, h: 1.3,
    fontSize: 40, bold: true, color: C.card, lineSpacing: 46
  });

  txt(s, "A summary of the BRD, SDD, UAT and Support Document for the ApexCloud Customer Complaint Management System.", {
    x: 0.9, y: 3.15, w: 10.4, h: 0.75,
    fontSize: 16, color: C.ice
  });

  txt(s, "BRD  ·  SDD  ·  UAT  ·  Support Document  ·  Version 1.1", {
    x: 0.9, y: 4.0, w: 11.0, h: 0.3,
    fontSize: 11, bold: true, color: C.card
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
    txt(s, member[0], { x: x, y: 5.0, w: 2.2, h: 0.28, fontSize: 10.5, bold: true, color: C.card });
    txt(s, member[1], { x: x, y: 5.28, w: 2.2, h: 0.24, fontSize: 9, color: C.ice });
  });

  txt(s, "Prepared for Bundang, Angelo", {
    x: 0.9, y: 6.35, w: 5.0, h: 0.25,
    fontSize: 10.5, bold: true, color: C.card
  });
  txt(s, "December 2026", {
    x: 0.9, y: 6.62, w: 4.0, h: 0.24,
    fontSize: 9.5, color: C.ice
  });
  txt(s, "ApexCloud Solutions Inc.", {
    x: 9.2, y: 6.62, w: 3.2, h: 0.24,
    fontSize: 9.5, color: C.ice, align: "right"
  });

  notes(s, "This is a short summary of the four project documents, not the full project walkthrough. The order is BRD, SDD, UAT and Support. Each document answers one question, and the same IDs run through all four.");
}

/* ---------- 2. document map ---------- */

{
  const s = pres.addSlide({ masterName: "CONTENT" });
  header(s, "The document set", "How the four documents connect");

  txt(s, "Each document answers a different question. The requirement and test IDs are shared, so the documents can be read together.", {
    x: 0.55, y: 1.52, w: 11.9, h: 0.5,
    fontSize: 12.5, color: C.muted
  });

  const docs = [
    ["BRD", "SPECIFIES", "What the business needs and why", "15 pages  ·  Complete"],
    ["SDD", "DESIGNS", "How the system is built", "19 pages  ·  Complete"],
    ["UAT", "PROVES", "Whether it works for users", "12 pages  ·  Completed"],
    ["Support", "Operates", "How it is run and supported", "19 pages  ·  Completed"]
  ];
  docs.forEach((doc, index) => {
    const x = 0.55 + index * 3.1;
    txt(s, doc[0], { x: x, y: 2.3, w: 2.8, h: 0.45, fontSize: 20, bold: true, color: C.navy });
    txt(s, doc[1], { x: x, y: 2.82, w: 2.8, h: 0.22, fontSize: 8.5, bold: true, color: C.steel, charSpacing: 1.2 });
    txt(s, doc[2], { x: x, y: 3.15, w: 2.75, h: 0.55, fontSize: 11.5, color: C.ink });
    txt(s, doc[3], { x: x, y: 3.8, w: 2.8, h: 0.25, fontSize: 9, color: C.muted });
    if (index < 3) {
      txt(s, "→", { x: x + 2.8, y: 2.4, w: 0.3, h: 0.3, fontSize: 18, color: C.steel });
    }
  });

  card(s, 0.55, 4.55, 12.23, 1.15, C.light);
  txt(s, "BR-012   →   SDD 4.4.4   →   UAT-024   →   Support §4", {
    x: 0.85, y: 4.75, w: 11.7, h: 0.3,
    fontSize: 13, bold: true, color: C.navy
  });
  txt(s, "The same requirement appears in all four documents.", {
    x: 0.85, y: 5.12, w: 11.7, h: 0.3,
    fontSize: 9.5, color: C.muted
  });

  txt(s, "SDD §8 maps all 16 business requirements to the same IDs used in UAT.", {
    x: 0.55, y: 5.95, w: 12.1, h: 0.3,
    fontSize: 10, color: C.muted
  });

  source(s, "Source: BRD v1.1, SDD v1.1, UAT v1.1, Support v1.1.");
  notes(s, "The BRD specifies, the SDD designs, the UAT proves, and the Support document operates. The page counts show the depth behind this summary. The trace at the bottom is the thread I expand on the second-to-last slide.");
}

/* ---------- 3. BRD ---------- */

{
  const s = pres.addSlide({ masterName: "CONTENT" });
  header(s, "Business requirements", "BRD: 16 requirements: 12 Must, 3 Should, 1 Could");

  txt(s, "THE PROBLEM", { x: 0.55, y: 1.5, w: 4.7, h: 0.2, fontSize: 8.5, bold: true, color: C.steel, charSpacing: 1.2 });
  txt(s, "Complaints arrive by email, chat and spreadsheet. There is no shared reference, no status and no history.", {
    x: 0.55, y: 1.78, w: 4.7, h: 0.85, fontSize: 11.5, color: C.ink
  });

  txt(s, "IN VERSION 1", { x: 5.55, y: 1.5, w: 3.4, h: 0.2, fontSize: 8.5, bold: true, color: C.steel, charSpacing: 1.2 });
  const inScope = [
    "Portal and roles",
    "Submit and track",
    "Staff queue and filters",
    "Status and timeline",
    "Empty and no-results states",
    "Desktop and phone layouts"
  ];
  inScope.forEach((item, index) => {
    txt(s, "·  " + item, { x: 5.55, y: 1.78 + index * 0.28, w: 3.3, h: 0.24, fontSize: 9.5, color: C.ink });
  });

  txt(s, "NOT IN VERSION 1", { x: 9.05, y: 1.5, w: 3.6, h: 0.2, fontSize: 8.5, bold: true, color: C.steel, charSpacing: 1.2 });
  const outScope = [
    "Email, social, phone and chat intake",
    "NLP or machine-learning triage",
    "Agent assignment and workload",
    "SLA timers and escalation",
    "Surveys, analytics and root cause",
    "Compensation approvals and templates",
    "Real file upload and storage"
  ];
  outScope.forEach((item, index) => {
    txt(s, "·  " + item, { x: 9.05, y: 1.78 + index * 0.26, w: 3.7, h: 0.22, fontSize: 9, color: C.muted });
  });

  const head = (text) => ({
    text: text,
    options: { bold: true, color: C.card, fill: { color: C.navy }, fontSize: 8.5 }
  });
  const cell = (text, bold, color, size) => ({
    text: text,
    options: { bold: !!bold, color: color || C.ink, fontSize: size || 8.5 }
  });

  const rows = [
    [head("BR range"), head("Capability"), head("What it covers")],
    [cell("BR-001 to 002", true, C.navy), cell("Access and identity", true), cell("Login, sign-up, staff code, route guards, session")],
    [cell("BR-003 to 005", true, C.navy), cell("Submission", true), cell("One form, validation, unique reference")],
    [cell("BR-006 to 008", true, C.navy), cell("Tracking", true), cell("Own list, lookup, read-only detail, timeline")],
    [cell("BR-009 to 010", true, C.navy), cell("Staff queue", true), cell("Stats, search, status and category filters")],
    [cell("BR-011 to 013", true, C.navy), cell("Status and history", true), cell("Status control, timeline event, closed archive")],
    [cell("BR-014 to 016", true, C.navy), cell("States and fit", true), cell("Empty, no-results, responsive, demo reset")]
  ];

  s.addTable(rows, {
    x: 0.55, y: 3.65, w: 8.25,
    colW: [1.35, 2.25, 4.65],
    rowH: [0.34, 0.38, 0.38, 0.38, 0.38, 0.38, 0.38],
    fontFace: F, fontSize: 8.5, color: C.ink,
    border: { type: "solid", pt: 0.6, color: C.border },
    fill: { color: C.card },
    margin: 0.07,
    valign: "middle",
    autoPage: false
  });

  txt(s, "12", { x: 9.1, y: 3.65, w: 1.0, h: 0.5, fontSize: 28, bold: true, color: C.navy });
  txt(s, "Must-have", { x: 9.75, y: 3.78, w: 2.6, h: 0.25, fontSize: 10.5, bold: true, color: C.ink });
  txt(s, "4", { x: 9.1, y: 4.25, w: 1.0, h: 0.35, fontSize: 18, bold: true, color: C.steel });
  txt(s, "Should or Could", { x: 9.75, y: 4.3, w: 2.6, h: 0.25, fontSize: 10, color: C.ink });

  s.addShape(pres.ShapeType.rect, {
    x: 9.1, y: 4.78, w: 2.7, h: 0.16,
    fill: { color: C.navy }, line: { color: C.navy, width: 0 }
  });
  s.addShape(pres.ShapeType.rect, {
    x: 11.86, y: 4.78, w: 0.92, h: 0.16,
    fill: { color: C.ice }, line: { color: C.ice, width: 0 }
  });

  txt(s, "10 NFRs cover security, performance, accessibility, compatibility and data handling.", {
    x: 9.1, y: 5.15, w: 3.65, h: 0.85, fontSize: 9, color: C.muted
  });

  source(s, "Source: BRD §4, §6 and §7.");
  notes(s, "The BRD fixes the problem, the scope and 16 requirements. 12 are Must-have, 3 Should and 1 Could. The six groups are the same groups used in the SDD and UAT. Ten non-functional requirements sit behind them.");
}

/* ---------- 4. SDD ---------- */

{
  const s = pres.addSlide({ masterName: "CONTENT" });
  header(s, "Software design", "SDD: a static SPA with a browser database");

  card(s, 0.55, 1.55, 7.3, 5.2);
  s.addImage({ path: path.join(A, "architecture.png"), x: 0.65, y: 1.65, w: 7.1, h: 4.97 });

  const facts = [
    ["Four internal layers", "Views, router and guards, API client, mock API and services, DB engine (the figure draws five boxes)."],
    ["Data", "Users, tickets and events in localStorage, key apexcloud.ccms.db.v1."],
    ["Access", "Guest, customer, staff. Route guards and ownership checks on every call."],
    ["Status", "Open → In Progress → Resolved → Closed. Every change writes an event."],
    ["Deploy", "Vercel static hosting from GitHub main. Deep links rewrite to index.html."]
  ];
  facts.forEach((fact, index) => {
    const y = 1.55 + index * 0.98;
    txt(s, fact[0], { x: 8.15, y: y, w: 4.6, h: 0.25, fontSize: 12, bold: true, color: C.navy });
    txt(s, fact[1], { x: 8.15, y: y + 0.28, w: 4.6, h: 0.6, fontSize: 9.5, color: C.muted });
  });

  source(s, "Source: SDD §3 and §4.", 6.85);
  notes(s, "The SDD records a static SPA with four internal layers and a browser database. There is no application server and no external database. The status flow is the operational core, and every change writes a timeline event.");
}

/* ---------- 5. UAT ---------- */

{
  const s = pres.addSlide({ masterName: "CONTENT" });
  header(s, "User acceptance testing", "UAT: 30 cases, 30 passes");

  const metrics = [
    ["30", "test cases"],
    ["30", "passed"],
    ["22", "Must-have cases"],
    ["0", "open defects"]
  ];
  metrics.forEach((metric, index) => {
    const x = 0.55 + index * 3.05;
    if (index > 0) {
      s.addShape(pres.ShapeType.rect, {
        x: x - 0.12, y: 1.55, w: 0.008, h: 0.9,
        fill: { color: C.border }, line: { color: C.border, width: 0 }
      });
    }
    txt(s, metric[0], { x: x, y: 1.72, w: 2.8, h: 0.55, fontSize: 28, bold: true, color: C.navy });
    txt(s, metric[1], { x: x, y: 2.3, w: 2.8, h: 0.25, fontSize: 9, color: C.muted });
  });

  txt(s, "Fixed before UAT", { x: 0.55, y: 2.95, w: 6.4, h: 0.28, fontSize: 12.5, bold: true, color: C.navy });

  const dhead = (text) => ({
    text: text,
    options: { bold: true, color: C.card, fill: { color: C.navy }, fontSize: 8 }
  });
  const dcell = (text, bold, color, size) => ({
    text: text,
    options: { bold: !!bold, color: color || C.ink, fontSize: size || 8 }
  });
  const defects = [
    [dhead("Severity"), dhead("Pre-UAT defect"), dhead("Status")],
    [dcell("Critical", true, C.red), dcell("Deep links loaded assets from the wrong path on Vercel. Root-absolute paths fixed it."), dcell("Closed", true, C.green)],
    [dcell("High", true, C.red), dcell("A rejected async login left the button disabled. The API now returns a structured error."), dcell("Closed", true, C.green)]
  ];
  s.addTable(defects, {
    x: 0.55, y: 3.3, w: 6.45,
    colW: [0.85, 4.85, 0.75],
    rowH: [0.3, 0.62, 0.62],
    fontFace: F, fontSize: 8, color: C.ink,
    border: { type: "solid", pt: 0.6, color: C.border },
    fill: { color: C.card },
    margin: 0.06,
    valign: "middle",
    autoPage: false
  });

  txt(s, "Coverage", { x: 0.55, y: 4.95, w: 6.4, h: 0.28, fontSize: 12.5, bold: true, color: C.navy });
  const coverage = [
    "Functional",
    "Business rules",
    "Negative and boundary",
    "Role and access",
    "End-to-end",
    "Reports and outputs",
    "Usability"
  ];
  coverage.forEach((item, index) => {
    const col = index % 2;
    const row = Math.floor(index / 2);
    txt(s, "·  " + item, { x: 0.55 + col * 3.2, y: 5.3 + row * 0.28, w: 3.0, h: 0.24, fontSize: 9, color: C.muted });
  });

  card(s, 7.5, 2.95, 4.9, 3.5);
  s.addImage({ path: path.join(A, "staff-detail.png"), x: 7.58, y: 3.03, w: 4.74, h: 3.34 });
  txt(s, "Staff detail before the status change: timeline through the assignment event.", {
    x: 7.5, y: 6.52, w: 4.9, h: 0.25,
    fontSize: 8, color: C.muted
  });

  source(s, "Source: UAT v1.1, §4 and §6.");
  notes(s, "Thirty cases, thirty passes, no open defects. Two defects were found before UAT and closed; they are recorded, not hidden. The screenshot shows the staff detail before the change, with the timeline through the assignment event.");
}

/* ---------- 6. support ---------- */

{
  const s = pres.addSlide({ masterName: "CONTENT" });
  header(s, "Support", "Support: three tiers, four limits");

  const thead = (text) => ({
    text: text,
    options: { bold: true, color: C.card, fill: { color: C.navy }, fontSize: 8.5 }
  });
  const tcell = (text, bold, color, size) => ({
    text: text,
    options: { bold: !!bold, color: color || C.ink, fontSize: size || 8.5 }
  });
  const tiers = [
    [thead("Tier"), thead("Who"), thead("Scope")],
    [tcell("Tier 1", true, C.navy), tcell("Support (Banquiray)"), tcell("First contact, severity, known fixes, evidence, reset")],
    [tcell("Tier 2", true, C.navy), tcell("BA (Manalo) and Tester (Sanchez)"), tcell("Expected behaviour, reproduce, workaround, regression")],
    [tcell("Tier 3", true, C.navy), tcell("Developer (Chan)"), tcell("Code fix, deploy, rollback, root cause")],
    [tcell("Incident commander", true, C.navy), tcell("PM (Bulaong)"), tcell("Priority, go/no-go, communication, access")]
  ];
  s.addTable(tiers, {
    x: 0.55, y: 1.55, w: 7.35,
    colW: [1.55, 2.4, 3.4],
    rowH: [0.3, 0.48, 0.48, 0.48, 0.48],
    fontFace: F, fontSize: 8.5, color: C.ink,
    border: { type: "solid", pt: 0.6, color: C.border },
    fill: { color: C.card },
    margin: 0.07,
    valign: "middle",
    autoPage: false
  });

  txt(s, "Targets", { x: 0.55, y: 4.0, w: 3.0, h: 0.28, fontSize: 12.5, bold: true, color: C.navy });
  const targets = [
    ["P1 Critical", "30 min response  ·  4 h resolution"],
    ["P2 High", "2 h response  ·  1 business day"],
    ["P3 Medium", "1 business day  ·  3 business days"],
    ["P4 Low", "2 business days  ·  next release"]
  ];
  targets.forEach((target, index) => {
    txt(s, target[0], { x: 0.55, y: 4.35 + index * 0.3, w: 1.35, h: 0.24, fontSize: 9, bold: true, color: C.navy });
    txt(s, target[1], { x: 1.95, y: 4.35 + index * 0.3, w: 4.8, h: 0.24, fontSize: 9, color: C.muted });
  });

  txt(s, "Operations", { x: 8.15, y: 1.55, w: 4.6, h: 0.28, fontSize: 12.5, bold: true, color: C.navy });
  const ops = [
    "Daily: production URL, latest deploy, both demo logins, one submit and one status change.",
    "Rollback: Vercel Instant Rollback to the previous production deployment.",
    "Backup: manual localStorage export; no automatic backup.",
    "Logs: one hour on Hobby. No native uptime alerts."
  ];
  ops.forEach((item, index) => {
    txt(s, "·  " + item, { x: 8.15, y: 1.9 + index * 0.55, w: 4.6, h: 0.5, fontSize: 8.8, color: C.muted });
  });

  txt(s, "Known limits", { x: 8.15, y: 4.2, w: 4.6, h: 0.28, fontSize: 12.5, bold: true, color: C.navy });
  const limits = [
    "No 24/7 cover: support hours only.",
    "Hobby runtime logs keep one hour.",
    "No native uptime alerts; manual checks.",
    "No encryption at rest in the demo."
  ];
  limits.forEach((item, index) => {
    txt(s, "·  " + item, { x: 8.15, y: 4.55 + index * 0.3, w: 4.6, h: 0.24, fontSize: 9, color: C.muted });
  });

  txt(s, "Support hours: Mon to Fri, 09:00 to 17:00. No out-of-hours cover. Targets apply during support hours.", {
    x: 0.55, y: 5.9, w: 12.2, h: 0.25,
    fontSize: 9, color: C.muted
  });

  source(s, "Source: Support Document §2, §4 and §5.");
  notes(s, "Support is sized to five students: three tiers, an incident commander, and targets that apply during support hours. The limits are recorded in the support document. The operations list is the daily runbook, not a promise of enterprise cover.");
}

/* ---------- 7. trace ---------- */

{
  const s = pres.addSlide({ masterName: "CONTENT" });
  header(s, "Traceability", "One requirement, four documents");

  const trace = [
    ["BRD", "BR-012", "Every status change writes an actor, timestamp and new status."],
    ["SDD", "4.4.4", "Staff-only status change updates the ticket and appends a timeline event."],
    ["UAT", "UAT-024", "Open to In Progress: event added, last updated changed."],
    ["Support", "§4", "Status change does not save: Tier 2, check console, reload, reset."]
  ];
  trace.forEach((item, index) => {
    const x = 0.55 + index * 3.1;
    txt(s, item[0].toUpperCase(), { x: x, y: 1.7, w: 2.8, h: 0.2, fontSize: 8.5, bold: true, color: C.steel, charSpacing: 1.2 });
    txt(s, item[1], { x: x, y: 1.97, w: 2.8, h: 0.3, fontSize: 14, bold: true, color: C.navy });
    txt(s, item[2], { x: x, y: 2.33, w: 2.75, h: 1.0, fontSize: 9.5, color: C.muted });
    if (index < 3) {
      txt(s, "→", { x: x + 2.78, y: 1.97, w: 0.3, h: 0.3, fontSize: 18, color: C.steel });
    }
  });

  card(s, 0.55, 3.85, 3.95, 2.78);
  s.addImage({ path: path.join(A, "staff-detail.png"), x: 0.63, y: 3.93, w: 3.79, h: 2.68 });
  txt(s, "Staff detail before the change: status Open, timeline through the assignment event.", {
    x: 0.55, y: 6.68, w: 3.95, h: 0.2,
    fontSize: 7.5, color: C.muted
  });

  txt(s, "What the thread shows", { x: 4.75, y: 3.85, w: 7.9, h: 0.3, fontSize: 14, bold: true, color: C.navy });
  txt(s, "The timeline in the screenshot is the same behaviour BR-012 specifies, SDD 4.4.4 designs, and UAT-024 checks.", {
    x: 4.75, y: 4.3, w: 7.9, h: 0.75, fontSize: 11, color: C.muted
  });
  txt(s, "If it fails in the demo, Support §4 names the response and the tier that owns it.", {
    x: 4.75, y: 5.05, w: 7.9, h: 0.6, fontSize: 11, color: C.muted
  });

  source(s, "Source: BRD §6.1, SDD §4.4.4, UAT §4, Support §4.", 6.9);
  notes(s, "This is the same requirement through all four documents. BR-012 specifies the timeline event, SDD 4.4.4 designs it, UAT-024 checks it, and Support §4 handles a failure. The screenshot shows the staff detail before the change.");
}

/* ---------- 8. close ---------- */

{
  const s = pres.addSlide({ masterName: "CLOSING" });

  txt(s, "What is complete, what is deferred", {
    x: 0.9, y: 0.95, w: 11.5, h: 0.6,
    fontSize: 30, bold: true, color: C.card
  });

  txt(s, "COMPLETE IN VERSION 1.1", { x: 0.9, y: 1.85, w: 5.4, h: 0.22, fontSize: 9, bold: true, color: C.ice, charSpacing: 1.2 });
  const complete = [
    "Four documents at v1.1, marked Complete or Completed.",
    "16 business requirements with acceptance criteria, and 10 NFRs with targets.",
    "30 UAT cases, 30 passed, 0 open defects.",
    "Deployed at project-67-apexcloud-ccms.vercel.app."
  ];
  complete.forEach((item, index) => {
    txt(s, "·  " + item, { x: 0.9, y: 2.2 + index * 0.55, w: 5.4, h: 0.45, fontSize: 10.5, color: C.card });
  });

  txt(s, "DEFERRED TO A LATER PHASE", { x: 6.7, y: 1.85, w: 5.8, h: 0.22, fontSize: 9, bold: true, color: C.ice, charSpacing: 1.2 });
  const deferred = [
    "Omnichannel intake",
    "NLP triage",
    "Agent assignment",
    "SLA and escalation",
    "Surveys and analytics",
    "Compensation approvals",
    "Real file storage"
  ];
  deferred.forEach((item, index) => {
    const col = index % 2;
    const row = Math.floor(index / 2);
    txt(s, "·  " + item, { x: 6.7 + col * 2.95, y: 2.2 + row * 0.36, w: 2.8, h: 0.28, fontSize: 9.5, color: C.ice });
  });

  txt(s, "The four documents agree on the same version, scope and requirement IDs.", {
    x: 0.9, y: 4.5, w: 11.2, h: 0.3,
    fontSize: 10.5, color: C.ice
  });

  const docs = [
    ["BRD", "15 pages", "Complete"],
    ["SDD", "19 pages", "Complete"],
    ["UAT", "12 pages", "Completed"],
    ["Support", "19 pages", "Completed"]
  ];
  docs.forEach((doc, index) => {
    const x = 0.9 + index * 2.95;
    txt(s, doc[0], { x: x, y: 5.2, w: 2.6, h: 0.28, fontSize: 11, bold: true, color: C.card });
    txt(s, doc[1], { x: x, y: 5.5, w: 2.6, h: 0.24, fontSize: 9, color: C.ice });
    txt(s, doc[2], { x: x, y: 5.74, w: 2.6, h: 0.24, fontSize: 8.5, color: C.ice });
  });

  txt(s, "Source documents at version 1.1. The full detail remains in the four files.", {
    x: 0.9, y: 6.45, w: 10.5, h: 0.25,
    fontSize: 9, color: C.ice
  });

  notes(s, "Close on what is complete and what is deferred. The four documents are at v1.1, 30 of 30 cases passed, and the app is deployed. The seven deferred items are named in the BRD and SDD, so nobody expects them in version 1.");
}

/* ---------- build ---------- */

const output = path.join(__dirname, "ApexCloud_CCMS_Document_Summary_v1.1.pptx");
pres.writeFile({ fileName: output }).then(() => {
  console.log("WROTE", output);
}).catch((error) => {
  console.error(error);
  process.exit(1);
});
