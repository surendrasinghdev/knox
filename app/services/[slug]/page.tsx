import { Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Compare, PairCard } from "@/components/BeforeAfter";
import { EstimateSection, Prefill } from "@/components/Estimate";
import { House } from "@/components/House";
import { serviceIcons } from "@/components/icons";
import { PhotoGrid, type Photo } from "@/components/PhotoGrid";
import { ServiceCard } from "@/components/ServiceCard";
import { Arrow, Head, btn } from "@/components/ui";
import { details, exterior, findPair, interior, services } from "@/lib/data";
import photos from "@/lib/photos.json";
import reviews from "@/lib/reviews.json";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => services.map(([slug]) => ({ slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const text = services.find((s) => s[0] === slug)![2];
  return { title: `${details[slug].title} in Knoxville, TN`, description: `${text} Free estimates: 865-585-7089.` };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const [, name, text, included] = services.find((s) => s[0] === slug)!;
  const d = details[slug];
  const [main, ...rest] = d.pairs.map(findPair);
  const review = reviews.find((r) => r.name === d.review)!;
  const shots = (photos as Record<string, Photo[]>)[slug];
  const inside = interior.some((s) => s[0] === slug);
  const group = inside ? interior : exterior;
  const at = group.findIndex((s) => s[0] === slug);
  const others = [1, 2, 3, 4].map((n) => group[(at + n) % group.length]);
  const list = d.list ?? included.split(", ").map((x) => x[0].toUpperCase() + x.slice(1));
  const Icon = serviceIcons[slug];
  return (
    <>
      <Prefill service={name} />
      <section className="hero hero-sm wrap pb-4 pt-3 md:pb-0">
        <div className="hero-text relative z-10 md:pb-14">
          <div className="relative">
            <p className="on-beam mb-4 flex items-center gap-3 md:mb-0">
              <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-org text-white"><Icon aria-hidden className="size-7" strokeWidth={1.8} /></span>
              <span className="leading-tight"><Link href="/services/" className="block font-bold underline decoration-org decoration-2 underline-offset-4">All services</Link><span className="text-base text-mid">{inside ? "Interior" : "Exterior"}</span></span>
            </p>
            <h1 className="text-[clamp(2.4rem,4.2vw,3.6rem)] md:pt-[clamp(26px,3vw,40px)]">{d.title}</h1>
          </div>
          <p className="mt-5 max-w-[33em] text-[1.14rem] text-mid">{text}</p>
          <p className="mt-7 flex flex-wrap gap-3"><a href="#estimate" className={btn("org", "max-md:flex-1")}>Request an estimate<Arrow /></a></p>
        </div>
        <House><Compare intro id={main.id} label={main.name} before={main.before} after={main.after} tagClass="bottom-6" /></House>
      </section>

      <section className="section-y bg-char text-white">
        <div className="wrap grid gap-10 md:grid-cols-2 md:gap-[clamp(32px,6vw,96px)]">
          <div data-rv>
            <h2>What we take care of</h2>
            <p className="mt-4 text-[#dcdbde]">{d.more}</p>
            <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {list.map((x) => <li key={x} className="flex items-start gap-3 text-[1.1rem] font-medium"><span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-org text-white"><Check aria-hidden className="size-4" strokeWidth={3} /></span>{x}</li>)}
            </ul>
          </div>
          <figure data-rv className="self-center rounded-xl bg-white p-7 text-ink md:p-9">
            <blockquote className="text-[1.12rem]/[1.65]">“{review.text}”</blockquote>
            <figcaption className="mt-5 font-semibold">{review.name}<span className="block text-base font-normal text-mid">{review.source} review</span></figcaption>
          </figure>
        </div>
      </section>

      {(rest.length > 0 || shots.length > 2) && (
        <section className="wrap section-y">
          {rest.length === 1 && (
            <div className="grid items-center gap-7 md:grid-cols-2 md:gap-[clamp(28px,5vw,80px)]">
              <Compare id={rest[0].id} label={rest[0].name} before={rest[0].before} after={rest[0].after} className="aspect-square rounded-xl" />
              <div><h2>{rest[0].name}, before and after</h2><p className="mb-7 mt-4 text-[1.14rem] text-mid">{rest[0].text}. Drag the handle to compare.</p><Link href="/work/" className={btn("line")}>See more of our work<Arrow /></Link></div>
            </div>
          )}
          {rest.length > 1 && <>
            <h2 className="mb-7 md:mb-9">More before and after</h2>
            <div className={`grid gap-x-5 gap-y-9 md:grid-cols-2 ${rest.length === 3 ? "xl:grid-cols-3" : ""}`}>{rest.map((p) => <PairCard key={p.id} pair={p} />)}</div>
          </>}
          {shots.length > 2 && <>
            <h2 className={`mb-7 md:mb-9 ${rest.length ? "mt-16 md:mt-20" : ""}`}>Finished work</h2>
            <PhotoGrid photos={shots} />
          </>}
        </section>
      )}

      <section className="section-y bg-pale">
        <div className="wrap">
          <Head title={inside ? "More inside the house" : "More outside the house"}><Link href="/services/" className={btn("line")}>All services<Arrow /></Link></Head>
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:gap-x-6 xl:grid-cols-4">{others.map((s) => <ServiceCard key={s[0]} service={s} />)}</div>
        </div>
      </section>
      <EstimateSection />
    </>
  );
}
