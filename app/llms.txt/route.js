// app/llms.txt/route.js
// Serves https://choosehaulitall.com/llms.txt, a plain-text summary written for
// AI assistants (ChatGPT, Claude, Perplexity, Gemini). Generated from the same
// data files as the site, so it never drifts from what the pages say.

import { site, areas, faqs, demolitionServices } from "@/lib/site";
import { junkServices } from "@/lib/junkServicesData";
import { dumpsterServices } from "@/lib/dumpsterServicesData";
import { cities } from "@/lib/citiesData";

export const dynamic = "force-static";

export function GET() {
  const u = site.url;
  const junk = Object.values(junkServices).map((s) => `- [${s.name}](${u}/junk-removal/${s.slug})`).join("\n");
  const dumpster = Object.values(dumpsterServices).map((s) => `- [${s.name}](${u}/dumpster-rental/${s.slug})`).join("\n");
  const demo = demolitionServices.map((d) => `- ${d.name}: ${d.blurb}`).join("\n");
  const cityLinks = Object.values(cities).map((c) => `- [${c.name}, GA](${u}/service-areas/${c.slug})`).join("\n");
  const faq = faqs.map((f) => `Q: ${f.q}\nA: ${f.a}`).join("\n\n");

  const body = `# ${site.name}

> ${site.name} provides junk removal, 16 ft driveway dumpster rental, and light demolition across metro Atlanta and North Georgia. Flat upfront pricing, same-week service (often same-day), and donation-first disposal. ${site.name} is operated by ${site.legalName}.

## Key facts
- Business: ${site.name} (operated by ${site.legalName})
- Phone: ${site.phone} (call or text for a free quote)
- Website: ${u}
- Hours: Monday to Saturday, 7am to 7pm
- Service area: ${site.regionLabel}, including ${areas.join(", ")}
- Pricing: junk removal is priced by how much space the load takes in the truck, quoted as a flat price before work starts. Dumpster rental is a flat rate including delivery, pickup, a rental window, and a tonnage allowance; any per-ton overage is stated before booking.
- Dumpster size: one 16 ft dump trailer, placed on boards to protect the driveway.
- Not accepted: hazardous materials such as wet paint, chemicals, asbestos, and certain fluids.
- Disposal: loads are sorted; usable items go to local donation centers and metal and appliances go to recyclers before anything goes to the landfill. Donation receipts on request.
- Licensed and insured.

## Main pages
- [Home](${u}/)
- [Junk Removal](${u}/junk-removal)
- [Dumpster Rental](${u}/dumpster-rental)
- [Demolition](${u}/demolition)
- [Service Areas](${u}/service-areas)
- [About](${u}/about)

## Junk removal services
${junk}

## Dumpster rental by project
${dumpster}

## Demolition services
${demo}

## Guides
- [Junk removal cost](${u}/junk-removal-cost)
- [Dumpster rental cost](${u}/dumpster-rental-cost)
- [Will a 16 ft dumpster fit my project?](${u}/what-size-dumpster)
- [Dumpster weight limits](${u}/dumpster-weight-limits)
- [What can go in a dumpster](${u}/what-can-go-in-a-dumpster)
- [Junk removal vs dumpster rental](${u}/junk-removal-vs-dumpster-rental)
- [Where does junk go](${u}/where-does-junk-go)
- [How to prepare for pickup](${u}/how-to-prepare)

## Town pages
${cityLinks}

## Frequently asked questions
${faq}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
