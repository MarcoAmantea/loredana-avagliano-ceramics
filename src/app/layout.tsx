import type { Metadata } from "next";
import type { ReactNode } from "react";
import { LanguageProvider } from "@/context/LanguageContext";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { siteContent } from "@/data/siteContent";
import { Motion } from "@/components/Motion";
import "./globals.css";
import "./atelier.css";

export const metadata: Metadata = {
  ...siteContent.it.meta,
  icons: { icon: "/images/logo/segno.svg" },
  robots: { index: false, follow: false }, // Preview only. Remove after artist approval.
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="it" data-scroll-behavior="smooth"><head>
    <link rel="preload" href="/fonts/cormorant-garamond-latin-wght-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
    <link rel="preload" href="/fonts/cormorant-garamond-latin-wght-italic.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
  </head><body><LanguageProvider><Motion /><SiteHeader />{children}<SiteFooter /></LanguageProvider></body></html>;
}
