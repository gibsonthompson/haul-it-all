import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Icon from "@/components/Icon";
import { JsonLd, ORG_ID } from "@/lib/schema";
import { site } from "@/lib/site";
import { metroCities, northGaCities } from "@/lib/citiesData";

export const metadata = {
  title: "Junk Removal & Dumpster Rental Service Areas",
  description:
    "Junk removal and dumpster rental in Alpharetta, Roswell, Johns Creek, Sandy Springs, Marietta, Duluth, Cumming, Gainesville, and 17 more towns near Atlanta.",
  alternates: { canonical: "/service-areas" },
  openGraph: {
    title: `Service Areas · ${site.name}`,
    description: "Junk removal, dumpster rental, and demolition across metro Atlanta and North Georgia, from the north metro suburbs to Gainesville and Lake Lanier.",
    url: `${site.url}/service-areas`,
    type: "website",
    images: ["/og.jpg"],
  },
};

export default function ServiceAreasPage() {
  const all = [...metroCities, ...northGaCities];
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name: "Service Areas", item: `${site.url}/service-areas` },
        ],
      },
      {
        "@type": "ItemList",
        name: `${site.name} service areas`,
        itemListElement: all.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: `${c.name}, GA`,
          url: `${site.url}/service-areas/${c.slug}`,
        })),
      },
      {
        "@type": "Service",
        name: "Junk Removal, Dumpster Rental & Demolition",
        provider: { "@id": ORG_ID },
        areaServed: all.map((c) => ({ "@type": "City", name: `${c.name}, GA` })),
      },
    ],
  };

  return (
    <>
      <JsonLd data={schema} />
      <SiteHeader />
      <main>
        <section className="border-b-[3px] border-ink bg-green">
          <div className="mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 lg:pb-16 lg:pt-14">
            <div className="rise max-w-3xl">
              <nav className="flex items-center gap-1.5 text-xs font-bold text-ink/70">
                <Link href="/" className="hover:text-ink">Home</Link>
                <span className="text-ink/40">/</span>
                <span className="text-ink">Service Areas</span>
              </nav>
              <span className="mt-4 inline-flex items-center gap-2 rounded-full border-2 border-ink bg-bone px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wide text-ink">
                {all.length} towns and counting
              </span>
              <h1 className="mt-5 font-display text-[2.6rem] leading-[0.95] text-ink sm:text-6xl lg:text-7xl">Junk Removal &amp; Dumpster Rental Service Areas</h1>
              <p className="mt-5 max-w-2xl text-lg font-medium leading-relaxed text-ink/80">
                We haul junk, rent dumpsters, and handle light demolition across the north Atlanta suburbs and North Georgia, from Sandy Springs and Marietta up through Gainesville and Lake Lanier. Pick your town for local details.
              </p>
            </div>
          </div>
        </section>

        <CityGroup
          eyebrow="North metro Atlanta"
          title="North Atlanta Suburbs"
          intro="Fulton, Cobb, DeKalb, Gwinnett, and Cherokee County cities just north of Atlanta."
          list={metroCities}
        />
        <CityGroup
          eyebrow="Lake Lanier & North Georgia"
          title="Gainesville, Lake Lanier & North Georgia"
          intro="Hall, Forsyth, Gwinnett, Jackson, Dawson, and Lumpkin County towns around Lake Lanier and the foothills."
          list={northGaCities}
          tinted
        />

        <section className="border-t-[3px] border-ink bg-ink text-bone">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
            <h2 className="font-display text-4xl text-green sm:text-5xl">Don&apos;T See Your Town?</h2>
            <p className="mt-4 max-w-md text-base font-medium text-bone/80">Call us. If you are anywhere in the north Atlanta suburbs or North Georgia, we most likely cover you, and we will tell you straight if we don&apos;t.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/#quote" className="rounded-full border-2 border-green bg-green px-7 py-3.5 text-base font-extrabold text-ink transition-colors hover:border-bone hover:bg-bone">Get my free price</Link>
              <a href={site.phoneHref} className="flex items-center gap-2 rounded-full border-2 border-bone bg-transparent px-7 py-3.5 text-base font-extrabold text-bone transition-colors hover:bg-bone hover:text-ink">
                <Icon name="phone" className="h-4 w-4" /> {site.phone}
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

function CityGroup({ eyebrow, title, intro, list, tinted }) {
  return (
    <section className={tinted ? "border-t-[3px] border-ink bg-bone" : ""}>
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <p className="eyebrow text-green-deep">{eyebrow}</p>
        <h2 className="mt-3 font-display text-4xl text-ink sm:text-5xl">{title}</h2>
        <p className="mt-3 max-w-2xl text-base text-ink-soft">{intro}</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:[&>*:last-child:nth-child(odd)]:col-span-2 lg:[&>*:last-child:nth-child(odd)]:col-span-1">
          {list.map((c) => (
            <Link key={c.slug} href={`/service-areas/${c.slug}`} className="group flex flex-col rounded-2xl border-2 border-ink bg-white p-6 transition-colors hover:bg-green">
              <h3 className="font-display text-2xl tracking-tight text-ink">{c.name}, GA</h3>
              <p className="mt-1 text-xs font-bold uppercase tracking-wide text-green-deep group-hover:text-ink/70">{c.countyLabel}</p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft group-hover:text-ink/80">{c.sub}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-extrabold text-ink">
                Junk removal in {c.name} <Icon name="arrow" className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
