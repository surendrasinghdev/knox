import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { PostCard } from "@/components/Blog";
import { EstimateSection } from "@/components/Estimate";
import { Arrow, Head, btn } from "@/components/ui";
import { byDate, img } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => byDate.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = byDate.find((x) => x.slug === slug)!;
  return { title: p.title, description: p.intro };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const i = byDate.findIndex((x) => x.slug === slug);
  const p = byDate[i];
  const next = [1, 2, 3].map((n) => byDate[(i + n) % byDate.length]);
  return (
    <>
      <article className="pb-[clamp(60px,7.5vw,108px)]">
        <header className="wrap grid items-center gap-8 py-8 md:grid-cols-2 md:gap-[clamp(28px,5vw,72px)] md:py-14">
          <div>
            <Link href="/blog/" className="mb-6 inline-flex min-h-11 items-center gap-2 font-bold underline decoration-org decoration-2 underline-offset-4"><ArrowLeft aria-hidden className="size-5" />All articles</Link>
            <h1 className="text-[clamp(2.2rem,4vw,3.4rem)]">{p.title}</h1>
            <p className="mt-5 text-[1.2rem] text-mid">{p.intro}</p>
            <p className="mt-5 border-l-4 border-org pl-3 font-medium"><time dateTime={p.iso}>{p.date}</time>, {p.min} min read</p>
          </div>
          <img src={img(`${p.img}.webp`)} alt="" className="aspect-[4/3] w-full rounded-xl object-cover" />
        </header>
        <div className="wrap mt-4 md:mt-6">
          <div className="mx-auto max-w-[700px]">
            <div className="text-[1.14rem]/[1.75] [&_h3]:mb-2.5 [&_h3]:mt-9 [&_h3]:text-[1.7rem] [&_li]:mb-2.5 [&_li]:marker:text-org [&_p]:mb-5 [&_ul]:mb-5 [&_ul]:list-disc [&_ul]:pl-6" dangerouslySetInnerHTML={{ __html: p.body }} />
            <a href="#estimate" className={btn("org", "mt-5")}>Request an estimate<Arrow /></a>
          </div>
        </div>
      </article>
      <section className="section-y bg-pale">
        <div className="wrap">
          <Head title="Keep reading" />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3 md:max-xl:[&>:last-child]:hidden">{next.map((x) => <PostCard key={x.slug} post={x} />)}</div>
        </div>
      </section>
      <EstimateSection />
    </>
  );
}
