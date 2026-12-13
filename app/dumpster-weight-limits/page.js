import GuidePage, { guideMetadata } from "@/components/GuidePage";
import { weightGuide } from "@/lib/guidesData";

export const metadata = guideMetadata(weightGuide);

export default function DumpsterWeightLimitsPage() {
  return <GuidePage guide={weightGuide} />;
}
