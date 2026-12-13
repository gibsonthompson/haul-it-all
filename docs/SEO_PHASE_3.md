# Phase 3 Service Detail Rewrite

Phase 3 starts from `bc63b0b`, the branch tip for [draft PR #1](https://github.com/gibsonthompson/haul-it-all/pull/1). It covers 16 junk removal and seven dumpster rental detail pages. The existing hub, city, guide, admin and API templates remain outside this change.

## Page Decisions

| Detail route | Main customer decision | Prior claim or gap addressed |
|---|---|---|
| /junk-removal/furniture-removal | See whether bulky furniture can turn through the exit | Fixed prices, damage assurances and receipts |
| /junk-removal/appliance-removal | Identify built-in, stacked or connected equipment before arranging pickup | Disconnection, per-unit pricing and recycling guarantees |
| /junk-removal/mattress-removal | Count the mattress, split foundation, frame and motorized pieces | Blanket acceptance and recycling claims |
| /junk-removal/refrigerator-disposal | Plan refrigerant-containing equipment pickup based on type, condition and access | Guaranteed handling and per-unit fees |
| /junk-removal/hot-tub-removal | Show the base, utility connections and usable exit | Drain, disconnect, cut and clear the pad as a single promise |
| /junk-removal/exercise-equipment-removal | Identify folding equipment, attachments and marked weights | Guaranteed disassembly, disposal and pickup window |
| /junk-removal/piano-removal | Assess instrument type and the exit before agreeing to haul-away | Guaranteed access, handling and damage-free removal |
| /junk-removal/tv-ewaste-disposal | Distinguish flat screens, tube TVs and personal storage devices | Universal electronics recycling and tube TV acceptance |
| /junk-removal/garage-cleanout | Mark keepers and isolate garage chemicals and attached fixtures | Claimed one-visit service, cleanup and fixed rates |
| /junk-removal/estate-cleanout | Agree on rooms, approved items and who can decide | Donation receipts, appraisal expectations and automatic full-home clearing |
| /junk-removal/hoarding-cleanout | Start with an agreed area and disclose unsafe conditions | Unverified confidentiality, comprehensive sorting and cleanup |
| /junk-removal/eviction-cleanout | Confirm authority, distinct units and turnover access | Immediate pickup and assuming all tenant property can be removed |
| /junk-removal/construction-debris-removal | Identify loose materials, dense debris and loading distance | Blanket acceptance, timing and diversion claims |
| /junk-removal/yard-debris-removal | Distinguish cut brush from logs, stumps and material near utilities | Implied tree work and unverified disposal practices |
| /junk-removal/shed-demolition | Assess structure, foundation, attachments and approvals | Broad work scope and automatic debris or foundation removal |
| /junk-removal/trash-removal | Scope one-time pickup of bags, boxes and bulky items | Unverified pricing and diversion guarantees |
| /dumpster-rental/roofing-dumpster | Estimate layers, material and load before tearing off the roof | Roll-off equipment, included tonnage and assumed fit |
| /dumpster-rental/renovation-dumpster | Describe debris by stage and identify dense materials early | Roll-off equipment, fixed terms and blanket acceptance |
| /dumpster-rental/concrete-dumpster | Get material acceptance and a job-specific weight limit first | Unsupported dense-load acceptance and loading quantities |
| /dumpster-rental/cleanout-dumpster | Decide what goes in the trailer and who does the lifting | Assumed one-load fit and rental terms |
| /dumpster-rental/moving-dumpster | Coordinate trailer placement with movers and handover dates | Roll-off equipment and guaranteed rental terms |
| /dumpster-rental/yard-waste-dumpster | Keep brush distinct from wet soil, sod and hardscape | Blanket yard-material acceptance and pricing |
| /dumpster-rental/contractor-dumpster | Coordinate a single rental with trades, jobsite access and deadline | Unverified schedules, delivery alerts and weight assumptions |

The old templates also repeated the same location and scheduling promise, displayed unconditional pricing claims and used a grid of promotional cards. The new templates use visible project-specific scope, preparation, limitations, quote factors and FAQs. Rental pages show an existing equipment image and describe the one 16-foot trailer. Pickup pages put the relevant preparation checklist alongside the heading. Both keep the `#quote` anchor, existing form, fields and service preselection. Service schema uses the region stated in the page copy and keeps the existing provider ID. No redirect was added.

Public sources were checked December 13, 2026

- Hall County publishes site-specific disposal rules for shingles, large concrete and asphalt debris, and yard waste. Its electronics list distinguishes eligible electronics and flat screens from tube televisions. The pages present these as public self-haul resources and make no assertion about the company's disposal destinations. [Hall County solid waste and landfill](https://www.hallcounty.org/364/Solid-Waste-Collection-Landfill-Division), [Hall County recycling](https://www.hallcounty.org/323/Resource-Recovery-Division).
- EPA guidance explains why cooling equipment needs a refrigerant-specific disposal process. The page tells customers to leave refrigerant lines intact and confirm handling. [EPA safe disposal procedures](https://www.epa.gov/section608/safe-disposal-procedures-household-appliances-use-refrigerants).
- Shed teardown directs customers to the building authority for their address. Gainesville provides demolition permit guidance. [City of Gainesville building permits](https://www.gainesville.org/704/Building-Permit).

Payload, material acceptance, rental terms, site-specific coverage, crew equipment and disposal practices still require owner verification. Existing guide and city copy needs its own review. In particular, the fit guide still promises a dump-and-return for whole-home renovation, and some guide and city pages still claim roll-off equipment or fixed tonnage terms. Those claims appear outside the Phase 3 detail URLs. They need correction in the guide and city milestones.

Rollback is a revert of the Phase 3 PR. It restores the prior detail copy while preserving the earlier hub milestone, because this branch changes no route slugs, server operations or database state.

## Verification

- `npm run build` passed in a clean snapshot of the source commit, using the installed lockfile dependencies. The first local build stalled during compilation and was stopped before retrying on the snapshot. Vercel also reported a successful preview deployment.
- The local production server returned HTTP 200 for the same 62 sitemap URLs as the first milestone. The HTML audit passed title and description uniqueness, H1 count, canonical and social URLs, JSON-LD parsing, image alt attributes, internal links and fragments. All five legacy size redirects still go to the fit guide, and invalid detail slugs returned 404. The [Phase 3 route inventory](seo-audit/phase-3-routes.csv) covers the 23 changed routes.
- All 23 rendered detail pages included their quote form, correct canonical service URL and matching visible FAQ and JSON-LD text. The shared quote form, API, admin paths and service identifiers are identical to the Phase 1–2 base. `node scripts/check-quote-fixture.mjs` passed against the compiled API using loopback database fixtures and a simulated SMS failure. No production requests were submitted.
- The existing `npm run lint` script still exits at Next's interactive ESLint setup because the repository has no ESLint configuration.
- Chromium checked all 23 pages at 320, 375, 768, 1024 and 1440 CSS px. Headings fit, no page overflowed horizontally, the correct quote option was preselected and the second FAQ opened. The mobile axe-core checks reported zero WCAG 2/2.1 A or AA violations in the tested views.
- Browser submissions on two pickup and two rental details confirmed the same multipart service and route values, validation, input retention on error, retry and success states, and the duplicate-submit guard. On the roofing detail, the form limited an upload of seven fixture images to six and kept the request within its existing body budget.
- Reviewed before-and-after screenshots for furniture, estate, roofing and concrete at 375 and 1440 CSS px. The local Next image optimizer timed out on the trailer photo. The rental visual checks used the production-generated HTML and CSS with the original repository JPEG served by the test harness. Optimized-image delivery on the protected hosted preview remains unverified. [Desktop comparisons](seo-audit/phase-3-desktop.jpg), [mobile comparisons](seo-audit/phase-3-mobile.jpg).
