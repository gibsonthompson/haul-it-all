import Link from "next/link";
import QuoteForm from "@/components/QuoteForm";
import Faq from "@/components/Faq";
import { site } from "@/lib/site";

export const projectWidth = "mx-auto max-w-6xl px-4 sm:px-6";
export const projectTitle = "font-display text-3xl !leading-[1.08] sm:text-5xl";
export const projectHeroTitle = "font-display text-[clamp(2.25rem,10vw,2.65rem)] !leading-[1.04] sm:text-6xl";
export const projectLink = "font-extrabold underline decoration-2 underline-offset-4 hover:decoration-green-deep";

export function QuoteActions({ dark = false }) {
  const style = "inline-flex min-h-12 items-center justify-center rounded-full border-2 px-5 py-2.5 text-sm font-extrabold sm:text-base";
  return (
    <div className="mt-6 flex flex-wrap gap-3">
      <Link href="#quote" className={`${style} ${dark ? "border-green bg-green text-ink hover:bg-bone" : "border-ink bg-ink text-green hover:bg-bone hover:text-ink"}`}>
        Request A Quote
      </Link>
      <a href={site.phoneHref} className={`${style} ${dark ? "border-bone text-bone hover:border-green hover:text-green" : "border-ink bg-bone text-ink hover:bg-white"}`}>
        {site.phone}
      </a>
    </div>
  );
}

export function ProjectQuote({ title, children, service }) {
  return (
    <section id="quote" className="scroll-mt-20 border-y-[3px] border-ink bg-white">
      <div className={`${projectWidth} grid items-start gap-7 py-10 md:grid-cols-[0.8fr_1.2fr] md:gap-12 md:py-14`}>
        <div>
          <h2 className={projectTitle}>{title}</h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-ink-soft">{children}</p>
        </div>
        <QuoteForm defaultService={service} />
      </div>
    </section>
  );
}

export function ProjectFaq({ title, items }) {
  return (
    <section id="faq" className={`${projectWidth} scroll-mt-20 py-12 sm:py-16`}>
      <h2 className={`${projectTitle} mb-7 text-center`}>{title}</h2>
      <Faq items={items} />
    </section>
  );
}
