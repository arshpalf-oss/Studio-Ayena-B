import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { CartProvider } from "@/lib/cart-context";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import ToastProvider from "@/components/Toast";

export const metadata: Metadata = {
  title: "Studio Ayena — Mirrors for Mansions, Castles & Modern Palaces",
  description: "Decorative, Luxury, Old Fashioned, Aesthetic Mirrors crafted for the lavish home. Bespoke customization & heirloom quality since 1978.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500&family=Instrument+Sans:wght@400;500;600&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-[#fdfbf7] text-[#0f0e0c] antialiased selection:bg-[#c9a96e]/30">
        <CartProvider>
          <ToastProvider>
            <Header />
            <CartDrawer />
            <main>{children}</main>
            <Footer />
          </ToastProvider>
        </CartProvider>
      </body>
    </html>
  );
}
