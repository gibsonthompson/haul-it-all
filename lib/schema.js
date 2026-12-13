import { site, faqs, areas } from "@/lib/site";

export const ORG_ID = `${site.url}/#business`;

const geoCircle = () => ({
  "@type": "GeoCircle",
  geoMidpoint: {
    "@type": "GeoCoordinates",
    latitude: site.geo.lat,
    longitude: site.geo.lng,
  },
  geoRadius: String(site.geo.radiusMeters),
});

// Named towns are what people (and AI answer engines) actually ask about, so
// areaServed lists each one as a City alongside the radius.
export const servedAreas = () => [
  ...areas.map((name) => ({ "@type": "City", name: `${name}, GA` })),
  geoCircle(),
];

const SERVICES = [
  { name: "Junk Removal", path: "/junk-removal", description: "Full-service junk removal: furniture, appliances, garage, estate, and hoarding cleanouts, construction debris, and yard waste. Our crew does all the lifting." },
  { name: "Dumpster Rental", path: "/dumpster-rental", description: "16 ft driveway dumpster rental, flat rate with tonnage included, for cleanouts, renovations, roofing, and yard projects." },
  { name: "Demolition", path: "/demolition", description: "Light demolition with full debris haul-away: interior gut-outs, sheds, decks, fences, small concrete slabs, hot tubs, and above-ground pools." },
];

// LocalBusiness for a service-area business. Haul It All is the brand,
// ALJ Management LLC is the operating company (legalName).
export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": ORG_ID,
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    telephone: site.phone,
    image: `${site.url}/og.jpg`,
    logo: `${site.url}/bear.png`,
    priceRange: "$$",
    slogan: site.tagline,
    description:
      "Junk removal, 16 ft dumpster rental, and light demolition across metro Atlanta and North Georgia. Flat upfront pricing, same-week service, and donation-first disposal.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Gainesville",
      addressRegion: "GA",
      addressCountry: "US",
    },
    areaServed: servedAreas(),
    knowsAbout: ["Junk removal", "Dumpster rental", "Demolition", "Garage cleanouts", "Estate cleanouts", "Construction debris removal", "Appliance recycling", "Furniture donation"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: SERVICES.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.name, description: s.description, url: `${site.url}${s.path}` },
      })),
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: site.phone,
      contactType: "customer service",
      areaServed: "US-GA",
      availableLanguage: "English",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "07:00",
        closes: "19:00",
      },
    ],
    ...(site.sameAs?.length ? { sameAs: site.sameAs } : {}),
    // NOTE: no aggregateRating until real, visible reviews exist.
  };
}

export function serviceSchema({ name, description, path }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType: name,
    url: `${site.url}${path}`,
    provider: { "@id": ORG_ID },
    areaServed: servedAreas(),
  };
}

export function faqSchema(items = faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbSchema(trail) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: `${site.url}${t.path}`,
    })),
  };
}

// Server-render JSON-LD.
export function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
