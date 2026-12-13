import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import QuoteForm from "@/components/QuoteForm";
import Icon from "@/components/Icon";
import { JsonLd } from "@/lib/schema";
import { site } from "@/lib/site";

export const metadata = {
  title: "What Size Dumpster Do I Need? 16 Ft Dumpster Guide",
  description:
    "We rent one 16 ft dumpster that fits most home projects. See what fits in one load, when you need a second, and when junk removal is the better deal.",
  alternates: { canonical: "/what-size-dumpster" },
  openGraph: {
    title: `What Size Dumpster Do I Need? · ${site.name}`,
    description: "One 16 ft dumpster, sized for most home projects. What fits in one load, and when you need a second.",
    url: `${site.url}/what-size-dumpster`,
    type: "article",
    images: ["/og.jpg"],
  },
};

// fit: one = usually one load, maybe = depends on size, two = plan on a second load
const PROJECTS = [
  { name: "Garage or basement cleanout", fit: "one", note: "Most garages and basements fit in a single load." },
  { name: "Kitchen or bath remodel", fit: "one", note: "Cabinets, tile, drywall, and fixtures for one room." },
  { name: "Flooring tear-out", fit: "one", note: "Carpet, pad, and hardwood. Tile is heavy, so we check weight." },
  { name: "Move-out or downsizing", fit: "one", note: "A typical household purge before or after a move." },
  { name: "Roof tear-off", fit: "maybe", note: "Most homes fit. Big or multi-layer roofs may need a second load." },
  { name: "Yard and landscaping debris", fit: "maybe", note: "Brush and limbs fit easily. Lots of soil adds weight fast." },
  { name: "Concrete, dirt, or brick", fit: "maybe", note: "Weight fills it long before volume does, so we part-fill it." },
  { name: "Whole-home renovation", fit: "two", note: "Plan on us emptying it and bringing it back as it fills." },
];

const FIT = {
  one: { label: "Usually one load", cls: "bg-green text-ink" },
  maybe: { label: "Depends on size", cls: "bg-white text-ink" },
  two: { label: "Plan on two loads", cls: "bg-ink text-green" },
};

const FAQS = [
  { q: "What size dumpster do you rent?", a: "One size: a 16 ft dump trailer. It is big enough for most home projects, from garage cleanouts to kitchen remodels, and it fits in a normal driveway. We set it on boards to protect the concrete." },
  { q: "What size dumpster do I need for a garage cleanout?", a: "For most garages, our 16 ft trailer holds everything in one load. If the garage is packed floor to ceiling and you are clearing a basement too, we can empty it and bring it back." },
  { q: "Will a 16 ft dumpster work for a roof?", a: "For most residential roof tear-offs, yes. Shingles are heavy, so weight matters more than volume. Tell us the square footage and number of layers and we will confirm the fit and set your tonnage allowance before you book." },
  { q: "What if my project is too big for one load?", a: "Call or text when it fills. We haul it, dump it, and bring it back, usually the same day, so you are never stuck waiting. We tell you up front if a project will likely need a second load." },
  { q: "How does dumpster weight work?", a: "Your flat rate includes a tonnage allowance. If a load runs heavy, the overage is billed per ton at a rate we give you before you book, so there are no mystery charges after pickup. Concrete, dirt, and brick hit the weight limit long before the trailer looks full." },
  { q: "When is junk removal a better deal than a dumpster?", a: "If you want it gone today without lifting anything, or you only have a few big items, our junk removal crew is often cheaper than a multi-day rental. If you want to load at your own pace over a few days, the dumpster wins." },
];

export default function WhatSizeDumpsterPage() {
  const url = `${site.url}/what-size-dumpster`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "Dumpster Rental", item: `${site.url}/dumpster-rental` },
        { "@type": "ListItem", position: 3, name: "What Size Dumpster", item: url },
      ]},
      { "@type": "FAQPage", mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };

  return (
    <>
      <JsonLd data={schema} />
      <SiteHeader />
      <main>
        {/* Hero */}
        <section className="border-b-[3px] border-ink bg-green">
          <div className="mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 lg:pb-16 lg:pt-14">
            <div className="rise max-w-3xl">
              <Breadcrumb items={[{ href: "/dumpster-rental", label: "Dumpster Rental" }, { label: "What Size Do I Need" }]} />
              <span className="mt-4 inline-flex items-center gap-2 rounded-full border-2 border-ink bg-bone px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wide text-ink">
                Sizing guide
              </span>
              <h1 className="mt-5 font-display text-[2.8rem] leading-[0.95] text-ink sm:text-6xl lg:text-7xl">What Size Dumpster Do I Need?</h1>
              <p className="mt-5 max-w-2xl text-lg font-medium leading-relaxed text-ink/80">
                Short answer: our 16 ft dumpster fits most home projects in one load. Here is what fits, when you might need a second load, and when a junk removal crew is the better deal.
              </p>
            </div>
          </div>
        </section>

        {/* One size */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="grid gap-6 frame bg-white p-7 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-10 sm:p-9">
            <span className="grid h-28 w-28 place-items-center rounded-2xl border-2 border-ink bg-green">
              <span className="text-center leading-none">
                <span className="block font-display text-5xl text-ink">16</span>
                <span className="block text-xs font-extrabold uppercase tracking-wide text-ink/70">foot</span>
              </span>
            </span>
            <div>
              <h2 className="font-display text-3xl tracking-tight text-ink sm:text-4xl">One Dumpster, Sized For Most Home Projects</h2>
              <p className="mt-3 text-base leading-relaxed text-ink-soft">
                We run a single size on purpose: a 16 ft dump trailer that handles the
                vast majority of residential jobs and still fits in a normal driveway.
                No guessing between five sizes. Tell us the project and we will tell
                you whether it fits in one load.
              </p>
            </div>
          </div>
        </section>

        {/* Project fit */}
        <section className="border-y-[3px] border-ink bg-green">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <p className="eyebrow text-ink/70">Project by project</p>
            <h2 className="mt-3 max-w-2xl font-display text-4xl text-ink sm:text-5xl">Will It Fit In One Load?</h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PROJECTS.map((p) => (
                <div key={p.name} className="flex flex-col rounded-2xl border-2 border-ink bg-bone p-5">
                  <span className={`w-fit rounded-full border-2 border-ink px-3 py-1 text-xs font-extrabold ${FIT[p.fit].cls}`}>{FIT[p.fit].label}</span>
                  <h3 className="mt-3 font-display text-lg tracking-tight text-ink">{p.name}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{p.note}</p>
                </div>
              ))}
            </div>
            <p className="mt-5 text-xs font-medium text-ink/70">Flat rate with a tonnage allowance included. Overage, if any, is billed per ton at a rate we tell you before you book.</p>
          </div>
        </section>

        {/* Still not sure */}
        <section className="border-b-[3px] border-ink bg-ink text-bone">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <div className="grid items-center gap-8 md:grid-cols-[1.1fr_0.9fr]">
              <div>
                <p className="eyebrow text-green">Still on the fence?</p>
                <h2 className="mt-3 font-display text-4xl sm:text-5xl">Tell Us The Project. We Will Tell You Straight.</h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-bone/80">
                  You should not have to be a waste expert to rent a dumpster. Describe what you are working on and we will tell you if it fits in one load, if you will need a second, or if a junk removal crew would save you money.
                </p>
                <a href={site.phoneHref} className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border-2 border-green bg-green px-6 py-3 text-sm font-extrabold text-ink transition-colors hover:border-bone hover:bg-bone">
                  <Icon name="phone" className="h-4 w-4" /> {site.phone}
                </a>
              </div>
              <div className="frame border-green bg-ink p-7">
                <h3 className="font-display text-2xl text-green">Quick Rule Of Thumb</h3>
                <ul className="mt-4 space-y-3 text-sm text-bone/85">
                  {[
                    "One room, a garage, or a move: one load",
                    "A roof or yard project: usually one load",
                    "Concrete, dirt, or brick: part-filled for weight",
                    "Whole-home renovation: plan on two loads",
                    "A few big items, gone today: book junk removal",
                  ].map((t) => (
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

        <QuoteBand />

        {/* FAQ */}
        <section className="border-t-[3px] border-ink bg-bone">
          <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
            <div className="text-center">
              <p className="eyebrow text-green-deep">Questions</p>
              <h2 className="mt-3 font-display text-5xl text-ink sm:text-6xl">Sizing, Answered.</h2>
            </div>
            <div className="mt-10 space-y-4">
              {FAQS.map((f) => (
                <div key={f.q} className="rounded-2xl border-2 border-ink bg-white p-6">
                  <h3 className="font-display text-xl tracking-tight text-ink">{f.q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{f.a}</p>
                </div>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Link href="/dumpster-rental" className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-white px-5 py-2.5 text-sm font-extrabold text-ink transition-colors hover:bg-ink hover:text-green">
                Dumpster rental <Icon name="arrow" className="h-4 w-4" />
              </Link>
              <Link href="/junk-removal-vs-dumpster-rental" className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-white px-5 py-2.5 text-sm font-extrabold text-ink transition-colors hover:bg-ink hover:text-green">
                Dumpster or junk removal? <Icon name="arrow" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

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

function QuoteBand() {
  return (
    <section id="quote" className="scroll-mt-20 border-y-[3px] border-ink bg-green">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="eyebrow text-ink/70">Free, no obligation</p>
          <h2 className="mt-3 font-display text-5xl text-ink sm:text-6xl">Reserve Your Dumpster.</h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-ink/80">
            Tell us the project and your dates. We will confirm it fits and give you a flat, all-in price with tonnage included.
          </p>
        </div>
        <QuoteForm defaultService="Dumpster Rental" />
      </div>
    </section>
  );
}
