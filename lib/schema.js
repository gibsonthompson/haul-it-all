import { site, faqs, areas } from "@/lib/site";

// Keep the existing business identifier when changing the public canonical host.
export const ORG_ID = "https://choosehaulitall.com/#business";

export const servedAreas = () => areas.map((name) => ({ "@type": "City", name: `${name}, GA` }));

const SERVICES = [
  { name: "Junk Removal", path: "/junk-removal", description: "Pickup and haul-away for furniture, appliances, cleanouts and debris." },
  { name: "Dumpster Rental", path: "/dumpster-rental", description: "Delivery and pickup of one 16-foot dump trailer that customers load themselves." },
  { name: "Light Demolition", path: "/demolition", description: "Light demolition assessment for sheds, decks and fences." },
];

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
    description: "Junk removal, 16-foot dumpster trailer rental and light demolition in North Georgia and the northern Atlanta suburbs.",
    areaServed: servedAreas(),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: SERVICES.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.name, description: s.description, url: `${site.url}${s.path}` },
      })),
    },
    ...(site.sameAs?.length ? { sameAs: site.sameAs } : {}),
  };
}

export function marketingMetadata({ title, description, path }) {
  const socialTitle = typeof title === "string" ? `${title} | ${site.name}` : title.absolute;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: socialTitle,
      description,
      url: path,
      siteName: site.name,
      type: "website",
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: site.name }],
    },
    twitter: { card: "summary_large_image", title: socialTitle, description, images: ["/og.jpg"] },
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
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
