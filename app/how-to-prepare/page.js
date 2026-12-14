import GuidePage, { guideMetadata } from "@/components/GuidePage";
import { preparationGuide } from "@/lib/guidesData";

export const metadata = guideMetadata(preparationGuide);

export default function HowToPreparePage() {
  return <GuidePage guide={preparationGuide} />;
}
