import type { Metadata, Viewport } from "next";
import { Baloo_2, Mukta } from "next/font/google";
import type { ReactNode } from "react";
import { site } from "@/config/site";
import "./globals.css";

const baloo = Baloo_2({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-baloo", display: "swap" });
const mukta = Mukta({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--font-mukta", display: "swap" });

export const metadata: Metadata = {
  ...(site.url ? { metadataBase: new URL(site.url), alternates: { canonical: "./" } } : {}),
  title: { default: `${site.title} | ${site.name}`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { title: `${site.title} | ${site.name}`, description: site.description, type: "website", locale: "en_IN", siteName: site.name },
  // Stay out of search results until a real address is set.
  robots: site.url ? undefined : { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: "#ffffff", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={`${baloo.variable} ${mukta.variable}`} data-scroll-behavior="smooth">
      <body><a className="skip" href="#main">Skip to content</a>{children}</body>
    </html>
  );
}
