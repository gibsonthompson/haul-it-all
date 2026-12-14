import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { ProjectFaq, ProjectQuote, QuoteActions, projectHeroTitle, projectLink, projectTitle, projectWidth } from "@/components/ProjectPage";
import { LinkPills, PhotoGallery, TrustStrip } from "@/components/SiteExtras";
import { breadcrumbSchema, faqSchema, JsonLd, marketingMetadata, serviceSchema } from "@/lib/schema";
import { junkServices } from "@/lib/junkServicesData";
import { junkFaqs } from "@/lib/site";

const path = "/junk-removal";
const name = "Junk Removal";
const description = "Request crew pickup for furniture, appliances, cleanouts or debris in Lawrenceville and nearby metro Atlanta communities.";

export const metadata = marketingMetadata({ title: "Junk Removal in Lawrenceville & Metro Atlanta", description, path });

const groups = [
  {
    title: "Furniture, Appliances & Bulky Items",
    text: "Tell us what the item is, which floor it is on and whether it needs to pass through a narrow doorway.",
    slugs: ["furniture-removal", "appliance-removal", "mattress-removal", "refrigerator-disposal", "hot-tub-removal", "exercise-equipment-removal", "piano-removal", "tv-ewaste-disposal"],
  },
  {
    title: "Home & Property Cleanouts",
    text: "Decide what stays before the crew arrives. For several rooms or an estate, photos of each area show the scope better than a single close-up.",
    slugs: ["garage-cleanout", "estate-cleanout", "hoarding-cleanout", "eviction-cleanout"],
  },
  {
    title: "Debris, Trash & Small Teardowns",
    text: "Describe what the debris is made of and whether it is loose, bagged or still attached. Teardown needs a separate look at the structure and access.",
    slugs: ["construction-debris-removal", "yard-debris-removal", "trash-removal", "shed-demolition"],
  },
];

export default function JunkRemovalPage() {
  return (
    <>
      <JsonLd data={serviceSchema({ name, description, path })} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name, path }])} />
      <JsonLd data={faqSchema(junkFaqs)} />
      <SiteHeader />
      <main>
        <section className="bg-green">
          <div className={`${projectWidth} grid gap-7 py-10 md:grid-cols-[1.2fr_0.8fr] md:items-center lg:py-14`}>
            <div>
              <h1 className={projectHeroTitle}>Junk Removal In Metro Atlanta</h1>
              <p className="mt-5 max-w-lg text-lg leading-relaxed">You shouldn&apos;t have to rent a truck and call in favors to get rid of an old couch. Point out what goes and our crew lifts it, loads it and hauls it away, from a single bulky item to a full garage. For Lawrenceville and nearby metro Atlanta pickups, send your ZIP code and let us know about stairs, tight parking or a long carry.</p>
              <QuoteActions />
              <TrustStrip />
            </div>
            <figure className="frame relative aspect-[4/3] overflow-hidden bg-ink">
              <Image src="/images/junk-haul-furniture.webp" alt="Upholstered chairs, boxes and bags loaded for junk removal" fill priority sizes="(min-width: 1152px) 430px, (min-width: 768px) 38vw, calc(100vw - 32px)" className="object-cover object-[50%_80%]" />
            </figure>
          </div>
        </section>

        <ProjectQuote title="Get A Quote For Your Pickup" service="Junk Removal">
          A list or a few phone photos is plenty. Add your ZIP code, where the items are, and a heads-up about stairs, elevators or anything really heavy.
        </ProjectQuote>

        <section className={`${projectWidth} py-12 sm:py-16`}>
          <h2 className={projectTitle}>Items We Remove &amp; Cleanouts We Handle</h2>
          <div className="mt-6 divide-y-2 divide-line border-y-2 border-line">
            {groups.map(({ title, text, slugs }) => (
              <article key={title} className="grid gap-4 py-6 md:grid-cols-[0.8fr_1.2fr] md:gap-8">
                <div>
                  <h3 className="font-display text-2xl !leading-tight">{title}</h3>
                  <p className="mt-2 max-w-sm leading-relaxed text-ink-soft">{text}</p>
                </div>
                <LinkPills className="content-start" links={slugs.map((slug) => ({ label: junkServices[slug].name, href: `/junk-removal/${slug}` }))} />
              </article>
            ))}
          </div>
        </section>

        <section className="border-y-[3px] border-ink bg-white">
          <div className={`${projectWidth} grid gap-8 py-12 md:grid-cols-2`}>
            <div>
              <h2 className={projectTitle}>How To Prepare For Pickup</h2>
              <p className="mt-4 leading-relaxed text-ink-soft">Mark anything that stays, clear a route if you can and tell us where the crew can park. Flag an appliance that is still connected or an item that might need to come apart. Leave hazardous materials out of the pickup and ask about any item you are unsure of.</p>
              <LinkPills links={[{ label: "See The Pickup Preparation Checklist", href: "/how-to-prepare" }, { label: "Read About Disposal Options", href: "/where-does-junk-go" }]} />
            </div>
            <div>
              <h2 className={projectTitle}>What Affects The Quote?</h2>
              <p className="mt-4 leading-relaxed text-ink-soft">The amount and type of material, the work to carry it out and any special handling all matter. A couch at the garage door takes different work than one down a stairwell. Share photos of the route as well as the items so the quote can reflect both.</p>
              <LinkPills links={[{ label: "Read The Junk Removal Cost Guide", href: "/junk-removal-cost" }]} />
            </div>
          </div>
        </section>

        <section className="bg-ink text-bone">
          <div className={`${projectWidth} grid items-start gap-7 py-12 md:grid-cols-2`}>
            <div>
              <h2 className={projectTitle}>From Quote To Pickup</h2>
              <p className="mt-4 text-bone/80">Start with the items and address. After you agree on the scope and schedule, show the crew what goes when they arrive. They carry out, load and haul the agreed items.</p>
            </div>
            <div>
              <h3 className="font-display text-2xl !leading-tight">Planning A Project With Several Load Days?</h3>
              <p className="mt-3 text-bone/80">If you plan to do the lifting and need somewhere to put debris as you work, consider an on-site trailer.</p>
              <Link href="/dumpster-rental" className="mt-4 inline-block font-extrabold text-green underline underline-offset-4">Explore Dumpster Rental</Link>
            </div>
          </div>
        </section>

        <PhotoGallery exclude={["/images/junk-haul-furniture.webp"]} title="Recent Junk Removal Loads" intro="Real photos from our truck and trailer. Furniture, boxes, bags and everything in between." className="border-t-0" />

        <section className={`${projectWidth} pt-12`}>
          <h2 className={projectTitle}>Check Pickup Availability In Your Area</h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">
            Start with <Link href="/service-areas/lawrenceville" className={projectLink}>Lawrenceville</Link>, <Link href="/service-areas/duluth" className={projectLink}>Duluth</Link> or <Link href="/service-areas/suwanee" className={projectLink}>Suwanee</Link>, or see <Link href="/service-areas" className={projectLink}>all listed service areas</Link>. Include your ZIP code so we can discuss pickup at your address.
          </p>
        </section>
        <ProjectFaq title="Junk Removal FAQs" items={junkFaqs} />
        <section className="border-t-[3px] border-ink bg-green">
          <div className={`${projectWidth} flex flex-col gap-2 py-12 md:flex-row md:items-end md:justify-between`}>
            <div><h2 className={projectTitle}>Show Us What Needs To Go</h2><p className="mt-3 font-bold">Licensed &amp; insured. Open 7 days, 8 AM to 8 PM.</p></div>
            <QuoteActions />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
