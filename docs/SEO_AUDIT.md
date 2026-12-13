# Haul It All SEO Audit

Audit date: December 13, 2026. Scope: repository and public-site baseline, homepage, junk removal, dumpster rental, and light demolition. The city pages, service details and guides remain in later editorial phases, with targeted corrections to the existing trailer swap claims in connected pages.

## Baseline And Branch Reconciliation

- The clean local checkout in Downloads matched the fetched `main` at `ad0724c20a7ee2420672aae44e3fafbbb02aa6fe`. Used a clean clone to preserve that checkout.
- `seo-website-rebuild` tip `ac483bc6755147864fb212365e3a32417c83b742` contained two additive commits and zero commits behind `main`. Started `seo/homepage-and-service-hubs` at its tip. The inherited edits affected just the home and junk removal pages, primarily headings and hero copy. Substantive body and technical work remained.
- Imported the project package and one copy of each standard. The complete archive includes a duplicate framework tree. Its standard documents match the separate framework archive. Existing `BRAND.md` remains the historical brand document. Its older headline, design tokens, fleet sizes and service guarantees conflict with current code or business facts.
- Built the inherited branch with Next.js 15.5.20 and audited the local production server and live site. The sitemap has 62 routes, comprising 14 static pages, 16 junk details, seven rental use cases and 25 city pages. All 62 live destination pages returned 200 after the public host redirect. [Baseline route inventory](seo-audit/baseline-routes.csv).
- Live apex requests returned 308 to the corresponding `www.choosehaulitall.com` URLs. The site still declared apex URLs in canonical tags, sitemap and schema. The junk removal and dumpster rental hubs inherited the homepage social URL. The sitemap published a build-generated date on every entry. Three guides, covering accepted materials, disposal and pickup preparation, lacked an inbound page link.
- Baseline crawler rules expose public URLs to named search and training crawlers, with consistent exclusions for admin, API and signup paths. Search retrieval, training and user fetches are separate. Current preferences are unconfirmed, so agent allow/disallow behavior remains as found. [OpenAI crawler documentation](https://developers.openai.com/api/docs/bots).
- Captured baseline screenshots at 375 and 1440 CSS px and measured at 320, 375, 768, 1024 and 1440. Looked at the old homepage demolition section and demolition page. The handoff did not describe the reported highlighting defect precisely enough to reproduce a specific failure in these views.

## Evidence And Claim Register

| Claim or assumption | Evidence and status | Milestone decision |
|---|---|---|
| Haul It All, ALJ Management LLC, (678) 994-2331 | User-provided profile, current footer, and public site agree | Use consistently in visible copy and structured data. |
| Junk removal, dumpster rental, light demolition | User-provided profile and routes agree at category level | Describe pickup separately from self-loading rental and conditional light teardown. |
| One 16-foot dump trailer | Profile, source and existing equipment images support the listing | Use the length. Payload, cubic yards, exact dimensions and fixed driveway fit remain unverified. |
| Same-day swap or dump-and-return | Explicitly contradicted by the business profile. Found on the original homepage, rental hub, fit and cost guides, and renovation, cleanout, moving and contractor rental details | Removed the promise from public copy and FAQ markup. Describe pickup and planning for a single rental. |
| Always same-week, often same-day, fixed hours and fast quote | Existing pages, brand notes and old schema only | Use available dates and address-specific confirmation on the four milestone pages and shared surfaces. Owner to confirm real hours and usual availability. |
| Flat rates, included tonnage, per-ton overages, extensions, no fees | Existing copy and internal positioning. No approved terms supplied | Explain quote inputs and questions to ask. Existing guide and detail claims require review in the next phases. |
| Licensed/insured, uniformed crews, arrival texts, cleanup guarantees | Existing positioning and legacy copy. Proof unavailable | Removed broad shared and milestone claims. Check remaining about, city and detail copy with the operator. |
| Every load sorted, donation receipts, named disposal partners and diversion | Existing about, guides and city/detail copy. Practice and permission unavailable | Left proof claims out of milestone hubs and the shared footer, metadata and machine-readable summary. Distinguish the county's public options from Haul It All's practices. |
| Gainesville, Lake Lanier and northern Atlanta suburbs | Broad region corroborated by the handoff and existing site. Address-specific availability and any physical base remain unconfirmed | Retained named regional references and city directory, request ZIP code, omit address and radius from business schema. |
| Structural demolition, concrete/pool removal, guaranteed debris scope, permit handling | Handoff does not verify these operations. City and county publish their own permit guidance | Offer assessment for sheds, decks and fences. Prompt for attachments, utilities, permits and agreed debris scope. |
| Project photos, reviews, credentials and business profiles | Repository already contains equipment photos. Provenance, reviews and verified profile URLs unavailable | Describe only what the reused equipment images depict. Avoid project testimonials, ratings, a before/after proof claim and `sameAs` guesses. |
| Public photo bucket and fallback tenant lookup | Quote route source inspection | Track as an operational follow-up. Current request, storage, admin display and notification paths remain in place. |
| Notification recipients and customer text confirmation | Code sends best-effort owner alerts after insert, on configured conditions. Provider delivery and production configuration were unavailable | Do not advertise confirmation texts or claim delivery. Verify in authorized staging before release. |

Primary comparison points reviewed on December 13, 2026

- Gainesville junk removal and cleanouts, Flowery Branch rental and hauling. Organic web results returned identifiable local operators with service scope, pricing or booking sections. These are examples of discoverable content. Address access, photographs to send, one-trailer fit and how to choose between services were the clearest opportunities for useful milestone copy. Location was Georgia query text, and the result surface was web search. Map rankings, search volume, demand and profitability remain unmeasured. [North Georgia Rapid Removal](https://northgeorgiarapidremoval.com/), [Junk Empire Flowery Branch](https://gwinnett.junkempiredumpsters.com/flowery-branch-ga/).
- Gainesville and Hall County publish different permit resources. The demolition page links to both and asks readers to check the authority for their address. Hall County's public landfill guidance can inform the later disposal guide. It does not establish where Haul It All takes debris. [City building permits](https://www.gainesville.org/704/Building-Permit), [County building inspections](https://www.hallcounty.org/207/Building-Inspections), [County solid waste and landfill](https://www.hallcounty.org/364/Solid-Waste-Collection-Landfill-Division).
- Standard crawl and index eligibility apply to Google's AI features. Search optimization is based on visible useful answers and crawlable internal links. Structured data describes services and FAQ text visible on the pages. No special AI markup or rich-result outcome is assumed. [Google Search Essentials](https://developers.google.com/search/docs/essentials), [Google guidance for generative AI](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), [Google structured data guidance](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data).

## Milestone Implementation

- Homepage: service choice, quote near the top, project preparation, trailer fit, light demolition, regional links and distinct FAQs. Kept `#quote`, `#how`, `#areas`, `#faq`, `#demolition` and `#promise`.
- Junk removal hub: links to all 16 details, grouped by what needs to go. Added access, preparation and pricing inputs. Rental hub: delivery, loading, pickup, fit, approval, weight and links for all seven use cases. Light demolition hub: assessment prerequisites, projects in scope, disposal expectations and local permit starting points.
- Shared surfaces: edited quote action and confirmation language. Keyboard-accessible radio inputs and photo picker preserve form field names in the multipart request, service values and request handling. Service hub quote links stay on their page and preserve service preselection. Shared structured data omits unsubstantiated physical location, radius, price band and hours. Stable business ID remains `https://choosehaulitall.com/#business`. Canonicals, social URLs, sitemap and public structured-data URLs follow the host serving 200s. Removed unverified sitemap timestamps.
- Protected code paths untouched: `app/admin/**`, `app/admin-setup/**`, `app/api/**`, auth and Supabase clients, pipeline and SMS. The shared site URL in owner alerts now resolves directly to the same admin lead route on the verified public host.

## Next Phase After Review

1. Verify customer-facing facts with the operator, including crew scope, coverage by service, per-material acceptance, payload, site preparation, quote terms, insurance and photo rights.
2. Rewrite the 16 pickup and seven rental details for specific preparation and constraints. Give the most-visited city pages genuinely local material using official sources, then work through the 25 city records. Retain URLs while evaluating search performance and inbound links.
3. Rewrite the guides and About page, prioritize contradicted terms, publish original photos and project records when authorized, and record credible municipal disposal sources. Remove unsupported legacy claims as their pages are reviewed.
4. Establish Search Console, Bing, Business Profile and qualified lead baselines if access exists. Track linked AI citations and mentions as separate measures. Search, profile, analytics, CRM and AI query-panel data were unavailable for this milestone.

## Verification

| Check | Result |
|---|---|
| `npm ci`, `npm run build` | Passed with Node 22.20.0 and Next.js 15.5.20. Next inferred a parent workspace because another lockfile exists above the clone. |
| `npm run lint` | The existing script exited at Next's interactive ESLint setup. The repo has no ESLint configuration and Next 15 reports `next lint` is deprecated. No linter setup was added in this milestone. |
| Local production HTML audit | All 62 sitemap URLs returned HTTP 200 with one H1, distinct title/description, expected canonical and OG URLs, parseable JSON-LD and matching rendered FAQ answers. No broken indexed-page links or fragments, missing image alt attributes, unintended noindex signals, or private sitemap entries were detected. All five legacy size redirects returned 308 to the fit guide. [Milestone route inventory](seo-audit/milestone-routes.csv). |
| Rendered mobile and desktop | Chromium checked all four pages at 320, 375, 768, 1024 and 1440 CSS px. No document-width overflow. The quote form was present at all widths. Captured full-page screenshots at 375 and 1440 and reviewed both layouts. [Desktop comparison](seo-audit/desktop-before-after.jpg), [mobile comparison](seo-audit/mobile-before-after.jpg). Before views are on the left. |
| Accessibility | axe-core found zero WCAG 2/2.1 A or AA violations at 375 and 1440 in the tested view of each milestone page. Keyboard navigation through the form choices passed in Chromium. This is limited to the tested views. |
| Quote browser regression | Playwright intercepted the four pages' requests to `/api/quote` without reaching an external service. Verified service preselection, arrow-key changes, invalid phone blocking, multipart service and page values, six-photo cap and body budget, disabled submit while sending, retained inputs on error, and success after retry. |
| Local quote endpoint | Multipart requests with the deployment credentials unset returned 400 for missing name or invalid phone, 200 for the honeypot, and the expected configuration error for a valid request. No production lead or SMS was sent. |
| Isolated quote handler | `node scripts/check-quote-fixture.mjs` passed against the compiled handler. A loopback Supabase fixture exercised failed and successful inserts, the six-photo cap, partial upload failure and recipient lookup. A simulated Telnyx failure confirmed the lead still saved and the owner alert used the expected admin link. |
| Data and operations | Source and path diff review covered API, admin, authentication, database clients, pipeline and SMS. Live production notifications, recipient settings and authenticated admin flow require a separate authorized test. |

The route audit can be rerun with the locked site build and an isolated Cheerio install. From the repository root, start the production server with `npm run start -- -p 3211 -H 127.0.0.1`, then run the following in another terminal.

```sh
qa_dir="$(mktemp -d)"
npm install --prefix "$qa_dir" cheerio@1.2.0
cp scripts/seo-audit.mjs "$qa_dir/seo-audit.mjs"
node "$qa_dir/seo-audit.mjs" http://127.0.0.1:3211 "$qa_dir/route-inventory"
```

The JSON includes links, image references and visible-text flags for manual claim review. The CSV is the compact route register. Its claim flags are heuristics. Review the claim register above for business decisions.

Rollback after a reviewed release would revert the scoped milestone changes and rebuild through the usual deployment workflow. Confirm the four routes, quote form, canonical host and sitemap after any rollback.
