"use client";
import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { useToast } from "@/components/Toast";
import { formatPrice } from "@/lib/format";

export default function ProductDetailClient({ product, reviews }: { product: any; reviews: any[] }) {
  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [finish, setFinish] = useState(product.finish || "Standard");
  const [customNote, setCustomNote] = useState("");
  const [tab, setTab] = useState<"details" | "care" | "shipping">("details");
  const { addItem } = useCart();
  const { show } = useToast();

  const images: string[] = product.images || [];

  const handleAdd = () => {
    addItem({
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: images[0],
      qty,
      material: product.material,
      finish,
      dimensions: product.dimensions,
      customization: customNote || undefined,
    });
    show(`Added ${product.name} to cart`);
  };

  return (
    <div className="bg-[#fdfbf7]">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-6">
        <div className="text-sm text-black/50 flex gap-2 items-center">
          <Link href="/" className="hover:text-black">Home</Link> <span>/</span>
          <Link href="/shop" className="hover:text-black">Shop</Link> <span>/</span>
          <span className="text-black">{product.collection}</span>
        </div>

        <div className="mt-6 grid lg:grid-cols-[1.2fr_0.9fr] gap-10">
          {/* Gallery */}
          <div>
            <div className="relative aspect-[4/5] rounded-[24px] overflow-hidden bg-[#f5f0e8]">
              <img src={images[activeImg]} alt={product.name} className="w-full h-full object-cover" />
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur rounded-full px-4 py-2 text-[11px] tracking-[0.16em] uppercase">
                {activeImg + 1} / {images.length} • Drag to explore
              </div>
              <button onClick={() => setActiveImg(i => (i - 1 + images.length) % images.length)} className="absolute left-4 top-1/2 -translate-y-1/2 bg-white w-10 h-10 rounded-full grid place-items-center border border-black/10">‹</button>
              <button onClick={() => setActiveImg(i => (i + 1) % images.length)} className="absolute right-4 top-1/2 -translate-y-1/2 bg-white w-10 h-10 rounded-full grid place-items-center border border-black/10">›</button>
            </div>
            <div className="mt-4 flex gap-3 overflow-auto no-scrollbar">
              {images.map((img, i) => (
                <button key={i} onClick={() => setActiveImg(i)} className={`w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 border-2 ${activeImg === i ? "border-[#c9a96e]" : "border-transparent"}`}>
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
            <div className="mt-6 grid grid-cols-3 gap-4">
              <div className="bg-white border border-black/5 rounded-xl p-4 text-center">
                <div className="text-[11px] tracking-[0.14em] uppercase text-black/40">Material</div>
                <div className="text-sm font-medium mt-1">{product.material}</div>
              </div>
              <div className="bg-white border border-black/5 rounded-xl p-4 text-center">
                <div className="text-[11px] tracking-[0.14em] uppercase text-black/40">Dimensions</div>
                <div className="text-sm font-medium mt-1">{product.dimensions}</div>
              </div>
              <div className="bg-white border border-black/5 rounded-xl p-4 text-center">
                <div className="text-[11px] tracking-[0.14em] uppercase text-black/40">Weight</div>
                <div className="text-sm font-medium mt-1">{product.weight}</div>
              </div>
            </div>
          </div>

          {/* Info */}
          <div>
            <div className="text-[11px] tracking-[0.2em] uppercase text-[#c9a96e]">{product.collection} • {product.category}</div>
            <h1 className="mt-3 text-[30px] lg:text-[36px] leading-none" style={{ fontFamily: "'Cormorant Garamond', serif" }}>{product.name}</h1>
            <p className="mt-3 text-sm leading-6 text-black/60">{product.tagline}</p>

            <div className="mt-6 flex items-baseline gap-3">
              <span className="text-2xl font-medium">{formatPrice(product.price)}</span>
              {product.originalPrice && <span className="line-through text-black/30 text-sm">{formatPrice(product.originalPrice)}</span>}
              {product.originalPrice && <span className="bg-[#c9a96e] text-white text-[11px] px-2 py-1 rounded-full">Save {formatPrice(product.originalPrice - product.price)}</span>}
            </div>
            <div className="mt-2 text-xs text-black/40">Complimentary white-glove delivery & installation • Duties included in EU</div>

            <div className="mt-6 flex gap-3">
              <span className="bg-green-50 border border-green-200 text-green-700 px-3 py-1 rounded-full text-xs">● In Atelier Stock — Ships in 6–8 weeks</span>
              <span className="bg-[#f5f0e8] px-3 py-1 rounded-full text-xs">★ 4.9 (127 reviews)</span>
            </div>

            {/* Customisation */}
            <div className="mt-8 bg-white border border-black/5 rounded-[16px] p-5">
              <h3 className="text-[11px] tracking-[0.16em] uppercase">Make It Yours — Bespoke Options</h3>
              <div className="mt-4">
                <label className="text-xs text-black/60">Frame Finish</label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {["24kt Gold Leaf", "Champagne Brass", "Blackened Brass", "Patinated Oak", "Pearl Lacquer"].map(f => (
                    <button key={f} onClick={() => setFinish(f)} className={`px-4 py-2 rounded-full text-xs border ${finish === f ? "bg-[#0f0e0c] text-white border-[#0f0e0c]" : "bg-[#f5f0e8] border-black/5"}`}>{f}</button>
                  ))}
                </div>
              </div>
              <div className="mt-4">
                <label className="text-xs text-black/60">Bespoke Note — dimensions, glass, engraving</label>
                <textarea value={customNote} onChange={e => setCustomNote(e.target.value)} placeholder="E.g. Make it 220cm high, add beveled edge, antiqued mercury glass..." className="mt-2 w-full border border-black/10 rounded-xl p-3 text-sm placeholder:text-black/30 focus:outline-none focus:border-[#c9a96e]/50" rows={3} />
                <div className="text-[11px] text-black/40 mt-1">Our atelier will confirm via email within 24h. No extra charge for consultation.</div>
              </div>
              <Link href="/atelier" className="mt-3 inline-block text-xs underline text-[#c9a96e]">Open full Atelier configurator →</Link>
            </div>

            <div className="mt-6 flex gap-3 items-center">
              <div className="flex items-center border border-black/10 rounded-full">
                <button onClick={() => setQty(q => Math.max(1, q - 1))} className="w-10 h-10 grid place-items-center">−</button>
                <span className="w-10 text-center text-sm">{qty}</span>
                <button onClick={() => setQty(q => q + 1)} className="w-10 h-10 grid place-items-center">+</button>
              </div>
              <button onClick={handleAdd} className="flex-1 bg-[#0f0e0c] text-white py-4 rounded-full text-[11px] tracking-[0.18em] uppercase hover:bg-black transition">Add to Cart — {formatPrice(product.price * qty)}</button>
              <button onClick={() => show("Saved to wishlist — our concierge will email you")} className="w-12 h-12 rounded-full border border-black/10 grid place-items-center hover:border-[#c9a96e] transition">♡</button>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3 text-center">
              <div className="bg-[#f5f0e8] rounded-xl p-3">
                <div className="text-xs">🚚</div><div className="text-[10px] tracking-[0.12em] uppercase mt-1 text-black/60">White-Glove<br />Delivery</div>
              </div>
              <div className="bg-[#f5f0e8] rounded-xl p-3">
                <div className="text-xs">🛡️</div><div className="text-[10px] tracking-[0.12em] uppercase mt-1 text-black/60">Lifetime<br />Restoration</div>
              </div>
              <div className="bg-[#f5f0e8] rounded-xl p-3">
                <div className="text-xs">✦</div><div className="text-[10px] tracking-[0.12em] uppercase mt-1 text-black/60">Made in<br />Paris</div>
              </div>
            </div>

            {/* Tabs */}
            <div className="mt-8 border-b border-black/5 flex gap-6">
              {(["details", "care", "shipping"] as const).map(t => (
                <button key={t} onClick={() => setTab(t)} className={`pb-3 text-[11px] tracking-[0.16em] uppercase border-b-2 ${tab === t ? "border-[#0f0e0c] text-[#0f0e0c]" : "border-transparent text-black/40"}`}>{t}</button>
              ))}
            </div>
            <div className="py-6 text-sm leading-6 text-black/60">
              {tab === "details" && <div>
                <p>{product.description}</p>
                <p className="mt-4 italic bg-[#f5f0e8] p-4 rounded-xl">“{product.story}”</p>
                <ul className="mt-4 space-y-2 list-disc pl-5">
                  <li>Solid timber frame, no MDF — hand-joined and carved</li>
                  <li>Low-iron glass, 5mm beveled edge, safety backed</li>
                  <li>French cleat + anti-tip hardware included</li>
                  <li>Each piece signed, numbered, with atelier certificate</li>
                </ul>
              </div>}
              {tab === "care" && <p>Dust with soft dry cloth. Avoid acidic cleaners on gilded surfaces. Gold leaf may develop a gentle crackle over decades — we consider this patina, not flaw. Complimentary re-gilding within 10 years.</p>}
              {tab === "shipping" && <p>All mirrors are crated in bespoke wooden cases with shock isolation. EU delivery 6–8 weeks from order, worldwide via art handler. Installation by two technicians included for floor mirrors over 180cm. Duties prepaid within EU, DDP available ex-EU.</p>}
            </div>
          </div>
        </div>

        {/* Reviews */}
        <div className="mt-14 bg-white border border-black/5 rounded-[24px] p-8 lg:p-10">
          <div className="flex flex-col lg:flex-row justify-between gap-6">
            <div>
              <h3 className="text-xl" style={{ fontFamily: "'Cormorant Garamond', serif" }}>The Salon Reviews</h3>
              <div className="mt-2 flex items-center gap-3">
                <span className="text-2xl font-medium">4.9</span><span className="text-[#c9a96e]">★★★★★</span><span className="text-sm text-black/50">127 verified atelier clients</span>
              </div>
            </div>
            <button onClick={() => show("Review form opened — thank you for your trust")} className="bg-[#f5f0e8] px-6 py-3 rounded-full text-[11px] tracking-[0.16em] uppercase self-start">Write a Review</button>
          </div>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {reviews.map(r => (
              <div key={r.id} className="bg-[#fdfbf7] border border-black/5 rounded-xl p-5">
                <div className="flex items-center gap-3">
                  <img src={r.avatar} alt={r.author} className="w-9 h-9 rounded-full object-cover" />
                  <div>
                    <div className="text-sm font-medium">{r.author}</div>
                    <div className="text-[11px] text-black/50">{r.role}</div>
                  </div>
                </div>
                <div className="mt-3 text-[#c9a96e] text-xs">{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</div>
                <p className="mt-3 text-sm leading-6 text-black/70">“{r.comment}”</p>
                <div className="mt-3 text-[11px] text-black/40">{r.date}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 text-center">
          <p className="text-sm text-black/50">Questions? Our concierge replies within hours.</p>
          <a href="mailto:atelier@studioayena.com" className="text-sm underline">atelier@studioayena.com • +33 1 42 88 77 00</a>
        </div>
      </div>
    </div>
  );
}
