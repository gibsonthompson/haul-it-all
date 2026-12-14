import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { ProjectFaq, ProjectQuote, QuoteActions, projectHeroTitle, projectLink, projectTitle, projectWidth } from "@/components/ProjectPage";
import { TrustStrip } from "@/components/SiteExtras";
import Icon from "@/components/Icon";
import { breadcrumbSchema, faqSchema, JsonLd, marketingMetadata, serviceSchema } from "@/lib/schema";
import { demolitionServices } from "@/lib/site";

const path = "/demolition";
const name = "Light Demolition";
const description = "Request a light demolition assessment for a shed, deck or fence in Lawrenceville or nearby metro Atlanta. Share site access and attachments.";

export const metadata = marketingMetadata({ title: "Light Demolition in Lawrenceville & Metro Atlanta", description, path });

const demoFaqs = [
  { q: "What kinds of demolition can I request?", a: "Ask about light teardown for sheds, decks and fences. Photos of the structure and access help us determine whether the job is within scope." },
  { q: "Can you take away the debris too?", a: "Ask for debris loading and haul-away to be included in the written scope. Point out any separate debris pile and confirm which material the quote covers." },
  { q: "What affects the price of light demolition?", a: "Size, materials, attachments, access and the amount of debris affect the quote. Show the full structure, where it meets the ground or building and the path out." },
  { q: "What if there are utilities or suspect materials?", a: "Flag any electrical, gas or water connections and any materials you suspect may be hazardous. These conditions need to be resolved before work can go ahead." },
];

export default function DemolitionPage() {
  return (
    <>
      <JsonLd data={serviceSchema({ name, description, path })} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name, path }])} />
      <JsonLd data={faqSchema(demoFaqs)} />
      <SiteHeader />
      <main>
        <section className="bg-ink text-bone">
          <div className={`${projectWidth} grid items-center gap-8 py-10 sm:py-14 md:grid-cols-[1.15fr_0.85fr]`}>
            <div className="[&_:focus-visible]:outline-green">
              <h1 className={projectHeroTitle}>Light Demolition In Metro Atlanta</h1>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-bone/80">That old shed, sagging deck or fence that&apos;s seen better days? We&apos;ll take it down and haul every board away, so you get the space back for whatever comes next. Send Haul It All a few photos and we&apos;ll tell you what the teardown involves. We take requests in Lawrenceville and nearby metro Atlanta communities.</p>
              <QuoteActions dark />
              <TrustStrip dark />
            </div>
            <aside className="rounded-3xl border-2 border-green bg-green p-6 text-ink sm:p-8">
              <h2 className="font-display text-3xl !leading-tight">Show Us Three Things</h2>
              <ol className="mt-5 list-decimal space-y-3 pl-5 marker:font-extrabold">
                <li>The full structure, from more than one side.</li>
                <li>Where it attaches to the ground or building.</li>
                <li>The route between the structure and the loading area.</li>
              </ol>
            </aside>
          </div>
        </section>

        <ProjectQuote title="Request A Light Demolition Assessment" service="Demolition">
          Include your city or ZIP code, approximate dimensions, what should stay and what should go. Tell us about utility connections, shared property lines or limited access.
        </ProjectQuote>

        <section className={`${projectWidth} py-12 sm:py-16`}>
          <h2 className={projectTitle}>Sheds, Decks &amp; Fences</h2>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {demolitionServices.map(({ name, blurb }, i) => (
              <article key={name} className="frame bg-white p-6">
                <span className="grid h-12 w-12 place-items-center rounded-xl border-2 border-ink bg-green"><Icon name={["shed", "deck", "fence"][i] || "wrench"} className="h-6 w-6" /></span>
                <h3 className="mt-4 font-display text-2xl !leading-tight">{name}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{blurb}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="border-y-[3px] border-ink bg-green">
          <div className={`${projectWidth} grid gap-7 py-12 md:grid-cols-2`}>
            <div>
              <h2 className={projectTitle}>What We Need To Assess First</h2>
              <p className="mt-4 leading-relaxed">Tell us if the structure supports something else, shares a wall or sits near a utility. Ask the local building department which approvals apply at your address. Flag suspected asbestos or other hazardous materials before anyone disturbs them. Hazardous-material removal is outside this service.</p>
              <ul className="mt-4 grid gap-2">
                <li><a className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-ink bg-white px-4 py-2 text-sm font-extrabold hover:bg-ink hover:text-green" href="https://www.lawrencevillega.org/793/Demolition-Permit">City Of Lawrenceville Demolition Permits <Icon name="arrow" className="h-4 w-4" stroke={2.5} /></a></li>
              </ul>
            </div>
            <div>
              <h2 className={projectTitle}>What The Quote Should Cover</h2>
              <p className="mt-4 leading-relaxed">The size and materials, the way the structure is attached and the room to move debris all affect the scope. Agree on what comes down, what stays, and which debris will be loaded and hauled away.</p>
            </div>
          </div>
        </section>

        <section className={`${projectWidth} pt-12`}>
          <h2 className={projectTitle}>Already Have A Pile To Haul?</h2>
          <p className="mt-4 max-w-xl leading-relaxed text-ink-soft">If the teardown is complete, start with <Link href="/junk-removal/construction-debris-removal" className={projectLink}>construction debris removal</Link>. For a standing shed, read <Link href="/junk-removal/shed-demolition" className={projectLink}>how to scope a shed teardown</Link>. Include your project address so we can confirm <Link href="/service-areas" className={projectLink}>service availability</Link>.</p>
        </section>

        <ProjectFaq title="Light Demolition FAQs" items={demoFaqs} />
        <section className="border-t-[3px] border-ink bg-green">
          <div className={`${projectWidth} flex flex-col gap-2 py-12 md:flex-row md:items-end md:justify-between`}>
            <div><h2 className={projectTitle}>Send Photos Of The Structure</h2><p className="mt-3 font-bold">Licensed &amp; insured. Open 7 days, 8 AM to 8 PM.</p></div>
            <QuoteActions />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
