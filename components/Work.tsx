"use client";
import { useState } from "react";
import { entryPair, pairs, services } from "@/lib/data";
import photos from "@/lib/photos.json";
import { PairCard } from "./BeforeAfter";
import { PhotoGrid, type Photo } from "./PhotoGrid";
import { btn } from "./ui";

const byService = photos as Record<string, Photo[]>;
const every = [...new Map(Object.values(byService).flat().map((p) => [p.src, p])).values()];
// Mix the rooms so the first screen is not eight kitchens
const mixed = every.map((p, i) => [((i * 37) % every.length), p] as const).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
const allPairs = [...pairs, entryPair];

/** One filter drives both the before/after sliders and the photos. */
export function Work() {
  const [pick, setPick] = useState("");
  const [morePairs, setMorePairs] = useState(false);
  const [morePhotos, setMorePhotos] = useState(false);
  const ba = allPairs.filter((p) => !pick || p.service === pick);
  const shots = pick ? byService[pick] : mixed;
  const baShown = pick || morePairs ? ba : ba.slice(0, 6);
  const shotsShown = pick || morePhotos ? shots : shots.slice(0, 24);
  const chip = (id: string, label: string) => (
    <button key={id} type="button" aria-pressed={pick === id} onClick={() => setPick(id)}
      className={`min-h-11 shrink-0 rounded-lg px-4 font-semibold transition-colors ${pick === id ? "bg-org font-bold text-white" : "bg-pale hover:bg-line"}`}>{label}</button>
  );
  return (
    <div className="wrap pb-[clamp(60px,7.5vw,108px)] pt-10 md:pt-14">
      <div role="group" aria-label="Filter by service" className="no-bar flex gap-2 max-md:-mx-[18px] max-md:overflow-x-auto max-md:px-[18px] max-md:py-1 md:flex-wrap">
        {chip("", "All work")}{services.map(([id, n]) => chip(id, n))}
      </div>
      <h2 className="mb-6 mt-12 md:mb-8">Before and after</h2>
      <div className="grid gap-x-5 gap-y-9 md:grid-cols-2 xl:grid-cols-3">{baShown.map((p) => <PairCard key={p.id} pair={p} />)}</div>
      {baShown.length < ba.length && <p className="mt-9 text-center"><button type="button" onClick={() => setMorePairs(true)} className={btn("line")}>Show all {ba.length} before and afters</button></p>}
      <h2 className="mb-6 mt-16 md:mb-8 md:mt-20">Finished photos</h2>
      <PhotoGrid key={pick} photos={shotsShown} />
      {shotsShown.length < shots.length && <p className="mt-6 text-center"><button type="button" onClick={() => setMorePhotos(true)} className={btn("line")}>Show all {shots.length} photos</button></p>}
    </div>
  );
}
