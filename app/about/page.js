import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { PhotoGallery } from "@/components/SiteExtras";
import Icon from "@/components/Icon";
import { Bear } from "@/components/Brand";
import { JsonLd, ORG_ID, breadcrumbSchema, marketingMetadata } from "@/lib/schema";
import { canonicalUrl, site, areas } from "@/lib/site";

const path = "/about";

export const metadata = marketingMetadata({
  title: { absolute: "About Haul It All | Family-Owned Junk Removal in Lawrenceville" },
  description: "Haul It All, operated by ALJ Management LLC, takes junk removal, dumpster trailer rental and light demolition requests around Lawrenceville and metro Atlanta.",
  path,
});

const services = [
  { icon: "truck", title: "Junk Removal", body: "Request a crew to carry out and haul agreed items, from one bulky piece to a multi-room cleanout.", href: "/junk-removal" },
  { icon: "box", title: "Dumpster Rental", body: "Ask about delivery and pickup of a 16-foot dump trailer you can load as your project progresses.", href: "/dumpster-rental" },
  { icon: "wrench", title: "Light Demolition", body: "Request an assessment for a shed, deck or fence. Photos and dimensions help us review the scope.", href: "/demolition" },
];

const values = [
  { icon: "tag", title: "Items And Materials", body: "List what needs to go. Flag dense, bulky or unusual items and anything attached to the building." },
  { icon: "clock", title: "Project Timing", body: "Tell us your preferred dates and when the items, debris or structure will be ready." },
  { icon: "house", title: "Site Access", body: "Show the carry route or trailer placement, including stairs, gates, parking or tight turns." },
  { icon: "recycle", title: "Separate Handling", body: "Set aside items that may need a different disposal option and flag them in your request." },
];

export default function AboutPage() {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    url: canonicalUrl(path),
    name: `About ${site.name}`,
    mainEntity: { "@id": ORG_ID },
  };

  return (
    <>
      <JsonLd data={aboutSchema} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "About", path }])} />
      <SiteHeader />
      <main>
        {/* Hero */}
        <section className="border-b-[3px] border-ink bg-green">
          <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 pb-10 pt-8 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:pb-14 lg:pt-12">
            <div className="rise">
              <nav className="mb-4 flex items-center gap-2 text-xs font-bold text-ink/70">
                <Link href="/" className="hover:text-ink">Home</Link><span>/</span><span className="text-ink">About</span>
              </nav>
              <span className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-bone px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wide text-ink">
                Lawrenceville &amp; Metro Atlanta
              </span>
              <h1 className="mt-5 font-display text-[3.2rem] leading-[0.95] text-ink sm:text-6xl lg:text-7xl">About Haul It All</h1>
              <p className="mt-5 max-w-lg text-lg font-medium leading-relaxed text-ink/80">
                Haul It All takes requests for junk removal, dumpster trailer rental and light demolition
                around Lawrenceville, Gwinnett County and nearby metro Atlanta communities.
              </p>
            </div>
            <div className="flex justify-center lg:justify-end">
              <Bear className="w-full max-w-xs object-contain sm:max-w-sm" />
            </div>
          </div>
        </section>

        {/* Who we are */}
        <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="max-w-2xl">
              <p className="eyebrow text-green-deep">Who We Are</p>
              <h2 className="mt-3 font-display text-4xl text-ink sm:text-5xl">A Local Crew That Makes It Easy</h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-ink-soft">
                <p>
                  Getting rid of junk shouldn&apos;t take a rented truck, three friends and a whole Saturday. Tell us what needs to go and we&apos;ll carry it out of the room,
                  off the curb or out of the garage. If you&apos;d rather do the loading yourself, we&apos;ll drop off our trailer.
                </p>
                <p>
                  Every job starts the same way: a few photos and your city or ZIP code. We&apos;ll confirm we can get to
                  you and give you a straight answer on scope. Let us know about parking, access or a deadline up front
                  and we&apos;ll plan around it.
                </p>
                <p>
                  {site.listingName} is a family-owned business operated by {site.legalName}, and we serve homeowners,
                  landlords, property managers and contractors around Lawrenceville and metro Atlanta.
                </p>
              </div>
            </div>
            <div className="frame self-start bg-ink p-7 text-bone">
              <p className="eyebrow text-green">Company Details</p>
              <dl className="mt-4 divide-y divide-bone/15">
                {[
                  { k: "Business", v: site.listingName },
                  { k: "Operated by", v: site.legalName },
                  { k: "Phone", v: site.phone, href: site.phoneHref },
                  { k: "Service area", v: site.regionLabel },
                  { k: "Hours", v: site.hours.label },
                  { k: "Ownership", v: "Family-Owned" },
                  { k: "Coverage", v: "Licensed & Insured" },
                  { k: "Payment", v: "Cash, Card, Zelle & Venmo" },
                  { k: "Equipment", v: "16-Ft Big Tex Dump Trailer" },
                ].map((r) => (
                  <div key={r.k} className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="text-xs font-bold uppercase tracking-wide text-bone/60">{r.k}</dt>
                    <dd className="text-right text-sm font-extrabold text-bone">
                      {r.href ? <a href={r.href} className="text-green hover:underline">{r.v}</a> : r.v}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <PhotoGallery className="border-t-0" />

        {/* What we do */}
        <section className="border-y-[3px] border-ink bg-green">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <p className="eyebrow text-ink/70">What We Do</p>
            <h2 className="mt-3 max-w-2xl font-display text-4xl text-ink sm:text-5xl">Three Ways We Clear The Way</h2>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {services.map((s) => (
                <Link key={s.title} href={s.href} className="group flex flex-col rounded-2xl border-2 border-ink bg-bone p-6 transition-colors hover:bg-white">
                  <span className="grid h-12 w-12 place-items-center rounded-xl border-2 border-ink bg-green text-ink"><Icon name={s.icon} className="h-6 w-6" /></span>
                  <h3 className="mt-4 font-display text-2xl tracking-tight text-ink">{s.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{s.body}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-ink">
                    Learn more <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* How we work */}
        <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <p className="eyebrow text-green-deep">How We Work</p>
          <h2 className="mt-3 max-w-2xl font-display text-4xl text-ink sm:text-5xl">What To Share Before Booking</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="rounded-2xl border-2 border-ink bg-white p-6">
                <span className="grid h-11 w-11 place-items-center rounded-xl border-2 border-ink bg-green text-ink"><Icon name={v.icon} className="h-5 w-5" /></span>
                <h3 className="mt-4 font-display text-xl tracking-tight text-ink">{v.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{v.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Where we work */}
        <section className="border-y-[3px] border-ink bg-ink text-bone">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <p className="eyebrow text-green">Where We Work</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl">Lawrenceville &amp; Metro Atlanta</h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-bone/75">
              Start with the <Link href="/service-areas/lawrenceville" className="font-bold underline hover:text-green">Lawrenceville service guide</Link> for local pickup information. The directory also covers nearby metro Atlanta and other North Georgia communities. Share your ZIP code so we can check your address.
            </p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {areas.map((a) => (
                <li key={a} className="rounded-full border-2 border-bone/25 px-3.5 py-1.5 text-sm font-bold text-bone">{a}</li>
              ))}
            </ul>
            <Link href="/service-areas" className="mt-8 inline-flex items-center gap-2 rounded-full border-2 border-green bg-green px-6 py-3 text-sm font-extrabold text-ink transition-colors hover:border-bone hover:bg-bone">
              See service areas <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-green">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
            <h2 className="font-display text-4xl text-ink sm:text-5xl">Ready To Get Your Space Back?</h2>
            <p className="mt-3 max-w-md text-base font-medium text-ink/80">Send the project details and your city or ZIP code so we can confirm what we can take and when.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/#quote" className="rounded-full border-2 border-ink bg-ink px-7 py-3.5 text-base font-extrabold text-green transition-colors hover:bg-bone hover:text-ink">Request A Quote</Link>
              <a href={site.phoneHref} className="flex items-center gap-2 rounded-full border-2 border-ink bg-bone px-7 py-3.5 text-base font-extrabold text-ink transition-colors hover:bg-ink hover:text-green">
                <Icon name="phone" className="h-4 w-4" /> {site.phone}
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
