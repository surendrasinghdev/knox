import type { ReactNode } from "react";

/** Top of the inner pages. The page below rises into it as a house. */
export function PageHead({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-pale">
      <div className="wrap relative z-10 pb-[112px] pt-11 md:pb-16 md:pt-16">
        <h1 className="max-w-[13em] text-[clamp(2.4rem,4.4vw,3.7rem)]">{title}</h1>
        <p className="mt-4 max-w-[34em] text-[1.14rem] text-mid md:max-w-[min(34em,54%)]">{children}</p>
      </div>
      <svg viewBox="0 0 610 142" aria-hidden="true" className="absolute bottom-0 right-[max(18px,calc((100vw-1240px)/2))] w-[250px] overflow-visible md:w-[clamp(300px,36vw,500px)]">
        <path className="fill-white" d="M6 143V132L330 10 462 60V28h52v52L604 114v29Z" />
        <path className="animate-draw fill-none stroke-org" strokeWidth={9} pathLength={1} strokeDasharray={1} d="M-2000 138H-9L330 10 462 60V28h52v52L604 114" />
      </svg>
    </section>
  );
}
