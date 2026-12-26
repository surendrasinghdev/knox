import { ClipboardCheck, Hammer, Heart, ShieldCheck, Star } from "lucide-react";
import { img } from "@/lib/data";
import { Compare } from "./BeforeAfter";
import { Arrow, btn } from "./ui";

export function Hero() {
  return (
    <section className="hero wrap pt-3">
      <div className="hero-text relative z-10 xl:pb-24">
        <div className="relative">
          <p className="on-beam mb-4 flex items-center gap-3 md:mb-0">
            <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-fire text-white"><ShieldCheck aria-hidden className="size-7" strokeWidth={1.8} /></span>
            <span className="leading-tight"><b className="block font-bold">Licensed, bonded &amp; insured</b><span className="text-base text-mid">Home remodeling in Knoxville, TN</span></span>
          </p>
          <h1 className="text-[clamp(2.5rem,4.4vw,3.9rem)] md:pt-[clamp(26px,3.2vw,44px)]">The house you have, made into the one you want.</h1>
        </div>
        <p className="mt-5 max-w-[33em] text-[1.14rem] text-mid">Kitchens, bathrooms, floors, decks and repairs of every size, from Alex and Ala Tomescu. Estimates are quick and free.</p>
        <p className="mt-7 flex flex-wrap gap-3">
          <a href="#estimate" className={btn("fire", "max-md:flex-1")}>Request an estimate<Arrow /></a>
          <a href="#work" className={btn("line", "max-md:flex-1")}>See before &amp; after</a>
        </p>
      </div>
      <div className="house">
        <Compare intro id="entry" label="stone entry and front door" size={[1000, 1352]} tagClass="bottom-6 xl:bottom-[92px]"
          before="an unfinished brick archway with bare sheathing and a tool bag on the step"
          after="the same archway finished with stone veneer and an arched wood entry door" />
        <svg viewBox="0 0 600 700" aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-auto w-full overflow-visible fill-none stroke-org" strokeWidth={9}>
          <path className="animate-draw" pathLength={1} strokeDasharray={1} d="M-1400 132H6L330 10 462 60V28h52v52L604 114" />
        </svg>
      </div>
    </section>
  );
}

const facts = [
  [ClipboardCheck, "Free estimates", "Quick and very competitive"],
  [Hammer, "Sixteen services", "Inside and outside the house"],
  [Heart, "Husband and wife owned", "Founded by Alex and Ala"],
  [Star, "Reviewed by neighbors", "On Google and Facebook"],
] as const;

export function Trust() {
  return (
    <ul className="wrap mb-14 grid grid-cols-2 gap-x-6 gap-y-6 md:mb-20 xl:grid-cols-4">
      {facts.map(([Icon, title, text]) => (
        <li key={title} className="flex items-center gap-4 max-md:flex-col max-md:items-start max-md:gap-2.5">
          <span className="grid size-[52px] shrink-0 place-items-center rounded-lg bg-[#fdeede] text-fire"><Icon aria-hidden className="size-6" /></span>
          <span className="leading-snug"><b className="block font-disp text-[1.18rem]/tight font-semibold">{title}</b><span className="text-base text-mid">{text}</span></span>
        </li>
      ))}
    </ul>
  );
}

export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-[#e9eaee]">
      <img src={img("alex-ala.webp")} width={1800} height={1199} loading="lazy" alt="Alex and Ala Tomescu in Knox Home Remodeling shirts with a tool bag, ladder and paint cans"
        className="h-[104vw] w-full object-cover object-top md:h-[min(66vw,560px)] xl:absolute xl:-right-[9vw] xl:bottom-0 xl:h-full xl:w-auto xl:max-w-none xl:[mask-image:linear-gradient(90deg,transparent,#000_24%)]" />
      <div className="wrap relative flex items-center xl:min-h-[min(56vw,740px)]">
        <div className="max-w-[640px] py-12 xl:max-w-[480px]">
          <h2>Meet Alex and Ala</h2>
          <p className="mb-4 mt-3.5 text-[1.16rem]">The husband and wife behind Knox Home Remodeling.</p>
          <p className="mb-4">Alex learned construction working alongside his dad on every type of project imaginable. Remodeling is still his hobby as much as his trade, and he believes nothing is impossible with the right attitude and skills.</p>
          <p>Ala’s business and marketing skills keep the company running and growing. Together they care most about one thing: outstanding customer service.</p>
          <blockquote className="mt-6 font-disp text-2xl/[1.3] font-medium">“When we leave the job, it looks better than we found it.”</blockquote>
        </div>
      </div>
    </section>
  );
}
