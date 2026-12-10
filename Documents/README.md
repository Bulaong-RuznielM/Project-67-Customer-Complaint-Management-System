# Project 67 Documents

Four documents, one presentation, a presentation guide and a process flow for the ApexCloud Customer Complaint Management System (CCMS), version 1.1. Each document is provided as an editable DOCX and a print-ready PDF. The deck is provided as PPTX and PDF.

| Document | File | Pages | Status | Purpose |
|---|---|---|---|---|
| Business Requirements | `BRD_ApexCloud_CCMS_v1.1.docx` / `.pdf` | 15 | Complete | What the business needs, scope, 16 requirements with acceptance criteria, data, risks, approval |
| Software Design | `SDD_ApexCloud_CCMS_v1.1.docx` / `.pdf` | 19 | Complete | Architecture, components, data model, APIs, workflows, NFR design, deployment, traceability, screenshots |
| User Acceptance Testing | `UAT_ApexCloud_CCMS_v1.1.docx` / `.pdf` | 12 | Completed | 30 executed test cases, results, defect log, summary, sign-off |
| Support Document | `Support_ApexCloud_CCMS_v1.1.docx` / `.pdf` | 19 | Completed | Support model, incident handling, troubleshooting, runbook, escalation, user manual, installation, backout, release management |

UAT-012 and UAT-013 were re-executed on the final build on 10 December 2026. The validation evidence reflects the read-only name and email fields: four errors on the normal form, and the profile-email error through the forced `?state=invalid` preview.

## Presentation

| File | Slides | Run time | Covers |
|---|---|---|---|
| `ApexCloud_CCMS_Presentation_v1.1.pptx` / `.pdf` | 15 | About 15:00 plus the demo | The four documents and the working portal, with speaker notes and a QR code to the live demo |

The deck is 16:9. Speaker notes are on every slide. It uses the live app screenshots from `_build/deck/assets/` and `_build/docs/screenshots/` and opens with the team and the deployed URL.

## Presentation guide

| File | Format | Length | Use |
|---|---|---|---|
| `Presentation_Guide_ApexCloud_CCMS_v1.1.pdf` / `.docx` | A4 portrait | 6 pages | Run of show, two-minute demo script, fallbacks, panel answers, pre-flight checklist and file map |

The guide is the rehearsal copy, not a fifth assignment document. It repeats the deck timings on purpose so the presenter can work from one page.

## Process flow

| File | Format | Length | Use |
|---|---|---|---|
| `Process_Flow_ApexCloud_CCMS_v1.1.pptx` / `.pdf` | Portrait, 8.5 × 11 in | 5 pages | Access, customer and staff flowcharts, plus industry alignment and the screen guide |

The flowcharts use the real routes and status names. Deferred steps such as assignment, SLA and notifications are marked as future, not drawn as current features.

## Document summary

| File | Format | Length | Use |
|---|---|---|---|
| `ApexCloud_CCMS_Document_Summary_v1.1.pdf` | A4 portrait | 6 pages | Short handout that summarizes the four documents |
| `ApexCloud_CCMS_Document_Summary_v1.1.pptx` | 16:9 | 8 slides | Short presentation version, with speaker notes |

Both summarise the same four documents; the PDF adds the document index, group results and entry/exit criteria, and the deck adds a traceability slide. They include the SDD architecture diagram and one UAT screenshot, and close with what is complete and what is deferred.

## Source of truth

- Application: `..\CCMS Full Stack\`
- Live demo: https://project-67-apexcloud-ccms.vercel.app
- Repository: https://github.com/Bulaong-RuznielM/Project-67-Customer-Complaint-Management-System

The documents describe the app as built: a static single-page application with a simulated API and a browser localStorage database. They do not claim a server, a production database, email, file upload, analytics, assignment or escalation.

## Version

All four documents, the presentation, the document summary, the presentation guide, the process flow and the application are version **1.1**. The app footer, `package.json`, `js/config.js` and the documents now agree.

## Sign-off

Bundang, Angelo is recorded as Business Sponsor and approver. He is not listed as a document author or template tag.

## Before submission

- Check the milestone status table in the BRD. Completed items are marked, and the demo is listed as "Presentation day".
- The BRD, SDD and UAT approval tables contain typed names and the document date. Check them before printing. Wet signatures are only needed if the school requires them.
- If the school requires a separate UAT execution sheet, assign the official UAT IDs there.
- Check the school's cover requirements (course, section, date) if they differ from the covers used here.
- Open the DOCX files once in Word to confirm the page count and the table layout before printing.
- Open the PPTX once in PowerPoint to confirm the fonts, the speaker notes and the QR code. The QR code points to https://project-67-apexcloud-ccms.vercel.app.
- Open the summary PDF and the 8-slide summary PPTX once to confirm the page breaks and the screenshot captions.

## Regenerating

The documents were generated with `docx` from the content files in the build workspace. Edit the DOCX directly for small changes. For structural changes, keep the same section order and table layout. The presentation guide is built with `node build-guide.js` in `_build/docs/` and converted with `docx-to-pdf`.
