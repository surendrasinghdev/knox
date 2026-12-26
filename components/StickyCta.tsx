"use client";
import { FileText, Phone } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { PHONE, TEL } from "@/lib/data";
import { Arrow, btn } from "./ui";

/** Desktop: floats bottom right after the hero, steps aside at the estimate form and footer. Phones: fixed bottom bar. */
export function StickyCta() {
  const path = usePathname();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const check = () => {
      const form = document.getElementById("estimate")?.getBoundingClientRect();
      setShow(scrollY > innerHeight * 0.7 && (!form || form.top > innerHeight * 0.75));
    };
    check();
    addEventListener("scroll", check, { passive: true });
    addEventListener("resize", check);
    return () => { removeEventListener("scroll", check); removeEventListener("resize", check); };
  }, [path]);
  return (
    <>
      <div inert={!show} className={`fixed bottom-6 right-6 z-20 hidden items-center gap-2 rounded-2xl bg-white p-2 shadow-[0_10px_40px_rgb(42_41_43/0.28)] transition duration-300 md:flex ${show ? "" : "translate-y-24 opacity-0"}`}>
        <a href={TEL} aria-label={`Call ${PHONE}`} title={`Call ${PHONE}`} className="grid size-[54px] place-items-center rounded-lg bg-ink text-white transition-colors hover:bg-black"><Phone aria-hidden className="size-[22px]" /></a>
        <a href="#estimate" className={btn("org")}>Request an estimate<Arrow /></a>
      </div>
      <div className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-2 text-lg pb-[env(safe-area-inset-bottom)] font-bold text-white md:hidden">
        <a href={TEL} className="flex h-[62px] items-center justify-center gap-2 bg-ink"><Phone aria-hidden className="size-5" />Call Alex</a>
        <a href="#estimate" className="flex h-[62px] items-center justify-center gap-2 bg-org"><FileText aria-hidden className="size-5" />Free estimate</a>
      </div>
    </>
  );
}
