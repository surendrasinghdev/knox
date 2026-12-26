import Link from "next/link";
import { PageHead } from "@/components/PageHead";
import { Arrow, btn } from "@/components/ui";

export default function NotFound() {
  return (
    <>
      <PageHead title="This page isn’t here">The address may have changed. Start from the home page, or go straight to the services.</PageHead>
      <p className="wrap flex flex-wrap gap-3 py-14"><Link href="/" className={btn("org")}>Go to the home page<Arrow /></Link><Link href="/services/" className={btn("line")}>See services</Link></p>
    </>
  );
}
