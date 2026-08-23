import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import AreaMarquee from "@/components/AreaMarquee";
import QuoteForm from "@/components/QuoteForm";
import BeforeAfter from "@/components/BeforeAfter";
import Faq from "@/components/Faq";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import Icon from "@/components/Icon";
import { Bear, Stars } from "@/components/Brand";
import { JsonLd, faqSchema } from "@/lib/schema";
import { site, areas, junkServices, dumpsterUses, steps, trustPoints, demolitionServices } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqSchema()} />
      <SiteHeader />
      <main>
        <Hero />
        <AreaMarquee />
        <QuoteBand />
        <TrustStrip />
        <Services />
        <DemolitionSection />
        <WhatWeTake />
        <BeforeAfterSection />
        <HowItWorks />
        <EcoSection />
        <DumpsterPreview />
        <Reviews />
        <AreasSection />
        <FaqSection />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}

/* ------------------------------------------------------------- Hero */
function Hero() {
  return (
    <section className="border-b-[3px] border-ink bg-green">
      <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 pb-10 pt-10 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:pb-14 lg:pt-14">
        <div className="rise">
          <span className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-bone px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wide text-ink">
            Metro Atlanta & North Georgia
          </span>
          <h1 className="mt-5 font-display text-[3.6rem] text-ink sm:text-7xl lg:text-8xl">
            JUNK GONE.<br />SPACE BACK.
          </h1>
          <p className="mt-5 max-w-lg text-lg font-medium leading-relaxed text-ink/80">
            The garage you can't park in. The room that's become a dumping ground.
            The pile you've stopped noticing but never stop thinking about. One
            visit and it's gone, so you get the space, and the head space, back.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="#quote" className="rounded-full border-2 border-ink bg-ink px-6 py-3.5 text-base font-extrabold text-green transition-colors hover:bg-bone hover:text-ink">
              Get my free price
            </Link>
            <a href={site.phoneHref} className="flex items-center gap-2 rounded-full border-2 border-ink bg-bone px-6 py-3.5 text-base font-extrabold text-ink transition-colors hover:bg-ink hover:text-green">
              <Icon name="phone" className="h-4 w-4" /> {site.phone}
            </a>
          </div>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-bold text-ink">
            <span className="flex items-center gap-2"><Stars /> Same-week service</span>
            <span className="flex items-center gap-2"><Icon name="shield" className="h-4 w-4" /> Licensed & insured</span>
          </div>
        </div>
        <div className="flex justify-center lg:justify-end">
          <Bear className="w-full max-w-md object-contain" />
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------- Quote band */
function QuoteBand() {
  return (
    <section id="quote" className="scroll-mt-20 border-b-[3px] border-ink bg-bone">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="eyebrow text-green-deep">Free, no obligation</p>
          <h2 className="mt-3 font-display text-5xl text-ink sm:text-6xl">GET YOUR PRICE IN MINUTES.</h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-ink-soft">
            Snap a photo of the mess, tell us where you are, and we'll send back a
            real, flat price. No walkthrough, no sales pitch, no obligation. The
            hardest part is deciding to finally deal with it.
          </p>
          <ul className="mt-6 space-y-2.5">
            {["A real price before we start", "Often same-day, always same-week", "You point, we carry, you relax"].map((t) => (
              <li key={t} className="flex items-center gap-3 text-sm font-bold text-ink">
                <span className="grid h-6 w-6 place-items-center rounded-full border-2 border-ink bg-green"><Icon name="check" className="h-3.5 w-3.5" stroke={3} /></span>
                {t}
              </li>
            ))}
          </ul>
        </div>
        <QuoteForm />
      </div>
    </section>
  );
}

/* -------------------------------------------------------- Trust strip */
function TrustStrip() {
  return (
    <section className="border-b-[3px] border-ink bg-white">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-4 px-4 py-6 sm:px-6 md:grid-cols-4">
        {trustPoints.map((t) => (
          <div key={t.label} className="flex items-center gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-ink bg-green text-ink"><Icon name={t.icon} className="h-5 w-5" /></span>
            <span className="text-sm font-extrabold text-ink">{t.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ----------------------------------------------------------- Services */
function Services() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <SectionHead eyebrow="Two ways we help" title="HAUL IT AWAY, OR FILL IT YOURSELF." sub="Want it gone today without lifting a finger, or a dumpster in the driveway to work at your own pace? Either way, the clutter is leaving. Tell us the job and we'll point you to whichever one costs you less." />
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <ServiceCard tone="green" img={{ label: "Crew loading the truck", icon: "truck", src: "/images/junk-removal-loaded-truck.jpg" }} tag="We do the work" title="JUNK REMOVAL"
          desc="Point at what's got to go and it's on the truck. Furniture, appliances, the garage you've been avoiding, a whole estate. You don't lift a thing, and you never see it again." chips={junkServices.slice(0, 5).map((s) => s.name)} href="/junk-removal" cta="Explore junk removal" />
        <ServiceCard tone="ink" img={{ label: "Dumpster in the driveway", icon: "box", src: "/images/dumpster-rental-driveway.jpg" }} tag="You fill it, we haul it" title="DUMPSTER RENTAL"
          desc="A 16 ft dumpster dropped right in your driveway, so you can clear a big project on your own schedule. Fill it over the weekend, we haul it when you're done. Tonnage included, no surprise fees." chips={["16 ft trailer", "Tonnage included", "Driveway-friendly", "Flat rate"]} href="/dumpster-rental" cta="Explore dumpster rental" />
      </div>
    </section>
  );
}

function ServiceCard({ img, tag, title, desc, chips, href, cta, tone }) {
  const dark = tone === "ink";
  return (
    <div className={`flex flex-col overflow-hidden frame ${dark ? "bg-ink text-bone" : "bg-green text-ink"}`}>
      <ImagePlaceholder label={img.label} icon={img.icon} src={img.src} tone={dark ? "ink" : "bone"} className="h-52 w-full rounded-none border-0 border-b-[3px]" />
      <div className="flex flex-1 flex-col p-7">
        <span className={`eyebrow ${dark ? "text-green" : "text-ink/70"}`}>{tag}</span>
        <h3 className="mt-2 font-display text-4xl tracking-tight">{title}</h3>
        <p className={`mt-3 text-sm leading-relaxed ${dark ? "text-bone/75" : "text-ink/80"}`}>{desc}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {chips.map((c) => (
            <li key={c} className={`rounded-full border-2 px-3 py-1 text-xs font-bold ${dark ? "border-bone/30 text-bone/85" : "border-ink/30 text-ink"}`}>{c}</li>
          ))}
        </ul>
        <Link href={href} className={`mt-7 inline-flex w-fit items-center gap-2 rounded-full border-2 border-ink px-5 py-2.5 text-sm font-extrabold transition-colors ${dark ? "bg-green text-ink hover:bg-bone" : "bg-ink text-green hover:bg-bone hover:text-ink"}`}>
          {cta} <Icon name="arrow" className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}

/* -------------------------------------------------------- What we take */
function WhatWeTake() {
  return (
    <section className="border-y-[3px] border-ink bg-green">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <p className="eyebrow text-ink/70">What we take</p>
        <h2 className="mt-3 max-w-2xl font-display text-5xl text-ink sm:text-6xl">IF IT'S IN THE WAY, IT'S ON THE TRUCK.</h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-ink/80">One item or a whole house. If you're tired of looking at it, walking around it, or storing it, we'll carry it out and haul it off.</p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {junkServices.map((s) => (
            <div key={s.name} className="flex gap-4 rounded-2xl border-2 border-ink bg-bone p-5">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border-2 border-ink bg-green text-ink"><Icon name={s.icon} className="h-6 w-6" /></span>
              <div>
                <h3 className="font-display text-lg tracking-tight text-ink">{s.name}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{s.blurb}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------- Before/after */
function BeforeAfterSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <SectionHead eyebrow="The good part" title="FROM DREADED TO DONE." sub="The best part of the job is the reveal, that first walk into a room that's finally clear. Here's the kind of turnaround you can expect." />
      <div className="mt-10"><BeforeAfter /></div>
    </section>
  );
}

/* --------------------------------------------------------- How it works */
function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-20 border-y-[3px] border-ink bg-ink text-bone">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <p className="eyebrow text-green">How it works</p>
        <h2 className="mt-3 font-display text-5xl sm:text-6xl">THREE STEPS. ZERO HEAVY LIFTING.</h2>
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
  );
}

/* --------------------------------------------------------------- Eco */
function EcoSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="grid items-center gap-10 frame bg-white p-8 sm:p-12 md:grid-cols-[0.85fr_1.15fr]">
        <ImagePlaceholder label="Sorting for donation & recycling" icon="recycle" src="/images/dumpster-full-load.jpg" tone="green" className="aspect-square w-full" />
        <div>
          <p className="eyebrow text-green-deep">Donation-first disposal</p>
          <h2 className="mt-3 font-display text-4xl text-ink sm:text-5xl">YOUR CLUTTER MIGHT BE SOMEONE'S NEED.</h2>
          <p className="mt-4 text-base leading-relaxed text-ink-soft">
            Getting it out of your house is the goal. Keeping it out of the
            landfill is how we do it right. We sort every load, take what still
            has life left to local donation centers, and route metal and
            appliances to recyclers before anything gets thrown away. Ask and
            we'll get you the donation receipt for your taxes.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {["Local donations", "Appliance recycling", "Donation receipts on request"].map((t) => (
              <span key={t} className="rounded-full border-2 border-ink bg-green px-3.5 py-1.5 text-sm font-bold text-ink">{t}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------ Dumpster preview */
function DumpsterPreview() {
  return (
    <section className="border-y-[3px] border-ink bg-bone">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHead eyebrow="Dumpster rental" title="ONE DUMPSTER. MOST OF YOUR PROJECTS." sub="A 16 ft dumpster in the driveway, dropped when you need it and hauled the day you're done. Flat rate, tonnage included, no surprise fees. Tell us the job and we'll make sure it's the right fit." />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {dumpsterUses.map((u) => (
            <div key={u.name} className="rounded-2xl border-2 border-ink bg-white p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl border-2 border-ink bg-green text-ink"><Icon name={u.icon} className="h-5 w-5" /></span>
              <h3 className="mt-4 font-display text-lg tracking-tight text-ink">{u.name}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{u.blurb}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/dumpster-rental" className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-green px-6 py-3 text-sm font-extrabold text-ink transition-colors hover:bg-ink hover:text-green">
            See dumpster rental <Icon name="arrow" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- Reviews */
function Reviews() {
  const reviews = [
    { quote: "I'd stopped parking in my own garage. They cleared it out in an afternoon and I pulled the car in that night. Wish I'd called a year ago.", name: "Megan R.", city: "Roswell" },
    { quote: "Booked a dumpster for a bathroom reno. Dropped right on the driveway, hauled it the second I texted. Zero hassle, no surprise fees.", name: "Dale T.", city: "Marietta" },
    { quote: "They cleared out my dad's place after he passed. Careful, kind, and they donated what they could. Made a hard week a lot easier.", name: "Priya K.", city: "Duluth" },
  ];
  return (
    <section id="reviews" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6">
      <SectionHead eyebrow="From the neighborhood" title="THE FEELING IS RELIEF." />
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {reviews.map((r) => (
          <figure key={r.name} className="flex flex-col rounded-2xl border-2 border-ink bg-white p-7">
            <Stars className="text-green-deep" />
            <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-ink">&ldquo;{r.quote}&rdquo;</blockquote>
            <figcaption className="mt-5 text-sm font-extrabold text-ink">{r.name}<span className="font-medium text-ink-soft"> · {r.city}</span></figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-6 text-center text-xs text-ink-soft">Sample reviews shown. Swap for real Google reviews before launch.</p>
    </section>
  );
}

/* ------------------------------------------------------------ Demolition */
function DemolitionSection() {
  return (
    <section id="demolition" className="scroll-mt-20 border-y-[3px] border-ink bg-ink text-bone">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <p className="eyebrow text-green">Demolition</p>
        <h2 className="mt-3 max-w-2xl font-display text-5xl sm:text-6xl">THE SHED, THE DECK, THE FENCE. GONE.</h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-bone/75">
          The rotting deck, the leaning shed, the fence nobody has touched in
          years, the wall standing between you and the room you want. We remove
          it and haul every piece off, so the space is finally clear and ready
          to use.
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {demolitionServices.map((d) => (
            <div key={d.name} className="rounded-2xl border-2 border-bone/25 p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl border-2 border-green bg-green text-ink"><Icon name={d.icon} className="h-5 w-5" /></span>
              <h3 className="mt-4 font-display text-lg tracking-tight text-bone">{d.name}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-bone/70">{d.blurb}</p>
            </div>
          ))}
        </div>
        <div className="mt-8">
          <Link href="/demolition" className="inline-flex items-center gap-2 rounded-full border-2 border-green bg-green px-6 py-3 text-sm font-extrabold text-ink transition-colors hover:bg-bone hover:border-bone">
            Explore demolition <Icon name="arrow" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- Areas */
function AreasSection() {
  return (
    <section id="areas" className="scroll-mt-20 border-y-[3px] border-ink bg-ink text-bone">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <p className="eyebrow text-green">Where we work</p>
        <h2 className="mt-3 font-display text-5xl sm:text-6xl">PROUDLY SERVING METRO ATLANTA.</h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-bone/75">Do not see your town? Call us. If you're anywhere across metro Atlanta or up toward Lake Lanier and North Georgia, we most likely cover you.</p>
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {areas.map((a) => (
            <li key={a} className="flex items-center gap-2 rounded-xl border-2 border-bone/25 px-4 py-3 text-sm font-bold text-bone">
              <span className="h-2 w-2 rounded-full bg-green" /> {a}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------- FAQ */
function FaqSection() {
  return (
    <section id="faq" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6">
      <SectionHead eyebrow="Questions" title="GOOD TO KNOW BEFORE YOU BOOK." center />
      <div className="mt-10"><Faq /></div>
    </section>
  );
}

/* ------------------------------------------------------------ Final CTA */
function FinalCta() {
  return (
    <section className="border-t-[3px] border-ink bg-green">
      <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 py-14 sm:px-6 md:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h2 className="font-display text-5xl text-ink sm:text-6xl">READY TO GET IT GONE?</h2>
          <p className="mt-4 max-w-md text-base font-medium text-ink/80">Get a real price in minutes and your space back this week. Same-day and next-day service across metro Atlanta and North Georgia.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="#quote" className="rounded-full border-2 border-ink bg-ink px-7 py-3.5 text-base font-extrabold text-green transition-colors hover:bg-bone hover:text-ink">Get my free price</Link>
            <a href={site.phoneHref} className="flex items-center gap-2 rounded-full border-2 border-ink bg-bone px-7 py-3.5 text-base font-extrabold text-ink transition-colors hover:bg-ink hover:text-green">
              <Icon name="phone" className="h-4 w-4" /> {site.phone}
            </a>
          </div>
        </div>
        <div className="flex justify-center md:justify-end">
          <Bear className="w-56 object-contain sm:w-64" />
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- helper */
function SectionHead({ eyebrow, title, sub, center }) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <p className="eyebrow text-green-deep">{eyebrow}</p>
      <h2 className="mt-3 font-display text-5xl text-ink sm:text-6xl">{title}</h2>
      {sub && <p className="mt-4 text-base leading-relaxed text-ink-soft">{sub}</p>}
    </div>
  );
}