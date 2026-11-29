"use client";
import { useState } from "react";
import { useCart } from "@/lib/cart-context";
import { useToast } from "@/components/Toast";
import { formatPrice } from "@/lib/format";

const shapes = [
  { id: "arch", label: "Arched Portal", desc: "Classic arch for grand halls", price: 0 },
  { id: "oval", label: "Oval Céleste", desc: "Soft, celestial elegance", price: 0 },
  { id: "rectangle", label: "Versailles Rectangle", desc: "Baroque proportions", price: 0 },
  { id: "circle", label: "Lune Circle", desc: "Pure modern minimalism", price: 0 },
  { id: "triptych", label: "Triptych", desc: "Three-panel palace piece", price: 80000 },
  { id: "convex", label: "Convex Bombe", desc: "Empire butler’s mirror", price: 40000 },
];

const frames = [
  { id: "gold", label: "24kt Gold Leaf", hex: "#c9a96e", price: 120000 },
  { id: "champagne", label: "Champagne Brass", hex: "#d9c5a0", price: 60000 },
  { id: "blackened", label: "Blackened Brass", hex: "#1a1a18", price: 40000 },
  { id: "oak", label: "Patinated Oak", hex: "#8b6a3a", price: 30000 },
  { id: "pearl", label: "Pearl Lacquer", hex: "#fdfbf7", price: 25000 },
  { id: "ebonised", label: "Ebonised Mahogany", hex: "#0f0e0c", price: 90000 },
];

const glasses = [
  { id: "clear", label: "Clear Low-Iron", desc: "True reflection", price: 0 },
  { id: "antique", label: "Antiqued Mercury", desc: "Warm patina", price: 85000 },
  { id: "smoked", label: "Smoked Bronzed", desc: "Moody depth", price: 55000 },
  { id: "beveled", label: "Hand-Beveled", desc: "Prismatic edge", price: 40000 },
];

export default function AtelierPage() {
  const [shape, setShape] = useState(shapes[0]);
  const [frame, setFrame] = useState(frames[0]);
  const [glass, setGlass] = useState(glasses[1]);
  const [height, setHeight] = useState(210);
  const [width, setWidth] = useState(105);
  const [engraving, setEngraving] = useState("");
  const { addItem } = useCart();
  const { show } = useToast();

  const basePrice = 250000; // €2,500 base
  const sizeFactor = (height * width) / (210 * 105); // scale with area
  const total = Math.round((basePrice + shape.price + frame.price + glass.price) * sizeFactor + (engraving ? 15000 : 0));

  const addBespoke = () => {
    addItem({
      slug: `bespoke-${Date.now()}`,
      name: `Bespoke Atelier — ${shape.label} • ${frame.label}`,
      price: total,
      image: "https://images.pexels.com/photos/20559523/pexels-photo-20559523.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
      qty: 1,
      material: frame.label,
      finish: `${glass.label}${engraving ? `, Engraved: ${engraving}` : ""}`,
      dimensions: `H ${height} × W ${width} cm`,
      customization: `${shape.label}, ${frame.label}, ${glass.label} — ${height}×${width}cm`,
    });
    show("Bespoke mirror added — atelier will confirm rendering in 24h");
  };

  return (
    <div className="bg-[#fdfbf7]">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-10">
        <div className="text-center max-w-2xl mx-auto">
          <div className="text-[11px] tracking-[0.22em] uppercase text-[#c9a96e]">L’Atelier Sur Mesure • Since 1978</div>
          <h1 className="mt-4 text-[38px] leading-none" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Design your mirror <span className="italic font-light">from scratch</span></h1>
          <p className="mt-4 text-sm leading-6 text-black/60">Every dimension, every finish, every glass is yours to command. Our visualiser renders true scale and materiality live — then our Paris atelier carves, gilds and assembles by hand.</p>
        </div>

        <div className="mt-10 grid lg:grid-cols-[640px_1fr] gap-8 items-start">
          {/* Preview */}
          <div className="lg:sticky lg:top-[90px]">
            <div className="bg-white border border-black/5 rounded-[24px] p-6">
              <div className="flex justify-between items-center">
                <span className="text-[11px] tracking-[0.18em] uppercase text-black/40">Live Atelier Preview — True Scale</span>
                <span className="bg-[#0f0e0c] text-white text-[10px] tracking-[0.16em] uppercase px-3 py-1 rounded-full">Bespoke</span>
              </div>
              <div className="mt-6 relative aspect-[3/4] rounded-[20px] overflow-hidden border-[10px] flex items-center justify-center" style={{ borderColor: frame.hex, background: glass.id === "smoked" ? "#2a2926" : glass.id === "antique" ? "#f5f0e8" : "#ffffff" }}>
                {/* Shape simulation with CSS */}
                <div className={`w-[78%] h-[88%] bg-white/10 backdrop-blur-[0.5px] flex items-center justify-center relative overflow-hidden shadow-inner
                  ${shape.id === "arch" ? "rounded-t-[160px] rounded-b-[10px]" : ""}
                  ${shape.id === "oval" ? "rounded-[50%] " : ""}
                  ${shape.id === "circle" ? "rounded-full aspect-square w-[78%] h-auto" : ""}
                  ${shape.id === "rectangle" ? "rounded-[12px]" : ""}
                  ${shape.id === "convex" ? "rounded-full" : ""}
                  ${shape.id === "triptych" ? "rounded-[12px]" : ""}
                `} style={{ border: `1px solid ${frame.hex}20` }}>
                  <img src="https://images.pexels.com/photos/20559523/pexels-photo-20559523.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800" alt="" className={`w-full h-full object-cover ${glass.id === "smoked" ? "opacity-60 contrast-125" : glass.id === "antique" ? "sepia-[0.2] brightness-105" : ""}`} />
                  {shape.id === "triptych" && <>
                    <div className="absolute left-[32%] top-0 bottom-0 w-px bg-white/80" />
                    <div className="absolute left-[64%] top-0 bottom-0 w-px bg-white/80" />
                  </>}
                  {engraving && <div className="absolute bottom-6 bg-white/80 backdrop-blur px-4 py-1 rounded-full text-xs tracking-[0.2em] uppercase">{engraving}</div>}
                </div>
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur rounded-full px-4 py-2 text-xs border border-black/5">
                  H {height} × W {width} cm • {shape.label}
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                <div className="bg-[#f5f0e8] rounded-xl p-3 flex justify-between"><span className="text-black/50">Scale</span><span>1:12 • Human for reference</span></div>
                <div className="bg-[#f5f0e8] rounded-xl p-3 flex justify-between"><span className="text-black/50">Weight est.</span><span>~{Math.round((height * width) / 300)} kg</span></div>
              </div>
            </div>
            <div className="mt-4 bg-[#0f0e0c] text-white rounded-2xl p-5 flex justify-between items-center">
              <div>
                <div className="text-[11px] tracking-[0.16em] uppercase text-white/50">Atelier Total</div>
                <div className="text-2xl mt-1">{formatPrice(total)}</div>
                <div className="text-xs text-white/50 mt-1">Includes crate, certificate & white-glove install in EU</div>
              </div>
              <button onClick={addBespoke} className="bg-[#c9a96e] text-[#0f0e0c] px-7 py-4 rounded-full text-[11px] tracking-[0.16em] uppercase font-medium">Add Bespoke to Cart</button>
            </div>
          </div>

          {/* Controls */}
          <div className="space-y-6">
            <div className="bg-white border border-black/5 rounded-2xl p-6">
              <h3 className="text-sm font-medium tracking-wide">1 — Choose Silhouette</h3>
              <p className="text-xs text-black/50 mt-1">Each form alters presence — a triptych commands a wall, a circle whispers.</p>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {shapes.map(s => (
                  <button key={s.id} onClick={() => setShape(s)} className={`text-left border rounded-xl p-4 hover:border-[#c9a96e]/30 transition ${shape.id === s.id ? "bg-[#0f0e0c] text-white border-[#0f0e0c]" : "bg-[#fdfbf7] border-black/5"}`}>
                    <div className="text-sm font-medium">{s.label}</div>
                    <div className={`text-xs mt-1 ${shape.id === s.id ? "text-white/60" : "text-black/50"}`}>{s.desc}</div>
                    <div className="text-[11px] mt-2 tracking-wide">{s.price ? `+${formatPrice(s.price)}` : "Included"}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white border border-black/5 rounded-2xl p-6">
              <h3 className="text-sm font-medium">2 — Frame & Finish</h3>
              <p className="text-xs text-black/50 mt-1">Hand-finished in our Marais atelier — every leaf laid by hand.</p>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {frames.map(f => (
                  <button key={f.id} onClick={() => setFrame(f)} className={`flex items-center gap-3 border rounded-xl p-3 ${frame.id === f.id ? "border-[#0f0e0c] bg-[#f5f0e8]" : "border-black/5 bg-[#fdfbf7]"}`}>
                    <span className="w-8 h-8 rounded-full border border-black/10 flex-shrink-0" style={{ background: f.hex }} />
                    <span className="text-left">
                      <div className="text-xs font-medium leading-none">{f.label}</div>
                      <div className="text-[11px] text-black/50">+{formatPrice(f.price)}</div>
                    </span>
                    {frame.id === f.id && <span className="ml-auto text-[#0f0e0c]">✓</span>}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white border border-black/5 rounded-2xl p-6">
              <h3 className="text-sm font-medium">3 — Glass Soul</h3>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {glasses.map(g => (
                  <button key={g.id} onClick={() => setGlass(g)} className={`text-left border rounded-xl p-4 ${glass.id === g.id ? "bg-[#0f0e0c] text-white border-[#0f0e0c]" : "bg-[#fdfbf7] border-black/5"}`}>
                    <div className="text-sm font-medium">{g.label}</div>
                    <div className={`text-xs mt-1 ${glass.id === g.id ? "text-white/60" : "text-black/50"}`}>{g.desc}</div>
                    <div className="text-[11px] mt-2">{g.price ? `+${formatPrice(g.price)}` : "Included"}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white border border-black/5 rounded-2xl p-6">
              <h3 className="text-sm font-medium">4 — Dimensions (millimetre precision)</h3>
              <div className="mt-5 grid grid-cols-2 gap-6">
                <div>
                  <label className="text-xs text-black/60">Height — {height} cm</label>
                  <input type="range" min={60} max={320} value={height} onChange={e => setHeight(Number(e.target.value))} className="w-full mt-2 accent-[#0f0e0c]" />
                  <div className="flex justify-between text-[11px] text-black/40"><span>60 cm</span><span>320 cm</span></div>
                </div>
                <div>
                  <label className="text-xs text-black/60">Width — {width} cm</label>
                  <input type="range" min={40} max={200} value={width} onChange={e => setWidth(Number(e.target.value))} className="w-full mt-2 accent-[#0f0e0c]" />
                  <div className="flex justify-between text-[11px] text-black/40"><span>40 cm</span><span>200 cm</span></div>
                </div>
              </div>
              <p className="mt-3 text-[11px] text-black/40">Larger than 300cm? Our concierge will propose segmentation and on-site assembly.</p>

              <div className="mt-6">
                <label className="text-xs text-black/60">Engraving / Monogram (optional) — €150</label>
                <input value={engraving} onChange={e => setEngraving(e.target.value.slice(0, 20))} placeholder="e.g. HRH, Maison L, 1978" className="mt-2 w-full border border-black/10 rounded-full px-4 py-3 text-sm focus:outline-none focus:border-[#c9a96e]/40" />
              </div>
            </div>

            <div className="bg-[#c9a96e]/10 border border-[#c9a96e]/20 rounded-2xl p-6">
              <h4 className="text-sm font-medium">What happens next?</h4>
              <ol className="mt-3 text-sm leading-6 text-black/60 list-decimal pl-5 space-y-1">
                <li>You add your bespoke mirror to cart and checkout as usual.</li>
                <li>Our dessinateur sends a 1:1 technical drawing + material swatches within 24h.</li>
                <li>Upon approval, we carve, gild and assemble — 6–8 weeks — with weekly atelier photos.</li>
              </ol>
              <div className="mt-4 flex gap-3">
                <a href="mailto:atelier@studioayena.com" className="text-xs underline">Talk to a maître doreur →</a>
                <span className="text-black/20">•</span>
                <span className="text-xs text-black/50">Or call +33 1 42 88 77 00</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {[
            { title: "From Scratch Commission", desc: "Send us a sketch — we engineer it. Stairwell mirrors, hidden-door mirrors, ceiling oculi — we have built them all." },
            { title: "Heritage Restoration", desc: "We restore antique mirrors with reversible, museum-grade methods. Bring your heirloom to the atelier." },
            { title: "Trade & Hospitality", desc: "For architects and hoteliers: volume pricing, shop drawings and on-site installation worldwide." },
          ].map(b => (
            <div key={b.title} className="bg-white border border-black/5 rounded-xl p-6">
              <div className="text-sm font-medium">{b.title}</div>
              <p className="text-sm text-black/60 mt-2 leading-6">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
