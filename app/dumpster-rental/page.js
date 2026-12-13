import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import QuoteForm from "@/components/QuoteForm";
import Faq from "@/components/Faq";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import Icon from "@/components/Icon";
import { Bear } from "@/components/Brand";
import { JsonLd, serviceSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";
import { site, dumpsterSizes, dumpsterFaqs } from "@/lib/site";
import { dumpsterServices } from "@/lib/dumpsterServicesData";
import CityLinks from "@/components/CityLinks";

export const metadata = {
  title: "Dumpster Rental in North Atlanta & North Georgia",
  description:
    "16 ft dumpster rental in Alpharetta, Roswell, Marietta, Cumming, Gainesville, and across north Atlanta. Flat rate with tonnage included, no hidden fees.",
  alternates: { canonical: "/dumpster-rental" },
};

export default function DumpsterRentalPage() {
  const box = dumpsterSizes[0];
  return (
    <>
      <JsonLd data={serviceSchema({ name: "Dumpster Rental", description: metadata.description, path: "/dumpster-rental" })} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Dumpster Rental", path: "/dumpster-rental" }])} />
      <JsonLd data={faqSchema(dumpsterFaqs)} />
      <SiteHeader />
      <main>
        {/* Hero */}
        <section className="border-b-[3px] border-ink bg-green">
          <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 pb-10 pt-8 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:pb-14 lg:pt-12">
            <div>
              <nav className="mb-4 flex items-center gap-2 text-xs font-bold text-ink/70">
                <Link href="/" className="hover:text-ink">Home</Link><span>/</span><span className="text-ink">Dumpster Rental</span>
              </nav>
              <h1 className="font-display leading-[0.95] text-ink">
                <span className="block text-2xl text-ink/75 sm:text-3xl">Dumpster Rental In North Atlanta</span>
                <span className="mt-2 block text-[3rem] sm:text-6xl">A Driveway Dumpster, Dropped When You Need It.</span>
              </h1>
              <p className="mt-5 max-w-lg text-lg font-medium leading-relaxed text-ink/80">
                Flat-rate pricing with the tonnage included, so you know the cost
                before we roll up. We text before we arrive and set it on boards
                to protect your driveway.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link href="#quote" className="rounded-full border-2 border-ink bg-ink px-6 py-3.5 text-base font-extrabold text-green transition-colors hover:bg-bone hover:text-ink">Check pricing</Link>
                <a href={site.phoneHref} className="flex items-center gap-2 rounded-full border-2 border-ink bg-bone px-6 py-3.5 text-base font-extrabold text-ink transition-colors hover:bg-ink hover:text-green">
                  <Icon name="phone" className="h-4 w-4" /> {site.phone}
                </a>
              </div>
              <div className="mt-7 flex items-center gap-2 text-sm font-bold text-ink"><Icon name="truck" className="h-4 w-4" /> Contractors: ask about job-site rentals</div>
            </div>
            <div className="flex justify-center lg:justify-end"><Bear className="w-full max-w-sm object-contain" /></div>
          </div>
        </section>

        {/* Quote */}
        <section id="quote" className="scroll-mt-20 border-b-[3px] border-ink bg-bone">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="eyebrow text-green-deep">Free, no obligation</p>
              <h2 className="mt-3 font-display text-5xl text-ink sm:text-6xl">Check Your Price In Minutes.</h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-ink-soft">Tell us the project and we'll confirm it's a fit and price it. Flat rate, tonnage included, no surprises on pickup day.</p>
            </div>
            <QuoteForm defaultService="Dumpster Rental" />
          </div>
        </section>

        {/* One size */}
        <section className="border-b-[3px] border-ink bg-green">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <p className="eyebrow text-ink/70">One size, sized right</p>
            <h2 className="mt-3 max-w-2xl font-display text-5xl text-ink sm:text-6xl">One Trailer That Fits Most Jobs.</h2>
            <div className="mt-10 grid items-center gap-6 frame bg-bone p-8 sm:grid-cols-[auto_1fr] sm:gap-10 sm:p-10">
              <span className="font-display text-7xl leading-none text-ink sm:text-8xl">16<span className="ml-2 align-top text-2xl font-bold text-ink-soft">FT</span></span>
              <div>
                <p className="text-base leading-relaxed text-ink-soft"><span className="font-extrabold text-ink">Best for:</span> {box.best}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {["Driveway-friendly", "Tonnage included", "Flat rate", "Load on your time"].map((c) => (
                    <span key={c} className="rounded-full border-2 border-ink bg-green px-3 py-1 text-xs font-bold text-ink">{c}</span>
                  ))}
                </div>
              </div>
            </div>
            <p className="mt-4 text-xs font-medium text-ink/70">One flat-rate box that covers the vast majority of home projects. Overweight loads are billed per ton at a rate stated up front. No surprises on pickup day.</p>
          </div>
        </section>

        {/* Projects */}
        <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div>
              <p className="eyebrow text-green-deep">Jobs we load out</p>
              <h2 className="mt-3 font-display text-4xl text-ink sm:text-5xl">Dumpster Rental For Every Kind Of Project</h2>
              <p className="mt-4 text-base leading-relaxed text-ink-soft">Cleanouts, remodels, roof tear-offs, yard work, and contractor jobs. Pick your project to see what fits, how weight works, and what to expect.</p>
            </div>
            <ImagePlaceholder label="16 ft dumpster on a residential driveway" icon="house" tone="green" src="/images/dumpster-rental-driveway.jpg" className="aspect-[4/3] w-full" />
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 sm:[&>*:last-child:nth-child(odd)]:col-span-2 lg:[&>*:last-child:nth-child(odd)]:col-span-1">
            {Object.values(dumpsterServices).map((d) => (
              <Link key={d.slug} href={`/dumpster-rental/${d.slug}`} className="group flex flex-col rounded-2xl border-2 border-ink bg-white p-5 transition-colors hover:bg-green">
                <h3 className="font-display text-lg tracking-tight text-ink">{d.name}</h3>
                <p className="mt-1 flex-1 text-sm leading-relaxed text-ink-soft group-hover:text-ink/80">{d.lede.split(". ")[0]}.</p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-extrabold text-ink">See details <Icon name="arrow" className="h-3.5 w-3.5" /></span>
              </Link>
            ))}
          </div>
        </section>

        {/* Towns */}
        <section className="border-t-[3px] border-ink bg-ink text-bone">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <p className="eyebrow text-green">Near you</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl">Dumpster Rental Near You</h2>
            <p className="mt-3 max-w-2xl text-base text-bone/75">We drop dumpsters in 25 towns across the north Atlanta suburbs and North Georgia. Pick yours for local details.</p>
            <div className="mt-8"><CityLinks label="Dumpster rental" dark /></div>
          </div>
        </section>

        {/* FAQ */}
        <section className="border-y-[3px] border-ink bg-bone">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow text-green-deep">Questions</p>
              <h2 className="mt-3 font-display text-5xl text-ink sm:text-6xl">Dumpster Questions, Answered.</h2>
            </div>
            <div className="mt-10"><Faq items={dumpsterFaqs} /></div>
          </div>
        </section>

        {/* Cross-link */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-6 frame bg-green p-8 text-ink sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-3xl">Not Sure A Dumpster Is The Move?</h3>
              <p className="mt-2 max-w-xl text-sm font-medium leading-relaxed text-ink/80">If you'd rather a crew just haul it all off in one visit, our junk removal service might save you the driveway space.</p>
            </div>
            <Link href="/junk-removal" className="shrink-0 rounded-full border-2 border-ink bg-ink px-6 py-3 text-sm font-extrabold text-green transition-colors hover:bg-bone hover:text-ink">See junk removal</Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}