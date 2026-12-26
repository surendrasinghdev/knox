import type { ReactNode } from "react";

/** The logo's house outline: whatever goes in `.ba` is clipped to it, and the roofline is drawn on top. */
export function House({ children, beam = true, className = "" }: { children: ReactNode; beam?: boolean; className?: string }) {
  return (
    <div className={`house ${className}`}>
      {children}
      <svg viewBox="0 0 600 700" aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-auto w-full overflow-visible fill-none stroke-org" strokeWidth={9}>
        <path className={beam ? "animate-draw" : ""} pathLength={1} strokeDasharray={1} d={`${beam ? "M-1400 132H6" : "M-4 136"}L330 10 462 60V28h52v52L604 114`} />
      </svg>
    </div>
  );
}
