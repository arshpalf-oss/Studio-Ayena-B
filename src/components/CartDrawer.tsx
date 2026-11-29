"use client";
import { useCart } from "@/lib/cart-context";
import Link from "next/link";

function formatPrice(cents: number) {
  return new Intl.NumberFormat("en-DE", { style: "currency", currency: "EUR" }).format(cents / 100);
}

export default function CartDrawer() {
  const { items, isOpen, closeCart, updateQty, removeItem, subtotal } = useCart();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-[#0f0e0c]/40 backdrop-blur-sm" onClick={closeCart} />
      <div className="absolute right-0 top-0 h-full w-full max-w-[480px] bg-[#fdfbf7] shadow-2xl flex flex-col animate-fadeIn">
        <div className="px-7 py-6 flex items-center justify-between border-b border-black/5">
          <h2 className="text-[13px] tracking-[0.2em] uppercase">Your Selection <span className="text-black/40">({items.length})</span></h2>
          <button onClick={closeCart} className="w-9 h-9 rounded-full border border-black/10 flex items-center justify-center hover:bg-black hover:text-white transition">✕</button>
        </div>

        {items.length === 0 ? (
          <div className="flex-1 grid place-items-center p-10 text-center">
            <div>
              <div className="mx-auto w-16 h-16 rounded-full bg-[#f5f0e8] grid place-items-center text-xl">◐</div>
              <p className="mt-4 font-[Cormorant_Garamond] text-xl" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Your salon awaits</p>
              <p className="mt-2 text-sm text-black/50 max-w-[260px] mx-auto">Discover mirrors worthy of your walls. Each piece is made to order in our atelier.</p>
              <Link href="/shop" onClick={closeCart} className="mt-6 inline-block bg-[#0f0e0c] text-white px-8 py-3 text-[11px] tracking-[0.2em] uppercase rounded-full">Explore Collection</Link>
            </div>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-auto divide-y divide-black/5">
              {items.map(item => (
                <div key={item.slug + (item.customization || "")} className="p-6 flex gap-4">
                  <img src={item.image} alt={item.name} className="w-24 h-28 object-cover rounded-lg bg-[#f5f0e8]" />
                  <div className="flex-1">
                    <div className="text-[11px] tracking-[0.15em] uppercase text-black/40">{item.material || "Atelier Made"}</div>
                    <div className="font-medium leading-tight" style={{ fontFamily: "'Cormorant Garamond', serif" }}>{item.name}</div>
                    {item.dimensions && <div className="text-xs text-black/50 mt-1">{item.dimensions} • {item.finish}</div>}
                    {item.customization && <div className="mt-2 text-xs bg-[#f5f0e8] rounded-full px-3 py-1 inline-block">Bespoke: {item.customization}</div>}
                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center border border-black/10 rounded-full">
                        <button onClick={() => updateQty(item.slug, item.qty - 1)} className="w-8 h-8 grid place-items-center text-sm">−</button>
                        <span className="w-8 text-center text-sm">{item.qty}</span>
                        <button onClick={() => updateQty(item.slug, item.qty + 1)} className="w-8 h-8 grid place-items-center text-sm">+</button>
                      </div>
                      <div className="text-sm font-medium">{formatPrice(item.price * item.qty)}</div>
                    </div>
                  </div>
                  <button onClick={() => removeItem(item.slug)} className="text-black/30 hover:text-black self-start text-sm">✕</button>
                </div>
              ))}
            </div>

            <div className="border-t border-black/5 p-6 bg-white">
              <div className="flex justify-between text-sm">
                <span className="text-black/50">Subtotal</span>
                <span className="font-medium">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm mt-2">
                <span className="text-black/50">White-Glove Delivery</span>
                <span className="text-[#c9a96e] text-xs tracking-wide uppercase">Complimentary over €2,500</span>
              </div>
              <div className="mt-4 flex justify-between text-base font-medium border-t border-black/5 pt-4">
                <span>Total</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <Link href="/checkout" onClick={closeCart} className="mt-5 block text-center bg-[#0f0e0c] text-white py-4 rounded-full text-[11px] tracking-[0.2em] uppercase hover:bg-black transition">
                Proceed to Atelier Checkout
              </Link>
              <button onClick={closeCart} className="mt-3 w-full text-center text-[11px] tracking-[0.18em] uppercase text-black/60 hover:text-black">Continue Browsing</button>
              <p className="mt-4 text-[11px] text-center text-black/40">All bespoke pieces require 6–8 weeks • Secure payment</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
