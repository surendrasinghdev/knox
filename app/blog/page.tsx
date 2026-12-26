import type { Metadata } from "next";
import { PostCard } from "@/components/Blog";
import { EstimateSection } from "@/components/Estimate";
import { PageHead } from "@/components/PageHead";
import { byDate } from "@/lib/data";

export const metadata: Metadata = { title: "Blog", description: "Short reads on looking after a Knoxville home: gutters, kitchens, bathrooms, tile and seasonal checklists." };

export default function Page() {
  return (
    <>
      <PageHead title="Advice from the job site">Short reads on looking after a Knoxville home, from kitchens to gutters.</PageHead>
      <section aria-label="Articles" className="bg-white">
        <div className="wrap section-y !pt-12 md:!pt-16 [&_a]:!bg-pale">
          <div className="grid gap-5 xl:grid-cols-[1.35fr_1fr]">{byDate.slice(0, 3).map((p, k) => <PostCard key={p.slug} post={p} big={!k} side={!!k} />)}</div>
          <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">{byDate.slice(3).map((p) => <PostCard key={p.slug} post={p} />)}</div>
        </div>
      </section>
      <EstimateSection />
    </>
  );
}
