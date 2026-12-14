import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { ProjectFaq, ProjectQuote, QuoteActions, projectHeroTitle, projectLink, projectTitle, projectWidth } from "@/components/ProjectPage";
import { LinkCards, LinkPills, PhotoGallery, StepList, TrailerSpecs, TrustStrip } from "@/components/SiteExtras";
import Icon from "@/components/Icon";
import { JsonLd, ORG_ID, faqSchema, marketingMetadata } from "@/lib/schema";
import { canonicalUrl, faqs, site, steps } from "@/lib/site";

export const metadata = marketingMetadata({
  title: { absolute: "Junk Removal & Dumpster Rental in Lawrenceville & Metro Atlanta | Haul It All" },
  description: "Request junk removal, 16-foot dumpster trailer rental or light demolition in Lawrenceville, Gwinnett County and nearby metro Atlanta communities.",
  path: "/",
});

const options = [
  { title: "Junk Removal", href: "/junk-removal", icon: "sofa", text: "You point, we lift. Our crew carries everything out, loads it and hauls it off, whether it is one bulky couch or a house full of stuff." },
  { title: "Dumpster Rental", href: "/dumpster-rental", icon: "truck", text: "We drop our 16-foot dump trailer in your driveway and you fill it on your own schedule. Great for remodels and cleanouts that take a few days." },
];

const junkLinks = [
  { label: "Furniture Removal", href: "/junk-removal/furniture-removal", icon: "sofa" },
  { label: "Appliance Removal", href: "/junk-removal/appliance-removal", icon: "fridge" },
  { label: "Garage Cleanouts", href: "/junk-removal/garage-cleanout", icon: "garage" },
  { label: "Estate Cleanouts", href: "/junk-removal/estate-cleanout", icon: "house" },
  { label: "Construction Debris Removal", href: "/junk-removal/construction-debris-removal", icon: "wrench" },
  { label: "Hot Tub Removal", href: "/junk-removal/hot-tub-removal", icon: "hottub" },
];

const communities = [
  ["Lawrenceville", "lawrenceville"], ["Duluth", "duluth"], ["Suwanee", "suwanee"],
  ["Norcross", "norcross"], ["Buford", "buford"], ["Johns Creek", "johns-creek"],
];

const guides = [
  { label: "What Affects Junk Removal Cost?", href: "/junk-removal-cost", icon: "tag", text: "Stairs, item count and heavy debris" },
  { label: "What Should A Rental Quote Cover?", href: "/dumpster-rental-cost", icon: "truck", text: "Dates, materials and weight" },
  { label: "How To Prepare For Pickup", href: "/how-to-prepare", icon: "check", text: "A quick checklist before we arrive" },
  { label: "Find Local Disposal Options", href: "/where-does-junk-go", icon: "recycle", text: "Local landfill and drop-off options" },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", "@id": canonicalUrl("/#website"), name: site.name, alternateName: site.listingName, url: canonicalUrl("/"), publisher: { "@id": ORG_ID } }} />
      <JsonLd data={faqSchema(faqs)} />
      <SiteHeader />
      <main>
        <section className="bg-green">
          <div className={`${projectWidth} grid items-center gap-8 py-9 sm:py-12 md:grid-cols-[1.2fr_0.8fr] lg:py-16`}>
            <div>
              <h1 className={projectHeroTitle}>Junk Removal &amp; Dumpster Rental In Lawrenceville &amp; Metro Atlanta</h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed sm:text-lg">
                Got a garage you can&apos;t park in, a room full of old furniture or a remodel about to start? Haul It All handles junk removal, rents out a 16-foot dumpster trailer you can load yourself, and takes down old sheds, decks and fences with light demolition. We focus on Lawrenceville and work across metro Atlanta. Send a few photos and your ZIP code and we&apos;ll get back to you with a plan.
              </p>
              <QuoteActions />
              <TrustStrip />
            </div>
            <figure className="frame relative aspect-[4/3] overflow-hidden bg-ink md:aspect-[4/5]">
              <Image src="/images/junk-haul-furniture.webp" alt="Upholstered chairs, boxes and bags loaded for junk removal" fill priority sizes="(min-width: 1152px) 430px, (min-width: 768px) 38vw, calc(100vw - 32px)" className="object-cover object-[50%_80%]" />
              <figcaption className="absolute bottom-3 left-3 rounded-full bg-ink px-3 py-1.5 text-xs font-extrabold text-green">A Real Haul-Away</figcaption>
            </figure>
          </div>
        </section>

        <ProjectQuote title="Tell Us What You Need Cleared">
          Tell us your city or ZIP code, what needs to go and when you&apos;d like it gone. A quick phone photo of the pile, or of where the trailer would sit, gets you a more accurate quote.
        </ProjectQuote>

        <section className={`${projectWidth} py-12 sm:py-16`}>
          <h2 className={projectTitle}>Should You Book A Pickup Or Rent A Dumpster?</h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">It comes down to one question: do you want to do the lifting? If not, book a pickup. If you&apos;d rather load at your own pace, rent the trailer.</p>
          <div className="mt-7 grid gap-4 md:grid-cols-2">
            {options.map(({ title, href, text, icon }) => (
              <article key={href} className="frame flex flex-col bg-white p-6 sm:p-8">
                <span className="grid h-12 w-12 place-items-center rounded-xl border-2 border-ink bg-green"><Icon name={icon} className="h-6 w-6" /></span>
                <h3 className="mt-5 font-display text-3xl"><Link href={href} className={projectLink}>{title}</Link></h3>
                <p className="mt-3 flex-1 leading-relaxed text-ink-soft">{text}</p>
              </article>
            ))}
          </div>
          <p className="mt-6"><Link href="/junk-removal-vs-dumpster-rental" className={projectLink}>Compare Junk Removal And Dumpster Rental</Link></p>
        </section>

        <section className="border-y-[3px] border-ink bg-white">
          <div className={`${projectWidth} grid items-center gap-8 py-12 sm:py-16 md:grid-cols-2`}>
            <figure className="frame relative order-last aspect-[4/3] overflow-hidden bg-ink md:order-first">
              <Image src="/images/truck-and-dump-trailer.webp" alt="Black tandem-axle dump trailer hitched to a white pickup" fill sizes="(min-width: 1152px) 540px, (min-width: 768px) 48vw, calc(100vw - 32px)" className="object-cover object-[50%_61%]" />
            </figure>
            <div>
              <h2 className={projectTitle}>Is A 16-Foot Trailer Right For Your Project?</h2>
              <p className="mt-4 leading-relaxed text-ink-soft">We run one trailer, a 16-foot Big Tex dump trailer with 4-foot steel sides. That&apos;s a lot of room for a garage cleanout, a kitchen tear-out or a move. Heavy stuff like dirt, concrete and shingles is the exception: it hits the weight limit fast, so tell us what you&apos;re loading and we&apos;ll make sure it works before we deliver.</p>
              <TrailerSpecs compact className="mt-5" />
              <Link href="/what-size-dumpster" className={`mt-5 inline-block ${projectLink}`}>Check Trailer Fit And Capacity</Link>
            </div>
          </div>
        </section>

        <section className={`${projectWidth} grid gap-8 py-12 sm:py-16 md:grid-cols-[0.9fr_1.1fr] md:items-center`}>
          <div>
            <h2 className={projectTitle}>From One Bulky Item To A Full Cleanout</h2>
            <p className="mt-4 leading-relaxed text-ink-soft">One old recliner by the garage door. A fridge that has to come down a flight of stairs. A whole house after a move. Each one is a different job, so tell us what&apos;s going and where it is and we&apos;ll plan the crew around it.</p>
          </div>
          <LinkCards links={junkLinks} className="" />
        </section>

        <section id="demolition" className="scroll-mt-20 border-y-[3px] border-ink bg-green">
          <div className={`${projectWidth} grid gap-6 py-12 sm:py-14 md:grid-cols-2 md:items-center`}>
            <h2 className={projectTitle}>Have A Shed, Deck Or Fence To Remove?</h2>
            <div>
              <p className="leading-relaxed">That rotting deck or leaning shed doesn&apos;t have to be your weekend project. Send us photos of the structure, how it&apos;s attached and the path out to the driveway. We&apos;ll take a look, tell you what light demolition involves and haul every piece away when it&apos;s down.</p>
              <LinkPills links={[{ label: "Explore Light Demolition", href: "/demolition" }]} dark className="mt-5" />
            </div>
          </div>
        </section>

        <section id="how" className="scroll-mt-20 bg-ink text-bone">
          <div className={`${projectWidth} py-12 sm:py-16`}>
            <h2 className={projectTitle}>How To Plan A Junk Pickup</h2>
            <StepList steps={steps} dark />
          </div>
        </section>

        <PhotoGallery exclude={["/images/junk-haul-furniture.webp", "/images/truck-and-dump-trailer.webp"]} intro="No stock photos here. This is our trailer, our truck and the kind of loads we haul." />

        <section id="areas" className={`${projectWidth} scroll-mt-20 py-12 sm:py-16`}>
          <h2 className={projectTitle}>Lawrenceville, Gwinnett County &amp; Nearby Communities</h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">We focus on Lawrenceville and the Gwinnett County communities around it. Each town guide covers local bulk pickup and drop-off options too. For a crew pickup or trailer delivery, send your ZIP code and we&apos;ll confirm we can get to you.</p>
          <ul className="mt-6 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap">
            {communities.map(([name, slug]) => (
              <li key={slug}>
                <Link href={`/service-areas/${slug}`} className="flex min-h-11 items-center gap-1.5 rounded-full border-2 border-ink bg-white px-4 py-2 text-sm font-extrabold hover:bg-green">
                  <Icon name="house" className="h-4 w-4 text-green-deep" />{name}
                </Link>
              </li>
            ))}
          </ul>
          <Link className={`mt-6 inline-block ${projectLink}`} href="/service-areas">See All Service Areas</Link>
        </section>

        <section id="promise" className="scroll-mt-20 border-y-[3px] border-ink bg-white">
          <div className={`${projectWidth} grid gap-8 py-12 sm:py-16 md:grid-cols-[0.8fr_1.2fr] md:items-center`}>
            <div>
              <h2 className={projectTitle}>Plan Your Project Before You Book</h2>
              <p className="mt-4 leading-relaxed text-ink-soft">Not sure what to ask for yet? These short guides walk through pricing, rental quotes and getting ready for pickup day.</p>
            </div>
            <LinkCards links={guides} className="" />
          </div>
        </section>

        <ProjectFaq title="Junk Removal &amp; Dumpster Rental FAQs" items={faqs} />
        <section className="border-t-[3px] border-ink bg-green">
          <div className={`${projectWidth} flex flex-col gap-2 py-12 md:flex-row md:items-end md:justify-between`}>
            <div>
              <h2 className={projectTitle}>Ready To Clear Some Space?</h2>
              <p className="mt-3 font-bold">Call {site.phone}. {site.hours.label}.</p>
            </div>
            <QuoteActions />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
