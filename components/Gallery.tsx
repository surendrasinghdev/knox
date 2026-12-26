"use client";
import Link from "next/link";
import { homePhotos, img } from "@/lib/data";
import { Lightbox, captionBar } from "./PhotoGrid";
import { Arrow, Head, btn } from "./ui";

export function Gallery() {
  return (
    <section id="gallery" className="wrap pb-[clamp(60px,7.5vw,108px)]">
      <Head title="Finished projects"><Link href="/work/" className={btn("line")}>See all our work<Arrow /></Link></Head>
      <Lightbox photos={homePhotos.map(([src, caption]) => ({ src, caption }))}>{(open) => (
        <div className="shots">
          {homePhotos.map(([f, c], k) => (
            <button key={f} type="button" data-rv onClick={() => open(k)} className="group relative overflow-hidden rounded-xl bg-pale">
              <img src={img(`${f}.webp`)} alt="" loading="lazy" className="size-full object-cover transition-[scale] duration-500 group-hover:scale-105" />
              <span className={captionBar}>{c}</span>
            </button>
          ))}
        </div>
      )}</Lightbox>
    </section>
  );
}
