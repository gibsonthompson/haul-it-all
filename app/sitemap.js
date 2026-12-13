import { canonicalUrl } from "@/lib/site";
import { junkServiceSlugs } from "@/lib/junkServicesData";
import { dumpsterServiceSlugs } from "@/lib/dumpsterServicesData";
import { citySlugs } from "@/lib/citiesData";
import { customerGuides } from "@/lib/guidesData";

const staticPages = [
  "/",
  "/junk-removal",
  "/dumpster-rental",
  "/demolition",
  "/about",
  "/service-areas",
];

export default function sitemap() {
  return [
    ...staticPages,
    ...customerGuides.map(({ path }) => path),
    ...junkServiceSlugs.map((slug) => `/junk-removal/${slug}`),
    ...dumpsterServiceSlugs.map((slug) => `/dumpster-rental/${slug}`),
    ...citySlugs.map((slug) => `/service-areas/${slug}`),
  ].map((path) => ({ url: canonicalUrl(path) }));
}
