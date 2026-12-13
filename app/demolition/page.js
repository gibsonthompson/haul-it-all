import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { ProjectFaq, ProjectQuote, QuoteActions, projectHeroTitle, projectLink, projectTitle, projectWidth } from "@/components/ProjectPage";
import { breadcrumbSchema, faqSchema, JsonLd, marketingMetadata, serviceSchema } from "@/lib/schema";
import { demolitionServices } from "@/lib/site";

const path = "/demolition";
const name = "Light Demolition";
const description = "Request a light demolition assessment for a shed, deck or fence in North Georgia. Review site access, attachments and debris removal before work begins.";

export const metadata = marketingMetadata({ title: "Light Demolition in North Georgia", description, path });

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
              <h1 className={projectHeroTitle}>Light Demolition In North Georgia</h1>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-bone/80">Make room for what comes next. If an old shed, deck or fence is still standing, send Haul It All photos so we can assess the teardown and what should be hauled away. We take requests near Gainesville, Lake Lanier and the northern Atlanta suburbs.</p>
              <QuoteActions dark />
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
          <div className="mt-6 divide-y-2 divide-line border-y-2 border-line">
            {demolitionServices.map(({ name, blurb }) => (
              <article key={name} className="grid gap-2 py-5 md:grid-cols-[0.7fr_1.3fr]">
                <h3 className="font-display text-2xl !leading-tight">{name}</h3>
                <p className="leading-relaxed text-ink-soft">{blurb}</p>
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
                <li><a className={projectLink} href="https://www.gainesville.org/704/Building-Permit">City Of Gainesville Building Permits</a></li>
                <li><a className={projectLink} href="https://www.hallcounty.org/207/Building-Inspections">Hall County Building Inspections</a></li>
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
          <div className={`${projectWidth} py-10`}><h2 className={projectTitle}>Send Photos Of The Structure</h2><QuoteActions /></div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
