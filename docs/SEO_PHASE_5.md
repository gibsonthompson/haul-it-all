# Phase 5 Guide Rewrite

The baseline was `f57fd40` on [Phase 4 draft PR #3](https://github.com/gibsonthompson/haul-it-all/pull/3). Phase 5 updates eight existing guides, including the trailer-fit guide because it repeated the same unsupported capacity, weight and multiple-load claims. This branch keeps all existing guide URLs and legacy size redirects. Each guide has the same `#quote` anchor and initial service choice as its baseline.

| Existing route | Job the guide helps the customer do | Quote default |
| --- | --- | --- |
| `/junk-removal-cost` | Send a comparable list with item count, carry route, parking and specialty handling | Junk Removal |
| `/dumpster-rental-cost` | Compare delivery and pickup, dates, materials and weight terms | Dumpster Rental |
| `/junk-removal-vs-dumpster-rental` | Decide who loads, where debris waits and whether a trailer can be placed | Junk Removal |
| `/dumpster-weight-limits` | Distinguish usable space, safe payload and any weight term in the quote | Dumpster Rental |
| `/what-can-go-in-a-dumpster` | Identify what needs approval or a separate collection route before loading | Dumpster Rental |
| `/how-to-prepare` | Prepare the item list, carry route, delivery approach and site access | Junk Removal |
| `/where-does-junk-go` | Match items to public or donation options and check the governing rules | Junk Removal |
| `/what-size-dumpster` | Check project fit, placement and access for the existing 16-foot trailer | Dumpster Rental |

## Claim Changes And Sources

- Removed unverified price ranges, volume-only junk pricing, flat-rate and no-fee promises, included tonnage and fixed overages. The published guides explain how to scope a project and what to confirm in a quote. A public facility’s rate does not establish a company rate.
- Removed unverified sizing, driveway clearance, surface protection, typical fill, repeat-load and cleanup promises. The business profile establishes one 16-foot dump trailer. Internal dimensions, usable volume, payload, material limits, rental terms and exact service availability still require operator confirmation.
- Replaced blanket claims about donation, recycling, receipts and facility usage. Goodwill lists donation conditions for furniture and household goods. Hall County’s public landfill limits loads by county of origin, and Roswell’s transfer station limits eligible construction debris to city residents. Hall County’s electronics list distinguishes flat-screen equipment from tube sets. [Goodwill item guidelines](https://goodwillng.org/ways-to-support/donate-goods/items-we-do-and-dont-accept/) · [Hall County landfill](https://www.hallcounty.org/364/Solid-Waste-Collection-Landfill-Division) · [Hall County electronics](https://www.hallcounty.org/1369/Electronics) · [Roswell transfer station](https://www.roswellgov.com/government/departments-division/environmental-public-works/garbage-sanitation/roswell-transfer-station/)
- EPA guidance informs the separate paths for household chemicals, lithium-ion batteries and appliances that use refrigerants. Gainesville requires residents to arrange appliance pickup before placing those items curbside. [EPA household hazardous waste](https://www.epa.gov/hw/household-hazardous-waste-hhw) · [EPA lithium-ion batteries](https://www.epa.gov/recycle/used-lithium-ion-batteries) · [EPA refrigerant appliances](https://www.epa.gov/section608/safe-disposal-procedures-household-appliances-use-refrigerants) · [Gainesville special pickups](https://www.gainesville.org/m/faq?cat=21)
- Compared public search results for Gainesville and North Georgia junk removal pricing and dumpster costs on December 13, 2026. Competitor pricing terms and equipment vary. Their examples informed the quote questions only. Search Console, analytics, transaction data and measured equipment specifications were unavailable. [North Georgia competitor cost guide](https://www.callthejunkguy.com/resources/cost-guide) · [Georgia roll-off competitor cost guide](https://rolloffexpressga.com/dumpster-rental-cost-georgia.html)

The guides use the shared quote form, public shell and FAQ markup. The FAQ content and JSON-LD use the same records. Related links connect existing service hubs and guides and offer an inbound route to the disposal guide. Rollback is a revert of this PR.

## Verification

- Vercel built source commit `9b14a85`. The tested cost, materials and disposal URLs on the protected preview redirected to sign-in and returned `X-Robots-Tag: noindex`. The standard local `npm run build` had yet to finish during verification.
- All eight updated guide components were rendered locally with React using the established site stylesheet and the shared hydrated quote form. Each returned HTTP 200. The rendered audit checked headings, unique titles and descriptions, canonicals, Open Graph metadata, FAQ parity, inbound and internal links, quote anchors and initial service choices against the existing 62-route inventory. The five permanent legacy route declarations and their fit guide destination were also checked. [Route audit CSV](seo-audit/phase-5-routes.csv)
- Chromium checked all eight guides at 320, 375, 768, 1024 and 1440 CSS pixels for overflow and clipped headings. The quote anchor and FAQ controls passed. Automated axe checks covering WCAG 2.0 and 2.1 A and AA reported zero violations at 375 pixels. Full-page screenshots were captured at 375 and 1440 pixels for every guide. The comparisons below show four guides. [Desktop comparison](seo-audit/phase-5-desktop.jpg) · [Mobile comparison](seo-audit/phase-5-mobile.jpg)
- Eight browser fixtures checked invalid input, keyboard service selection, the submitted guide path, failed submission, retained details, retry and duplicate-submit prevention. The dumpster cost page also exercised the six-photo limit. The unchanged compiled quote handler passed validation, honeypot, insertion, photo limits, partial upload failure and SMS failure fixtures. The tests used mocked requests and fixture data.
