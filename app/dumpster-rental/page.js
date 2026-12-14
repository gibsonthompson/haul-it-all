import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { ProjectFaq, ProjectQuote, QuoteActions, projectHeroTitle, projectLink, projectTitle, projectWidth } from "@/components/ProjectPage";
import { LinkCards, LinkPills, PhotoGallery, StepList, TrailerSpecs, TrustStrip } from "@/components/SiteExtras";
import { breadcrumbSchema, faqSchema, JsonLd, marketingMetadata, serviceSchema } from "@/lib/schema";
import { dumpsterFaqs } from "@/lib/site";
import { dumpsterServices } from "@/lib/dumpsterServicesData";

const path = "/dumpster-rental";
const name = "Dumpster Rental";
const description = "Request a 16-foot dumpster trailer rental in Lawrenceville or nearby metro Atlanta. Confirm placement, materials, weight limits and pickup terms.";

export const metadata = marketingMetadata({ title: "Dumpster Rental in Lawrenceville & Metro Atlanta", description, path });

const useCases = {
  "cleanout-dumpster": ["Home Cleanouts", "List bulky furniture and the rooms you plan to clear."],
  "moving-dumpster": ["Moving Cleanouts", "Work back from your move-out date and list what you plan to discard."],
  "renovation-dumpster": ["Renovations", "List the flooring, drywall, cabinets or other materials separately."],
  "roofing-dumpster": ["Roofing", "Share the roofing material and how much you expect to tear off."],
  "concrete-dumpster": ["Concrete & Heavy Debris", "Ask whether dense materials can be accepted before you load."],
  "yard-waste-dumpster": ["Yard Projects", "Describe the brush, limbs or other yard material and any mixed debris."],
  "contractor-dumpster": ["Contractor Jobs", "Share project dates, site access and the type of debris each trade will generate."],
};

const useIcons = {
  "cleanout-dumpster": "house", "moving-dumpster": "box", "renovation-dumpster": "wrench", "roofing-dumpster": "shed",
  "concrete-dumpster": "truck", "yard-waste-dumpster": "leaf", "contractor-dumpster": "garage",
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
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">Need somewhere to toss debris while you work? We drop off our 16-foot Big Tex dump trailer, you fill it at your own pace, and we haul it away when you&apos;re done. It holds about 16 cubic yards and the barn doors swing open so you can walk heavy stuff right in. For projects in Lawrenceville and nearby metro Atlanta communities, send the delivery ZIP code, a photo of where it would sit and your pickup date.</p>
            <QuoteActions />
            <TrustStrip />
          </div>
          <figure className="frame overflow-hidden bg-white">
            <div className="relative aspect-[4/3] overflow-hidden border-b-[3px] border-ink">
              <Image src="/images/truck-and-dump-trailer.webp" alt="Black tandem-axle dump trailer hitched to a white pickup" fill priority sizes="(min-width: 1152px) 540px, (min-width: 768px) 48vw, calc(100vw - 32px)" className="object-cover object-[50%_61%]" />
            </div>
            <figcaption className="px-4 py-3 text-sm font-extrabold">Our 16-Foot Big Tex Dump Trailer</figcaption>
          </figure>
        </section>

        <ProjectQuote title="Check Trailer Fit And Availability" service="Dumpster Rental">
          Tell us your city or ZIP code, your project dates, what you&apos;re throwing out and where you want the trailer. A quick photo of the driveway or drop spot helps a lot.
        </ProjectQuote>

        <section className="bg-green">
          <div className={`${projectWidth} grid gap-8 py-12 sm:py-16 md:grid-cols-[0.85fr_1.15fr]`}>
            <div>
              <h2 className={projectTitle}>Check Placement Before You Book</h2>
              <p className="mt-4 leading-relaxed">Trailer length is one part of the fit. Placement also needs space for the delivery vehicle to approach and for the trailer to be picked up.</p>
              <LinkPills links={[{ label: "Read The Trailer Fit Guide", href: "/what-size-dumpster" }]} dark />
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
          <StepList steps={[
            { title: "Agree On The Rental", body: "We nail down where the trailer goes, your dates, what you're loading, the weight limit and exactly what the quote covers." },
            { title: "Load The Approved Material", body: "Once it's dropped off, fill it up. If your materials or the amount change partway through, give us a call first." },
            { title: "Keep Pickup Access Clear", body: "Leave room around the trailer so we can hook up and go. If your plans shift, let us know before the rental ends." },
          ]} />
          <TrailerSpecs className="mt-8" />
        </section>

        <section className="border-y-[3px] border-ink bg-white">
          <div className={`${projectWidth} grid gap-8 py-12 md:grid-cols-2`}>
            <div>
              <h2 className={projectTitle}>Materials &amp; Weight</h2>
              <p className="mt-4 leading-relaxed text-ink-soft">Dense debris can reach a weight limit with space still visible. Ask before loading concrete, dirt or shingles, and keep hazardous materials out. If you are planning mixed debris, list each material so we can tell you what can go in together.</p>
              <LinkPills links={[{ label: "Check Materials Before Loading", href: "/what-can-go-in-a-dumpster" }, { label: "Understand Dumpster Weight Limits", href: "/dumpster-weight-limits" }]} />
            </div>
            <div>
              <h2 className={projectTitle}>What To Confirm In Your Quote</h2>
              <p className="mt-4 leading-relaxed text-ink-soft">Ask about delivery and pickup, the rental dates, the accepted materials and the weight limit. Get the terms for extra time or a change in materials before booking.</p>
              <LinkPills links={[{ label: "Read The Dumpster Rental Cost Guide", href: "/dumpster-rental-cost" }]} />
            </div>
          </div>
        </section>

        <section className={`${projectWidth} py-12 sm:py-16`}>
          <h2 className={projectTitle}>Plan For Your Type Of Project</h2>
          <LinkCards
            className="mt-7 sm:[&>li:last-child:nth-child(odd)]:col-span-2"
            links={Object.keys(dumpsterServices).map((slug) => ({ label: useCases[slug][0], href: `/dumpster-rental/${slug}`, text: useCases[slug][1], icon: useIcons[slug] }))}
          />
          <p className="mt-6 text-ink-soft">See the <Link href="/service-areas/lawrenceville" className={projectLink}>Lawrenceville service guide</Link> or <Link href="/service-areas" className={projectLink}>all listed service areas</Link> before requesting delivery. If you want a crew to do the lifting, look at <Link href="/junk-removal" className={projectLink}>full-service junk removal</Link>.</p>
        </section>

        <PhotoGallery exclude={["/images/truck-and-dump-trailer.webp"]} title="The Trailer You'll Actually Get" intro="Every photo here is our own trailer on real jobs." />
        <ProjectFaq title="Dumpster Rental FAQs" items={dumpsterFaqs} />
        <section className="border-t-[3px] border-ink bg-green">
          <div className={`${projectWidth} flex flex-col gap-2 py-12 md:flex-row md:items-end md:justify-between`}>
            <div><h2 className={projectTitle}>Tell Us What You Plan To Load</h2><p className="mt-3 font-bold">Licensed &amp; insured. Open 7 days, 8 AM to 8 PM.</p></div>
            <QuoteActions />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
