import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import {
  ProjectFaq,
  ProjectQuote,
  QuoteActions,
  projectHeroTitle,
  projectLink,
  projectTitle,
  projectWidth,
} from "@/components/ProjectPage";
import { TrustStrip } from "@/components/SiteExtras";
import { citySlugs, getCity, metroCities } from "@/lib/citiesData";
import { breadcrumbSchema, faqSchema, JsonLd, marketingMetadata, serviceSchema } from "@/lib/schema";
import { canonicalUrl } from "@/lib/site";

const directory = { name: "Service Areas", path: "/service-areas" };

function getPageDetails(city) {
  return {
    title: `Junk Removal & Dumpster Rental in ${city.name}, GA`,
    description: `${city.name}, GA junk removal and trailer rental. ${city.sub}`,
    path: `${directory.path}/${city.slug}`,
  };
}

export function generateStaticParams() {
  return citySlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const city = getCity(slug);
  if (!city) return {};
  return marketingMetadata(getPageDetails(city));
}

const services = [
  {
    title: "Junk Removal", href: "/junk-removal",
    text: "Request a crew to carry, load and haul away the items you identify. Share stairs, parking limits and the largest items before agreeing on the scope.",
  },
  {
    title: "Dumpster Trailer Rental", href: "/dumpster-rental",
    text: "Ask about one 16-foot dump trailer if you can load it yourself. Confirm placement, access, accepted materials, weight and pickup terms before booking.",
  },
  {
    title: "Light Demolition", href: "/demolition",
    text: "Send photos and dimensions of a shed, deck or fence. Identify the attachments and utilities, and check local approvals before scheduling any teardown.",
  },
];

export default async function CityPage({ params }) {
  const { slug } = await params;
  const city = getCity(slug);
  if (!city) notFound();

  const { path, description, title } = getPageDetails(city);
  const trail = [{ name: "Home", path: "/" }, directory, { name: `${city.name}, GA`, path }];
  const faqs = [{ q: city.faq[0], a: city.faq[1] }];
  const availabilityNote = city.slug === "lawrenceville"
    ? "Lawrenceville and nearby Gwinnett County communities are our primary service area."
    : metroCities.includes(city)
      ? `Haul It All takes requests in ${city.name} as part of our Lawrenceville and metro Atlanta service area.`
      : `Our main service area is Lawrenceville and metro Atlanta. For ${city.name}, we review requests by address and job type.`;
  const service = serviceSchema({ name: title, description, path });
  const localGuide = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    url: canonicalUrl(path),
    spatialCoverage: { "@type": "Place", name: `${city.name}, Georgia` },
    mainEntity: { "@id": service["@id"] },
  };

  return (
    <>
      <JsonLd data={service} />
      <JsonLd data={localGuide} />
      <JsonLd data={breadcrumbSchema(trail)} />
      <JsonLd data={faqSchema(faqs)} />
      <SiteHeader />
      <main>
        <section className="border-b-[3px] border-ink bg-green">
          <div className={`${projectWidth} grid gap-7 py-8 sm:py-12 md:grid-cols-[1.15fr_0.85fr] md:items-center`}>
            <div>
              <nav aria-label="Breadcrumb" className="mb-5">
                <ol className="flex flex-wrap gap-x-2 gap-y-1 text-xs font-bold">
                  {trail.slice(0, -1).map((step) => (
                    <li key={step.path}>
                      <Link className={projectLink} href={step.path}>{step.name}</Link>
                      <span aria-hidden="true" className="ml-2">/</span>
                    </li>
                  ))}
                  <li aria-current="page">{city.name}, GA</li>
                </ol>
              </nav>
              <h1 className={projectHeroTitle}>Junk Removal &amp; Dumpster Rental In {city.name}, GA</h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed">{city.sub}</p>
              <QuoteActions />
              <TrustStrip />
            </div>
            <aside className="frame bg-white p-5 sm:p-7" aria-labelledby="local-option">
              <h2 className="font-display text-2xl !leading-tight sm:text-3xl" id="local-option">{city.local.title}</h2>
              <p className="mt-3 leading-relaxed text-ink-soft">{city.local.text}</p>
              <ul className="mt-4 space-y-2">
                <li><a className={projectLink} href={city.local.url}>{city.local.label}</a></li>
                {city.local.extra && (
                  <li><a className={projectLink} href={city.local.extra[1]}>{city.local.extra[0]}</a></li>
                )}
              </ul>
            </aside>
          </div>
        </section>

        <section className={`${projectWidth} grid items-start gap-6 py-10 sm:py-14 md:grid-cols-[0.85fr_1.15fr]`}>
          <div>
            <h2 className={projectTitle}>Plan The Pickup Or Trailer Drop</h2>
            <p className="mt-4 leading-relaxed text-ink-soft">{city.plan}</p>
            <Link className={`mt-4 inline-block ${projectLink}`} href={city.related[0]}>{city.related[1]}</Link>
          </div>
          <div className="border-l-4 border-green-deep pl-4 sm:pl-6">
            <h3 id="service-availability" className="font-display text-2xl !leading-tight">Check Service At Your Address</h3>
            <p className="mt-3 leading-relaxed text-ink-soft">
              {availabilityNote} Share the project ZIP code, the service you need and your preferred dates so we can confirm availability.
            </p>
          </div>
        </section>

        <ProjectQuote title={`Request A Quote For ${city.name}`} service="Junk Removal">
          Choose a service and tell us what needs to go. Include your city or ZIP code, any timing constraints and a photo of the items, placement area or structure if available.
        </ProjectQuote>

        <section className={`${projectWidth} py-10 sm:py-14`}>
          <h2 className={projectTitle}>Choose The Service That Fits</h2>
          <dl className="mt-6 divide-y-2 divide-line border-y-2 border-line">
            {services.map(({ title, href, text }) => (
              <div key={href} className="grid gap-2 py-4 md:grid-cols-[0.65fr_1.35fr]">
                <dt className="text-lg"><Link className={projectLink} href={href}>{title}</Link></dt>
                <dd className="leading-relaxed text-ink-soft">{text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="border-t-[3px] border-ink bg-white">
          <ProjectFaq title={`A Local Question About ${city.name}`} items={faqs} />
        </div>

        <section className="border-t-[3px] border-ink bg-bone">
          <div className={`${projectWidth} grid gap-6 py-10 md:grid-cols-2 md:items-center`}>
            <div>
              <h2 className="font-display text-2xl !leading-tight sm:text-3xl">More Local Service Guides</h2>
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                {city.nearby.map((slug) => (
                  <li key={slug}><Link className={projectLink} href={`/service-areas/${slug}`}>{getCity(slug).name}</Link></li>
                ))}
                <li><Link className={projectLink} href={directory.path}>All Listed Areas</Link></li>
              </ul>
            </div>
            <QuoteActions />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
