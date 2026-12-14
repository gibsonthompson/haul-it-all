import GuidePage, { guideMetadata } from "@/components/GuidePage";
import { comparisonGuide } from "@/lib/guidesData";

export const metadata = guideMetadata(comparisonGuide);

export default function JunkRemovalComparisonPage() {
  return <GuidePage guide={comparisonGuide} />;
}
