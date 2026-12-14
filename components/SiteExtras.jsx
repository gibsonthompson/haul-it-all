import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/Icon";
import { site, trailer } from "@/lib/site";

// Small trust facts shown under heroes. Every item here is a confirmed fact.
export function TrustStrip({ dark = false, className = "mt-6" }) {
  const items = [
    { icon: "shield", label: "Licensed & Insured" },
    { icon: "clock", label: site.hours.label },
    { icon: "truck", label: "16-Foot Dump Trailer" },
    { icon: "camera", label: "Quotes From Photos" },
  ];
  return (
    <ul className={`${className} grid max-w-xl grid-cols-2 gap-2`}>
      {items.map(({ icon, label }) => (
        <li
          key={label}
          className={`flex items-center gap-1.5 rounded-xl border-2 px-3 py-1.5 text-xs font-extrabold sm:text-sm ${
            dark ? "border-bone/25 text-bone" : "border-ink/20 bg-bone/70 text-ink"
          }`}
        >
          <Icon name={icon} className={`h-4 w-4 shrink-0 ${dark ? "text-green" : "text-green-deep"}`} stroke={2.4} />
          {label}
        </li>
      ))}
    </ul>
  );
}

// Standalone links rendered as tappable pills. Same text and href as before.
export function LinkPills({ links, dark = false, className = "mt-5" }) {
  return (
    <ul className={`${className} flex flex-wrap gap-2.5`}>
      {links.map(({ label, href }) => (
        <li key={href}>
          <Link
            href={href}
            className={`group inline-flex min-h-11 items-center gap-2 rounded-full border-2 px-4 py-2 text-sm font-extrabold transition-colors ${
              dark ? "border-ink bg-ink text-green hover:bg-bone hover:text-ink" : "border-ink bg-white text-ink hover:bg-ink hover:text-green"
            }`}
          >
            {label}
            <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" stroke={2.5} />
          </Link>
        </li>
      ))}
    </ul>
  );
}

// Icon cards for service links. Use an even count so no card sits alone.
export function LinkCards({ links, className = "mt-6" }) {
  return (
    <ul className={`${className} grid gap-3 sm:grid-cols-2`}>
      {links.map(({ label, href, icon, text }) => (
        <li key={href}>
          <Link
            href={href}
            className="group flex h-full items-center gap-4 rounded-2xl border-2 border-ink bg-white p-4 transition-colors hover:bg-green"
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border-2 border-ink bg-green text-ink group-hover:bg-bone">
              <Icon name={icon || "box"} className="h-5 w-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-extrabold leading-snug">{label}</span>
              {text && <span className="mt-0.5 block text-sm leading-snug text-ink-soft">{text}</span>}
            </span>
            <Icon name="arrow" className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" stroke={2.5} />
          </Link>
        </li>
      ))}
    </ul>
  );
}

// Real job photos supplied by Gibson. Each photo appears once in the pool.
// Pages pass `exclude` for photos already shown elsewhere on that page, and the
// gallery trims to an even count so every row is full (4 across or 3 across).
const PHOTOS = [
  { src: "/images/dumpster-rental-driveway.jpg", alt: "Haul It All dump trailer parked in a home driveway", caption: "Driveway Drop-Off", pos: "50% 60%" },
  { src: "/images/dumpster-full-load.jpg", alt: "Dump trailer loaded with boxes and household junk", caption: "Household Cleanout Load", pos: "50% 50%" },
  { before: "/images/garage-before.jpg", after: "/images/garage-after.jpg", alt: "Garage before and after a Haul It All cleanout", caption: "Garage Cleanout, Before & After" },
  { src: "/images/junk-haul-furniture.webp", alt: "Office chairs, boxes and bags loaded for junk removal", caption: "Furniture Haul-Away", pos: "50% 75%" },
  { src: "/images/dump-trailer-doors-open.jpg", alt: "Dump trailer with rear barn doors open for loading", caption: "Barn Doors For Easy Loading", pos: "50% 55%" },
  { src: "/images/dump-trailer-empty-driveway.jpg", alt: "Empty dump trailer bed with steel floor", caption: "Clean, Empty Bed", pos: "50% 50%" },
  { src: "/images/truck-and-dump-trailer.webp", alt: "Black tandem-axle dump trailer hitched to a white pickup", caption: "Our Truck And 16-Foot Trailer", pos: "50% 60%" },
  { src: "/images/dumpster-trailer-hero.jpg", alt: "Big Tex 14TD dump trailer set up beside a house", caption: "Big Tex 14TD, Ready To Load", pos: "50% 60%" },
];

function Tile({ photo }) {
  if (photo.before) {
    return (
      <div className="relative grid aspect-[4/5] grid-cols-2 gap-0.5 bg-ink">
        {[["Before", photo.before], ["After", photo.after]].map(([label, src]) => (
          <div key={label} className="relative">
            <Image src={src} alt={`${photo.alt}: ${label.toLowerCase()}`} fill sizes="(min-width: 768px) 140px, 23vw" className="object-cover object-[50%_35%]" />
            <span className="absolute left-1.5 top-1.5 rounded-full bg-ink px-2 py-0.5 text-[10px] font-extrabold text-green sm:text-xs">{label}</span>
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="relative aspect-[4/5]">
      <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 768px) 270px, 45vw" className="object-cover" style={{ objectPosition: photo.pos }} />
    </div>
  );
}

export function PhotoGallery({ title = "Photos From Real Jobs", intro, className = "", exclude = [] }) {
  let photos = PHOTOS.filter((p) => !exclude.includes(p.src));
  if (photos.length % 2) photos = photos.slice(0, -1);
  const cols = photos.length % 4 === 0 ? "md:grid-cols-4" : "md:grid-cols-3";
  return (
    <section className={`border-y-[3px] border-ink bg-white ${className}`}>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-green-deep">Our Work</p>
            <h2 className="mt-2 font-display text-3xl !leading-[1.08] sm:text-5xl">{title}</h2>
          </div>
          {intro && <p className="max-w-md leading-relaxed text-ink-soft">{intro}</p>}
        </div>
        <ul className={`mt-8 grid grid-cols-2 gap-3 ${cols}`}>
          {photos.map((photo) => (
            <li key={photo.src || photo.before}>
              <figure className="overflow-hidden rounded-2xl border-2 border-ink bg-ink">
                <Tile photo={photo} />
                <figcaption className="bg-bone px-3 py-2 text-xs font-extrabold sm:text-sm">{photo.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// Manufacturer dimensions for the trailer. Weight is confirmed per job.
export function TrailerSpecs({ className = "mt-6", compact = false, narrow = false }) {
  return (
    <div className={`${className} rounded-2xl border-[3px] border-ink bg-bone p-5 sm:p-6`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="eyebrow text-green-deep">{trailer.model} Dump Trailer</p>
        <span className="rounded-full bg-ink px-3 py-1 text-xs font-extrabold text-green">About 16 Cubic Yards</span>
      </div>
      <dl className={`mt-4 grid grid-cols-2 gap-3 ${narrow ? "" : "sm:grid-cols-4"}`}>
        {trailer.specs.map(([k, v]) => (
          <div key={k} className="rounded-xl border-2 border-ink/15 bg-white px-3 py-2.5">
            <dt className="text-xs font-bold text-ink-soft">{k}</dt>
            <dd className="font-display text-2xl !leading-tight">{v}</dd>
          </div>
        ))}
      </dl>
      {!compact && (
        <>
          <ul className={`mt-4 grid gap-2 text-sm ${narrow ? "" : "sm:grid-cols-2"}`}>
            {trailer.features.map((f) => (
              <li key={f} className="flex items-center gap-2 font-bold"><Icon name="check" className="h-4 w-4 text-green-deep" stroke={3} />{f}</li>
            ))}
          </ul>
          <p className="mt-4 text-sm leading-relaxed text-ink-soft">
            Dirt, concrete, shingles and other heavy debris fill the weight limit long before the bed looks full. We confirm the weight for your materials when you book.
          </p>
        </>
      )}
    </div>
  );
}

// Numbered steps with green badges.
export function StepList({ steps, dark = false }) {
  return (
    <ol className="mt-8 grid gap-4 md:grid-cols-3">
      {steps.map(({ title, body }, i) => (
        <li key={title} className={`rounded-2xl border-2 p-5 sm:p-6 ${dark ? "border-bone/20 bg-bone/[0.04]" : "border-ink bg-white"}`}>
          <span className="grid h-10 w-10 place-items-center rounded-full bg-green font-display text-xl text-ink">{i + 1}</span>
          <h3 className="mt-4 text-lg font-extrabold">{title}</h3>
          <p className={`mt-2 leading-relaxed ${dark ? "text-bone/80" : "text-ink-soft"}`}>{body}</p>
        </li>
      ))}
    </ol>
  );
}
