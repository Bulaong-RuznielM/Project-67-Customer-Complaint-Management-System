/* ============================================================
   Build the ApexCloud CCMS Business Requirements Document.
   Structure follows the BRD template: 9 sections, MoSCoW IDs,
   traceability to screens and UAT scenarios.
   ============================================================ */

const fs = require("fs");
const path = require("path");
const {
  Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType,
  Table, TableRow, TableCell, WidthType, BorderStyle, ShadingType,
  PageBreak, Header, Footer, PageNumber, TabStopType, VerticalAlign,
  LevelFormat, LeaderType
} = require("docx");

const C = require("./content.js");

/* ---------- design constants ---------- */

const FONT = "Arial";
const BODY = 21;        // 10.5 pt
const TABLE = 17;       // 8.5 pt
const SMALL = 16;       // 8 pt
const H1_SIZE = 28;     // 14 pt
const H2_SIZE = 23;     // 11.5 pt
const TITLE_SIZE = 48;  // 24 pt

const NAVY = "274C77";
const INK = "141200";
const MUTED = "5C6B7A";
const BORDER = "D1D9E0";
const LIGHT = "F4F7F9";
const WHITE = "FFFFFF";
const ACCENT = "A3CEF1";

const CONTENT_W = 10080; // 7.0 in at 0.75 in margins
const PAGE_W = 12240;
const PAGE_H = 15840;

const line = { style: BorderStyle.SINGLE, size: 4, color: BORDER };
const cellBorders = {
  top: line, bottom: line, left: line, right: line,
  insideHorizontal: line, insideVertical: line
};
const noBorder = { style: BorderStyle.NONE, size: 0, color: WHITE };

/* ---------- small helpers ---------- */

function today() {
  return new Date().toLocaleDateString("en-US", {
    year: "numeric", month: "long", day: "numeric"
  });
}

function p(text, opts = {}) {
  return new Paragraph({
    spacing: { before: opts.before || 0, after: opts.after == null ? 120 : opts.after, line: 276 },
    alignment: opts.align,
    children: [new TextRun({
      text: String(text),
      size: opts.size || BODY,
      bold: Boolean(opts.bold),
      italics: Boolean(opts.italics),
      color: opts.color || INK
    })]
  });
}

function h1(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 360, after: 140, line: 300 },
    keepNext: true,
    border: { bottom: { style: BorderStyle.SINGLE, size: 8, color: ACCENT, space: 6 } },
    children: [new TextRun({ text, size: H1_SIZE, bold: true, color: NAVY })]
  });
}

function h2(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 240, after: 80, line: 288 },
    keepNext: true,
    children: [new TextRun({ text, size: H2_SIZE, bold: true, color: NAVY })]
  });
}

function bullet(text) {
  return new Paragraph({
    bullet: { level: 0 },
    spacing: { after: 60, line: 264 },
    children: [new TextRun({ text: String(text), size: BODY })]
  });
}

function numbered(text, reference) {
  return new Paragraph({
    numbering: { reference, level: 0 },
    spacing: { after: 60, line: 264 },
    children: [new TextRun({ text: String(text), size: BODY })]
  });
}

function pageBreak() {
  return new Paragraph({ children: [new PageBreak()] });
}

function makeCell(value, width, opts = {}) {
  const isHeader = Boolean(opts.header);
  const cellOptions = {
    width: { size: width, type: WidthType.DXA },
    margins: { top: 70, bottom: 70, left: 100, right: 100 },
    verticalAlign: VerticalAlign.TOP,
    children: [new Paragraph({
      alignment: opts.align,
      spacing: { after: 0, line: 240 },
      children: [new TextRun({
        text: String(value == null ? "" : value),
        size: TABLE,
        bold: isHeader || Boolean(opts.bold),
        color: isHeader ? WHITE : INK
      })]
    })]
  };

  if (isHeader) {
    cellOptions.shading = { type: ShadingType.CLEAR, fill: NAVY };
  } else if (opts.shade) {
    cellOptions.shading = { type: ShadingType.CLEAR, fill: LIGHT };
  }

  return new TableCell(cellOptions);
}

function table(headers, rows, widths, opts = {}) {
  const headerRow = new TableRow({
    tableHeader: true,
    cantSplit: true,
    children: headers.map((h, i) => makeCell(h, widths[i], { header: true }))
  });

  const body = rows.map((row, r) => new TableRow({
    cantSplit: true,
    children: row.map((value, i) => makeCell(
      value,
      widths[i],
      { shade: r % 2 === 1, align: opts.align ? opts.align[i] : undefined }
    ))
  }));

  return new Table({
    width: { size: widths.reduce((a, b) => a + b, 0), type: WidthType.DXA },
    columnWidths: widths,
    rows: [headerRow, ...body],
    borders: cellBorders
  });
}

function kvTable(rows, widths) {
  const w = widths || [2600, 7480];
  return new Table({
    width: { size: w[0] + w[1], type: WidthType.DXA },
    columnWidths: w,
    borders: cellBorders,
    rows: rows.map(([key, value]) => new TableRow({
      children: [
        new TableCell({
          width: { size: w[0], type: WidthType.DXA },
          shading: { type: ShadingType.CLEAR, fill: LIGHT },
          margins: { top: 70, bottom: 70, left: 100, right: 100 },
          children: [new Paragraph({
            spacing: { after: 0, line: 240 },
            children: [new TextRun({ text: String(key), size: TABLE, bold: true })]
          })]
        }),
        new TableCell({
          width: { size: w[1], type: WidthType.DXA },
          margins: { top: 70, bottom: 70, left: 100, right: 100 },
          children: [new Paragraph({
            spacing: { after: 0, line: 240 },
            children: [new TextRun({ text: String(value), size: TABLE })]
          })]
        })
      ]
    }))
  });
}

/* ---------- reference resolution ---------- */

const FALLBACK_DOIS = {
  anagun: "10.1080/10919392.2023.2210049",
  bazzan: "10.1080/17452007.2024.2306847",
  ben: "10.1002/mar.22080",
  phabmixay: "10.1017/jmo.2018.73",
  zairi: "10.1108/09544780010341932"
};

async function resolveReferences() {
  const out = [];
  for (const ref of C.refs) {
    let doi = FALLBACK_DOIS[ref.key] || null;

    if (!doi) {
      const url = "https://api.crossref.org/works?rows=1&select=DOI&query.bibliographic=" +
        encodeURIComponent(ref.query);
      const response = await fetch(url);
      const json = await res_json(response);
      const item = json && json.message && json.message.items && json.message.items[0];
      if (item) doi = item.DOI;
    }

    if (!doi) throw new Error("Could not resolve DOI for " + ref.key);
    out.push(ref.text.replace("{{DOI}}", doi));
  }
  return out;
}

async function res_json(response) {
  const text = await response.text();
  try { return JSON.parse(text); } catch (error) { return null; }
}

/* ---------- document ---------- */

async function build() {
  const date = today();
  let tocPages = {};
  try {
    tocPages = JSON.parse(fs.readFileSync(path.join(__dirname, "toc.json"), "utf8"));
  } catch (error) {
    tocPages = {};
  }

  const references = await resolveReferences();

  const toc = [
    ["1", "Document Control and Purpose"],
    ["2", "Business Background and Problem Statement"],
    ["3", "Objectives and Success Metrics"],
    ["4", "Scope"],
    ["5", "Stakeholders and Roles"],
    ["6", "Business and Functional Requirements"],
    ["7", "Assumptions, Constraints and Dependencies"],
    ["8", "Risks, Timeline, Cost-Benefit and Approval"],
    ["9", "Glossary, Open Questions and Revision History"],
    ["", "9.4 References"]
  ];

  const children = [];

  /* ----- cover ----- */
  children.push(
    new Paragraph({
      spacing: { before: 2200, after: 0 },
      children: [new TextRun({ text: "PROJECT 67", size: 20, bold: true, color: NAVY, characterSpacing: 80 })]
    }),
    new Paragraph({
      spacing: { before: 160, after: 0, line: 288 },
      children: [new TextRun({ text: "ApexCloud Customer Complaint", size: TITLE_SIZE, bold: true, color: INK })]
    }),
    new Paragraph({
      spacing: { after: 160, line: 288 },
      children: [new TextRun({ text: "Management System", size: TITLE_SIZE, bold: true, color: INK })]
    }),
    new Paragraph({
      border: { bottom: { style: BorderStyle.SINGLE, size: 12, color: ACCENT, space: 8 } },
      children: []
    }),
    new Paragraph({
      spacing: { before: 260, after: 0 },
      children: [new TextRun({ text: "Business Requirements Document", size: 30, bold: true, color: NAVY })]
    }),
    new Paragraph({
      spacing: { before: 100, after: 0 },
      children: [new TextRun({ text: "Version " + C.meta.version + "   ·   " + C.meta.status + "   ·   " + date, size: 19, color: MUTED })]
    }),
    new Paragraph({ spacing: { before: 900, after: 0 }, children: [] }),
    kvTable([
      ["Prepared by", C.meta.owner],
      ["Submitted to", C.meta.sponsor],
      ["Company", C.meta.company],
      ["Team", "Bulaong, Ruzniel (Project Manager) · Manalo, Rainzel Dane (Business Analysis) · Chan, Camille Meirou (Developer) · Sanchez, Daphne (Tester) · Banquiray, Gian Freddie (Support)"],
      ["Repository", C.meta.repository],
      ["Live demo", C.meta.demo]
    ], [2200, 7880]),
    pageBreak()
  );

  /* ----- contents ----- */
  children.push(
    new Paragraph({
      spacing: { after: 240 },
      children: [new TextRun({ text: "Contents", size: 32, bold: true, color: NAVY })]
    })
  );

  for (const [num, title] of toc) {
    const key = num || "refs";
    const page = tocPages[key] || "—";
    children.push(new Paragraph({
      tabStops: [{ type: TabStopType.RIGHT, position: CONTENT_W, leader: LeaderType.DOT }],
      spacing: { after: 90, line: 264 },
      children: [new TextRun({
        text: (num ? num + "   " : "") + title + "\t" + page,
        size: BODY,
        bold: false
      })]
    }));
  }

  children.push(pageBreak());

  /* ----- 1. document control ----- */
  children.push(
    h1("1. Document Control and Purpose"),
    p("This document states what the business needs from the ApexCloud Customer Complaint Management System (CCMS), version 1.1. It defines the problem, scope, requirements, business rules, data and acceptance criteria. It does not prescribe implementation; the SDD covers design and the UAT document covers testing."),
    p("The intended audience is the business sponsor, project manager, business analyst, developer, tester and support member. Every requirement carries an ID that the SDD and UAT documents reference, so a change in scope can be traced through design, build and test."),
    h2("1.1 Document control"),
    kvTable(C.documentControl),
    h2("1.2 How to read this document"),
    bullet("BR-xxx is a business requirement with a testable acceptance criterion."),
    bullet("NFR-xxx is a non-functional requirement with a measurable target or a stated limitation."),
    bullet("RULE-xx is a business rule that applies across screens."),
    bullet("US-xxx is a user story linked to one or more requirements."),
    bullet("Priority uses MoSCoW: Must, Should, Could, or Won't for this release."),
    bullet("Section 6.9 maps each business requirement (BR-001 to BR-016) to its screens and UAT scenario; NFR coverage is carried in the SDD."),
    p("Requirement IDs are stable. If a requirement is removed, its ID is retired rather than reused.", { before: 60 })
  );

  /* ----- 2. background ----- */
  children.push(
    h1("2. Business Background and Problem Statement"),
    h2("2.1 Background"),
    p("ApexCloud Solutions Inc. provides cloud storage and data management for individuals and small to medium businesses. Its services cover personal storage, business storage, backup and recovery, secure file sharing, and enterprise storage. Support receives complaints about account access, uploads and downloads, storage and file management, backup and recovery, and billing."),
    p("Complaint handling affects whether customers stay and engage again (Cambra-Fierro et al., 2016), and customers who see others receive a response while their own case waits disengage further (Ben & Shukla, 2024). A structured complaint management system gives the organisation one process and a record it can learn from (Zairi, 2000; Phabmixay et al., 2021)."),
    p("The current process is manual and channel-dependent. Complaints arrive by email, chat or through an account manager. A staff member copies the details into a spreadsheet or leaves them in an inbox. There is no shared reference number, no single status, and no reliable history when the customer follows up."),
    h2("2.2 Problem statement"),
    p("ApexCloud has no single, auditable workflow for complaints. Customers cannot see progress, staff cannot triage consistently, and managers cannot see the active workload. The result is duplicate logging, repeated status replies, and a history that disappears when the person who handled the case leaves. A web portal with one intake form, a unique reference and a shared status model removes that ambiguity for the demo scope."),
    h2("2.3 Current state (as-is)"),
    numbered("A complaint arrives by email, chat or through an account manager.", "asIs"),
    numbered("A staff member records it in a spreadsheet or leaves it in an inbox.", "asIs"),
    numbered("No standard reference is issued, so the same issue can be logged twice.", "asIs"),
    numbered("The customer follows up to ask for status.", "asIs"),
    numbered("Closed cases are archived inconsistently and cannot be reported on.", "asIs"),
    h2("2.4 Desired state (to-be)"),
    numbered("The customer signs in and submits one form with category, subject, description, priority and consent.", "toBe"),
    numbered("The system returns a unique reference in {category}-YYYY-NNNN format.", "toBe"),
    numbered("The customer sees only their own complaints, with current status and timeline.", "toBe"),
    numbered("Staff work from one active queue with counts, search and filters.", "toBe"),
    numbered("Staff open a ticket, review its history and update status; every change is recorded.", "toBe"),
    h2("2.5 Business impact"),
    table(
      ["Area", "Current impact", "Measure"],
      [
        ["Cost", "Rework, duplicate logging and manual status replies", "Staff hours per week (baseline to be confirmed)"],
        ["Time", "Customers wait for updates; staff search inboxes for history", "Hours to first response"],
        ["Quality", "Inconsistent categories and priorities; details lost between channels", "Duplicate or lost ticket rate"],
        ["Compliance and risk", "No reliable audit trail for complaint handling", "Tickets with a complete history"],
        ["Customer trust", "No visibility, so customers follow up repeatedly", "Repeat contacts per complaint"]
      ],
      [1800, 4700, 3580]
    ),
    h2("2.6 Process impact"),
    table(
      ["Process or team", "How it changes", "Training or communication"],
      [
        ["Customer support", "One queue, standard statuses and a timeline replace inboxes and spreadsheets", "30-minute walkthrough; UAT script"],
        ["Customers", "Self-service submission and tracking replace status emails", "Login card and a short user guide"],
        ["Management", "Live counts for the active queue replace manual reporting", "Dashboard review during the demo"]
      ],
      [2200, 5000, 2880]
    )
  );

  /* ----- 3. objectives ----- */
  children.push(
    h1("3. Objectives and Success Metrics"),
    p("Targets describe the academic demo. Baselines are recorded as manual or absent because ApexCloud has no tracked complaint process in the demo. Data-driven complaint models show that structured intake and consistent records are the basis for operational improvement (Bazzan et al., 2024)."),
    h2("3.1 Objectives"),
    table(
      ["ID", "Business objective", "Success metric", "Baseline", "Target"],
      C.objectives,
      [900, 2700, 3200, 1680, 1600]
    ),
    h2("3.2 Expected benefits"),
    table(
      ["Benefit", "Type", "Estimate", "How it will be measured"],
      C.benefits,
      [2600, 1600, 3000, 2880]
    )
  );

  /* ----- 4. scope ----- */
  children.push(
    h1("4. Scope"),
    p("Version 1.1 is the web portal that was built and demonstrated. Anything not listed in 4.1 is out of scope, even where it appears in ApexCloud's longer-term plans. The excluded items are listed in 4.2 so they are not assumed to be committed."),
    h2("4.1 In scope"),
    table(["Area", "Deliverable included"], C.inScope, [2200, 7880]),
    h2("4.2 Out of scope for version 1.1"),
    table(["Excluded item", "Reason or future phase"], C.outOfScope, [3600, 6480]),
    h2("4.3 Systems, data and interfaces in scope"),
    table(["System or data source", "In scope?", "Interaction with this project"], C.systems, [3000, 1200, 5880])
  );

  /* ----- 5. stakeholders ----- */
  children.push(
    h1("5. Stakeholders and Roles"),
    p("The project has five team roles plus two groups of end users. The business sponsor approves scope; the business analyst owns this document; the tester derives UAT cases from the acceptance criteria in section 6."),
    h2("5.1 Stakeholders"),
    table(
      ["Stakeholder", "Role or department", "Interest in the project", "Responsibility"],
      C.stakeholders,
      [1800, 2200, 3200, 2880]
    ),
    h2("5.2 RACI matrix"),
    p("R = responsible, A = accountable, C = consulted, I = informed.", { after: 100 }),
    table(C.raci.headers, C.raci.rows, [2400, 1280, 1280, 1280, 1280, 1280, 1280])
  );

  /* ----- 6. requirements ----- */
  children.push(
    pageBreak(),
    h1("6. Business and Functional Requirements"),
    p("Priority uses MoSCoW. Every requirement has an ID; the SDD references the same IDs and the UAT document maps test cases back to them. Acceptance criteria are written so a tester can pass or fail them without asking the developer."),
    h2("6.1 Business requirements"),
    table(
      ["ID", "Requirement", "Business rationale", "Priority", "Acceptance criteria"],
      C.brs,
      [850, 3050, 2150, 750, 3280]
    ),
    h2("6.2 Non-functional requirements"),
    table(["ID", "Category", "Requirement"], C.nfrs, [900, 1500, 7680]),
    h2("6.3 User stories"),
    table(
      ["ID", "As a", "I want to", "So that", "Linked requirement"],
      C.stories,
      [800, 1250, 2850, 2900, 2280]
    ),
    h2("6.4 Business rules"),
    table(["ID", "Rule", "Source"], C.rules, [1000, 6980, 2100]),
    h2("6.5 Data requirements"),
    table(
      ["Data item", "Source", "Format", "Volume or frequency", "Sensitivity"],
      C.data,
      [1500, 1500, 3300, 1700, 2080]
    ),
    h2("6.6 Validation and error messages"),
    p("These strings are contractual: the interface must show the exact message for the matching condition.", { after: 100 }),
    table(
      ["Situation", "Message"],
      [
        ["Invalid email", "Enter a valid email address."],
        ["Missing name", "Full name is required."],
        ["Missing category", "Select a complaint category."],
        ["Missing subject", "Subject is required."],
        ["Description under 20 characters", "Describe the issue in at least 20 characters."],
        ["Consent unchecked", "You must confirm before submitting."],
        ["Invalid login", "Invalid email or password. Try again or use a demo account."],
        ["Invalid staff code", "Invalid Staff Authorization Code. (Hint: APEX2026)"],
        ["Duplicate sign-up email", "An account with this email already exists."],
        ["Password under 8 characters", "Password must be at least 8 characters."],
        ["Customer has no complaints", "You have not submitted any complaints yet."],
        ["Customer lookup miss", "No complaint found with that reference number tied to your account."],
        ["Staff filters match nothing", "No complaints match these filters."],
        ["Empty lookup", "Please enter a ticket ID."],
        ["Form summary", "Please fix the highlighted fields before submitting."]
      ],
      [3000, 7080]
    ),
    h2("6.7 Reporting and outputs"),
    table(
      ["Report or output", "Audience", "Content", "Frequency", "Format"],
      C.reports,
      [1700, 1600, 3400, 1400, 1980]
    ),
    h2("6.8 User access"),
    table(["Role", "Can view", "Can create or edit", "Can approve"], C.access, [1400, 3000, 3200, 2480]),
    h2("6.9 Traceability to screens and UAT"),
    p("Screen IDs follow Design-spec.md. The UAT document assigns UAT-xxx identifiers to each case.", { after: 100 }),
    table(
      ["BR", "Requirement", "Primary screen or route", "UAT scenario"],
      C.traceability,
      [850, 2200, 3400, 3630]
    )
  );

  /* ----- 7. assumptions ----- */
  children.push(
    h1("7. Assumptions, Constraints and Dependencies"),
    h2("7.1 Assumptions"),
    ...C.assumptions.map(bullet),
    h2("7.2 Constraints"),
    ...C.constraints.map(bullet),
    h2("7.3 Dependencies"),
    ...C.dependencies.map(bullet),
    h2("7.4 Change management and training"),
    p("Communication plan", { bold: true, after: 80 }),
    table(
      ["Audience", "Message", "When", "Owner"],
      C.communication,
      [2000, 4400, 2000, 1680]
    ),
    p("Training needs", { bold: true, before: 140, after: 80 }),
    bullet("Customers: a five-minute walkthrough of login, submission and tracking."),
    bullet("Staff: a fifteen-minute walkthrough of the dashboard, filters and status changes."),
    bullet("Format: a live demo plus the README and the support document."),
    p("Adoption measures", { bold: true, before: 140, after: 80 }),
    bullet("UAT pass rate against the Must-have requirements."),
    bullet("A demo walkthrough completed without assistance."),
    bullet("No open Critical or High defects at sign-off."),
    h2("7.5 Transition and support"),
    bullet("Handover: repository, README, EDITING.md, Support Document, Vercel project and this BRD."),
    bullet("Post go-live review: after the demo, the team reviews defects, feedback and the next phase.")
  );

  /* ----- 8. risks ----- */
  children.push(
    h1("8. Risks, Timeline, Cost-Benefit and Approval"),
    h2("8.1 Cost-benefit"),
    p("The project is delivered by the team as coursework. There is no cash cost. The value is a working, documented demo and a requirement set that the SDD and UAT can reuse. Effort is measured in team hours, not money."),
    h2("8.2 Risks"),
    table(["Risk", "Likelihood", "Impact", "Mitigation", "Owner"], C.risks.map((row) => [...row, "Project manager"]), [3400, 1100, 900, 3200, 1480]),
    h2("8.3 Timeline"),
    p("The table records the milestone status. The presentation date is set by the school.", { after: 100 }),
    table(["Milestone", "Status", "Owner"], C.milestones, [3400, 2200, 4480]),
    h2("8.4 Approval"),
    p("Sign-off confirms that the requirements in section 6 are complete and agreed for version 1.1.", { after: 100 }),
    new Table({
      width: { size: CONTENT_W, type: WidthType.DXA },
      columnWidths: [3000, 3000, 2080, 2000],
      borders: cellBorders,
      rows: [
        new TableRow({
          tableHeader: true,
          children: [
            makeCell("Approver", 3000, { header: true }),
            makeCell("Role", 3000, { header: true }),
            makeCell("Signature", 2080, { header: true }),
            makeCell("Date", 2000, { header: true })
          ]
        }),
        ...C.approvals.map(([name, role]) => new TableRow({
          cantSplit: true,
          children: [
            makeCell(name, 3000),
            makeCell(role, 3000),
            makeCell(name, 2080),
            makeCell(date, 2000)
          ]
        }))
      ]
    })
  );

  /* ----- 9. glossary ----- */
  children.push(
    h1("9. Glossary, Open Questions and Revision History"),
    h2("9.1 Glossary"),
    table(["Term", "Definition"], C.glossary, [2400, 7680]),
    h2("9.2 Open questions"),
    table(
      ["#", "Open question", "Owner", "Due", "Status"],
      C.openQuestions,
      [500, 5200, 2000, 1380, 1000]
    ),
    h2("9.3 Revision history"),
    table(
      ["Version", "Date", "Author", "Changes"],
      C.revisions.map((row) => [row[0], row[1] === "Draft date" ? "\u2014" : date, row[2], row[3]]),
      [900, 1600, 2200, 5380]
    ),
    h2("9.4 References"),
    p("Sources are cited in sections 2 and 3. Format follows APA 7th edition.", { after: 120 })
  );

  references.forEach((ref) => {
    children.push(new Paragraph({
      indent: { left: 720, hanging: 720 },
      spacing: { after: 140, line: 264 },
      children: [new TextRun({ text: ref, size: 19 })]
    }));
  });

  /* ----- document ----- */
  const doc = new Document({
    creator: "Business Analysis, Project 67",
    title: "ApexCloud CCMS — Business Requirements Document",
    description: "Project 67 BRD, version 1.1",
    styles: {
      default: {
        document: {
          run: { font: FONT, size: BODY, color: INK },
          paragraph: { spacing: { after: 120, line: 276 } }
        },
        heading1: {
          run: { font: FONT, size: H1_SIZE, bold: true, color: NAVY },
          paragraph: { spacing: { before: 360, after: 140 }, keepNext: true, outlineLevel: 0 }
        },
        heading2: {
          run: { font: FONT, size: H2_SIZE, bold: true, color: NAVY },
          paragraph: { spacing: { before: 240, after: 80 }, keepNext: true, outlineLevel: 1 }
        }
      }
    },
    numbering: {
      config: [
        {
          reference: "asIs",
          levels: [{
            level: 0,
            format: LevelFormat.DECIMAL,
            text: "%1.",
            alignment: AlignmentType.START,
            style: { paragraph: { indent: { left: 420, hanging: 420 } } }
          }]
        },
        {
          reference: "toBe",
          levels: [{
            level: 0,
            format: LevelFormat.DECIMAL,
            text: "%1.",
            alignment: AlignmentType.START,
            style: { paragraph: { indent: { left: 420, hanging: 420 } } }
          }]
        }
      ]
    },
    sections: [{
      properties: {
        titlePage: true,
        page: {
          size: { width: PAGE_W, height: PAGE_H },
          margin: { top: 1080, right: 1080, bottom: 1080, left: 1080, header: 720, footer: 720 }
        }
      },
      headers: {
        first: new Header({ children: [new Paragraph({ children: [] })] }),
        default: new Header({
          children: [new Paragraph({
            alignment: AlignmentType.RIGHT,
            border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: BORDER, space: 4 } },
            children: [new TextRun({
              text: "ApexCloud CCMS  ·  Business Requirements Document",
              size: SMALL,
              color: MUTED
            })]
          })]
        })
      },
      footers: {
        first: new Footer({ children: [new Paragraph({ children: [] })] }),
        default: new Footer({
          children: [new Paragraph({
            tabStops: [{ type: TabStopType.RIGHT, position: CONTENT_W }],
            children: [
              new TextRun({ text: "Project 67  ·  BRD v" + C.meta.version, size: SMALL, color: MUTED }),
              new TextRun({ text: "\tPage ", size: SMALL, color: MUTED }),
              new TextRun({ children: [PageNumber.CURRENT], size: SMALL, color: MUTED }),
              new TextRun({ text: " of ", size: SMALL, color: MUTED }),
              new TextRun({ children: [PageNumber.TOTAL_PAGES], size: SMALL, color: MUTED })
            ]
          })]
        })
      },
      children
    }]
  });

  const buffer = await Packer.toBuffer(doc);
  const outPath = path.join(__dirname, "BRD_ApexCloud_CCMS_v1.1.docx");
  fs.writeFileSync(outPath, buffer);
  console.log("WROTE", outPath, buffer.length, "bytes");
}

build().catch((error) => {
  console.error(error);
  process.exit(1);
});
