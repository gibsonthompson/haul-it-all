import GuidePage, { guideMetadata } from "@/components/GuidePage";
import { disposalGuide } from "@/lib/guidesData";

export const metadata = guideMetadata(disposalGuide);

export default function DisposalGuidePage() {
  return <GuidePage guide={disposalGuide} />;
}
