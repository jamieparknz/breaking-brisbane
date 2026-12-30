import type { Metadata, Viewport } from "next";
import { Geist, Big_Shoulders } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { JsonLd } from "@/components/json-ld";
import { site } from "@/content/site";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"], display: "swap" });
const shoulders = Big_Shoulders({ variable: "--font-shoulders", weight: ["800", "900"], subsets: ["latin"], display: "swap" });

const description = "Weekend breaking (breakdance) classes for beginners on Brisbane's north side. Toprock, footwork, freezes, power basics and cypher culture with Jamie.";

// Full address on purpose: with a base path, the generated image route came out as /breaking-brisbane/breaking-brisbane/ and never loaded.
const shareImage = { url: `${site.url}/og.png`, width: 1200, height: 630, alt: "Learn to break. Weekend breaking classes, Brisbane north side." };

export const metadata: Metadata = {
  metadataBase: new URL(site.url + "/"),
  title: { default: `Breaking and breakdance classes, Brisbane north | ${site.brand}`, template: `%s | ${site.brand}` },
  description,
  keywords: ["breaking classes Brisbane", "breakdance classes Brisbane", "kids breakdance Brisbane north", "Zillmere", "Everton Park"],
  openGraph: { type: "website", locale: "en_AU", siteName: site.brand, title: `${site.brand}: Learn to break`, description, url: "./", images: [shareImage] },
  twitter: { card: "summary_large_image", title: `${site.brand}: Learn to break`, description, images: [shareImage] },
  alternates: { canonical: "./" },
};

export const viewport: Viewport = { themeColor: "#e8e7e3" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU" className={`${geist.variable} ${shoulders.variable} antialiased`}>
      <body className="flex min-h-screen flex-col bg-paper font-sans text-ink">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded-md focus:bg-signal focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
        <JsonLd />
        <SiteHeader />
        <main id="main" className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
