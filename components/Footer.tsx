import { ArrowUpRight, FileText, Mail, MapPin, Phone } from "lucide-react";
import { EMAIL, MAPS_URL, MAP_EMBED, PHONE, TEL, img } from "@/lib/data";
import { Socials } from "./Socials";

const explore = [["#services", "Services"], ["#work", "Before & after"], ["#about", "About"], ["#gallery", "Gallery"], ["#blog", "Blog"]];

export function Footer() {
  const link = "flex w-fit items-center gap-3 py-1.5 transition-colors hover:text-org";
  const icon = "size-[19px] shrink-0 text-org";
  return (
      <footer className="bg-[#232224] pt-[clamp(48px,6vw,76px)] text-[#d5d4d8] max-md:pb-[calc(62px+env(safe-area-inset-bottom))]">
        <div className="wrap grid gap-x-10 gap-y-10 sm:grid-cols-2 xl:grid-cols-[1.35fr_.6fr_1.15fr_1.5fr]">
          <div>
            <img src={img("logo-light.png")} width={720} height={227} alt="Knox Home Remodeling" loading="lazy" className="mb-5 h-auto w-[230px]" />
            <p className="max-w-[24em]">Home remodeling, repair and painting across the Knoxville area. Licensed, bonded and insured.</p>
            <Socials className="mt-6" item="size-11 bg-[#39383b] text-white" />
          </div>
          <div><h3 className="mb-2.5 text-xl text-white">Explore</h3>{explore.map(([h, t]) => <a key={h} href={h} className={link}>{t}</a>)}</div>
          <div><h3 className="mb-2.5 text-xl text-white">Contact</h3>
            <a href={TEL} className={link}><Phone aria-hidden className={icon} />{PHONE}</a>
            <a href={`mailto:${EMAIL}`} className={`${link} text-base`}><Mail aria-hidden className={icon} />{EMAIL}</a>
            <a href={MAPS_URL} className={link}><MapPin aria-hidden className={icon} />Knoxville, TN</a>
            <a href="#estimate" className={link}><FileText aria-hidden className={icon} />Request an estimate</a>
          </div>
          <div>
            <iframe src={MAP_EMBED} title="Map: Knox Home Remodeling, Knoxville, TN" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-[230px] w-full rounded-xl border-0 bg-[#39383b]" />
            <a href={MAPS_URL} className="mt-2.5 flex w-fit items-center gap-1 text-base hover:text-org">Open in Google Maps<ArrowUpRight aria-hidden className="size-4" /></a>
          </div>
        </div>
        <div className="wrap mt-10 flex flex-wrap justify-between gap-x-8 gap-y-1 border-t border-[#444346] py-6 text-base">
          <p>© {new Date().getFullYear()} Knox Home Remodeling. All rights reserved.</p>
          <p>Developed by <b className="font-semibold text-white">Surendra</b></p>
        </div>
      </footer>
  );
}
