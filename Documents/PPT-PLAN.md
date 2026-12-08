# Presentation Plan — ApexCloud CCMS

**Deck:** one combined 16:9 PPTX
**Audience:** Project 67 panel
**Length:** 10 to 15 minutes including the live demo
**Version covered:** 1.1
**Live demo:** https://project-67-apexcloud-ccms.vercel.app

## Narrative

One deck, two halves:

1. **The documents** (slides 2 to 10): what the business needed, how it was designed, how it was tested and supported.
2. **The working portal** (slides 11 to 13): the actual customer and staff flows, with screenshots and a live demo.

The closing slides cover future work and lessons. The deck does not repeat the documents page by page. Each document gets one slide with the decision that matters.

## Slide-by-slide

| # | Slide | What it says | Visual | Time |
|---|---|---|---|---|
| 1 | Title | ApexCloud CCMS, Project 67, team, version 1.1, live URL | Brand block, large title, team by role | 0:30 |
| 2 | At a glance | 16 requirements, 30 UAT cases, 100% pass; Part 1 documents, Part 2 working portal | Three stat cards and a two-part agenda | 0:30 |
| 3 | The problem | Complaints arrive by email, chat and spreadsheets. No shared reference, no status, no history. | Two-column before/after, numbered pain points | 1:00 |
| 4 | Scope | In v1: portal, roles, tickets, status, timeline, responsive. Out: omnichannel, NLP, assignment, SLA, surveys, analytics | Two columns, check and dot lists | 1:00 |
| 5 | Users and access | Guest, customer, staff. Route guards, ownership scoping, staff code APEX2026 | Access table with routes and permissions | 0:45 |
| 6 | Requirements | 16 BRs with MoSCoW and acceptance criteria; six core capabilities; every BR traced to UAT | Six requirement cards and a traceability strip | 1:00 |
| 7 | Architecture | Four browser layers, simulated API, localStorage; Vercel and GitHub; why static SPA | The SDD architecture diagram, full height | 1:30 |
| 8 | Data and status flow | Ticket ID format, Open to In Progress to Resolved to Closed, timeline events, closed archive | Lifecycle diagram and a ticket ID callout | 1:00 |
| 9 | Testing | 30 cases, 30 passed, 22 Must-have, 0 open defects; two pre-UAT defects found and fixed | Four metrics and two labelled defect notes | 1:30 |
| 10 | Support | Tier 1 to 3, P1 and P2 targets, rollback, backup limits, known Vercel Hobby constraints | Tier columns and a known-limits box | 1:00 |
| 11 | Customer walkthrough | Submit, reference, track. Screenshots of the form and My Complaints | Two screenshots, three steps underneath | 1:30 |
| 12 | Staff walkthrough | Dashboard, filters, detail, status update. Screenshots of the dashboard and detail | Two screenshots, three steps underneath | 1:30 |
| 13 | Responsive | Table becomes cards, modal becomes a sheet; mobile dashboard | Phone screenshot and three breakpoint notes | 0:45 |
| 14 | Future work | Omnichannel intake, NLP triage, assignment, SLA, surveys, analytics, real storage | Two-column list of six deferred items | 1:00 |
| 15 | Close | Three handoff notes, live URL and QR, Q&A | Three notes and a QR code | 0:30 |

Total speaking time is about 13:30, leaving a buffer for the live demo and questions.

## Demo choreography

The deck carries the screenshots, so the demo is optional and can fail safely.

- After slide 12, switch to the live app if the network is stable.
- Customer: login, submit a ticket, note the reference, open My Complaints.
- Staff: login, filter the queue, open the new ticket, change status to In Progress, show the timeline.
- Return to slide 13, then close.
- If the live app fails, stay on slides 11 to 13. The screenshots carry the same story.

## Design system

- 16:9, 13.333 by 7.5 inches.
- Background `#E7ECEF`; content cards white; accent `#A3CEF1`; primary `#274C77`; text `#141200`; muted `#5C6B7A`; border `#D1D9E0`.
- Type: Arial or Segoe UI. Titles 30 to 32 pt navy, body 12 to 15 pt, captions 9.5 to 11 pt muted. Body text runs smaller only where the content is dense; check it at projection size.
- Section label 10 pt uppercase steel at the top left.
- Footer: "Project 67 · ApexCloud CCMS" left, slide number right.
- No animations, no clip art, no emoji. One idea per slide.
- Screenshots sit on white cards with a 1 pt border. Desktop captures are 1440 by 1024; mobile is 393 by 852.
- Every data slide carries a small source line, for example "Source: UAT v1.1, 30 cases".

## Speaker notes

Every slide gets 2 to 4 sentences of speaker notes: the point, the evidence, and the transition. The notes are written for a 10 to 15 minute delivery, not a script to read word for word.

## Assets

- Architecture diagram from the SDD.
- Screenshots: login, submit, complaints, staff dashboard, staff detail, mobile dashboard.
- QR code to the live URL.

## Build decisions

1. The 15-slide flow was approved.
2. Team names and roles are as shown on slide 1.
3. Presentation date: December 2026.
4. The QR code to the live demo is included on slide 15.
5. No school template was supplied, so the deck uses the ApexCloud brand.

## Final check

- 15 slides, 16:9, speaker notes on every slide.
- QR code decodes to https://project-67-apexcloud-ccms.vercel.app.
- The PPTX passes the OOXML validation script.
- The PDF export has 15 pages.
