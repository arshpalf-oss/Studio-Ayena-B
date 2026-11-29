"use client";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { useState } from "react";
import { usePathname } from "next/navigation";

export default function Header() {
  const { count, toggleCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const linkClass = (href: string) => `text-[11px] tracking-[0.18em] uppercase ${pathname === href ? "text-[#c9a96e]" : "text-[#0f0e0c]/70 hover:text-[#0f0e0c]"} transition-colors`;

  return (
    <>
      <div className="hidden lg:flex bg-[#0f0e0c] text-[#fdfbf7]/80 text-[11px] tracking-[0.16em] uppercase justify-center py-2.5 gap-8">
        <span>Complimentary White-Glove Delivery on Orders Over €2,500</span>
        <span className="opacity-30">•</span>
        <span>Bespoke Atelier — Craft Your Heirloom</span>
        <span className="opacity-30">•</span>
        <span>Atelier Consultations by Appointment</span>
      </div>

      <header className="sticky top-0 z-40 bg-[#fdfbf7]/85 backdrop-blur-xl border-b border-[#0f0e0c]/[0.06]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-between h-[74px]">
            {/* left nav */}
            <nav className="hidden lg:flex items-center gap-8">
              <Link href="/shop" className={linkClass("/shop")}>Shop</Link>
              <Link href="/atelier" className={linkClass("/atelier")}>Atelier</Link>
              <Link href="/shop?collection=Heritage" className={linkClass("/shop")}>Heritage</Link>
            </nav>

            <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden p-2 -ml-2">
              <div className="space-y-1.5">
                <span className={`block h-[1.5px] w-6 bg-[#0f0e0c] transition ${mobileOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
                <span className={`block h-[1.5px] w-6 bg-[#0f0e0c] transition ${mobileOpen ? "opacity-0" : ""}`} />
                <span className={`block h-[1.5px] w-6 bg-[#0f0e0c] transition ${mobileOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
              </div>
            </button>

            {/* logo */}
            <Link href="/" className="text-center">
              <div className="font-[Cinzel] text-[11px] tracking-[0.32em] text-[#c9a96e] leading-none">MAISON FONDÉE 1978</div>
              <div className="font-[Cormorant_Garamond] text-[28px] lg:text-[32px] font-light tracking-[0.08em] leading-none -mt-0.5" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                STUDIO <span className="font-medium italic">AYENA</span>
              </div>
              <div className="text-[9px] tracking-[0.28em] text-[#0f0e0c]/50 uppercase -mt-1">Paris — Milano — Dubai</div>
            </Link>

            {/* right */}
            <div className="flex items-center gap-5 lg:gap-8">
              <nav className="hidden lg:flex items-center gap-8">
                <Link href="/shop?category=Grand" className={linkClass("/shop")}>Grandeur</Link>
                <a href="#journal" className="text-[11px] tracking-[0.18em] uppercase text-[#0f0e0c]/70 hover:text-[#0f0e0c]">Journal</a>
              </nav>
              <div className="flex items-center gap-3">
                <button onClick={toggleCart} className="relative flex items-center gap-3 group">
                  <span className="hidden lg:inline text-[11px] tracking-[0.18em] uppercase text-[#0f0e0c]/70 group-hover:text-[#0f0e0c]">Cart</span>
                  <span className="relative w-10 h-10 rounded-full border border-[#0f0e0c]/10 flex items-center justify-center group-hover:border-[#c9a96e]/40 transition-colors">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3"><path d="M6 7h12l-1 9H7L6 7Z" /><path d="M9 7V5a3 3 0 0 1 6 0v2" /><circle cx="9" cy="19" r="1.5" /><circle cx="15" cy="19" r="1.5" /></svg>
                    {count > 0 && <span className="absolute -top-1 -right-1 bg-[#c9a96e] text-white text-[10px] min-w-[18px] h-[18px] rounded-full flex items-center justify-center px-1 font-medium">{count}</span>}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden border-t border-[#0f0e0c]/5 bg-[#fdfbf7] px-6 py-6 flex flex-col gap-5 animate-fadeIn">
            <Link href="/shop" onClick={() => setMobileOpen(false)} className="text-[13px] tracking-[0.18em] uppercase">Shop Collection</Link>
            <Link href="/atelier" onClick={() => setMobileOpen(false)} className="text-[13px] tracking-[0.18em] uppercase">Bespoke Atelier</Link>
            <Link href="/shop?category=Heritage" onClick={() => setMobileOpen(false)} className="text-[13px] tracking-[0.18em] uppercase">Heritage</Link>
            <Link href="/shop?category=Grand" onClick={() => setMobileOpen(false)} className="text-[13px] tracking-[0.18em] uppercase">Grandeur</Link>
            <div className="pt-4 border-t border-black/5 text-xs text-black/50">Complimentary delivery over €2,500 — White glove worldwide</div>
          </div>
        )}
      </header>
    </>
  );
}
