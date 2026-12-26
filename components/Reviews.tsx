"use client";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { reviews } from "@/lib/data";
import { Arrow, Head, btn } from "./ui";

export function Reviews() {
  const rail = useRef<HTMLDivElement>(null);
  const [end, setEnd] = useState({ start: true, stop: false });
  const check = useCallback(() => {
    const r = rail.current;
    if (r) setEnd({ start: r.scrollLeft < 8, stop: r.scrollLeft + r.clientWidth > r.scrollWidth - 8 });
  }, []);
  useEffect(() => { check(); addEventListener("resize", check); return () => removeEventListener("resize", check); }, [check]);
  const slide = (d: number) => rail.current?.scrollBy({ left: d * ((rail.current.firstElementChild as HTMLElement).offsetWidth + 20), behavior: "smooth" });
  const arrow = "grid size-[52px] place-items-center rounded-full ring-2 ring-inset ring-ink transition-colors hover:bg-ink hover:text-white disabled:pointer-events-none disabled:opacity-30";
  return (
    <section id="reviews" className="section-y">
      <div className="wrap"><Head title="What neighbors say about Alex">
        <div className="flex gap-2.5">
          <button type="button" aria-label="Previous reviews" disabled={end.start} onClick={() => slide(-1)} className={arrow}><ArrowLeft /></button>
          <button type="button" aria-label="Next reviews" disabled={end.stop} onClick={() => slide(1)} className={arrow}><ArrowRight /></button>
        </div>
      </Head></div>
      <div ref={rail} onScroll={check} tabIndex={0} role="region" aria-label="Customer reviews" className="no-bar flex snap-x snap-mandatory gap-5 overflow-x-auto py-1 [--g:max(clamp(18px,4vw,48px),calc((100vw-1240px)/2))] [padding-inline:var(--g)] [scroll-padding-inline:var(--g)]">
        {reviews.map(([h, t, n, s]) => (
          <figure key={n} data-rv className="flex shrink-0 basis-[min(390px,82vw)] snap-start flex-col rounded-xl bg-pale p-7">
            <h3 className="mb-3.5 text-[1.55rem]/[1.2]">“{h}”</h3>
            <p className="mb-5 text-[#48474b]">{t}</p>
            <figcaption className="mt-auto font-semibold">{n}<span className="block text-base font-normal text-mid">{s} review</span></figcaption>
          </figure>
        ))}
      </div>
      <p className="wrap mt-8"><Link href="/reviews/" className={btn("line")}>Read all reviews<Arrow /></Link></p>
    </section>
  );
}
