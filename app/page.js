import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { ProjectFaq, ProjectQuote, QuoteActions, projectHeroTitle, projectLink, projectTitle, projectWidth } from "@/components/ProjectPage";
import { JsonLd, ORG_ID, faqSchema, marketingMetadata } from "@/lib/schema";
import { canonicalUrl, faqs, site, steps } from "@/lib/site";

export const metadata = marketingMetadata({
  title: { absolute: "Junk Removal & Dumpster Rental in Lawrenceville & Metro Atlanta | Haul It All" },
  description: "Request junk removal, 16-foot dumpster trailer rental or light demolition in Lawrenceville, Gwinnett County and nearby metro Atlanta communities.",
  path: "/",
});

const options = [
  { title: "Junk Removal", href: "/junk-removal", text: "Choose a pickup when you know what needs to go and want a crew to carry it out and load it. It works for one bulky piece or a cleanout with several rooms." },
  { title: "Dumpster Rental", href: "/dumpster-rental", text: "Rent the trailer when debris will build up over the course of a project and you plan to load it yourself. Discuss your materials, placement and pickup dates before you book." },
];

const communities = [
  ["Lawrenceville", "lawrenceville"], ["Duluth", "duluth"], ["Suwanee", "suwanee"],
  ["Norcross", "norcross"], ["Buford", "buford"], ["Johns Creek", "johns-creek"],
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", "@id": canonicalUrl("/#website"), name: site.name, url: canonicalUrl("/"), publisher: { "@id": ORG_ID } }} />
      <JsonLd data={faqSchema(faqs)} />
      <SiteHeader />
      <main>
        <section className="bg-green">
          <div className={`${projectWidth} grid items-center gap-6 py-8 sm:gap-7 sm:py-10 md:grid-cols-[1.25fr_0.75fr] lg:py-14`}>
            <div>
              <h1 className={projectHeroTitle}>Junk Removal &amp; Dumpster Rental In Lawrenceville &amp; Metro Atlanta</h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed sm:mt-5 sm:text-lg">
                Haul It All helps you clear out a room, make space in the garage or plan for renovation debris.
                Request a crew for junk removal, rent a 16-foot dumpster trailer to load yourself, or ask about light demolition.
                We take requests in Lawrenceville and nearby metro Atlanta communities. Share your ZIP code so we can confirm availability.
              </p>
              <QuoteActions />
            </div>
            <figure className="frame relative aspect-[4/3] overflow-hidden bg-ink">
              <Image src="/images/junk-haul-furniture.webp" alt="Upholstered chairs, boxes and bags loaded for junk removal" fill priority sizes="(min-width: 1152px) 430px, (min-width: 768px) 38vw, calc(100vw - 32px)" className="object-cover object-[50%_80%]" />
            </figure>
          </div>
        </section>

        <ProjectQuote title="Tell Us What You Need Cleared">
          Share your city or ZIP code, what needs to go and your preferred dates. A photo of the items or trailer placement helps us understand the job.
        </ProjectQuote>

        <section className={`${projectWidth} py-12 sm:py-16`}>
          <h2 className={projectTitle}>Should You Book A Pickup Or Rent A Dumpster?</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {options.map(({ title, href, text }) => (
              <article key={href} className="frame bg-white p-6 sm:p-8">
                <h3 className="font-display text-3xl"><Link href={href} className={projectLink}>{title}</Link></h3>
                <p className="mt-4 leading-relaxed text-ink-soft">{text}</p>
              </article>
            ))}
          </div>
          <p className="mt-5"><Link href="/junk-removal-vs-dumpster-rental" className={projectLink}>Compare Junk Removal And Dumpster Rental</Link></p>
        </section>

        <section className="border-y-[3px] border-ink bg-white">
          <div className={`${projectWidth} grid items-center gap-7 py-12 md:grid-cols-2`}>
            <figure className="frame relative order-last aspect-[4/3] overflow-hidden bg-ink md:order-first">
              <Image src="/images/truck-and-dump-trailer.webp" alt="Black tandem-axle dump trailer hitched to a white pickup" fill sizes="(min-width: 1152px) 540px, (min-width: 768px) 48vw, calc(100vw - 32px)" className="object-cover object-[50%_61%]" />
            </figure>
            <div>
              <h2 className={projectTitle}>Is A 16-Foot Trailer Right For Your Project?</h2>
              <p className="mt-4 leading-relaxed text-ink-soft">Haul It All rents one 16-foot dump trailer. For a garage cleanout or a remodel, check what you plan to load, how much of it you have and where the trailer could sit. A narrow entrance or a pile of heavy material can change the plan before anything is delivered.</p>
              <Link href="/what-size-dumpster" className={`mt-4 inline-block ${projectLink}`}>Check Trailer Fit And Capacity</Link>
            </div>
          </div>
        </section>

        <section className={`${projectWidth} grid gap-8 py-12 md:grid-cols-2 sm:py-16`}>
          <div>
            <h2 className={projectTitle}>From One Bulky Item To A Full Cleanout</h2>
            <p className="mt-4 leading-relaxed text-ink-soft">Tell us which items should go and where they are. A couch by the garage, a refrigerator down a flight of stairs and a room full of mixed items each call for a different plan.</p>
          </div>
          <ul className="divide-y-2 divide-line border-y-2 border-line">
            {[
              ["Furniture Removal", "/junk-removal/furniture-removal"], ["Appliance Removal", "/junk-removal/appliance-removal"],
              ["Garage Cleanouts", "/junk-removal/garage-cleanout"], ["Estate Cleanouts", "/junk-removal/estate-cleanout"],
              ["Construction Debris Removal", "/junk-removal/construction-debris-removal"],
            ].map(([label, href]) => <li key={href}><Link className={`block py-3 ${projectLink}`} href={href}>{label}</Link></li>)}
          </ul>
        </section>

        <section id="demolition" className="scroll-mt-20 border-y-[3px] border-ink bg-green">
          <div className={`${projectWidth} grid gap-6 py-12 md:grid-cols-2 md:items-center`}>
            <h2 className={projectTitle}>Have A Shed, Deck Or Fence To Remove?</h2>
            <div>
              <p className="leading-relaxed">If something is still standing or attached, ask for a light demolition assessment. Share photos of the structure, its attachments and the way in. Describe which debris should be hauled away so it can be covered in the quote.</p>
              <Link href="/demolition" className={`mt-4 inline-block ${projectLink}`}>Explore Light Demolition</Link>
            </div>
          </div>
        </section>

        <section id="how" className="scroll-mt-20 bg-ink text-bone">
          <div className={`${projectWidth} py-12 sm:py-16`}>
            <h2 className={projectTitle}>How To Plan A Junk Pickup</h2>
            <ol className="mt-7 grid list-decimal gap-6 pl-6 marker:font-extrabold marker:text-green md:grid-cols-3 md:gap-10">
              {steps.map(({ title, body }) => <li key={title} className="pl-1"><h3 className="text-lg font-extrabold">{title}</h3><p className="mt-2 leading-relaxed text-bone/80">{body}</p></li>)}
            </ol>
          </div>
        </section>

        <section id="areas" className={`${projectWidth} scroll-mt-20 py-12 sm:py-16`}>
          <h2 className={projectTitle}>Lawrenceville, Gwinnett County &amp; Nearby Communities</h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">Start with Lawrenceville and the nearby city guides for local collection and drop-off information. For a crew pickup or trailer delivery, send your ZIP code and project details so we can confirm availability.</p>
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-3">
            {communities.map(([name, slug]) => <li key={slug}><Link className={projectLink} href={`/service-areas/${slug}`}>{name}</Link></li>)}
          </ul>
          <Link className={`mt-5 inline-block ${projectLink}`} href="/service-areas">See All Service Areas</Link>
        </section>

        <section id="promise" className="scroll-mt-20 border-y-[3px] border-ink bg-white">
          <div className={`${projectWidth} grid gap-6 py-12 md:grid-cols-2`}>
            <div>
              <h2 className={projectTitle}>Plan Your Project Before You Book</h2>
              <p className="mt-4 leading-relaxed text-ink-soft">Start with what you need removed, whether you want help loading and what might complicate access.</p>
            </div>
            <ul className="grid content-center gap-4">
              <li><Link className={projectLink} href="/junk-removal-cost">What Affects Junk Removal Cost?</Link></li>
              <li><Link className={projectLink} href="/dumpster-rental-cost">What Should A Rental Quote Cover?</Link></li>
              <li><Link className={projectLink} href="/how-to-prepare">How To Prepare For Pickup</Link></li>
            </ul>
          </div>
        </section>

        <ProjectFaq title="Junk Removal &amp; Dumpster Rental FAQs" items={faqs} />
        <section className="border-t-[3px] border-ink bg-green">
          <div className={`${projectWidth} py-10`}>
            <h2 className={projectTitle}>Ready To Clear Some Space?</h2>
            <QuoteActions />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
