import { notFound } from "next/navigation";
import ServiceDetailPage from "@/components/ServiceDetailPage";
import { marketingMetadata } from "@/lib/schema";
import { getJunkService, junkServiceSlugs } from "@/lib/junkServicesData";

const hub = { name: "Junk Removal", path: "/junk-removal" };

export function generateStaticParams() {
  return junkServiceSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getJunkService(slug);
  if (!service) return {};
  return marketingMetadata({
    title: service.title,
    description: service.description,
    path: `${hub.path}/${service.slug}`,
  });
}

export default async function JunkServicePage({ params }) {
  const { slug } = await params;
  const service = getJunkService(slug);
  if (!service) notFound();
  return <ServiceDetailPage details={service} hub={hub} />;
}
