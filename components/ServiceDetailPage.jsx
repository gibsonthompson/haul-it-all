import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import {
  ProjectFaq,
  ProjectQuote,
  QuoteActions,
  projectHeroTitle,
  projectLink,
  projectTitle,
  projectWidth,
} from "@/components/ProjectPage";
import { breadcrumbSchema, faqSchema, JsonLd, serviceSchema } from "@/lib/schema";

function Preparation({ items }) {
  return (
    <div className="frame bg-white p-5 sm:p-7">
      <h2 className="font-display text-2xl !leading-tight sm:text-3xl">Before You Request A Quote</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-ink-soft marker:text-green-deep">
        {items.map((item) => <li key={item} className="pl-1 leading-relaxed">{item}</li>)}
      </ul>
    </div>
  );
}

export default function ServiceDetailPage({ details, hub, rental = false }) {
  const path = `${hub.path}/${details.slug}`;
  const faqs = details.faqs.map(([q, a]) => ({ q, a }));
  const trail = [{ name: "Home", path: "/" }, hub, { name: details.name, path }];
  const service = {
    ...serviceSchema({ name: details.name, description: details.description, path }),
    areaServed: "Gainesville, the Lake Lanier area and the northern Atlanta suburbs",
  };

  return (
    <>
      <JsonLd data={service} />
      <JsonLd data={breadcrumbSchema(trail)} />
      <JsonLd data={faqSchema(faqs)} />
      <SiteHeader />
      <main>
        <section className={rental ? "bg-bone" : "bg-green"}>
          <div className={`${projectWidth} grid gap-7 py-8 sm:py-12 md:grid-cols-[1.15fr_0.85fr] md:items-center`}>
            <div>
              <nav aria-label="Breadcrumb" className="mb-5">
                <ol className="flex flex-wrap gap-x-2 gap-y-1 text-xs font-bold">
                  {trail.slice(0, -1).map(({ name, path }) => (
                    <li key={path}>
                      <Link href={path} className={projectLink}>{name}</Link>
                      <span aria-hidden="true" className="ml-2">/</span>
                    </li>
                  ))}
                  <li aria-current="page">{details.name}</li>
                </ol>
              </nav>
              <h1 className={projectHeroTitle}>{details.title}</h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed">{details.lede}</p>
              <QuoteActions />
            </div>
            {rental ? (
              <figure className="frame overflow-hidden bg-white">
                <div className="relative aspect-[4/3] border-b-[3px] border-ink">
                  <Image
                    src="/images/dumpster-trailer-hero.jpg"
                    alt="Black dump trailer parked on a driveway, viewed from the hitch end"
                    fill
                    priority
                    sizes="(min-width: 1200px) 460px, (min-width: 768px) 42vw, calc(100vw - 32px)"
                    className="object-cover object-[50%_62%]"
                  />
                </div>
                <figcaption className="px-4 py-3 text-sm font-extrabold">16-Foot Dump Trailer</figcaption>
              </figure>
            ) : <Preparation items={details.prep} />}
          </div>
        </section>

        <section className="border-y-[3px] border-ink bg-white">
          <div className={`${projectWidth} grid items-start gap-8 py-10 sm:py-14 lg:grid-cols-[0.85fr_1.15fr]`}>
            <div>
              <h2 className={projectTitle}>{details.scopeTitle}</h2>
              <p className="mt-4 leading-relaxed text-ink-soft">{details.limit}</p>
            </div>
            <dl className="divide-y-2 divide-line border-y-2 border-line">
              {details.scope.map(([name, description]) => (
                <div key={name} className="py-3.5">
                  <dt className="text-lg font-extrabold">{name}</dt>
                  <dd className="mt-1 leading-relaxed text-ink-soft">{description}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className={rental ? "bg-green" : "bg-bone"}>
          <div className={`${projectWidth} grid items-start gap-7 py-10 sm:py-14 md:grid-cols-2`}>
            <div>
              <h2 className={projectTitle}>What Affects The Quote?</h2>
              <p className="mt-4 leading-relaxed">{details.pricing}</p>
            </div>
            {rental ? <Preparation items={details.prep} /> : (
              <div>
                <h2 className="font-display text-2xl !leading-tight sm:text-3xl">Check Pickup Availability</h2>
                <p className="mt-3 leading-relaxed text-ink-soft">Haul It All takes pickup requests in Gainesville, the Lake Lanier area and the northern Atlanta suburbs. Include your city or ZIP code so we can confirm availability for your address.</p>
                <Link href="/service-areas" className={`mt-3 inline-block ${projectLink}`}>See Listed Service Areas</Link>
              </div>
            )}
          </div>
        </section>

        <ProjectQuote title={rental ? "Request A Trailer Rental Quote" : "Request A Pickup Quote"} service={hub.name}>
          {details.quote}
        </ProjectQuote>

        {rental && (
          <section className={`${projectWidth} pt-10 sm:pt-14`}>
            <h2 className="font-display text-2xl !leading-tight sm:text-3xl">Check Delivery Availability</h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft">Haul It All takes rental requests around Gainesville and Lake Lanier and in the northern Atlanta suburbs. Tell us where you want the trailer so we can confirm delivery access and availability.</p>
            <Link href="/service-areas" className={`mt-3 inline-block ${projectLink}`}>See Listed Service Areas</Link>
          </section>
        )}

        {details.resource && (
          <aside aria-label="Public disposal or permit guidance" className={`${projectWidth} pt-10 sm:pt-14`}>
            <div className="border-l-4 border-green-deep pl-4 sm:pl-6">
              <p className="max-w-2xl leading-relaxed text-ink-soft">{details.resource.text}</p>
              <a className={`mt-2 inline-block ${projectLink}`} href={details.resource.url}>{details.resource.label}</a>
            </div>
          </aside>
        )}

        <ProjectFaq title={`${details.name} FAQs`} items={faqs} />

        <section className="border-t-[3px] border-ink bg-white">
          <div className={`${projectWidth} grid gap-6 py-10 md:grid-cols-2 md:items-center`}>
            <div>
              <h2 className="font-display text-2xl !leading-tight sm:text-3xl">Related Services &amp; Guides</h2>
              <ul className="mt-4 space-y-2">
                {details.related.map(([href, label]) => (
                  <li key={href}><Link href={href} className={projectLink}>{label}</Link></li>
                ))}
                <li><Link href={hub.path} className={projectLink}>{`All ${hub.name} Options`}</Link></li>
              </ul>
            </div>
            <QuoteActions />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
