import { About, Hero, Trust } from "@/components/Sections";
import { BeforeAfterGallery } from "@/components/BeforeAfter";
import { Blog } from "@/components/Blog";
import { EstimateSection, QuickEstimate } from "@/components/Estimate";
import { Gallery } from "@/components/Gallery";
import { Reviews } from "@/components/Reviews";
import { Services } from "@/components/Services";

export default function Home() {
  return (
    <>
      <Hero />
      <QuickEstimate />
      <Trust />
      <Services />
      <BeforeAfterGallery />
      <About />
      <Reviews />
      <Gallery />
      <Blog />
      <EstimateSection />
    </>
  );
}
