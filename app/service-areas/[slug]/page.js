import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import QuoteForm from "@/components/QuoteForm";
import Faq from "@/components/Faq";
import Icon from "@/components/Icon";
import { Bear } from "@/components/Brand";
import { JsonLd, ORG_ID } from "@/lib/schema";
import { site } from "@/lib/site";
import { citySlugs, getCity } from "@/lib/citiesData";
import { getJunkService } from "@/lib/junkServicesData";
import { getDumpsterService } from "@/lib/dumpsterServicesData";

// The most-searched jobs for each service, linked from every town page so the
// service pages pick up local relevance and crawlers find them.
const JUNK_LINKS = ["furniture-removal", "appliance-removal", "garage-cleanout", "estate-cleanout", "hot-tub-removal", "yard-debris-removal"];
const DUMPSTER_LINKS = ["cleanout-dumpster", "renovation-dumpster", "roofing-dumpster", "concrete-dumpster"];

export function generateStaticParams() {
  return citySlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const city = getCity(slug);
  if (!city) return {};
  return {
    title: city.metaTitle,
    description: city.metaDescription,
    alternates: { canonical: `/service-areas/${city.slug}` },
    openGraph: {
      title: `${city.metaTitle} · ${site.name}`,
      description: city.metaDescription,
      url: `${site.url}/service-areas/${city.slug}`,
      type: "website",
      images: ["/og.jpg"],
    },
  };
}

export default async function CityPage({ params }) {
  const { slug } = await params;
  const city = getCity(slug);
  if (!city) notFound();

  const url = `${site.url}/service-areas/${city.slug}`;
  const county = city.countyLabel.replace(/ Count(y|ies)$/, "").split(/, | & /)[0];
  const areaServed = {
    "@type": "City",
    name: `${city.name}, GA`,
    containedInPlace: { "@type": "AdministrativeArea", name: `${county} County, GA` },
  };

  const faqs = [
    ...city.faqs,
    {
      q: `How much does junk removal cost in ${city.name}?`,
      a: `Junk removal in ${city.name} is priced by how much space your items take up in the truck, so a single couch costs far less than a full garage. You get a flat price before we start, and it does not change once we are loading. Send a photo or two and we can usually quote it on the spot.`,
    },
    {
      q: `Do you offer same-day junk removal in ${city.name}?`,
      a: `Often, yes. If you call early in the day we can usually get a crew to ${city.name} the same day, and next-day is almost always open, Monday through Saturday.`,
    },
  ];

  const services = [
    { name: "Junk Removal", type: "Junk removal" },
    { name: "Dumpster Rental", type: "Dumpster rental" },
    { name: "Demolition", type: "Demolition" },
  ];

  // Services are offered BY the one real business (ORG_ID) IN this town. No
  // per-town LocalBusiness: there is no office here, and Google treats fake
  // location entities as spam.
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      ...services.map((s) => ({
        "@type": "Service",
        name: `${s.name} in ${city.name}, GA`,
        serviceType: s.type,
        provider: { "@id": ORG_ID },
        areaServed,
        url,
      })),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name: "Service Areas", item: `${site.url}/service-areas` },
          { "@type": "ListItem", position: 3, name: `${city.name}, GA`, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  const junkLinks = JUNK_LINKS.map(getJunkService).filter(Boolean);
  const dumpsterLinks = DUMPSTER_LINKS.map(getDumpsterService).filter(Boolean);

  return (
    <>
      <JsonLd data={schema} />
      <SiteHeader />
      <main>
        {/* Hero */}
        <section className="border-b-[3px] border-ink bg-green">
          <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 pb-10 pt-10 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:pb-14 lg:pt-14">
            <div className="rise">
              <Breadcrumb items={[{ href: "/service-areas", label: "Service Areas" }, { label: `${city.name}, GA` }]} />
              <span className="mt-4 inline-flex items-center gap-2 rounded-full border-2 border-ink bg-bone px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wide text-ink">
                {city.countyLabel} · {city.region}
              </span>
              <h1 className="mt-5 font-display text-[2.5rem] leading-[0.95] text-ink sm:text-5xl lg:text-6xl">
                Junk Removal &amp; Dumpster Rental In {city.name}, GA
              </h1>
              <p className="mt-5 max-w-lg text-lg font-medium leading-relaxed text-ink/80">{city.sub}</p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link href="#quote" className="rounded-full border-2 border-ink bg-ink px-6 py-3.5 text-base font-extrabold text-green transition-colors hover:bg-bone hover:text-ink">
                  Get my free price
                </Link>
                <a href={site.phoneHref} className="flex items-center gap-2 rounded-full border-2 border-ink bg-bone px-6 py-3.5 text-base font-extrabold text-ink transition-colors hover:bg-ink hover:text-green">
                  <Icon name="phone" className="h-4 w-4" /> {site.phone}
                </a>
              </div>
            </div>
            <div className="flex justify-center lg:justify-end">
              <Bear className="w-full max-w-xs object-contain sm:max-w-sm" />
            </div>
          </div>
        </section>

        {/* Local intro + quick facts */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <p className="eyebrow text-green-deep">Your {city.name} haulers</p>
              <h2 className="mt-3 font-display text-4xl text-ink sm:text-5xl">Local Junk Hauling In {city.name}</h2>
              <p className="mt-4 text-lg leading-relaxed text-ink-soft">{city.intro}</p>
              <p className="mt-4 text-base leading-relaxed text-ink-soft">{city.localAngle}</p>
              {city.lakeContext && (
                <div className="mt-6 flex gap-4 rounded-2xl border-2 border-ink bg-green p-5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border-2 border-ink bg-bone text-ink"><Icon name="truck" className="h-5 w-5" /></span>
                  <p className="text-sm font-semibold leading-relaxed text-ink">{city.lakeContext}</p>
                </div>
              )}
            </div>
            <div className="frame self-start bg-ink p-7 text-bone">
              <p className="eyebrow text-green">{city.name} at a glance</p>
              <dl className="mt-4 divide-y divide-bone/15">
                {[
                  { k: "County", v: city.countyLabel },
                  { k: "Main ZIP", v: city.zip },
                  { k: "Scheduling", v: "Same week, often same day" },
                  { k: "Pricing", v: "Flat, upfront" },
                  { k: "Phone", v: site.phone, href: site.phoneHref },
                ].map((r) => (
                  <div key={r.k} className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="text-xs font-bold uppercase tracking-wide text-bone/60">{r.k}</dt>
                    <dd className="text-right text-sm font-extrabold">
                      {r.href ? <a href={r.href} className="text-green hover:underline">{r.v}</a> : r.v}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Three services, each with its own local heading */}
        <section className="border-y-[3px] border-ink bg-bone">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <p className="eyebrow text-green-deep">Services in {city.name}</p>
            <h2 className="mt-3 max-w-3xl font-display text-4xl text-ink sm:text-5xl">Three Ways We Clear Space In {city.name}</h2>
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              <div className="flex flex-col frame bg-green p-7">
                <span className="eyebrow text-ink/70">We do the work</span>
                <h3 className="mt-2 font-display text-3xl tracking-tight text-ink">Junk Removal In {city.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/80">Point at it and it is gone. Our crew carries out furniture, appliances, and whole-garage cleanouts across {city.name} and loads it all on the truck. You do not lift a thing.</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {junkLinks.map((j) => (
                    <li key={j.slug}><Link href={`/junk-removal/${j.slug}`} className="inline-block rounded-full border-2 border-ink bg-bone px-3 py-1 text-xs font-bold text-ink transition-colors hover:bg-ink hover:text-green">{j.name}</Link></li>
                  ))}
                </ul>
                <Link href="/junk-removal" className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border-2 border-ink bg-ink px-5 py-2.5 text-sm font-extrabold text-green transition-colors hover:bg-bone hover:text-ink">
                  All junk removal <Icon name="arrow" className="h-4 w-4" />
                </Link>
              </div>
              <div className="flex flex-col frame bg-ink p-7 text-bone">
                <span className="eyebrow text-green">You fill it, we haul it</span>
                <h3 className="mt-2 font-display text-3xl tracking-tight">Dumpster Rental In {city.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-bone/75">A 16 ft dumpster dropped on boards in your {city.name} driveway. Flat rate with tonnage included, and a text when we are on the way. Street placement usually needs a city right-of-way permit, so we plan for the driveway.</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {dumpsterLinks.map((d) => (
                    <li key={d.slug}><Link href={`/dumpster-rental/${d.slug}`} className="inline-block rounded-full border-2 border-bone/30 px-3 py-1 text-xs font-bold text-bone transition-colors hover:border-green hover:text-green">{d.name}</Link></li>
                  ))}
                </ul>
                <Link href="/dumpster-rental" className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border-2 border-green bg-green px-5 py-2.5 text-sm font-extrabold text-ink transition-colors hover:border-bone hover:bg-bone">
                  Dumpster rental <Icon name="arrow" className="h-4 w-4" />
                </Link>
              </div>
              <div className="flex flex-col frame bg-white p-7">
                <span className="eyebrow text-green-deep">Take it down, haul it off</span>
                <h3 className="mt-2 font-display text-3xl tracking-tight text-ink">Demolition In {city.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">Old sheds, decks, fences, small slabs, and interior gut-outs taken down and hauled away in one visit, leaving a clean, swept site ready for what comes next.</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {["Sheds", "Decks & porches", "Fences", "Interior gut-outs", "Hot tubs & pools", "Small concrete slabs"].map((t) => (
                    <li key={t} className="rounded-full border-2 border-ink/30 px-3 py-1 text-xs font-bold text-ink">{t}</li>
                  ))}
                </ul>
                <Link href="/demolition" className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border-2 border-ink bg-ink px-5 py-2.5 text-sm font-extrabold text-green transition-colors hover:bg-bone hover:text-ink">
                  Demolition <Icon name="arrow" className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Neighborhoods */}
        <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="max-w-3xl">
            <p className="eyebrow text-green-deep">On the ground here</p>
            <h2 className="mt-3 font-display text-4xl text-ink sm:text-5xl">Neighborhoods We Serve In {city.name}</h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">{city.distance}</p>
          </div>
          <ul className="mt-8 flex flex-wrap gap-2.5">
            {city.areas.map((a) => (
              <li key={a} className="flex items-center gap-2 rounded-full border-2 border-ink bg-white px-4 py-2 text-sm font-bold text-ink">
                <span className="h-2 w-2 shrink-0 rounded-full bg-green" /> {a}
              </li>
            ))}
          </ul>
        </section>

        {/* Disposal */}
        <section className="border-y-[3px] border-ink bg-ink text-bone">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <div className="grid items-center gap-8 md:grid-cols-[1.1fr_0.9fr]">
              <div>
                <p className="eyebrow text-green">Where it actually goes</p>
                <h2 className="mt-3 font-display text-4xl sm:text-5xl">Where Your {city.name} Junk Goes</h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-bone/80">{city.disposal}</p>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-bone/80">Usable furniture and household goods go to local donation partners, metal and appliances go to recyclers, and only what is truly done gets disposed of. Ask and we will get you a donation receipt.</p>
              </div>
              <div className="frame border-green bg-ink p-7">
                <h3 className="font-display text-2xl text-green">Our {city.name} Promise</h3>
                <ul className="mt-4 space-y-3 text-sm text-bone/85">
                  {["Flat price up front, no surprise fees", "Same-week and often same-day slots", "We do all the lifting and sweep up", "Donation first, recycling second"].map((t) => (
                    <li key={t} className="flex items-start gap-3">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 border-green"><Icon name="check" className="h-3 w-3 text-green" stroke={3} /></span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <QuoteBand city={city.name} />

        {/* FAQ */}
        <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow text-green-deep">{city.name} questions</p>
            <h2 className="mt-3 font-display text-4xl text-ink sm:text-5xl">Junk Removal In {city.name}: FAQ</h2>
          </div>
          <div className="mt-10"><Faq items={faqs} /></div>
        </section>

        {/* Nearby towns */}
        <section className="border-t-[3px] border-ink bg-green">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
            <p className="eyebrow text-ink/70">Nearby towns we serve</p>
            <h2 className="mt-3 font-display text-4xl text-ink sm:text-5xl">Also Serving Towns Near {city.name}</h2>
            <div className="mt-8 flex flex-wrap gap-3">
              {city.nearby.map((n) => (
                <Link key={n.slug} href={`/service-areas/${n.slug}`} className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-bone px-5 py-2.5 text-sm font-extrabold text-ink transition-colors hover:bg-ink hover:text-green">
                  {n.label} <Icon name="arrow" className="h-4 w-4" />
                </Link>
              ))}
              <Link href="/service-areas" className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-ink px-5 py-2.5 text-sm font-extrabold text-green transition-colors hover:bg-bone hover:text-ink">
                All service areas <Icon name="arrow" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

/* --------------------------------------------------------------- helpers */
function Breadcrumb({ items }) {
  return (
    <nav className="flex flex-wrap items-center gap-1.5 text-xs font-bold text-ink/70">
      <Link href="/" className="hover:text-ink">Home</Link>
      {items.map((it, i) => (
        <span key={i} className="flex items-center gap-1.5">
          <span className="text-ink/40">/</span>
          {it.href ? <Link href={it.href} className="hover:text-ink">{it.label}</Link> : <span className="text-ink">{it.label}</span>}
        </span>
      ))}
    </nav>
  );
}

function QuoteBand({ city }) {
  return (
    <section id="quote" className="scroll-mt-20 border-b-[3px] border-ink bg-bone">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="eyebrow text-green-deep">Free, no obligation</p>
          <h2 className="mt-3 font-display text-4xl text-ink sm:text-5xl">Get Your {city} Price</h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-ink-soft">
            Tell us what you have got in {city}, add a photo if you can, and we will come back with a real, flat price. No runaround, no surprise fees.
          </p>
        </div>
        <QuoteForm />
      </div>
    </section>
  );
}
