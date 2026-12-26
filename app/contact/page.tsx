import { Mail, MapPin, PhoneCall } from "lucide-react";
import type { Metadata } from "next";
import { EstimateForm } from "@/components/Estimate";
import { Steps } from "@/components/Sections";
import { Socials } from "@/components/Socials";
import { EMAIL, MAPS_URL, PHONE, TEL, img } from "@/lib/data";

export const metadata: Metadata = { title: "Contact", description: "Call 865-585-7089 or request a free estimate from Knox Home Remodeling in Knoxville, TN." };

const ways = [
  [PhoneCall, "Call Alex", PHONE, TEL],
  [Mail, "Email", EMAIL, `mailto:${EMAIL}`],
  [MapPin, "Where we work", "Knoxville, TN and nearby", MAPS_URL],
] as const;

export default function Page() {
  return (
    <>
      <section id="estimate" className="bg-org">
        <div className="wrap grid gap-10 py-10 md:grid-cols-[1fr_1.1fr] md:gap-[clamp(28px,5vw,80px)] md:py-16">
          <div className="text-white">
            <img src={img("alex.webp")} alt="Alex Tomescu" className="mb-6 size-[124px] rounded-2xl object-cover object-[50%_12%]" />
            <h1 className="text-[clamp(2.4rem,4.4vw,3.7rem)]">Talk to Alex about your house</h1>
            <p className="mt-4 text-[1.3rem]/normal font-semibold">Estimates are quick, free and very competitive.</p>
            <ul className="mt-9 grid gap-5">
              {ways.map(([Icon, t, v, href]) => (
                <li key={t}><a href={href} {...(href.startsWith("http") && { target: "_blank", rel: "noopener" })} className="group flex items-center gap-4">
                  <span className="grid size-14 shrink-0 place-items-center rounded-lg bg-ink"><Icon aria-hidden className="size-6" /></span>
                  <span className="min-w-0 leading-snug"><span className="block text-lg font-semibold">{t}</span><b className="block break-words text-[clamp(1.15rem,1.7vw,1.4rem)] font-bold group-hover:underline">{v}</b></span>
                </a></li>
              ))}
            </ul>
            <Socials className="mt-9" item="size-12 bg-ink text-white hover:!bg-white hover:!text-org" />
          </div>
          <EstimateForm />
        </div>
      </section>
      <Steps />
    </>
  );
}
