import GuidePage, { guideMetadata } from "@/components/GuidePage";
import { junkCostGuide } from "@/lib/guidesData";

export const metadata = guideMetadata(junkCostGuide);

export default function JunkRemovalCostPage() {
  return <GuidePage guide={junkCostGuide} />;
}
