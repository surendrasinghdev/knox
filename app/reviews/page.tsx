import type { Metadata } from "next";
import { EstimateSection } from "@/components/Estimate";
import { PageHead } from "@/components/PageHead";
import { Arrow, btn } from "@/components/ui";
import { MAPS_URL } from "@/lib/data";
import reviews from "@/lib/reviews.json";

export const metadata: Metadata = { title: "Reviews", description: "What Knoxville homeowners say about Alex and Knox Home Remodeling, from Google and Facebook." };

export default function Page() {
  return (
    <>
      <PageHead title="What neighbors say about Alex">{`${reviews.length} reviews from Google and Facebook, in the customers’ own words.`}</PageHead>
      <section aria-label="Reviews" className="wrap section-y !pt-12 md:!pt-16">
        <div className="gap-5 md:columns-2 xl:columns-3">
          {reviews.map((r) => (
            <figure key={r.name} className="mb-5 break-inside-avoid rounded-xl bg-pale p-7">
              <blockquote>“{r.text}”</blockquote>
              <figcaption className="mt-4 font-semibold">{r.name}<span className="block text-base font-normal text-mid">{r.source} review</span></figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-8 flex flex-wrap gap-3">
          <a className={btn("line")} target="_blank" rel="noopener" href={MAPS_URL}>Google<Arrow /></a>
          <a className={btn("line")} target="_blank" rel="noopener" href="https://www.facebook.com/pg/knoxhomeremodeling/reviews/">Facebook<Arrow /></a>
          <a className={btn("line")} target="_blank" rel="noopener" href="https://www.yelp.com/biz/-HwO19LjEBRReJhj4TDUrg">Yelp<Arrow /></a>
        </p>
      </section>
      <EstimateSection />
    </>
  );
}
