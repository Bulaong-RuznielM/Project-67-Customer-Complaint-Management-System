# Project 67 — Current State

Last updated: December 8, 2026

This file is the handoff for a fresh agent after context compaction. Read it before changing anything.

## 1. Identity

- Project: Project 67 — Customer Complaint Management System (CCMS)
- Company: ApexCloud Solutions Inc.
- Team: Bulaong, Ruzniel (Project Manager) · Manalo, Rainzel Dane (Business Analysis) · Chan, Camille Meirou (Developer) · Sanchez, Daphne (Tester) · Banquiray, Gian Freddie (Support)
- Sponsor and approver: Bundang, Angelo (instructor)
- Application version: 1.1
- Document version: 1.1

## 2. Where everything lives

| Item | Path |
|---|---|
| Project root | `C:\Users\Admin\Desktop\...\Project 67 - Customer Complaint Management System` |
| Application | `CCMS Full Stack\` |
| Documents | `Documents\` |
| Presentation | `Documents\ApexCloud_CCMS_Presentation_v1.1.pptx` / `.pdf` |
| Document summary | `Documents\ApexCloud_CCMS_Document_Summary_v1.1.pdf` / `.pptx` |
| Document build sources | `Documents\_build\` |
| Repository | https://github.com/Bulaong-RuznielM/Project-67-Customer-Complaint-Management-System (private) |
| Live demo | https://project-67-apexcloud-ccms.vercel.app |
| Vercel project | `project-67-apexcloud-ccms` (team RMB, `team_4msAUzZxiDyjIK92KSxECZoE`) |

## 3. Application state

The app is a static single-page application with no build step and no server.

- Roles: guest, customer, staff.
- Routes: `/login`, `/signup`, `/portal/submit`, `/portal/complaints`, `/portal/complaints/:id`, `/staff/dashboard`, `/staff/tickets/:id`.
- Five categories: ACC, FIL, STR, BAK, BIL.
- Four priorities: Low, Normal, High, Critical.
- Four statuses: Open, In Progress, Resolved, Closed.
- Ticket reference: `{category}-YYYY-NNNN`, for example `ACC-2026-0143`.
- A simulated REST API and a browser localStorage database (`apexcloud.ccms.db.v1`).
- Seeded data: 4 users, 5 tickets, 13 events. Stats after reset: 2 / 2 / 0 / 2.
- Version 1.1 is set in `package.json` (1.1.0), `js/config.js` (`app.version`), the footer, `README.md` and `Design-spec.md`.
- The app is frozen for the presentation. Do not change behavior without a smoke test and a redeploy.

## 4. Documents and presentation

All four documents are version 1.1, in DOCX and PDF, and committed under `Documents/` in the repo.

| Document | File | Pages |
|---|---|---|
| Business Requirements | `BRD_ApexCloud_CCMS_v1.1.docx` / `.pdf` | 15 |
| Software Design | `SDD_ApexCloud_CCMS_v1.1.docx` / `.pdf` | 18 |
| User Acceptance Testing | `UAT_ApexCloud_CCMS_v1.1.docx` / `.pdf` | 12 |
| Support Document | `Support_ApexCloud_CCMS_v1.1.docx` / `.pdf` | 19 |

The presentation is `ApexCloud_CCMS_Presentation_v1.1.pptx` / `.pdf`, 15 slides at 16:9, about 13:30 plus the demo. It has speaker notes on every slide, real app screenshots, and a QR code to the live URL on slide 15. The approved slide plan is `Documents/PPT-PLAN.md`.

The document summary is `ApexCloud_CCMS_Document_Summary_v1.1.pdf` (6 pages, A4 portrait) and `.pptx` (8 slides, 16:9, speaker notes). It condenses the four documents, uses the SDD architecture diagram and one UAT screenshot, and includes the BR-012 trace through all four documents.

All four documents are marked Complete or Completed. The open questions in the BRD and SDD are marked Deferred as future-phase items, not v1 blockers.

`Documents/README.md` is the index. `Documents/_build/` holds the docx-js sources and screenshots.

## 5. Audit status

An independent audit checked all four documents against the repo and the templates. The critical and major findings were fixed:

- Ticket format corrected to `{category}-YYYY-NNNN` with real examples.
- UAT dates replaced "Today"; a reset was added before the stats case; closed-ticket counts corrected; the forced empty state is labelled as a preview; Must-have count corrected to 22; the UAT-011 double-count is explained.
- SDD gained the missing Goals, Users, Assumptions and Constraints, NFR rows in the traceability matrix, a "Depends on" column, a "Version" column, and honest NFR evidence language.
- BRD gained the missing validation messages, milestone status instead of TBD, a risk owner column, and the corrected TOC, tense, sponsor title and open question.
- Support now has Bundang as business owner, the tester in contacts, monitoring marked "not enabled" or "not configured" where true, a corrected promotion table, hardware and software dependency rows, and an environment-specific column.
- UAT defect table has a Test ID column.

Remaining minor items:

- UAT cases do not have a separate Preconditions column. A general note plus the reset step covers it.
- UAT defect rows do not carry a date. They are marked "Pre-UAT".
- BRD milestones show "Completed" and "Presentation day" rather than calendar dates.

## 6. Run and deploy

```bash
cd "CCMS Full Stack"
npm run dev
```

Open http://localhost:3000. The demo accounts are on the login card. Staff code: `APEX2026`.

Every push to `main` deploys to Vercel. Check the deployment state, then open the production URL and run the smoke test: login as customer and staff, submit one ticket, change one status, reset the demo.

Rollback: Vercel Instant Rollback to the previous production deployment. On the Hobby plan only the immediately previous production deployment is eligible, and auto-assignment is disabled after a rollback until a deployment is promoted.

## 7. Rebuild the documents

See `Documents/_build/README.md`. In short:

```bash
cd Documents/_build/brd
npm install docx
node build.js

cd ../docs
npm install docx
node build-sdd.js
node build-uat.js
node build-support.js
```

Convert to PDF with Word COM. Kill headless `WINWORD` processes first. Use `SaveAs2` with a string path. If headings move, update the `*toc.json` files and rebuild so the printed TOC matches.

## 8. Decisions to keep

- Static SPA over Next.js and PostgreSQL: Vercel cannot persist a fake server database, and the demo must run without paid services.
- localStorage for persistence, with a seeded reset.
- Bundang, Angelo is the Business Sponsor and approver. He is not a document author and the template's "@Angelo" tag is not used.
- The documents use the ApexCloud brand and the same visual system as the BRD.
- The app was frozen for the presentation; only the version label was bumped to 1.1.

## 9. Traps

- Do not run multiple Word COM conversions at once. Kill leftover `WINWORD` processes.
- Vercel Hobby keeps static runtime logs for one hour and has no native uptime alerts.
- localStorage is per origin and about 5 MiB. Clearing site data removes the demo data.
- `?state=empty` and `?state=no-results` are preview states, not real data states.
- The BRD, SDD and UAT all use the same BR-001 to BR-016 and UAT-001 to UAT-030 IDs. Keep them aligned if anything changes.
- The Design-spec is the SDD-style handoff. The Penpot file is low-fidelity and is not the production skin.

## 10. Next actions

- Review the documents, especially the UAT results.
- Check the typed signatures and dates in the BRD, SDD and UAT approval blocks. Wet signatures are only needed if the school requires them.
- Rehearse the presentation. The deck is built; check the speaker notes and the demo handoff.
- Rehearse the 8-slide document summary if the professor wants a shorter document-only walkthrough.
- Open the PPTX once in PowerPoint to confirm the fonts, the speaker notes and the QR code against the live URL.
- If the school requires a separate UAT execution sheet, assign the official UAT IDs there.
