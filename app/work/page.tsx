import type { Metadata } from "next";
import { EstimateSection } from "@/components/Estimate";
import { PageHead } from "@/components/PageHead";
import { Work } from "@/components/Work";

export const metadata: Metadata = { title: "Our work", description: "Before and after sliders and finished photos of real Knox Home Remodeling jobs around Knoxville, TN." };

export default function Page() {
  return (
    <>
      <PageHead title="Our work, before and after">Every photo is from a real job by Alex. Drag a handle to compare, or pick a service to narrow it down.</PageHead>
      <Work />
      <EstimateSection />
    </>
  );
}
