import type { Metadata } from "next";
import { EstimateSection } from "@/components/Estimate";
import { PageHead } from "@/components/PageHead";
import { ServiceCard } from "@/components/ServiceCard";
import { exterior, interior } from "@/lib/data";

export const metadata: Metadata = { title: "Services", description: "Kitchens, bathrooms, flooring, tile, decks, painting, fencing and repairs across Knoxville, TN. Free estimates." };

export default function Page() {
  return (
    <>
      <PageHead title="Sixteen services, one phone number">From a loose cabinet door to a full remodel. Choose a service to see real jobs and what’s included.</PageHead>
      <div className="wrap section-y !pt-12 md:!pt-16">
        {([["Inside the house", interior], ["Outside the house", exterior]] as const).map(([t, items]) => (
          <section key={t} className="mb-16 last:mb-0 md:mb-20">
            <h2 className="mb-7 md:mb-9">{t}</h2>
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:gap-x-6 md:gap-y-11 xl:grid-cols-4">{items.map((s) => <ServiceCard key={s[0]} service={s} />)}</div>
          </section>
        ))}
      </div>
      <EstimateSection />
    </>
  );
}
