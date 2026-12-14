import Link from "next/link";
import { site, nav } from "@/lib/site";
import { JsonLd, localBusinessSchema } from "@/lib/schema";
import { metroCities, northGaCities } from "@/lib/citiesData";
import { Bear, Wordmark } from "@/components/Brand";
import Icon from "@/components/Icon";

// Linked from every page so crawlers reach the deeper service pages.
const POPULAR = [
  { label: "Furniture Removal", href: "/junk-removal/furniture-removal" },
  { label: "Appliance Removal", href: "/junk-removal/appliance-removal" },
  { label: "Garage Cleanouts", href: "/junk-removal/garage-cleanout" },
  { label: "Estate Cleanouts", href: "/junk-removal/estate-cleanout" },
  { label: "Hot Tub Removal", href: "/junk-removal/hot-tub-removal" },
  { label: "Construction Debris", href: "/junk-removal/construction-debris-removal" },
  { label: "Renovation Dumpster", href: "/dumpster-rental/renovation-dumpster" },
  { label: "Junk Removal Cost", href: "/junk-removal-cost" },
  { label: "Dumpster Rental Cost", href: "/dumpster-rental-cost" },
];

export default function SiteFooter() {
  return (
    <footer className="border-t-[3px] border-ink bg-ink text-bone">
      <JsonLd data={localBusinessSchema()} />
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_0.9fr_1.4fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="overflow-hidden rounded-xl border-2 border-bone/30">
                <Bear className="h-12 w-12 object-cover" />
              </span>
              <Wordmark className="text-2xl" onDark />
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-bone/70">
              Junk removal, 16-foot dumpster trailer rental and light demolition around Lawrenceville and metro Atlanta.
            </p>
            <div className="mt-6 flex flex-col gap-2 text-sm">
              <a href={site.phoneHref} className="flex items-center gap-2 font-extrabold hover:text-green">
                <Icon name="phone" className="h-4 w-4" /> {site.phone}
              </a>
              <p className="flex items-center gap-2 text-bone/80"><Icon name="clock" className="h-4 w-4 text-green" /> {site.hours.label}</p>
              <p className="flex items-center gap-2 text-bone/80"><Icon name="shield" className="h-4 w-4 text-green" /> Licensed &amp; Insured</p>
            </div>
          </div>
          <div>
            <h3 className="eyebrow text-green">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {nav.map((n) => <li key={n.href}><Link href={n.href} className="text-bone/80 hover:text-green">{n.label}</Link></li>)}
              <li><Link href="/about" className="text-bone/80 hover:text-green">About Us</Link></li>
              <li><a href="/#quote" className="text-bone/80 hover:text-green">Request A Quote</a></li>
            </ul>
          </div>
          <div>
            <h3 className="eyebrow text-green">Popular Services</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {POPULAR.map((p) => <li key={p.href}><Link href={p.href} className="text-bone/80 hover:text-green">{p.label}</Link></li>)}
            </ul>
          </div>
          <div>
            <h3 className="eyebrow text-green">Service Areas</h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm [&>li:last-child:nth-child(odd)]:col-span-2">
              {[...metroCities, ...northGaCities].map((c) => (
                <li key={c.slug}><Link href={`/service-areas/${c.slug}`} className="text-bone/80 hover:text-green">{c.name}</Link></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-bone/15 pt-6 text-xs text-bone/50 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} {site.legalName}. {site.listingName} is operated by {site.legalName}. Family-owned, licensed and insured.</p>
          <p>Request availability for your project address.</p>
        </div>
      </div>
    </footer>
  );
}