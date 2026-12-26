"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Fades in [data-rv] elements that start below the fold. */
export function Reveal() {
  const path = usePathname();
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      (e.target as HTMLElement).dataset.rv = "in";
      io.unobserve(e.target);
    }), { rootMargin: "0px 0px -8%" });
    document.querySelectorAll<HTMLElement>("[data-rv]").forEach((el) => {
      if (el.getBoundingClientRect().top > innerHeight) { el.dataset.rv = "wait"; io.observe(el); }
    });
    return () => io.disconnect();
  }, [path]);
  return null;
}
