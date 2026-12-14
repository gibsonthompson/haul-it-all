# Phase 4 Service Area Rewrite

This change starts from `7a11d89`, the tip of [draft PR #2](https://github.com/gibsonthompson/haul-it-all/pull/2). It rewrites all 25 existing service-area detail routes and updates the directory that links to them. The detail-page URL, name, order, grouping and default junk-removal quote selection carry forward for each entry.

The old template repeated same-day scheduling, flat prices, tonnage and disposal promises. It also listed unverified neighborhoods and described public facilities as destinations for company loads. The rewrite gives each page a sourced local decision, a project preparation note, a relevant service link and a distinct question. It uses the accepted form and request contract from the earlier phases. Listings invite customers to confirm availability for the project address. They make no claim of a city office, approved vendor status or the use of a particular public disposal site.

## Official Source Register

Checked December 13, 2026. The city, county, utility or town document is the source for the public information. Facility eligibility, provider authorization and municipal boundaries are worth checking at the property level. The handoff lists locations, and Haul It All’s current availability, approvals and coverage by service still need confirmation from the operator.

| Area | Decision Featured | Official Reference |
|---|---|---|
| `/service-areas/alpharetta` | Check The City’s Bulky Waste List First | [Alpharetta Bulky Waste Pickup](https://www.alpharetta.ga.us/bulky-waste-pickup?contentId=a9c899d6-477f-4c8b-9052-dfc4d11d8a8e) |
| `/service-areas/roswell` | Sort Remodel Debris Before Going To The Transfer Station | [Roswell Transfer Station Rules](https://www.roswellgov.com/government/departments-division/environmental-public-works/garbage-sanitation/roswell-transfer-station/) |
| `/service-areas/johns-creek` | Start With The Hauler For Your Address | [Johns Creek Green Guide](https://johnscreekga.gov/app/uploads/2024/03/green-guide.pdf#page=4) |
| `/service-areas/sandy-springs` | Check Your Building’s Provider And Loading Rules | [Sandy Springs Garbage & Recycling](https://www.sandyspringsga.gov/garbage-recycling/) |
| `/service-areas/dunwoody` | Use DeKalb’s Collection Guidance For Household Waste | [Dunwoody Sanitation & DeKalb County Links](https://www.dunwoodyga.gov/government/sanitation-dekalb-county) |
| `/service-areas/marietta` | Arrange Municipal Large-Item Pickup First | [Marietta Large Item Pickup Guidance](https://www.mariettaga.gov/407/Solid-Waste) |
| `/service-areas/duluth` | Mattresses Need A Different Plan From City Drop-Off | [Duluth Public Works Dumpster Information](https://www.duluthga.net/services/public_works/solid_waste___recycling/dumpster_information.php) |
| `/service-areas/norcross` | Check Norcross’s Limit For A Scheduled Bulk Item | [Norcross Sanitation & Solid Waste](https://www.norcrossga.net/263/Sanitation-Solid-Waste) |
| `/service-areas/lawrenceville` | Request Bulk Collection Apart From Regular Trash | [Lawrenceville Utilities Large Item Pick-Up](https://www.lawrencevilleutilities.com/253/Large-Item-Pick-up-Service) |
| `/service-areas/woodstock` | Contact The City’s Residential Provider Before A Larger Setout | [Woodstock Sanitation & Recycling](https://www.woodstockga.gov/services/garbage_recycling.php) |
| `/service-areas/sugar-hill` | Distinguish Household Brush From Contractor Debris | [Sugar Hill Yard & Leaf Debris Collection](https://cityofsugarhill.com/services/public-works/yard-leaf-debris-collection/) |
| `/service-areas/gainesville` | Make Arrangements Before Setting Out An Appliance | [Gainesville Solid Waste & Special Pickup FAQ](https://www.gainesville.org/243/Solid-Waste) |
| `/service-areas/flowery-branch` | Know What The Falcon Parkway Compactor Is For | [Hall County Flowery Branch Compactor](https://www.hallcounty.org/Facilities/Facility/Details/Flowery-Branch-Compactor-36) |
| `/service-areas/oakwood` | Oakwood Has A Separate Household Item Request Form | [Oakwood Trash Collection & Household Item Requests](https://www.cityofoakwood.net/city_services/trash_collection___recycling.php) and [Hall County Compactor Locations & Accepted Materials](https://www.hallcounty.org/364/Solid-Waste-Collection-Landfill-Division) |
| `/service-areas/buford` | Keep Contractor Materials Out Of City Curbside Piles | [Buford Residential Sanitation](https://www.cityofbuford.com/sanitation-department/residential-sanitation) |
| `/service-areas/braselton` | Use The Project Address To Identify The Jurisdiction | [Town Of Braselton Building Permit Application](https://cms2.revize.com/revize/braseltonga/document_center/Planning/Building/Building%20Permit%20App.pdf) |
| `/service-areas/cumming` | City Limits Matter For Cumming Yard Debris Pickup | [City Of Cumming Streets Department](https://www.cityofcumming.net/streets) |
| `/service-areas/suwanee` | Ask Your Suwanee Sanitation Provider About Bulky Items | [Suwanee Sanitation Services](https://www.suwanee.com/services/welcome-to-the-neighborhood/sanitation-services) |
| `/service-areas/dawsonville` | Separate Transfer Station Loads From Excluded Materials | [Dawson County Solid Waste & Recycling](https://www.dawsoncountyga.gov/293/Solid-Waste-Recycling) |
| `/service-areas/clermont` | Check Clermont’s Map Before Planning A Teardown | [Clermont Official Zoning Map](https://www.clermontga.com/sites/default/files/uploads/planning-and-zoning-ordinance-2019-with-amendments.pdf#page=38) |
| `/service-areas/lula` | Confirm Hall County Eligibility At The Lula Compactor | [Hall County Lula Compactor Eligibility](https://www.hallcounty.org/facilities/facility/details/Lula-Compactor-38) |
| `/service-areas/murrayville` | Check The Thompson Bridge Road Site’s Item List | [Hall County Murrayville Compactor](https://www.hallcounty.org/Facilities/Facility/Details/Murrayville-Compactor-39) |
| `/service-areas/dahlonega` | City Garbage Service Excludes Large Household Items | [Dahlonega Garbage Service](https://www.dahlonega.gov/departments/garbage/) |
| `/service-areas/jefferson` | The City’s Cart Program And County Drop-Off Are Separate | [Jackson County Solid Waste & Transfer Station](https://www.jacksoncountygov.com/344/Solid-Waste) and [Jefferson Garbage Pick-Up & Recycling](https://www.jeffersonga.gov/272/Garbage-Pick-up-Recycling) |
| `/service-areas/hoschton` | Check With Hoschton’s Building Department About The Structure | [Hoschton Building Department Directory](https://www.cityofhoschton.com/m/directory/department?did=17) |

Shell requests reached 23 of the 27 official source links with HTTP 200. Gainesville, Dunwoody, Suwanee and the additional Jefferson city resource returned HTTP 403 to direct shell requests. The research browser retrieved the official pages and confirmed the published information. The pages link to those public references.

Gainesville, Oakwood and Flowery Branch led the editorial pass because the business brief identifies the Lake Lanier and South Hall area as a priority. Buford, Sugar Hill, Cumming and Suwanee followed. Search Console, analytics, conversion data and current operation records were unavailable, so prioritization is an editorial choice rather than a demand claim.

The directory continues to expose all 25 links in its two established geographic groups. City pages keep `#quote` and the `Junk Removal` default. The quote component, endpoint, API payload fields and notification pipeline are outside the diff. JSON-LD describes the provider and the named area as a place, including Murrayville, without assigning a municipality or a single county to cross-county places.

Rollback is a revert of this PR. It restores the Phase 3 city copy and directory while keeping the service detail milestone in place.

The [City of Lula council packet](https://www.cityoflula.com/media/361#page=2) identifies city residents in both Hall and Banks counties. The Hall County compactor’s residency restriction is verified separately from that boundary reference.

## Verification

The production Vercel build passed for source commit `2f6adac`. Direct requests to the Gainesville, Duluth and Braselton routes on that preview returned the Vercel sign-in gate and `X-Robots-Tag: noindex`.

The local React render of the current city route and directory components returned all 25 detail pages and the directory. A route audit verified headings, unique titles and descriptions, canonicals, Open Graph URLs, structured data, official references, FAQ parity, quote anchors, the default quote selection and internal links against the existing route inventory. The CSV records the rendered city checks.

The Phase 3 compiled quote handler passed fixture checks for validation, honeypot, insertion, photo limits, partial upload failure and SMS failure. The handler, form and downstream notification code have identical source in Phase 4. The checks used fixtures without sending production leads or notifications.

Chromium checked all 25 locally rendered city pages at 320, 375, 768, 1024 and 1440 CSS pixels. No page overflow or clipped H1 was detected. The city evidence, two quote links, default service and interactive FAQ passed for each page. Automated axe checks for WCAG 2.0 and 2.1 A and AA found no violations at 375 pixels. The screenshots compare Phase 3 production HTML with the Phase 4 local component render for Gainesville, Oakwood, Roswell and Braselton. [Desktop comparison](seo-audit/phase-4-desktop.jpg) · [Mobile comparison](seo-audit/phase-4-mobile.jpg)

Browser quote tests on Gainesville, Braselton, Roswell and Norcross passed service changes, keyboard navigation, invalid input, exact city page tracking, mocked failure and retry, and duplicate-submit protection. The Gainesville test also checked the six-photo limit.
