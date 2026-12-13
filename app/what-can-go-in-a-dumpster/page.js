import GuidePage, { guideMetadata } from "@/components/GuidePage";
import { materialsGuide } from "@/lib/guidesData";

export const metadata = guideMetadata(materialsGuide);

export default function DumpsterMaterialsPage() {
  return <GuidePage guide={materialsGuide} />;
}
