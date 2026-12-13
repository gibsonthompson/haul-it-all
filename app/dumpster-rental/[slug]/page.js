import { notFound } from "next/navigation";
import ServiceDetailPage from "@/components/ServiceDetailPage";
import { marketingMetadata } from "@/lib/schema";
import { dumpsterServiceSlugs, getDumpsterService } from "@/lib/dumpsterServicesData";

const hub = { name: "Dumpster Rental", path: "/dumpster-rental" };

export function generateStaticParams() {
  return dumpsterServiceSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getDumpsterService(slug);
  if (!service) return {};
  return marketingMetadata({
    title: service.title,
    description: service.description,
    path: `${hub.path}/${service.slug}`,
  });
}

export default async function DumpsterServicePage({ params }) {
  const { slug } = await params;
  const service = getDumpsterService(slug);
  if (!service) notFound();
  return <ServiceDetailPage details={service} hub={hub} rental />;
}
