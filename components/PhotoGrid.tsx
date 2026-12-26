"use client";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";
import { img } from "@/lib/data";

export type Photo = { src: string; caption: string; w?: number; h?: number };
export const captionBar = "absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 to-transparent px-4 pb-3 pt-11 text-left text-base/tight font-semibold text-white";

/** Renders the photos through `children`, which gets a function that opens one full size. */
export function Lightbox({ photos, children }: { photos: Photo[]; children: (open: (i: number) => void) => ReactNode }) {
  const box = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(0);
  const p = photos[i] ?? photos[0];
  const step = (d: number) => setI((n) => (n + d + photos.length) % photos.length);
  const round = "fixed z-10 grid size-[52px] place-items-center rounded-full bg-white text-ink max-md:bottom-6 md:top-1/2 md:-translate-y-1/2";
  return (
    <>
      {children((k) => { setI(k); box.current?.showModal(); })}
      <dialog ref={box} aria-label="Photo" onClick={(e) => e.target === e.currentTarget && box.current?.close()} onKeyDown={(e) => { if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1); }}
        className="h-full max-h-full w-full max-w-full place-items-center overflow-hidden bg-transparent open:grid">
        <button type="button" aria-label="Close photo" onClick={() => box.current?.close()} className="fixed right-4 top-4 z-10 grid size-12 place-items-center rounded-full bg-white text-ink"><X /></button>
        <button type="button" aria-label="Previous photo" onClick={() => step(-1)} className={`${round} left-4`}><ArrowLeft /></button>
        {p && <figure><img src={img(`${p.src}.webp`)} alt={p.caption} loading="lazy" className="max-h-[80dvh] w-auto max-w-[92vw] rounded-xl" /><figcaption className="mt-3 text-center font-semibold text-white">{p.caption}</figcaption></figure>}
        <button type="button" aria-label="Next photo" onClick={() => step(1)} className={`${round} right-4`}><ArrowRight /></button>
      </dialog>
    </>
  );
}

/** Photos at their own proportions, in columns. */
export function PhotoGrid({ photos }: { photos: Photo[] }) {
  return (
    <Lightbox photos={photos}>{(open) => (
      <div className="columns-2 gap-3 md:columns-3 md:gap-4 xl:columns-4">
        {photos.map((p, k) => (
          <button key={p.src} type="button" onClick={() => open(k)} className="group relative mb-3 block w-full overflow-hidden rounded-xl bg-pale md:mb-4">
            <img src={img(`${p.src}.webp`)} width={p.w} height={p.h} alt="" loading="lazy" className="h-auto w-full transition-[scale] duration-500 group-hover:scale-105" />
            <span className={captionBar}>{p.caption}</span>
          </button>
        ))}
      </div>
    )}</Lightbox>
  );
}
