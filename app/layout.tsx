import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { img } from "@/lib/data";
import "./globals.css";

const jost = localFont({ src: "./fonts/jost.woff2", weight: "100 900", variable: "--font-jost" });
const figtree = localFont({ src: "./fonts/figtree.woff2", weight: "300 900", variable: "--font-figtree" });

export const metadata: Metadata = {
  metadataBase: new URL("https://surendrasinghdev.github.io"),
  title: "Knox Home Remodeling | Kitchens, baths, floors & repairs in Knoxville, TN",
  description: "Licensed, bonded and insured home remodeling in Knoxville, TN. Kitchens, bathrooms, flooring, decks, painting and repairs. Free estimates: 865-585-7089.",
  // Preview only: remove `robots` when the site goes live on the real domain
  robots: { index: false },
  icons: img("favicon.png"),
  openGraph: { title: "Knox Home Remodeling", description: "Kitchens, bathrooms, floors, decks and repairs across the Knoxville area.", images: img("alex-ala.webp") },
};
export const viewport: Viewport = { themeColor: "#ffffff" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${jost.variable} ${figtree.variable}`}><body>{children}</body></html>;
}
