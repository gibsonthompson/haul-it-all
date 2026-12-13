import GuidePage, { guideMetadata } from "@/components/GuidePage";
import { sizeGuide } from "@/lib/guidesData";

export const metadata = guideMetadata(sizeGuide);

export default function DumpsterSizeGuidePage() {
  return <GuidePage guide={sizeGuide} />;
}
