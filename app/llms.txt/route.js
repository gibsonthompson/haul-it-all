// app/llms.txt/route.js
// Plain-text business summary and public page directory.

import { canonicalUrl, site, faqs, demolitionServices, trailer } from "@/lib/site";
import { junkServices } from "@/lib/junkServicesData";
import { dumpsterServices } from "@/lib/dumpsterServicesData";
import { metroCities, northGaCities } from "@/lib/citiesData";
import { customerGuides } from "@/lib/guidesData";

export const dynamic = "force-static";

export function GET() {
  const u = site.url;
  const junk = Object.values(junkServices).map((s) => `- [${s.name}](${u}/junk-removal/${s.slug})`).join("\n");
  const dumpster = Object.values(dumpsterServices).map((s) => `- [${s.name}](${u}/dumpster-rental/${s.slug})`).join("\n");
  const demo = demolitionServices.map((d) => `- ${d.name}: ${d.blurb}`).join("\n");
  const cityLink = ({ name, slug }) => `- [${name}, GA](${u}/service-areas/${slug})`;
  const metroLinks = metroCities.map(cityLink).join("\n");
  const cityLinks = northGaCities.map(cityLink).join("\n");
  const guides = customerGuides.map(({ title, path }) => `- [${title}](${canonicalUrl(path)})`).join("\n");
  const faq = faqs.map((f) => `Q: ${f.q}\nA: ${f.a}`).join("\n\n");

  const body = `# ${site.name}

> ${site.name} takes requests for junk removal, 16-foot dumpster trailer rental and light demolition around Lawrenceville, Gwinnett County and nearby metro Atlanta communities.

## Key facts
- Business: ${site.listingName} (brand: ${site.name}, operated by ${site.legalName})
- Family-owned
- Location: ${site.address.locality}, ${site.address.region} ${site.address.postalCode}
- Payment: ${site.payments.join(", ")}
- Phone: ${site.phone}
- Website: ${u}
- Address availability: see the linked local guides and request confirmation for the project address.
- Hours: ${site.hours.label}
- Licensed and insured
- Dumpster: one ${trailer.model} dump trailer, ${trailer.length} long, ${trailer.width} wide, ${trailer.sides} sides, ${trailer.volume.toLowerCase()}. Weight limits depend on the material and are confirmed at booking. Request placement, material and rental terms for the project.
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

## Metro Atlanta city guides
${metroLinks}

## Additional North Georgia city guides
${cityLinks}

## Frequently asked questions
${faq}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
