// app/llms.txt/route.js
// Plain-text business summary and public page directory.

import { canonicalUrl, site, faqs, demolitionServices } from "@/lib/site";
import { junkServices } from "@/lib/junkServicesData";
import { dumpsterServices } from "@/lib/dumpsterServicesData";
import { cities } from "@/lib/citiesData";
import { customerGuides } from "@/lib/guidesData";

export const dynamic = "force-static";

export function GET() {
  const u = site.url;
  const junk = Object.values(junkServices).map((s) => `- [${s.name}](${u}/junk-removal/${s.slug})`).join("\n");
  const dumpster = Object.values(dumpsterServices).map((s) => `- [${s.name}](${u}/dumpster-rental/${s.slug})`).join("\n");
  const demo = demolitionServices.map((d) => `- ${d.name}: ${d.blurb}`).join("\n");
  const cityLinks = Object.values(cities).map((c) => `- [${c.name}, GA](${u}/service-areas/${c.slug})`).join("\n");
  const guides = customerGuides.map(({ title, path }) => `- [${title}](${canonicalUrl(path)})`).join("\n");
  const faq = faqs.map((f) => `Q: ${f.q}\nA: ${f.a}`).join("\n\n");

  const body = `# ${site.name}

> ${site.name} provides junk removal, 16-foot dumpster trailer rental and light demolition in Gainesville, the Lake Lanier area and the northern Atlanta suburbs.

## Key facts
- Business: ${site.name} (operated by ${site.legalName})
- Phone: ${site.phone}
- Website: ${u}
- Address availability: see the linked local guides and request confirmation for the project address.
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
${guides}

## Town pages
${cityLinks}

## Frequently asked questions
${faq}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
