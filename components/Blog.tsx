import Link from "next/link";
import { img, posts, type Post } from "@/lib/data";
import { Arrow, Head, btn } from "./ui";

/** Big first card, then smaller ones. `stack` puts two beside the big one. */
export function PostCard({ post: a, big, side }: { post: Post; big?: boolean; side?: boolean }) {
  const shape = big ? "grid-rows-[230px_1fr] md:grid-rows-[380px_1fr] xl:row-span-2" : side ? "max-md:grid-rows-[190px_1fr] md:min-h-[290px] md:grid-cols-[42%_1fr]" : "grid-rows-[210px_1fr]";
  return (
    <Link href={`/blog/${a.slug}/`} data-rv className={`group grid overflow-hidden rounded-xl bg-white ${shape}`}>
      <span className="relative overflow-hidden"><img src={img(`${a.img}.webp`)} alt="" loading="lazy" className="absolute inset-0 size-full object-cover transition-[scale] duration-500 group-hover:scale-105" /></span>
      <span className="flex flex-col items-start p-6 md:p-7">
        <span className="text-base text-mid">{a.date}</span>
        <span role="heading" aria-level={3} className={`mb-2.5 mt-1.5 font-disp font-semibold leading-[1.1] ${big ? "text-[1.75rem]/[1.1] md:text-[2.1rem]/[1.1]" : "text-2xl/[1.1]"}`}>{a.title}</span>
        <span className="mb-4 text-[#48474b]">{a.intro}</span>
        <span className="mt-auto flex items-center gap-1.5 font-bold underline decoration-org decoration-2 underline-offset-4">Read, {a.min} min<Arrow /></span>
      </span>
    </Link>
  );
}

export function Blog() {
  return (
    <section id="blog" className="section-y bg-pale">
      <div className="wrap">
        <Head title="Advice from the job site"><Link href="/blog/" className={btn("line")}>All articles<Arrow /></Link></Head>
        <div className="grid gap-5 xl:grid-cols-[1.35fr_1fr]">{posts.slice(0, 3).map((p, k) => <PostCard key={p.slug} post={p} big={!k} side={!!k} />)}</div>
      </div>
    </section>
  );
}
