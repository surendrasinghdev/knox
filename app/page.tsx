import { About, Hero, Trust } from "@/components/Sections";
import { BeforeAfterGallery } from "@/components/BeforeAfter";
import { Blog } from "@/components/Blog";
import { EstimateProvider, EstimateSection, QuickEstimate } from "@/components/Estimate";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Header } from "@/components/Header";
import { Reveal } from "@/components/Reveal";
import { Reviews } from "@/components/Reviews";
import { Services } from "@/components/Services";
import { StickyCta } from "@/components/StickyCta";

export default function Home() {
  return (
    <EstimateProvider>
      <a href="#main" className="absolute -left-[999px] z-50 bg-white p-3 focus:left-3 focus:top-3">Skip to content</a>
      <Header />
      <main id="main" className="pt-[72px] xl:pt-[124px]">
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
      </main>
      <Footer />
      <StickyCta />
      <Reveal />
    </EstimateProvider>
  );
}
