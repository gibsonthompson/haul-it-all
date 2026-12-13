import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Icon from "@/components/Icon";
import { Bear } from "@/components/Brand";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";
import { site, areas } from "@/lib/site";

export const metadata = {
  title: { absolute: "About Haul It All | Operated By ALJ Management LLC" },
  description: "Haul It All, operated by ALJ Management LLC, provides junk removal, dumpster rental, and demolition across north Atlanta and North Georgia.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: `About ${site.name}`,
    description: `Junk removal, dumpster rental, and demolition across metro Atlanta and North Georgia. Operated by ${site.legalName}.`,
    url: `${site.url}/about`,
    type: "website",
    images: ["/og.jpg"],
  },
};

const services = [
  { icon: "truck", title: "Junk Removal", body: "Point at it and it is gone. Furniture, appliances, and full garage, estate, and hoarding cleanouts, with our crew doing all the lifting.", href: "/junk-removal" },
  { icon: "box", title: "Dumpster Rental", body: "A 16 ft dumpster dropped in your driveway so you can clear a big project on your own schedule. Flat rate, tonnage included.", href: "/dumpster-rental" },
  { icon: "wrench", title: "Demolition", body: "Sheds, decks, fences, small slabs, and interior gut-outs taken down and hauled off, leaving a clean, swept site.", href: "/demolition" },
];

const values = [
  { icon: "tag", title: "Upfront, Flat Pricing", body: "You know the price before we start, and it does not change once we are loading." },
  { icon: "clock", title: "On Time, Every Time", body: "Same-week service, often same-day, with a text when we are on the way." },
  { icon: "shield", title: "Licensed & Insured", body: "Your home and property are protected while we work." },
  { icon: "recycle", title: "Donation-First", body: "We sort every load and donate or recycle what we can before anything goes to the landfill." },
];

export default function AboutPage() {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    url: `${site.url}/about`,
    name: `About ${site.name}`,
    mainEntity: { "@id": `${site.url}/#business` },
  };

  return (
    <>
      <JsonLd data={aboutSchema} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />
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
                North Atlanta & North Georgia
              </span>
              <h1 className="mt-5 font-display text-[3.2rem] leading-[0.95] text-ink sm:text-6xl lg:text-7xl">About Haul It All</h1>
              <p className="mt-5 max-w-lg text-lg font-medium leading-relaxed text-ink/80">
                We help people get their space back. Junk removal, dumpster rental,
                and demolition across metro Atlanta and North Georgia, done with
                honest prices and crews that show up when they say they will.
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
              <p className="eyebrow text-green-deep">Who we are</p>
              <h2 className="mt-3 font-display text-4xl text-ink sm:text-5xl">A Local Crew That Makes It Easy</h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-ink-soft">
                <p>
                  Clutter has a way of piling up until it takes over a garage, a
                  basement, or a whole house. Getting rid of it should not mean a
                  weekend of hauling, a runaround on price, or wondering when the
                  truck will show. That is the problem we started Haul It All to fix.
                </p>
                <p>
                  You send a photo or give us a call, we give you a real, flat price,
                  and our crew handles every bit of the lifting. When we leave, the
                  space is clear and swept, and anything still usable is on its way
                  to a local donation center instead of the landfill.
                </p>
                <p>
                  {site.name} is operated by {site.legalName}, and we serve homeowners,
                  landlords, property managers, and contractors across metro Atlanta
                  and North Georgia.
                </p>
              </div>
            </div>
            <div className="frame self-start bg-ink p-7 text-bone">
              <p className="eyebrow text-green">Company details</p>
              <dl className="mt-4 divide-y divide-bone/15">
                {[
                  { k: "Brand", v: site.name },
                  { k: "Operated by", v: site.legalName },
                  { k: "Phone", v: site.phone, href: site.phoneHref },
                  { k: "Hours", v: "Mon to Sat, 7am to 7pm" },
                  { k: "Service area", v: site.regionLabel },
                  { k: "Coverage", v: "Licensed & insured" },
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

        {/* What we do */}
        <section className="border-y-[3px] border-ink bg-green">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <p className="eyebrow text-ink/70">What we do</p>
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
          <p className="eyebrow text-green-deep">How we work</p>
          <h2 className="mt-3 max-w-2xl font-display text-4xl text-ink sm:text-5xl">What You Can Count On</h2>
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
            <p className="eyebrow text-green">Where we work</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl">North Atlanta & North Georgia</h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-bone/75">
              From the north metro suburbs up through Gainesville, Hall County, and
              the Lake Lanier area. If you are nearby and do not see your town, call
              us anyway.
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
            <p className="mt-3 max-w-md text-base font-medium text-ink/80">Get a real, flat price in minutes. Same-week service, often same-day.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/#quote" className="rounded-full border-2 border-ink bg-ink px-7 py-3.5 text-base font-extrabold text-green transition-colors hover:bg-bone hover:text-ink">Get my free price</Link>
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
