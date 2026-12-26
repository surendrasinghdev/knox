"use client";
import { ChevronsLeftRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { img, projects, type Pair } from "@/lib/data";

type Props = { id: string; label: string; before: string; after: string; size?: [number, number]; intro?: boolean; className?: string; tagClass?: string };

export function Compare({ id, label, before, after, size = [755, 755], intro, className = "", tagClass = "bottom-4" }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const range = useRef<HTMLInputElement>(null);
  const run = useRef(0);

  const set = useCallback((v: number) => {
    const p = Math.max(0, Math.min(100, v));
    box.current?.style.setProperty("--p", `${p}%`);
    if (range.current) range.current.value = String(p);
  }, []);

  // Slide in from "all before" to the middle, so people see that it moves
  const sweep = useCallback(() => {
    const me = ++run.current;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return set(50);
    let t0 = 0;
    set(96);
    requestAnimationFrame(function step(t) {
      if (run.current !== me) return;
      t0 ||= t;
      const k = Math.min(1, (t - t0) / 1500);
      set(96 - (1 - (1 - k) ** 4) * 50);
      if (k < 1) requestAnimationFrame(step);
    });
  }, [set]);

  useEffect(() => {
    if (intro) sweep();
    else {
      const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { sweep(); io.disconnect(); } }, { threshold: 0.4 });
      if (box.current) io.observe(box.current);
      return () => io.disconnect();
    }
  }, [id, intro, sweep]);

  const move = (x: number) => {
    const r = box.current!.getBoundingClientRect();
    run.current++;
    set(((x - r.left) / r.width) * 100);
  };
  const down = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    if (e.pointerType === "mouse") { e.preventDefault(); move(e.clientX); }
  };
  const tag = `pointer-events-none absolute rounded-md bg-[#1f1e20]/85 px-3 py-1 text-[15px] font-semibold text-white ${tagClass}`;

  return (
    <div ref={box} className={`ba ${className}`} style={{ "--p": "50%" } as React.CSSProperties}
      onPointerDown={down} onPointerMove={(e) => e.currentTarget.hasPointerCapture(e.pointerId) && move(e.clientX)} onClick={(e) => e.detail && move(e.clientX)}>
      <img src={img(`ba-${id}-before.webp`)} width={size[0]} height={size[1]} alt={`Before: ${before}`} loading={intro ? undefined : "lazy"} />
      <img src={img(`ba-${id}-after.webp`)} width={size[0]} height={size[1]} alt={`After: ${after}`} loading={intro ? undefined : "lazy"} className="after" fetchPriority={intro ? "high" : undefined} />
      <span className={`${tag} left-6`}>Before</span><span className={`${tag} right-6`}>After</span>
      <span className="grip" aria-hidden="true"><span className="knob grid size-14 place-items-center rounded-full border-4 border-white bg-org text-white"><ChevronsLeftRight className="size-7" /></span></span>
      <input ref={range} type="range" min={0} max={100} defaultValue={50} aria-label={`Compare before and after: ${label}`} onChange={(e) => { run.current++; set(+e.target.value); }} />
    </div>
  );
}

export function PairCard({ pair: p }: { pair: Pair }) {
  return (
    <figure>
      <Compare id={p.id} label={p.name} before={p.before} after={p.after} className="aspect-square rounded-xl" />
      <figcaption className="mt-3.5"><b className="block font-disp text-[1.3rem]/tight font-semibold">{p.name}</b><span className="text-mid">{p.text}</span></figcaption>
    </figure>
  );
}

export function BeforeAfterGallery() {
  const [i, setI] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const { id, name, before, after } = projects[i];

  const pick = (n: number) => {
    setI(n);
    const r = stage.current!.getBoundingClientRect();
    if (r.top < 60 || r.bottom > innerHeight + 40) scrollTo({ top: scrollY + r.top - 100 });
  };

  return (
    <section id="work" className="wrap section-y grid items-center gap-7 md:grid-cols-[1.12fr_1fr] md:gap-[clamp(26px,4.5vw,72px)]">
      <div ref={stage} data-rv className="max-md:order-2"><Compare key={id} id={id} label={name} before={before} after={after} className="aspect-square rounded-xl" /></div>
      <div className="max-md:contents" data-rv>
        <div><h2>Same spot, before and after</h2>
          <p className="mt-4 text-[1.14rem] text-mid">Drag the handle. Every photo here is from a real Knox Home Remodeling job.</p></div>
        <div role="group" aria-label="Projects" className="border-t border-line max-md:order-3 md:mt-6">
          {projects.map(({ id: pid, name: n, text: t }, k) => (
            <button key={pid} type="button" aria-pressed={k === i} onClick={() => pick(k)} className="group grid w-full grid-cols-[62px_1fr] items-center gap-4 border-b border-line py-2.5 text-left">
              <img src={img(`ba-${pid}-after.webp`)} alt="" loading="lazy" className={`h-[54px] w-[62px] rounded object-cover outline-3 transition-[outline-color] ${k === i ? "outline-org" : "outline-transparent"}`} />
              <span><b className="block font-disp text-[1.18rem]/tight font-semibold decoration-org decoration-2 underline-offset-4 group-hover:underline">{n}</b><span className="block text-base/snug text-mid">{t}</span></span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
