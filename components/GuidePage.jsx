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
import { TrailerSpecs } from "@/components/SiteExtras";
import { breadcrumbSchema, faqSchema, JsonLd, marketingMetadata } from "@/lib/schema";

export function guideMetadata({ title, description, path }) {
  const metadata = marketingMetadata({ title, description, path });
  return { ...metadata, openGraph: { ...metadata.openGraph, type: "article" } };
}

function GuideLink({ link: { href, label } }) {
  return href.startsWith("/") ? (
    <Link className={projectLink} href={href}>{label}</Link>
  ) : (
    <a className={projectLink} href={href}>{label}</a>
  );
}

export default function GuidePage({ guide }) {
  const { title, path, label, parent, intro, takeaway, section, faqs, quote, related } = guide;
  const trail = [{ name: "Home", path: "/" }, ...(parent ? [parent] : []), { name: label, path }];

  return (
    <>
      <JsonLd data={breadcrumbSchema(trail)} />
      <JsonLd data={faqSchema(faqs)} />
      <SiteHeader />
      <main>
        <section className="border-b-[3px] border-ink bg-green">
          <div className={`${projectWidth} grid items-center gap-7 py-8 sm:py-12 md:grid-cols-[1.15fr_0.85fr]`}>
            <div>
              <nav aria-label="Breadcrumb" className="mb-5">
                <ol className="flex flex-wrap gap-x-2 gap-y-1 text-xs font-bold">
                  {trail.slice(0, -1).map((step) => (
                    <li key={step.path}>
                      <Link className={projectLink} href={step.path}>{step.name}</Link>
                      <span aria-hidden="true" className="ml-2">/</span>
                    </li>
                  ))}
                  <li aria-current="page">{label}</li>
                </ol>
              </nav>
              <h1 className={projectHeroTitle}>{title}</h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed">{intro}</p>
              <QuoteActions />
            </div>
            <aside className="frame bg-white p-5 sm:p-7" aria-labelledby="guide-takeaway">
              <h2 id="guide-takeaway" className="font-display text-2xl !leading-tight sm:text-3xl">{takeaway.title}</h2>
              <p className="mt-3 leading-relaxed text-ink-soft">{takeaway.text}</p>
              {takeaway.link && <p className="mt-4"><GuideLink link={takeaway.link} /></p>}
            </aside>
          </div>
        </section>

        <section className={`${projectWidth} grid items-start gap-6 py-10 sm:py-14 md:grid-cols-[0.85fr_1.15fr]`}>
          <div>
            <h2 className={projectTitle}>{section.title}</h2>
            <p className="mt-4 max-w-md leading-relaxed text-ink-soft">{section.intro}</p>
            {guide.specs && <TrailerSpecs narrow />}
          </div>
          <div className="divide-y-2 divide-line border-y-2 border-line">
            {section.items.map((item) => (
              <div key={item.title} className="py-4">
                <h3 className="font-display text-2xl !leading-tight">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{item.text}</p>
                {item.link && <p className="mt-2"><GuideLink link={item.link} /></p>}
              </div>
            ))}
          </div>
        </section>

        <ProjectQuote title={quote.title} service={quote.service}>{quote.text}</ProjectQuote>
        <ProjectFaq title={guide.faqTitle} items={faqs} />

        <nav aria-labelledby="guide-reading" className="border-t-[3px] border-ink bg-bone">
          <div className={`${projectWidth} py-8 sm:py-12`}>
            <h2 id="guide-reading" className="font-display text-2xl !leading-tight sm:text-3xl">Plan Your Next Step</h2>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
              {related.map((link) => <li key={link.href}><GuideLink link={link} /></li>)}
            </ul>
          </div>
        </nav>
      </main>
      <SiteFooter />
    </>
  );
}
