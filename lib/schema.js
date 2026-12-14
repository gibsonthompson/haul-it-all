import { canonicalUrl, site, faqs } from "@/lib/site";

// This identifier must stay stable if the public canonical host changes.
export const ORG_ID = "https://choosehaulitall.com/#business";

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
    name: site.listingName,
    alternateName: site.name,
    legalName: site.legalName,
    url: canonicalUrl("/"),
    telephone: site.phoneHref.slice(4),
    image: canonicalUrl("/og.jpg"),
    logo: canonicalUrl("/bear.png"),
    description: "Family-owned junk removal, 16-foot dumpster trailer rental and light demolition around Lawrenceville and metro Atlanta.",
    address: {
      "@type": "PostalAddress",
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    paymentAccepted: site.payments.join(", "),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: SERVICES.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", "@id": serviceId(s.path), name: s.name, description: s.description, url: canonicalUrl(s.path), provider: { "@id": ORG_ID } },
      })),
    },
    openingHoursSpecification: [{
      "@type": "OpeningHoursSpecification",
      dayOfWeek: site.hours.days,
      opens: site.hours.opens,
      closes: site.hours.closes,
    }],
    ...(site.sameAs?.length ? { sameAs: site.sameAs } : {}),
  };
}

export function marketingMetadata({ title, description, path }) {
  const url = canonicalUrl(path);
  const socialTitle = typeof title === "string" ? `${title} | ${site.name}` : title.absolute;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: socialTitle,
      description,
      url,
      siteName: site.name,
      type: "website",
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: site.name }],
    },
    twitter: { card: "summary_large_image", title: socialTitle, description, images: ["/og.jpg"] },
  };
}

function serviceId(path) {
  return canonicalUrl(`${path}#service`);
}

export function serviceSchema({ name, description, path }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": serviceId(path),
    name,
    description,
    serviceType: name,
    url: canonicalUrl(path),
    provider: { "@id": ORG_ID },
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
      item: canonicalUrl(t.path),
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
