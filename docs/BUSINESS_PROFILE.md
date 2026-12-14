# Haul It All | Business Profile & Fact Register
Source: user-provided Claude handoff dated December 13, 2026 and partial GitHub source inspection. Reported facts are not independently verified operationally.

## Current Service-Area Positioning

Lead public-facing copy with Lawrenceville, Gwinnett County and nearby metro Atlanta communities, per Gibson’s update. Retain existing North Georgia area pages as secondary resources. Confirm availability by project address. This is a service focus and provides no evidence of a Lawrenceville office or business address.

## Confirmed by Gibson, December 14, 2026
- Hours: open 7 days, 8 AM to 8 PM (stated as "8 am to 8 pm"; confirm if any day differs).
- Licensed and insured: confirmed. Public copy and footer may say "Licensed & Insured".
- Trailer: Big Tex 14TD (decal visible in owner photo), 16-foot bed, 83 in (6 ft 11 in) wide, 4 ft solid sides. Manufacturer lists up to 16.3 cubic yards with 4 ft sides, 15,400 lb GVWR, about 10,510 lb rated cargo for 14TD-16C4A. Sources: https://www.bigtextrailers.com/trailer/14td and the 2025 14TD spec sheet. Publish volume and dimensions only. Practical per-load weight is limited by the tow vehicle and disposal rules, so weight stays "confirmed at booking" until Gibson sets a number.
- Photos in public/images are Gibson's own job and equipment photos.
- Listing name: "Haul It All Junk Removal and Dumpster Rental" on Google Business Profile and Yelp. Schema name uses it (alternateName "Haul It All"); page titles keep the short brand. The quote API looks up haul_orgs by site.name, so do not change site.name.
- Listing location: Lawrenceville, GA 30043 (no street published). Schema address uses locality, region and ZIP only.
- Family-owned: confirmed.
- Payment: cash, credit cards, Zelle and Venmo.

## Established project context
Brand Haul It All; operator ALJ Management LLC; phone (678) 994-2331, tel:+16789942331; canonical https://choosehaulitall.com; reported Vercel URL https://haul-it-all.vercel.app. Based in Gainesville GA per handoff; confirm actual base before publishing address schema. Services: junk removal, dumpster rental, light demolition. Equipment: one 16-foot dump trailer used as dumpster, no roll-off fleet, no 10/15/20/30/40-yard options, no swap-outs. Do not infer cubic yards from length alone.

Listed coverage (confirm actual availability): Alpharetta, Roswell, Johns Creek, Sandy Springs, Dunwoody, Marietta, Duluth, Norcross, Lawrenceville, Woodstock, Cumming, Suwanee, Buford, Sugar Hill, Braselton, Hoschton, Jefferson, Flowery Branch, Oakwood, Gainesville, Dawsonville, Dahlonega, Clermont, Lula, Murrayville. Lake Lanier is a regional reference, not a separate city. Verify local rules and neighborhoods before publishing.

## Unknown or contradicted claims
- Actual junk removal pricing, minimum, price model, surcharges, payment and quote turnaround.
- Rental price, duration, internal dimensions, usable capacity, payload, included tonnage, overage, placement protection, heavy material rules and extensions.
- Existing copy promises same-day/next-day, always same-week, flat pricing, donation receipts, sorting every load, licensed/insured, uniformed crews, cleanup, hours Mon-Sat 7–19, and driveway fit. Verify before retaining as unconditional claims. Use conditional wording or omit unsupported claims.
- Existing shared site.js advertises same-day trailer swaps; explicitly contradicted by handoff. Remove across public copy, FAQs, guides, schema and llms.txt. Do not replace with a different unsupported promise.
- Demolition scope, structural work, permits, utility disconnect, hazardous materials, concrete/pool/garage removal: confirm actual scope; never imply hazardous abatement or structural capability without evidence.
- GBP URL, other official profiles, real reviews, photo provenance, license/insurance evidence and disposal practices. No fake proof. Existing bear logo resembles Grateful Dead artwork per handoff; flag for original commissioned replacement, do not redesign without approval.

## Technical context
Repo https://github.com/gibsonthompson/haul-it-all; main reportedly auto-deploys Vercel. Handoff commit ad0724c is historical; fetch actual HEAD. Branch seo-website-rebuild created; attempted writes interrupted, verify diff. Next.js 15 App Router, React 19, Tailwind v4, JS/JSX, @/* alias, no src. Await dynamic params. Brand tokens green #7fd957, green-deep #2c7a1a, ink #121110, ink-soft #47443c, bone #f5f1e6, line #e6dfce; Anton and Hanken Grotesk; frame, eyebrow, rise classes. Read BRAND.md.

Shared Supabase project, haul_ tables: leads, orgs, users, notification_recipients, dumpsters, dumpster_rentals. Server getAdmin in lib/supabase.js; custom JWT lib/auth.js. Admin at /admin; lib/pipeline.js service options and stages. Environment names only: NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, TELNYX_API_KEY, HAUL_TELNYX_FROM, HAUL_ALERT_TO, HAUL_ORG_ID. Never expose values. Preserve operational code.

QuoteForm posts /api/quote; honeypot, name/phone validation, up to six photos compressed client-side, lead insert, photo upload, SMS best effort. Handoff reports test insert rolled back, production end-to-end not verified, recipients empty. Confirm recipient configuration and env presence without revealing values. Public photo bucket and org fallback warrant separate privacy/tenant review; do not change storage/auth in copy PR. Pipeline incorrectly implies customer confirmation SMS; no such feature verified. Obsolete admin-setup and admin auth routes flagged; investigate separately before removal. Do not claim notifications work until tested.
