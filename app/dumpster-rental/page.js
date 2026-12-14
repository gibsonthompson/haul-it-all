import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { ProjectFaq, ProjectQuote, QuoteActions, projectHeroTitle, projectLink, projectTitle, projectWidth } from "@/components/ProjectPage";
import { breadcrumbSchema, faqSchema, JsonLd, marketingMetadata, serviceSchema } from "@/lib/schema";
import { dumpsterFaqs } from "@/lib/site";
import { dumpsterServices } from "@/lib/dumpsterServicesData";

const path = "/dumpster-rental";
const name = "Dumpster Rental";
const description = "Request a 16-foot dumpster trailer rental in Lawrenceville or nearby metro Atlanta. Confirm placement, materials, weight limits and pickup terms.";

export const metadata = marketingMetadata({ title: "16-Foot Dumpster Trailer Rental in Metro Atlanta", description, path });

const useCases = {
  "cleanout-dumpster": ["Home Cleanouts", "List bulky furniture and the rooms you plan to clear."],
  "moving-dumpster": ["Moving Cleanouts", "Work back from your move-out date and list what you plan to discard."],
  "renovation-dumpster": ["Renovations", "List the flooring, drywall, cabinets or other materials separately."],
  "roofing-dumpster": ["Roofing", "Share the roofing material and how much you expect to tear off."],
  "concrete-dumpster": ["Concrete & Heavy Debris", "Ask whether dense materials can be accepted before you load."],
  "yard-waste-dumpster": ["Yard Projects", "Describe the brush, limbs or other yard material and any mixed debris."],
  "contractor-dumpster": ["Contractor Jobs", "Share project dates, site access and the type of debris each trade will generate."],
};

export default function DumpsterRentalPage() {
  return (
    <>
      <JsonLd data={serviceSchema({ name, description, path })} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name, path }])} />
      <JsonLd data={faqSchema(dumpsterFaqs)} />
      <SiteHeader />
      <main>
        <section className={`${projectWidth} grid gap-7 py-10 md:grid-cols-2 md:items-center lg:py-14`}>
          <div>
            <h1 className={projectHeroTitle}>Dumpster Trailer Rental In Metro Atlanta</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">Haul It All delivers one 16-foot dump trailer for you to load. When you request a rental, share what you are clearing and where the trailer would go. For projects in Lawrenceville and nearby metro Atlanta communities, include the delivery ZIP code, placement photos and preferred pickup date.</p>
            <QuoteActions />
          </div>
          <figure className="frame overflow-hidden bg-white">
            <div className="relative aspect-[4/3] overflow-hidden border-b-[3px] border-ink">
              <Image src="/images/truck-and-dump-trailer.webp" alt="Black tandem-axle dump trailer hitched to a white pickup" fill priority sizes="(min-width: 1152px) 540px, (min-width: 768px) 48vw, calc(100vw - 32px)" className="object-cover object-[50%_61%]" />
            </div>
            <figcaption className="px-4 py-3 text-sm font-extrabold">16-Foot Dump Trailer</figcaption>
          </figure>
        </section>

        <ProjectQuote title="Check Trailer Fit And Availability" service="Dumpster Rental">
          Tell us your city or ZIP code, project dates, materials and where you want the trailer placed. Include a photo of the approach and placement area if you can.
        </ProjectQuote>

        <section className="bg-green">
          <div className={`${projectWidth} grid gap-8 py-12 sm:py-16 md:grid-cols-[0.85fr_1.15fr]`}>
            <div>
              <h2 className={projectTitle}>Check Placement Before You Book</h2>
              <p className="mt-4 leading-relaxed">Trailer length is one part of the fit. Placement also needs space for the delivery vehicle to approach and for the trailer to be picked up.</p>
              <Link href="/what-size-dumpster" className={`mt-4 inline-block ${projectLink}`}>Read The Trailer Fit Guide</Link>
            </div>
            <ul className="space-y-4 rounded-2xl border-[3px] border-ink bg-bone p-6">
              <li><strong>Approach:</strong> Note narrow gates, sharp turns, slopes, overhead clearance and where vehicles usually park.</li>
              <li><strong>Placement:</strong> Describe the surface and show how you will reach the trailer to load it.</li>
              <li><strong>Permission:</strong> Check with the property owner or applicable local authority before planning placement in a shared or public area.</li>
            </ul>
          </div>
        </section>

        <section className={`${projectWidth} py-12 sm:py-16`}>
          <h2 className={projectTitle}>Delivery, Loading &amp; Pickup</h2>
          <ol className="mt-6 grid list-decimal gap-7 pl-6 marker:font-extrabold md:grid-cols-3 md:gap-10">
            <li><h3 className="text-lg font-extrabold">Agree On The Rental</h3><p className="mt-2 text-ink-soft">Confirm placement, dates, materials, weight limits and what the quote covers.</p></li>
            <li><h3 className="text-lg font-extrabold">Load The Approved Material</h3><p className="mt-2 text-ink-soft">Once the trailer is delivered, follow the loading instructions. Ask first if the material or amount changes.</p></li>
            <li><h3 className="text-lg font-extrabold">Keep Pickup Access Clear</h3><p className="mt-2 text-ink-soft">Make sure vehicles and debris leave room for pickup. Get in touch before the end of the rental if plans change.</p></li>
          </ol>
        </section>

        <section className="border-y-[3px] border-ink bg-white">
          <div className={`${projectWidth} grid gap-8 py-12 md:grid-cols-2`}>
            <div>
              <h2 className={projectTitle}>Materials &amp; Weight</h2>
              <p className="mt-4 leading-relaxed text-ink-soft">Dense debris can reach a weight limit with space still visible. Ask before loading concrete, dirt or shingles, and keep hazardous materials out. If you are planning mixed debris, list each material so we can tell you what can go in together.</p>
              <div className="mt-4 grid gap-3">
                <Link className={projectLink} href="/what-can-go-in-a-dumpster">Check Materials Before Loading</Link>
                <Link className={projectLink} href="/dumpster-weight-limits">Understand Dumpster Weight Limits</Link>
              </div>
            </div>
            <div>
              <h2 className={projectTitle}>What To Confirm In Your Quote</h2>
              <p className="mt-4 leading-relaxed text-ink-soft">Ask about delivery and pickup, the rental dates, the accepted materials and the weight limit. Get the terms for extra time or a change in materials before booking.</p>
              <Link href="/dumpster-rental-cost" className={`mt-4 inline-block ${projectLink}`}>Read The Dumpster Rental Cost Guide</Link>
            </div>
          </div>
        </section>

        <section className={`${projectWidth} py-12 sm:py-16`}>
          <h2 className={projectTitle}>Plan For Your Type Of Project</h2>
          <dl className="mt-6 divide-y-2 divide-line border-y-2 border-line">
            {Object.keys(dumpsterServices).map((slug) => (
              <div key={slug} className="grid gap-1 py-4 sm:grid-cols-[0.65fr_1.35fr] sm:gap-5">
                <dt><Link href={`/dumpster-rental/${slug}`} className={projectLink}>{useCases[slug][0]}</Link></dt>
                <dd className="text-ink-soft">{useCases[slug][1]}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-ink-soft">See the <Link href="/service-areas/lawrenceville" className={projectLink}>Lawrenceville service guide</Link> or <Link href="/service-areas" className={projectLink}>all listed service areas</Link> before requesting delivery. If you want a crew to do the lifting, look at <Link href="/junk-removal" className={projectLink}>full-service junk removal</Link>.</p>
        </section>

        <div className="border-t-[3px] border-ink bg-white"><ProjectFaq title="Dumpster Rental FAQs" items={dumpsterFaqs} /></div>
        <section className="border-t-[3px] border-ink bg-green">
          <div className={`${projectWidth} py-10`}><h2 className={projectTitle}>Tell Us What You Plan To Load</h2><QuoteActions /></div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
