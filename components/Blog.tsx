"use client";
import { X } from "lucide-react";
import { useRef, useState } from "react";
import { img, posts } from "@/lib/data";
import { Arrow, Head, btn } from "./ui";

export function Blog() {
  const box = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(0);
  const p = posts[i];
  const close = () => box.current?.close();
  const open = (k: number) => { setI(k); box.current?.showModal(); box.current?.scrollTo(0, 0); };
  return (
    <section id="blog" className="section-y bg-pale">
      <div className="wrap">
        <Head title="Advice from the job site">Short reads on looking after a Knoxville home.</Head>
        <div className="grid gap-5 xl:grid-cols-[1.35fr_1fr]">
          {posts.map((a, k) => (
            <button key={a.title} type="button" data-rv onClick={() => open(k)} className={`group grid overflow-hidden rounded-xl bg-white text-left ${k ? "max-md:grid-rows-[190px_1fr] md:min-h-[290px] md:grid-cols-[42%_1fr]" : "grid-rows-[230px_1fr] md:grid-rows-[380px_1fr] xl:row-span-2"}`}>
              <span className="relative overflow-hidden"><img src={img(`${a.img}.webp`)} alt="" loading="lazy" className="absolute inset-0 size-full object-cover transition-[scale] duration-500 group-hover:scale-105" /></span>
              <span className="flex flex-col items-start p-6 md:p-7">
                <span className="text-base text-mid">{a.date}</span>
                <span role="heading" aria-level={3} className={`mb-2.5 mt-1.5 font-disp font-semibold leading-[1.1] ${k ? "text-2xl/[1.1]" : "text-[1.75rem]/[1.1] md:text-[2.1rem]/[1.1]"}`}>{a.title}</span>
                <span className="mb-4 text-[#48474b]">{a.intro}</span>
                <span className="mt-auto flex items-center gap-1.5 font-bold underline decoration-org decoration-2 underline-offset-4">Read, {a.min} min<Arrow /></span>
              </span>
            </button>
          ))}
        </div>
      </div>
      <dialog ref={box} aria-labelledby="post-title" onClick={(e) => e.target === e.currentTarget && close()} className="m-auto max-h-[92dvh] w-[min(820px,100%)] max-w-full overflow-auto rounded-xl bg-white text-ink max-md:m-0 max-md:h-full max-md:max-h-dvh max-md:rounded-none">
        <button type="button" aria-label="Close article" onClick={close} className="sticky top-3.5 z-10 float-right -mb-12 mr-3.5 grid size-12 place-items-center rounded-full bg-white shadow-lg"><X /></button>
        <img src={img(`${p.img}.webp`)} alt="" loading="lazy" className="h-[clamp(200px,38vw,360px)] w-full object-cover" />
        <article className="mx-auto max-w-[740px] p-6 md:p-14">
          <p className="text-mid">{p.date}, {p.min} min read</p>
          <h2 id="post-title" className="mb-5 mt-2 text-[clamp(1.9rem,4vw,2.7rem)]">{p.title}</h2>
          <div className="text-[1.08rem]/[1.7] [&_h3]:mb-2 [&_h3]:mt-7 [&_h3]:text-[1.4rem] [&_li]:mb-2 [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-5" dangerouslySetInnerHTML={{ __html: p.body }} />
          <a href="#estimate" onClick={close} className={btn("org", "mt-6")}>Request an estimate<Arrow /></a>
        </article>
      </dialog>
    </section>
  );
}
