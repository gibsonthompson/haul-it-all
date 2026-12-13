// app/llms.txt/route.js
// Plain-text business summary and public page directory.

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

> ${site.name} provides junk removal, 16-foot dumpster trailer rental and light demolition in Gainesville, the Lake Lanier area and the northern Atlanta suburbs.

## Key facts
- Business: ${site.name} (operated by ${site.legalName})
- Phone: ${site.phone}
- Website: ${u}
- Check address availability: ${areas.join(", ")}
- Dumpster: one 16-foot dump trailer. Request placement, material, weight and rental terms for the project.
- Quote: send the city or ZIP code, requested dates and the project scope at ${u}/#quote.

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
