import GuidePage, { guideMetadata } from "@/components/GuidePage";
import { rentalCostGuide } from "@/lib/guidesData";

export const metadata = guideMetadata(rentalCostGuide);

export default function DumpsterRentalCostPage() {
  return <GuidePage guide={rentalCostGuide} />;
}
