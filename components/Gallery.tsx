"use client";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useRef, useState } from "react";
import { img, photos } from "@/lib/data";
import { Head } from "./ui";

export function Gallery() {
  const box = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(0);
  const step = (d: number) => setI((n) => (n + d + photos.length) % photos.length);
  const round = "fixed z-10 grid size-[52px] place-items-center rounded-full bg-white text-ink max-md:bottom-6 md:top-1/2 md:-translate-y-1/2";
  return (
    <section id="gallery" className="wrap pb-[clamp(60px,7.5vw,108px)]">
      <Head title="Finished projects">Tap a photo for a closer look.</Head>
      <div className="shots">
        {photos.map(([f, c], k) => (
          <button key={f} type="button" data-rv onClick={() => { setI(k); box.current?.showModal(); }} className="group relative overflow-hidden rounded-xl bg-pale">
            <img src={img(`${f}.webp`)} alt="" loading="lazy" className="size-full object-cover transition-[scale] duration-500 group-hover:scale-105" />
            <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 to-transparent px-4 pb-3 pt-11 text-left text-base/tight font-semibold text-white">{c}</span>
          </button>
        ))}
      </div>
      <dialog ref={box} aria-label="Photo" onClick={(e) => e.target === e.currentTarget && box.current?.close()} onKeyDown={(e) => { if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1); }}
        className="h-full max-h-full w-full max-w-full place-items-center overflow-hidden bg-transparent open:grid">
        <button type="button" aria-label="Close photo" onClick={() => box.current?.close()} className="fixed right-4 top-4 z-10 grid size-12 place-items-center rounded-full bg-white text-ink"><X /></button>
        <button type="button" aria-label="Previous photo" onClick={() => step(-1)} className={`${round} left-4`}><ArrowLeft /></button>
        <figure><img src={img(`${photos[i][0]}.webp`)} alt={photos[i][1]} loading="lazy" className="max-h-[80dvh] w-auto max-w-[92vw] rounded-xl" /><figcaption className="mt-3 text-center font-semibold text-white">{photos[i][1]}</figcaption></figure>
        <button type="button" aria-label="Next photo" onClick={() => step(1)} className={`${round} right-4`}><ArrowRight /></button>
      </dialog>
    </section>
  );
}
