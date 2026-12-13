import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import QuoteForm from "@/components/QuoteForm";
import BeforeAfter from "@/components/BeforeAfter";
import Faq from "@/components/Faq";
import Icon from "@/components/Icon";
import { Bear } from "@/components/Brand";
import { JsonLd, serviceSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";
import { site, steps, junkFaqs } from "@/lib/site";
import { junkServices as junkPages } from "@/lib/junkServicesData";
import CityLinks from "@/components/CityLinks";

const ICONS = {
  "furniture-removal": "sofa", "appliance-removal": "fridge", "mattress-removal": "box", "refrigerator-disposal": "fridge",
  "hot-tub-removal": "hottub", "exercise-equipment-removal": "wrench", "piano-removal": "box", "tv-ewaste-disposal": "camera",
  "garage-cleanout": "garage", "estate-cleanout": "house", "hoarding-cleanout": "box", "eviction-cleanout": "house",
  "construction-debris-removal": "wrench", "yard-debris-removal": "leaf", "shed-demolition": "shed", "trash-removal": "truck",
};

export const metadata = {
  title: "Junk Removal in North Atlanta & North Georgia",
  description:
    "Same-day junk removal in Alpharetta, Roswell, Marietta, Cumming, Gainesville, and across north Atlanta. Flat upfront pricing, and our crew does all the lifting.",
  alternates: { canonical: "/junk-removal" },
};

export default function JunkRemovalPage() {
  return (
    <>
      <JsonLd data={serviceSchema({ name: "Junk Removal", description: metadata.description, path: "/junk-removal" })} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Junk Removal", path: "/junk-removal" }])} />
      <JsonLd data={faqSchema(junkFaqs)} />
      <SiteHeader />
      <main>
        {/* Hero */}
        <section className="border-b-[3px] border-ink bg-green">
          <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 pb-10 pt-8 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:pb-14 lg:pt-12">
            <div>
              <nav className="mb-4 flex items-center gap-2 text-xs font-bold text-ink/70">
                <Link href="/" className="hover:text-ink">Home</Link><span>/</span><span className="text-ink">Junk Removal</span>
              </nav>
              <h1 className="font-display text-ink">
                <span className="block text-2xl text-ink/75 sm:text-3xl">Junk Removal In North Atlanta</span>
                <span className="mt-2 block text-[3.4rem] sm:text-7xl">Point At It. It&apos;s Gone.</span>
              </h1>
              <p className="mt-5 max-w-lg text-lg font-medium leading-relaxed text-ink/80">
                Furniture, appliances, a garage packed to the rafters, a whole
                estate. Our crew does every bit of the lifting, loading, and
                cleanup, and we take what we can to donation before the landfill.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link href="#quote" className="rounded-full border-2 border-ink bg-ink px-6 py-3.5 text-base font-extrabold text-green transition-colors hover:bg-bone hover:text-ink">Get my free price</Link>
                <a href={site.phoneHref} className="flex items-center gap-2 rounded-full border-2 border-ink bg-bone px-6 py-3.5 text-base font-extrabold text-ink transition-colors hover:bg-ink hover:text-green">
                  <Icon name="phone" className="h-4 w-4" /> {site.phone}
                </a>
              </div>
              <div className="mt-7 flex items-center gap-2 text-sm font-bold text-ink"><Icon name="clock" className="h-4 w-4" /> Same-week, often same-day</div>
            </div>
            <div className="flex justify-center lg:justify-end"><Bear className="w-full max-w-sm object-contain" /></div>
          </div>
        </section>

        {/* Quote */}
        <section id="quote" className="scroll-mt-20 border-b-[3px] border-ink bg-bone">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="eyebrow text-green-deep">Free, no obligation</p>
              <h2 className="mt-3 font-display text-5xl text-ink sm:text-6xl">Get Your Price In Minutes.</h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-ink-soft">Send a photo or two and we can usually price it on the spot. Flat price, no surprises.</p>
            </div>
            <QuoteForm />
          </div>
        </section>

        {/* What we take */}
        <section className="border-b-[3px] border-ink bg-green">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <p className="eyebrow text-ink/70">What we take</p>
            <h2 className="mt-3 max-w-2xl font-display text-5xl text-ink sm:text-6xl">Almost Anything That Isn't Hazardous.</h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {Object.values(junkPages).map((j) => (
                <Link key={j.slug} href={`/junk-removal/${j.slug}`} className="group flex flex-col rounded-2xl border-2 border-ink bg-bone p-5 transition-colors hover:bg-white">
                  <span className="grid h-11 w-11 place-items-center rounded-xl border-2 border-ink bg-green text-ink"><Icon name={ICONS[j.slug] || "truck"} className="h-5 w-5" /></span>
                  <h3 className="mt-3 font-display text-lg tracking-tight text-ink">{j.name}</h3>
                  <p className="mt-1 flex-1 text-sm leading-relaxed text-ink-soft">{j.lede.split(". ")[0]}.</p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-extrabold text-ink">Learn more <Icon name="arrow" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="border-b-[3px] border-ink bg-ink text-bone">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <p className="eyebrow text-green">How it works</p>
            <h2 className="mt-3 font-display text-5xl sm:text-6xl">Booked To Gone In Three Steps.</h2>
            <ol className="mt-12 grid gap-8 md:grid-cols-3">
              {steps.map((s) => (
                <li key={s.n}>
                  <span className="font-display text-7xl text-green">{s.n}</span>
                  <h3 className="mt-2 font-display text-2xl tracking-tight">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-bone/75">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Before/after */}
        <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <p className="eyebrow text-green-deep">The good part</p>
          <h2 className="mt-3 max-w-2xl font-display text-5xl text-ink sm:text-6xl">From Dreaded To Done.</h2>
          <div className="mt-10"><BeforeAfter /></div>
        </section>

        {/* FAQ */}
        <section className="border-y-[3px] border-ink bg-bone">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow text-green-deep">Questions</p>
              <h2 className="mt-3 font-display text-5xl text-ink sm:text-6xl">Good To Know Before You Book.</h2>
            </div>
            <div className="mt-10"><Faq items={junkFaqs} /></div>
          </div>
        </section>

        {/* Towns */}
        <section className="mx-auto max-w-6xl px-4 pt-20 sm:px-6">
          <p className="eyebrow text-green-deep">Near you</p>
          <h2 className="mt-3 font-display text-4xl text-ink sm:text-5xl">Junk Removal Near You</h2>
          <p className="mt-3 max-w-2xl text-base text-ink-soft">Same-week junk removal in 25 towns across the north Atlanta suburbs and North Georgia. Pick yours for local details.</p>
          <div className="mt-8"><CityLinks label="Junk removal" /></div>
        </section>

        {/* Cross-link */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-6 frame bg-ink p-8 text-bone sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-3xl">Bigger Job, Or Want To Go At Your Own Pace?</h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-bone/75">If you'd rather load over a few days, a driveway dumpster may be the cheaper call. We'll help you pick.</p>
            </div>
            <Link href="/dumpster-rental" className="shrink-0 rounded-full border-2 border-green bg-green px-6 py-3 text-sm font-extrabold text-ink transition-colors hover:bg-bone hover:border-bone">See dumpster rental</Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}