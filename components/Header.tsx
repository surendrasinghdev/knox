"use client";
import { ChevronDown, Mail, MapPin, PhoneCall } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { EMAIL, PHONE, TEL, exterior, img, interior, nav } from "@/lib/data";
import { MegaMenu } from "./MegaMenu";
import { Socials } from "./Socials";
import { serviceIcons } from "./icons";
import { Arrow, btn } from "./ui";

export function Header() {
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const [sub, setSub] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const path = usePathname();
  const current = path.match(/^\/services\/([^/]+)/)?.[1];

  // Short delays: a pointer passing over does not open the menu, and a small slip does not close it
  const point = (on: boolean, e: { pointerType: string }) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMega(on), on ? 90 : 220);
  };
  const close = () => { clearTimeout(timer.current); setOpen(false); setMega(false); };
  useEffect(close, [path]);

  useEffect(() => {
    const onScroll = () => setStuck(scrollY > 40);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && (setOpen(false), setMega(false));
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("keydown", onKey);
    return () => { removeEventListener("scroll", onScroll); removeEventListener("keydown", onKey); };
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-30 bg-white transition-shadow duration-300 ${stuck || open || mega ? "shadow-[0_1px_0_#dcdcdf,0_10px_28px_rgb(42_41_43/0.08)]" : ""}`}>
      <div className={`wrap flex h-[72px] items-center gap-3 transition-[height] duration-300 xl:gap-6 2xl:gap-8 ${stuck ? "xl:h-[84px]" : "xl:h-[124px]"}`}>
        <Link href="/" onClick={close} className="shrink-0">
          <img src={img("logo.png")} width={720} height={227} alt="Knox Home Remodeling" className={`h-auto w-[158px] transition-[width] duration-300 sm:w-[190px] ${stuck ? "xl:w-[200px]" : "xl:w-[250px] 2xl:w-[262px]"}`} />
        </Link>

        <div className="ml-auto min-w-0 xl:ml-0 xl:flex-1 xl:border-x xl:border-line xl:px-6 2xl:px-8">
          <div className={`hidden items-center gap-7 overflow-hidden border-line transition-all duration-300 xl:flex ${stuck ? "h-0 opacity-0" : "h-[50px] border-b opacity-100"}`} inert={stuck}>
            <Socials item="size-8 bg-pale text-ink" />
            <span className="ml-auto flex items-center gap-2 text-base"><MapPin aria-hidden className="size-[18px] text-org" />Knoxville, TN</span>
            <a href={`mailto:${EMAIL}`} className="flex items-center gap-2 text-base hover:text-org"><Mail aria-hidden className="size-[18px] text-org" />{EMAIL}</a>
          </div>
          <div className="flex h-[70px] items-center justify-between gap-4">
            <nav id="nav" aria-label="Main" className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col bg-white px-[clamp(18px,4vw,48px)] pb-6 pt-2 shadow-[0_20px_30px_rgb(42_41_43/0.12)] max-xl:max-h-[calc(100dvh-72px)] max-xl:overflow-y-auto max-xl:overscroll-contain max-md:pb-[90px] xl:static xl:flex xl:flex-row xl:gap-4 xl:p-0 2xl:gap-6 xl:shadow-none`}>
              {nav.map(([href, label]) => {
                const on = path.startsWith(href);
                const link = <Link key={href} href={href} onClick={close} aria-current={path === href ? "page" : undefined} className={`flex-1 whitespace-nowrap border-line py-3.5 text-xl font-medium transition-colors xl:border-b-2 xl:py-1.5 xl:text-base ${href === "/services/" ? "" : "max-xl:border-b"} ${on ? "xl:border-org" : "xl:border-transparent xl:hover:border-org"}`}>{label}</Link>;
                if (href !== "/services/") return link;
                return (
                  <div key={href} onPointerEnter={(e) => point(true, e)} onPointerLeave={(e) => point(false, e)} className="flex flex-wrap items-center max-xl:border-b max-xl:border-line xl:-my-5 xl:py-5">
                    {link}
                    <button type="button" aria-label="Show all services" aria-expanded={mega} aria-controls="mega" onClick={() => setMega(!mega)} className="hidden size-7 place-items-center rounded xl:grid"><ChevronDown aria-hidden className={`size-[18px] transition-transform duration-200 ${mega ? "rotate-180" : ""}`} /></button>
                    <button type="button" aria-label="Show all services" aria-expanded={sub} aria-controls="sub" onClick={() => setSub(!sub)} className="grid size-12 place-items-center rounded-lg bg-pale xl:hidden"><ChevronDown aria-hidden className={`size-6 transition-transform duration-200 ${sub ? "rotate-180" : ""}`} /></button>
                    <div id="sub" className={`w-full pb-4 xl:hidden ${sub ? "" : "hidden"}`}>
                      {([["Interior", interior], ["Exterior", exterior]] as const).map(([t, items]) => (
                        <div key={t} className="mb-2">
                          <p className="mb-1 mt-2 font-disp text-lg font-semibold">{t}</p>
                          <div className="grid grid-cols-2 gap-x-3">
                            {items.map(([s, n]) => {
                              const Icon = serviceIcons[s];
                              return <Link key={s} href={`/services/${s}/`} onClick={close} className="flex min-h-12 items-center gap-2.5 leading-tight"><Icon aria-hidden className="size-5 shrink-0 text-org" />{n}</Link>;
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </nav>
            <a href="#estimate" onClick={close} className={btn("ink", "min-h-12 px-5 max-sm:hidden")}>Get a quote<Arrow /></a>
          </div>
        </div>

        <a href={TEL} className="group flex shrink-0 items-center gap-3">
          <span className="grid size-11 place-items-center rounded-lg bg-org text-white transition-colors group-hover:bg-org-dark xl:size-[52px]"><PhoneCall aria-hidden className="size-5 xl:size-6" /></span>
          <span className="sr-only leading-tight xl:not-sr-only"><span className="block text-[15px] text-mid">Call us today</span><b className="text-lg font-bold">{PHONE}</b></span>
        </a>
        <button type="button" aria-expanded={open} aria-controls="nav" aria-label="Menu" onClick={() => setOpen(!open)} className="-mr-2 grid size-12 place-content-center gap-2 xl:hidden">
          <i className={`h-[2.5px] w-[26px] bg-ink transition ${open ? "translate-y-[5.25px] rotate-45" : ""}`} />
          <i className={`h-[2.5px] w-[26px] bg-ink transition ${open ? "-translate-y-[5.25px] -rotate-45" : ""}`} />
        </button>
      </div>
      <div onPointerEnter={(e) => point(true, e)} onPointerLeave={(e) => point(false, e)}><MegaMenu key={path} open={mega} current={current} /></div>
    </header>
  );
}
