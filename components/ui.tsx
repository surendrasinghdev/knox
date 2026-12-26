import { ArrowUpRight, ChevronDown, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

const tones = {
  org: "bg-org text-white hover:bg-org-dark",
  ink: "bg-ink text-white hover:bg-black",
  line: "bg-white text-ink ring-2 ring-inset ring-ink hover:bg-ink hover:text-white",
};
export const btn = (tone: keyof typeof tones, extra = "") =>
  `group inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-lg px-6 text-[1.1rem] font-bold whitespace-nowrap transition-colors active:translate-y-px ${tones[tone]} ${extra}`;

export const Arrow = () => <ArrowUpRight aria-hidden className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />;

export function Head({ title, children, light }: { title: string; children?: ReactNode; light?: boolean }) {
  return (
    <div data-rv className="mb-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-3 md:mb-11">
      <h2>{title}</h2>
      {typeof children === "string" ? <p className={`max-w-[32em] ${light ? "text-[#cfced2]" : "text-mid"}`}>{children}</p> : children}
    </div>
  );
}

/** Input shell: icon, small label, control. Selects get a chevron with real breathing room on the right. */
export function Field({ icon: Icon, label, error, select, id, children }: { icon: LucideIcon; label: string; error?: string; select?: boolean; id: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className={`relative flex items-start gap-3 rounded-lg bg-pale px-4 py-2.5 ring-1 ring-inset transition-shadow focus-within:bg-white focus-within:ring-2 focus-within:ring-org ${error ? "ring-2 ring-[#b3261e]" : "ring-[#c9c8cd] hover:ring-mid"}`}>
        <Icon aria-hidden className="mt-3 size-5 shrink-0 text-org" strokeWidth={1.9} />
        <span className="min-w-0 flex-1">
          <span className="block text-sm/5 font-medium text-mid">{label}</span>
          {children}
        </span>
        {select && <ChevronDown aria-hidden className="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2 text-ink" />}
      </label>
      {error && <p id={`${id}-error`} className="mt-1.5 text-[15px] font-medium text-[#b3261e]">{error}</p>}
    </div>
  );
}
export const control = "block w-full appearance-none bg-transparent py-0.5 text-[17px]/6 font-medium text-ink outline-none placeholder:font-normal placeholder:text-[#77767b]";
