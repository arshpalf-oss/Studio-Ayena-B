import type { Metadata, Viewport } from "next";
import "@fontsource/cormorant-garamond/300.css";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/300-italic.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/jost/300.css";
import "@fontsource/jost/400.css";
import "@fontsource/jost/500.css";
import "./globals.css";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import BackToTop from "@/components/BackToTop";
import { CartProvider } from "@/lib/cart";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://studioayena.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Studio Ayena — Mirrors, antique and bespoke",
    template: "%s · Studio Ayena",
  },
  description:
    "A house of decorative, antique and commissioned mirrors. Period pieces with provenance, sculptural contemporary forms, and bespoke commissions carved and gilded by hand in London and Paris.",
  keywords: [
    "antique mirrors",
    "luxury mirrors",
    "bespoke mirror",
    "gilded mirror",
    "Venetian mirror",
    "floor mirror",
    "Studio Ayena",
  ],
  authors: [{ name: "Studio Ayena" }],
  openGraph: {
    type: "website",
    title: "Studio Ayena — Mirrors, antique and bespoke",
    description:
      "Period pieces with provenance, sculptural contemporary forms, and bespoke commissions carved and gilded by hand.",
    url: siteUrl,
    siteName: "Studio Ayena",
    images: [
      {
        url: "/images/hero.jpg",
        width: 1536,
        height: 1024,
        alt: "A monumental gilded mirror in a candlelit stone hallway",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Studio Ayena — Mirrors, antique and bespoke",
    description:
      "Period pieces with provenance, sculptural contemporary forms, and bespoke commissions.",
    images: ["/images/hero.jpg"],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#f7f3ec",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN">
      <body className="antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-ink focus:px-5 focus:py-3 focus:text-[10px] focus:tracking-[0.2em] focus:text-ivory focus:uppercase"
        >
          Skip to content
        </a>
        <CartProvider>
          <Header />
          <main id="main" className="min-h-screen">
            {children}
          </main>
          <Footer />
          <CartDrawer />
          <BackToTop />
        </CartProvider>
      </body>
    </html>
  );
}
