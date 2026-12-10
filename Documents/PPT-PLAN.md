# Presentation Plan — ApexCloud CCMS

**Deck:** one combined 16:9 PPTX
**Audience:** Project 67 panel
**Length:** about 15 minutes plus a short live demo
**Version covered:** 1.1
**Live demo:** https://project-67-apexcloud-ccms.vercel.app

## Narrative

The deck is about the working portal. The documents get three slides, then a reminder at the close.

1. **Slides 2 to 3:** what was built, and the problem it answers.
2. **Slides 4 to 10:** the portal, role by role: access, submission, tracking, the staff queue, triage, the edge states, responsive.
3. **Slides 11 to 13:** the design decision, the test record and the scope limits.
4. **Slides 14 to 15:** live demo handoff and close.

The eight-slide Document Summary covers the four documents in detail. This deck does not repeat it.

## Slide-by-slide

| # | Slide | What it says | Visual | Time |
|---|---|---|---|---|
| 1 | Title | ApexCloud CCMS, Project 67, team, version 1.1, live URL | Brand block, large title, team by role | 0:30 |
| 2 | What we built | The portal in one sentence, then 16 requirements, 30 test cases, two roles; the four documents and what each proves | Three stat cards and four document rows | 1:00 |
| 3 | The problem | Duplicate logs, unknown status, no audit trail. The fix is one reference both sides can quote | Three cards and a closing line | 0:45 |
| 4 | Users and access | Guest, customer, staff. Route guard, API check, ownership 404, staff code, 8-hour session | Access table | 1:00 |
| 5 | Submit a complaint | Profile prefilled, category and priority, description and consent, four inline validation errors, reference returned | Submit form screenshot, four steps | 1:30 |
| 6 | Track it | Own tickets newest first, closed tickets stay visible, lookup by reference | My Complaints and customer detail screenshots | 1:00 |
| 7 | Staff queue | Stats over active tickets, search three fields, combined filters, closed leaves the queue | Staff dashboard screenshot, four points | 1:30 |
| 8 | Triage | Status change is the audit trail: actor, time, new status; same status writes nothing | Staff detail screenshot, three points | 1:30 |
| 9 | Edge states | Validation errors, customer empty state, staff no-results; each one is a test case | Three screenshots | 1:00 |
| 10 | Responsive | 860 px cards, 640 px sheet, one codebase | Mobile dashboard screenshot | 0:45 |
| 11 | Design | Four layers in one tab; why a static SPA | SDD architecture diagram | 1:30 |
| 12 | Testing | 30 cases, 30 passes, 22 Must-have, 0 open; two defects found and fixed | Four stats and two defect cards | 1:00 |
| 13 | Scope | What it does not do, and what is deferred | Two columns | 0:45 |
| 14 | Live demo | Customer then staff, two minutes; QR and URL | QR code and steps | 0:30 |
| 15 | Close | Questions; the portal, the documents, one requirement set | Navy closing slide | 0:30 |

Total speaking time is about 14:45. Add the live demo and questions on top.

## Demo choreography

The deck carries the screenshots, so the demo is optional and can fail safely.

- After slide 13, switch to the live app if the network is stable.
- Customer: login, submit a ticket, note the reference, open My Complaints.
- Staff: login, find the new ticket, change status to In Progress, show the timeline event.
- Return to slide 14 for the QR and URL, then close.
- No comment step; the app has no comment UI
- If the live app fails, stay on slides 5 to 10. The screenshots carry the same story.

## Design system

- 16:9, 13.333 by 7.5 inches.
- Background `#E7ECEF`; content cards white; accent `#A3CEF1`; primary `#274C77`; text `#141200`; muted `#5C6B7A`; border `#D1D9E0`.
- Type: Arial. Titles 30 to 32 pt navy, body 12 to 15 pt, captions 9.5 to 11 pt muted. Body text runs smaller only where the content is dense; check it at projection size.
- Section label 10 pt uppercase steel at the top left.
- Footer: "Project 67 · ApexCloud CCMS" left, slide number right.
- No animations, no clip art, no emoji. One idea per slide. No decorative accent bars.
- Screenshots sit directly on the background; desktop captures are 1440 by 1024, mobile is 393 by 852.
- Every data slide carries a small source line, for example "Source: UAT v1.1, 30 cases".

## Speaker notes

Every slide gets 2 to 4 sentences of speaker notes: the point, the evidence, and the transition. The notes are written for a 15 minute delivery, not a script to read word for word.

## Assets

- Architecture diagram from the SDD.
- Screenshots: login, submit, submit-validation, complaints, complaints-empty, customer-detail, staff-dashboard, dashboard-no-results, staff-detail, mobile-dashboard.
- QR code to the live URL.

## Build decisions

1. The app-first flow was approved: three document slides, then the portal.
2. Team names and roles are as shown on slide 1.
3. Presentation date: December 2026.
4. The QR code to the live demo is included on slide 14.
5. No school template was supplied, so the deck uses the ApexCloud brand.
6. The Document Summary remains the document walkthrough, so this deck does not duplicate it.

## Final check

- 15 slides, 16:9, speaker notes on every slide.
- QR code decodes to https://project-67-apexcloud-ccms.vercel.app.
- The PPTX passes the OOXML validation script.
- The PDF export has 15 pages.
