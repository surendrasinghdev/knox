import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { EstimateProvider } from "@/components/Estimate";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Reveal } from "@/components/Reveal";
import { StickyCta } from "@/components/StickyCta";
import { img } from "@/lib/data";
import "./globals.css";

const jost = localFont({ src: "./fonts/jost.woff2", weight: "100 900", variable: "--font-jost" });
const figtree = localFont({ src: "./fonts/figtree.woff2", weight: "300 900", variable: "--font-figtree" });

export const metadata: Metadata = {
  metadataBase: new URL("https://surendrasinghdev.github.io"),
  title: { default: "Knox Home Remodeling | Kitchens, baths, floors & repairs in Knoxville, TN", template: "%s | Knox Home Remodeling" },
  description: "Licensed, bonded and insured home remodeling in Knoxville, TN. Kitchens, bathrooms, flooring, decks, painting and repairs. Free estimates: 865-585-7089.",
  // Preview only: remove `robots` when the site goes live on the real domain
  robots: { index: false },
  icons: img("favicon.png"),
  openGraph: { title: "Knox Home Remodeling", description: "Kitchens, bathrooms, floors, decks and repairs across the Knoxville area.", images: img("alex-ala.webp") },
};
export const viewport: Viewport = { themeColor: "#ffffff" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${jost.variable} ${figtree.variable}`}>
      <body>
        <EstimateProvider>
          <a href="#main" className="absolute -left-[999px] z-50 bg-white p-3 focus:left-3 focus:top-3">Skip to content</a>
          <Header />
          <main id="main" className="pt-[72px] xl:pt-[124px]">{children}</main>
          <Footer />
          <StickyCta />
          <Reveal />
        </EstimateProvider>
      </body>
    </html>
  );
}
