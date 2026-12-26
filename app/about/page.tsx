import type { Metadata } from "next";
import Link from "next/link";
import { EstimateSection } from "@/components/Estimate";
import { About, Steps } from "@/components/Sections";
import { Arrow, btn } from "@/components/ui";
import { img } from "@/lib/data";

export const metadata: Metadata = { title: "About Alex and Ala", description: "Alex and Ala Tomescu are the husband and wife behind Knox Home Remodeling in Knoxville, TN." };

export default function Page() {
  return (
    <>
      <About page />
      <Steps />
      <section className="section-y bg-char text-white">
        <div className="wrap grid items-center gap-9 md:grid-cols-2 md:gap-[clamp(32px,6vw,88px)]">
          <img data-rv src={img("alex-working.webp")} loading="lazy" alt="Alex at work on a job" className="aspect-[4/5] w-full rounded-xl object-cover md:max-h-[640px]" />
          <div data-rv>
            <h2>Repairs, remodels and whole new spaces</h2>
            <p className="mt-5 text-[1.12rem] text-[#dcdbde]">Whether you want to renovate the space you have or add a new one, Alex and Ala are happy to help you get there.</p>
            <p className="mt-4 text-[1.12rem] text-[#dcdbde]">Alex loves the variety of the projects he works on, and the challenge in each one. The company is licensed, bonded and insured.</p>
            <p className="mt-8 flex flex-wrap gap-3"><Link href="/services/" className={btn("org")}>See all services<Arrow /></Link><Link href="/work/" className={btn("line")}>See our work</Link></p>
          </div>
        </div>
      </section>
      <EstimateSection />
    </>
  );
}
