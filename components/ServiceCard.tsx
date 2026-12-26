import Link from "next/link";
import { img, type Service } from "@/lib/data";
import { serviceIcons } from "./icons";
import { Arrow } from "./ui";

export function ServiceCard({ service: [id, name, text] }: { service: Service }) {
  const Icon = serviceIcons[id];
  return (
    <Link href={`/services/${id}/`} data-rv className="group flex flex-col">
      <span className="relative block aspect-[4/3] overflow-hidden rounded-xl bg-pale">
        <img src={img(`svc-${id}.webp`)} alt="" loading="lazy" className="size-full object-cover transition-[scale] duration-500 group-hover:scale-105" />
        <span className="absolute bottom-3 left-3 grid size-11 place-items-center rounded-lg bg-org text-white"><Icon aria-hidden className="size-6" /></span>
      </span>
      <span role="heading" aria-level={3} className="mt-3.5 flex items-center gap-1.5 font-disp text-[1.35rem]/tight font-semibold decoration-org decoration-2 underline-offset-4 group-hover:underline">{name}<Arrow /></span>
      <span className="mt-1 text-base text-mid max-md:hidden">{text}</span>
    </Link>
  );
}
