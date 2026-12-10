# Project 67 — Current State

Last updated: 10 December 2026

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
| Software Design | `SDD_ApexCloud_CCMS_v1.1.docx` / `.pdf` | 19 |
| User Acceptance Testing | `UAT_ApexCloud_CCMS_v1.1.docx` / `.pdf` | 12 |
| Support Document | `Support_ApexCloud_CCMS_v1.1.docx` / `.pdf` | 19 |

The presentation is `ApexCloud_CCMS_Presentation_v1.1.pptx` / `.pdf`, 15 slides at 16:9, about 15:00 plus the demo. It has speaker notes on every slide, real app screenshots, and a QR code to the live URL on slide 14. The approved slide plan is `Documents/PPT-PLAN.md`.

The document summary is `ApexCloud_CCMS_Document_Summary_v1.1.pdf` (6 pages, A4 portrait) and `.pptx` (8 slides, 16:9, speaker notes). It condenses the four documents, uses the SDD architecture diagram and one UAT screenshot, and includes the BR-012 trace through all four documents.

The presentation guide is `Presentation_Guide_ApexCloud_CCMS_v1.1.pdf` / `.docx` (6 pages, A4 portrait). It holds the run of show, two-minute demo script, fallbacks, panel answers, pre-flight checklist and file map.

The process flow is `Process_Flow_ApexCloud_CCMS_v1.1.pptx` / `.pdf` (5 pages, portrait 8.5 × 11 in). It holds the access, customer and staff flowcharts, the industry alignment table and the screen guide.

All four documents are marked Complete or Completed. The open questions in the BRD and SDD are marked Deferred as future-phase items, not v1 blockers.

`Documents/README.md` is the index. `Documents/_build/` holds the docx-js sources and screenshots.

## 5. Audit status

A full audit re-verified every document, the deck and the summary against the application, the live deployment and each other. It raised 56 findings and fixed all of them: 2 S1, 20 S2, 25 S3, 9 S4. One candidate finding was rejected after its arithmetic failed.

What changed:

- Session storage: the SDD, the Support Document and `docs/DATA-MODEL.md` now describe five used snapshot tables plus the separate `apexcloud.ccms.session.v1` key, instead of presenting `sessions` as a snapshot table.
- UAT-025 records its dependency on UAT-024 and the correct cumulative stats: Open 0, In Progress 3, Resolved 0, Critical 1.
- Support login troubleshooting no longer blames the staff code; the request-log entry says "the newest 12 are shown".
- SDD category labels carry the full "Issues" names; the list route no longer claims a 403 it cannot return; the events route lists attachments; the component "Depends on" cells are corrected.
- Deck: `/register` corrected to `/signup`; the pre-UAT defects are cited to UAT 5.2 instead of the Support Document; source lines corrected; the "22 Must-have" figures are labelled as test cases.
- Summary: "22 must-have" corrected to 12 Must / 3 Should / 1 Could for the requirement set; the staff-detail screenshot is relabelled as the pre-change state; NFRs are no longer described as having acceptance criteria.
- Markdown: the billing search recipe, the `CAT-` ticket shorthand, the "sessions 1" inspector count and the script paths in `docs/EDITING.md` are corrected.
- `uat-toc.json` and `support-toc.json` corrected so every printed contents page matches the rebuilt PDF.
- UAT-001 now covers logout and UAT-012 covers clear-on-input. Both were re-executed against the app and pass.

A pre-presentation recheck on 10 December 2026 found that UAT-012 and UAT-013 still described the pre-read-only form. UAT-012 now tests the four editable required fields; UAT-013 uses the forced `?state=invalid` preview for the read-only profile email. Both were re-executed on the final build and pass, and the UAT figure and deck slide 9 now show the four-error state. The BRD's five TBD due dates were replaced with an em dash, the deck source line and notes were corrected, and the summary p5 group table was realigned to UAT-020/021/022. Signup field errors now clear on input.

Layout: the SDD grew from 18 to 19 pages. BRD 15, SDD 19, UAT 12, Support 19, deck 15, summary 6. Every page-count claim in the README, this file, the summary deck and the summary PDF was updated.

Program changes, approved and verified live:

- `.vercelignore` excludes `Documents/` and `docs/`, so the live site no longer publishes the document set, the developer handoff notes or their build sources.
- Complaint name and email are read-only, matching the technical specification.
- Cross-tab logout no longer resurrects a stale session; lookup works in the forced-empty preview; same-minute timeline events sort correctly; the empty tab strip no longer renders on the login screen.
- Signup field errors now clear on input, matching the complaint form. Deployed in `ecf5ee9`.
- `docs/` was added to `.vercelignore` in `fabc12a`; `/docs/PROJECT-STATE.md` and `/docs/DATA-MODEL.md` now return the SPA fallback instead of markdown.

Known and accepted:

- The three approval blocks carry one shared rebuild date. The Support Document has a cover credit and revision history, not an approval block.
- Course templates were not available, so template compliance is unverified.
- Lighthouse accessibility scored 100 on the live entry screen. The report is in `_audit/reports/LIGHTHOUSE-live-2026-12-10.json`.
- Firefox, Safari, real devices and screen readers remain untested, and both documents say so.

Artifacts from the audit live in `_audit/` at the project root and are not committed.

## 6. Run and deploy

```bash
cd "CCMS Full Stack"
npm run dev
```

Open http://localhost:3000. The demo accounts are on the login card. Staff code: `APEX2026`.

Current app code: `fabc12a`. Every push to `main` deploys to Vercel. Check the deployment state, then open the production URL and run the smoke test: login as customer and staff, submit one ticket, change one status, reset the demo.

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
