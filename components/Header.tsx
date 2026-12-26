"use client";
import { Mail, MapPin, PhoneCall } from "lucide-react";
import { useEffect, useState } from "react";
import { EMAIL, PHONE, TEL, img, nav } from "@/lib/data";
import { Socials } from "./Socials";
import { Arrow, btn } from "./ui";

export function Header() {
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setStuck(scrollY > 40);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("keydown", onKey);
    const spy = new IntersectionObserver((es) => es.forEach((e) => {
      const h = `#${e.target.id}`;
      setActive((a) => (e.isIntersecting ? h : a === h ? "" : a));
    }), { rootMargin: "-45% 0px -50%" });
    document.querySelectorAll("main section[id]").forEach((s) => spy.observe(s));
    return () => { removeEventListener("scroll", onScroll); removeEventListener("keydown", onKey); spy.disconnect(); };
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-30 bg-white transition-shadow duration-300 ${stuck || open ? "shadow-[0_1px_0_#dcdcdf,0_10px_28px_rgb(42_41_43/0.08)]" : ""}`}>
      <div className={`wrap flex h-[72px] items-center gap-3 transition-[height] duration-300 xl:gap-6 2xl:gap-8 ${stuck ? "xl:h-[84px]" : "xl:h-[124px]"}`}>
        <a href="#main" className="shrink-0">
          <img src={img("logo.png")} width={720} height={227} alt="Knox Home Remodeling" className={`h-auto w-[158px] transition-[width] duration-300 sm:w-[190px] ${stuck ? "xl:w-[200px]" : "xl:w-[250px] 2xl:w-[262px]"}`} />
        </a>

        <div className="ml-auto min-w-0 xl:ml-0 xl:flex-1 xl:border-x xl:border-line xl:px-6 2xl:px-8">
          <div className={`hidden items-center gap-7 overflow-hidden border-line transition-all duration-300 xl:flex ${stuck ? "h-0 opacity-0" : "h-[50px] border-b opacity-100"}`} inert={stuck}>
            <Socials item="size-8 bg-pale text-ink" />
            <span className="ml-auto flex items-center gap-2 text-base"><MapPin aria-hidden className="size-[18px] text-fire" />Knoxville, TN</span>
            <a href={`mailto:${EMAIL}`} className="flex items-center gap-2 text-base hover:text-fire"><Mail aria-hidden className="size-[18px] text-fire" />{EMAIL}</a>
          </div>
          <div className="flex h-[70px] items-center justify-between gap-4">
            <nav id="nav" aria-label="Main" className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col bg-white px-[clamp(18px,4vw,48px)] pb-6 pt-2 shadow-[0_20px_30px_rgb(42_41_43/0.12)] xl:static xl:flex xl:flex-row xl:gap-4 xl:p-0 2xl:gap-6 xl:shadow-none`}>
              {nav.map(([href, label]) => (
                <a key={href} href={href} onClick={() => setOpen(false)} className={`border-b border-line whitespace-nowrap py-3.5 text-xl font-medium transition-colors xl:border-b-2 xl:py-1.5 xl:text-base ${active === href ? "xl:border-org" : "xl:border-transparent xl:hover:border-org"}`}>{label}</a>
              ))}
            </nav>
            <a href="#estimate" className={btn("ink", "min-h-12 px-5 max-sm:hidden")}>Get a quote<Arrow /></a>
          </div>
        </div>

        <a href={TEL} className="group flex shrink-0 items-center gap-3">
          <span className="grid size-11 place-items-center rounded-lg bg-fire text-white transition-colors group-hover:bg-fire-dark xl:size-[52px]"><PhoneCall aria-hidden className="size-5 xl:size-6" /></span>
          <span className="sr-only leading-tight xl:not-sr-only"><span className="block text-[15px] text-mid">Call us today</span><b className="text-lg font-bold">{PHONE}</b></span>
        </a>
        <button type="button" aria-expanded={open} aria-controls="nav" aria-label="Menu" onClick={() => setOpen(!open)} className="-mr-2 grid size-12 place-content-center gap-2 xl:hidden">
          <i className={`h-[2.5px] w-[26px] bg-ink transition ${open ? "translate-y-[5.25px] rotate-45" : ""}`} />
          <i className={`h-[2.5px] w-[26px] bg-ink transition ${open ? "-translate-y-[5.25px] -rotate-45" : ""}`} />
        </button>
      </div>
    </header>
  );
}
