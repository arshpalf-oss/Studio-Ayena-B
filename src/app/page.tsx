import Link from "next/link";
import { db } from "@/db";
import { products } from "@/db/schema";
import ProductCard from "@/components/ProductCard";

export const dynamic = "force-dynamic";

async function getFeatured() {
  try {
    const all = await db.select().from(products).limit(12);
    if (all.length > 0) return all;
    throw new Error("empty");
  } catch {
    return null;
  }
}

export default async function HomePage() {
  const featured = await getFeatured();

  // fallback demo data if DB not yet seeded
  const fallbackProducts = [
    {
      slug: "le-grand-versailles",
      name: "Le Grand Versailles — 240cm Floor Mirror",
      tagline: "Hand-carved linden, 24kt gold leaf, Versailles provenance",
      price: 890000,
      originalPrice: null,
      images: ["https://images.pexels.com/photos/20559523/pexels-photo-20559523.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800"],
      category: "Heritage",
      collection: "Versailles Heritage",
      inStock: true,
    },
    {
      slug: "nocturne-obsidian-arch",
      name: "Nocturne — Obsidian Arch Mirror",
      tagline: "Smoked glass, blackened brass, for modern nocturnes",
      price: 425000,
      originalPrice: 510000,
      images: ["https://images.pexels.com/photos/36173241/pexels-photo-36173241.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800"],
      category: "Modern",
      collection: "Noir Atelier",
      inStock: true,
    },
    {
      slug: "celeste-oval-vitrine",
      name: "Céleste — Oval Vitrine Mirror",
      tagline: "Aesthetic purity, brushed champagne frame, celestial lightness",
      price: 298000,
      originalPrice: null,
      images: ["https://images.pexels.com/photos/17619357/pexels-photo-17619357.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800"],
      category: "Decorative",
      collection: "Celestial Aesthetic",
      inStock: true,
    },
    {
      slug: "chateau-chenonceau",
      name: "Château Chenonceau Hall Mirror",
      tagline: "Grand corridor proportions, patinated oak & mercury glass",
      price: 1250000,
      originalPrice: null,
      images: ["https://images.pexels.com/photos/36894790/pexels-photo-36894790.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"],
      category: "Grand",
      collection: "Château Collection",
      inStock: true,
    },
  ];

  const displayProducts = featured && featured.length > 0 ? featured.map(p => ({
    slug: p.slug, name: p.name, tagline: p.tagline, price: p.price, originalPrice: p.originalPrice, images: p.images as string[], category: p.category, collection: p.collection, inStock: p.inStock!
  })) : fallbackProducts;

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#0f0e0c] text-[#fdfbf7]">
        <div className="absolute inset-0">
          <img src="https://images.pexels.com/photos/33906536/pexels-photo-33906536.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" alt="castle interior" className="w-full h-full object-cover opacity-[0.45]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f0e0c] via-[#0f0e0c]/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0f0e0c]/80 via-transparent to-transparent" />
        </div>

        <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-8 py-12 lg:py-20 items-center">
            <div className="py-6 lg:py-10">
              <div className="inline-flex items-center gap-2 border border-white/15 rounded-full px-4 py-1.5 bg-white/[0.06] backdrop-blur">
                <span className="w-1.5 h-1.5 bg-[#c9a96e] rounded-full animate-pulse" />
                <span className="text-[11px] tracking-[0.18em] uppercase text-white/80">Atelier Open — Bespoke Commissions for Winter 2026</span>
              </div>
              <h1 className="mt-8 text-[42px] lg:text-[68px] leading-[0.95] tracking-[-0.02em]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                <span className="font-light block">Mirrors</span>
                <span className="font-light italic block text-[#c9a96e]">for those who</span>
                <span className="font-semibold block">own the light.</span>
              </h1>
              <p className="mt-6 text-[15px] leading-7 text-white/70 max-w-[560px]">
                Decorative, Luxury, Heritage & Aesthetic mirrors — hand-carved, gilded and antiqued in Paris. For mansions, castles and modern palaces. Custom sizes, antique glass, bespoke frames.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/shop" className="bg-[#c9a96e] text-[#0f0e0c] px-8 py-4 rounded-full text-[11px] tracking-[0.18em] uppercase font-medium hover:bg-[#e8d5b5] transition">Enter Boutique →</Link>
                <Link href="/atelier" className="bg-white/10 backdrop-blur border border-white/20 text-white px-8 py-4 rounded-full text-[11px] tracking-[0.18em] uppercase hover:bg-white hover:text-[#0f0e0c] transition">Design Your Mirror</Link>
              </div>
              <div className="mt-10 flex items-center gap-8 border-t border-white/10 pt-8">
                <div>
                  <div className="text-2xl" style={{ fontFamily: "'Cormorant Garamond', serif" }}>2,400+</div>
                  <div className="text-[11px] tracking-[0.16em] uppercase text-white/50">Homes Adorned</div>
                </div>
                <div className="h-10 w-px bg-white/10" />
                <div>
                  <div className="text-2xl" style={{ fontFamily: "'Cormorant Garamond', serif" }}>48 Years</div>
                  <div className="text-[11px] tracking-[0.16em] uppercase text-white/50">Atelier Heritage</div>
                </div>
                <div className="h-10 w-px bg-white/10 hidden lg:block" />
                <div className="hidden lg:block">
                  <div className="text-[11px] tracking-[0.16em] uppercase text-white/50">Press •</div>
                  <div className="text-xs text-white/70 mt-1">Architectural Digest • Elle Decor • World of Interiors</div>
                </div>
              </div>
            </div>

            <div className="relative hidden lg:block">
              <div className="relative rounded-[32px] overflow-hidden border border-white/10 bg-white/5 backdrop-blur p-3">
                <div className="rounded-[24px] overflow-hidden aspect-[4/5] relative bg-[#1a1a18]">
                  <img src="https://images.pexels.com/photos/20559523/pexels-photo-20559523.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800" alt="hero mirror" className="w-full h-full object-cover" />
                  <div className="absolute bottom-0 inset-x-0 p-6 bg-gradient-to-t from-black/70 to-transparent">
                    <div className="text-[11px] tracking-[0.2em] uppercase text-[#c9a96e]">Featured — Heritage No. 01</div>
                    <div className="text-xl text-white mt-1" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Le Grand Versailles — 240cm</div>
                    <div className="text-sm text-white/70 mt-1">From €8,900 • Gilded linden, French glass</div>
                  </div>
                </div>
                <div className="absolute -bottom-6 -left-6 bg-[#fdfbf7] text-[#0f0e0c] rounded-2xl p-4 shadow-xl border border-black/5 flex items-center gap-3">
                  <img src="https://i.pravatar.cc/100?img=5" alt="client" className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <div className="text-xs font-medium">“A museum piece in our hallway.”</div>
                    <div className="text-[11px] text-black/50">— Comtesse de La Roche, Paris</div>
                  </div>
                  <span className="ml-2 text-[#c9a96e]">★★★★★</span>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 bg-[#c9a96e] text-[#0f0e0c] rounded-full w-20 h-20 grid place-items-center text-center leading-none rotate-6 shadow-lg">
                <span className="text-[11px] tracking-[0.14em] uppercase font-medium">Bespoke<br />Atelier</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="bg-[#f5f0e8] border-y border-black/5">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-6 flex flex-wrap gap-6 justify-between text-[11px] tracking-[0.16em] uppercase text-black/60">
          <span>✓ Patented Anti-Tarnish Mercury Glass</span>
          <span>✓ Hand-Carved in Paris • Gilded by Atelier Dorure</span>
          <span>✓ Worldwide White-Glove Installation</span>
          <span>✓ Lifetime Restoration Guarantee</span>
        </div>
      </section>

      {/* COLLECTIONS */}
      <section className="max-w-[1400px] mx-auto px-6 lg:px-10 py-14 lg:py-20">
        <div className="flex flex-col lg:flex-row justify-between gap-6 items-start">
          <div>
            <div className="text-[11px] tracking-[0.2em] uppercase text-[#c9a96e]">The Four Houses</div>
            <h2 className="mt-3 text-[34px] lg:text-[42px] leading-none" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Collections for <span className="italic font-light">every palace</span></h2>
          </div>
          <Link href="/shop" className="text-[11px] tracking-[0.18em] uppercase border border-black/10 rounded-full px-6 py-3 hover:bg-black hover:text-white transition">View All Mirrors →</Link>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: "Versailles Heritage", desc: "Baroque carved linden, 24kt gold leaf", img: "https://images.pexels.com/photos/24706212/pexels-photo-24706212.png?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800", href: "/shop?collection=Versailles" },
            { title: "Noir Atelier", desc: "Smoked & antiqued glass, blackened brass", img: "https://images.pexels.com/photos/36173241/pexels-photo-36173241.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800", href: "/shop?collection=Noir" },
            { title: "Celestial Aesthetic", desc: "Soft curves, champagne & pearl tones", img: "https://images.pexels.com/photos/17619358/pexels-photo-17619358.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800", href: "/shop?collection=Celestial" },
            { title: "Grandeur", desc: "240cm—320cm floor mirrors for grand halls", img: "https://images.pexels.com/photos/36894790/pexels-photo-36894790.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940", href: "/shop?category=Grand" },
          ].map(c => (
            <Link key={c.title} href={c.href} className="group relative overflow-hidden rounded-[20px] aspect-[4/5] bg-[#0f0e0c]">
              <img src={c.img} alt={c.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-700 opacity-90 group-hover:opacity-100" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute bottom-0 p-6 text-white">
                <div className="text-[11px] tracking-[0.18em] uppercase text-white/70">{c.desc}</div>
                <div className="mt-2 text-xl leading-tight" style={{ fontFamily: "'Cormorant Garamond', serif" }}>{c.title}</div>
                <div className="mt-3 inline-block bg-white text-black text-[11px] tracking-[0.14em] uppercase px-4 py-2 rounded-full">Discover →</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="bg-white border-y border-black/5">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-14 lg:py-20">
          <div className="flex justify-between items-end">
            <div>
              <div className="text-[11px] tracking-[0.2em] uppercase text-[#c9a96e]">Atelier Selection</div>
              <h2 className="mt-3 text-[30px] leading-none" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Featured mirrors — <span className="italic font-light">ready to ship</span></h2>
            </div>
            <Link href="/shop" className="hidden lg:inline text-[11px] tracking-[0.16em] uppercase text-black/50 hover:text-black">View All 20+ →</Link>
          </div>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {displayProducts.map(p => (
              <ProductCard key={p.slug} {...p} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/shop" className="inline-block bg-[#0f0e0c] text-white px-10 py-4 rounded-full text-[11px] tracking-[0.18em] uppercase">Browse Complete Collection</Link>
          </div>
        </div>
      </section>

      {/* BESPOKE CTA */}
      <section className="relative overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-10 lg:py-0">
          <div className="bg-[#0f0e0c] rounded-[28px] overflow-hidden grid lg:grid-cols-2">
            <div className="p-8 lg:p-14 text-[#fdfbf7]">
              <div className="text-[11px] tracking-[0.22em] uppercase text-[#c9a96e]">The Bespoke Atelier</div>
              <h3 className="mt-4 text-[32px] lg:text-[42px] leading-[0.95]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                Create the mirror<br /><span className="italic font-light text-[#c9a96e]">only you own</span>
              </h3>
              <p className="mt-4 text-sm leading-6 text-white/60 max-w-md">
                Choose dimensions to the millimetre, select antique or modern glass, pick a frame carved by our maître doreur. Sketch it from scratch or customise an icon. Rendered live, crafted in 6–8 weeks.
              </p>
              <div className="mt-8 grid grid-cols-3 gap-4 max-w-md">
                <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center">
                  <div className="text-lg">◯</div>
                  <div className="text-[11px] tracking-[0.12em] uppercase text-white/70 mt-1">Shapes</div>
                  <div className="text-xs text-white/40">12 silhouettes</div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center">
                  <div className="text-lg">⬡</div>
                  <div className="text-[11px] tracking-[0.12em] uppercase text-white/70 mt-1">Frames</div>
                  <div className="text-xs text-white/40">18 finishes</div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center">
                  <div className="text-lg">✦</div>
                  <div className="text-[11px] tracking-[0.12em] uppercase text-white/70 mt-1">Glass</div>
                  <div className="text-xs text-white/40">Museum quality</div>
                </div>
              </div>
              <Link href="/atelier" className="mt-8 inline-block bg-[#c9a96e] text-[#0f0e0c] px-8 py-4 rounded-full text-[11px] tracking-[0.18em] uppercase font-medium">Open Atelier Studio →</Link>
            </div>
            <div className="relative bg-[#f5f0e8] p-6 lg:p-10 flex flex-col justify-center">
              <div className="bg-white rounded-[20px] p-6 shadow-xl border border-black/5">
                <div className="flex justify-between items-center">
                  <span className="text-[11px] tracking-[0.18em] uppercase text-black/40">Live Preview</span>
                  <span className="bg-[#0f0e0c] text-white text-[11px] tracking-[0.14em] uppercase px-3 py-1 rounded-full">Bespoke</span>
                </div>
                <div className="mt-4 aspect-[3/3.6] rounded-2xl overflow-hidden bg-[#0f0e0c]/5 relative">
                  <img src="https://images.pexels.com/photos/17619357/pexels-photo-17619357.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800" className="w-full h-full object-cover" alt="preview" />
                  <div className="absolute bottom-3 left-3 right-3 bg-white/90 backdrop-blur rounded-full px-4 py-2 flex justify-between text-xs">
                    <span>H 210 × W 110 cm</span><span className="text-[#c9a96e]">● Champagne Brass</span>
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  {["#c9a96e","#1a1a18","#d9c5a0","#8b6a3a","#f5f0e8"].map(c=> <span key={c} className="w-7 h-7 rounded-full border border-black/10" style={{background:c}} />)}
                </div>
                <div className="mt-4 flex justify-between items-center">
                  <span className="text-sm text-black/50">Estimated</span>
                  <span className="text-lg font-medium">€5,400</span>
                </div>
              </div>
              <p className="mt-4 text-center text-xs text-black/40">Visualiser renders your mirror with true materiality and scale.</p>
            </div>
          </div>
        </div>
      </section>

      {/* JOURNAL / SOCIAL PROOF */}
      <section id="journal" className="max-w-[1400px] mx-auto px-6 lg:px-10 py-14 lg:py-20">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="text-[11px] tracking-[0.2em] uppercase text-[#c9a96e]">Journal — L’Atelier Notes</div>
            <div className="mt-6 grid md:grid-cols-2 gap-6">
              <div className="rounded-[20px] overflow-hidden bg-white border border-black/5">
                <img src="https://images.pexels.com/photos/27356648/pexels-photo-27356648.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" className="h-48 w-full object-cover" alt="craft" />
                <div className="p-6">
                  <div className="text-[11px] tracking-[0.16em] uppercase text-black/40">Savoir-Faire • 12 Mar 2026</div>
                  <div className="mt-2 text-lg leading-tight" style={{ fontFamily: "'Cormorant Garamond', serif" }}>How we gild with 24kt leaf: a 14-step ritual</div>
                  <p className="mt-2 text-sm leading-6 text-black/60">From rabbit-skin sizing to agate burnishing — witness the hand that makes gold glow.</p>
                </div>
              </div>
              <div className="rounded-[20px] overflow-hidden bg-white border border-black/5">
                <img src="https://images.pexels.com/photos/32100961/pexels-photo-32100961.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" className="h-48 w-full object-cover" alt="interior" />
                <div className="p-6">
                  <div className="text-[11px] tracking-[0.16em] uppercase text-black/40">Interiors • 02 Mar 2026</div>
                  <div className="mt-2 text-lg leading-tight" style={{ fontFamily: "'Cormorant Garamond', serif" }}>A Lake Como villa: mirrors as architecture</div>
                  <p className="mt-2 text-sm leading-6 text-black/60">Architect Sofia R. on using Grand mirrors to double light across a 19th-century palazzo.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#0f0e0c] rounded-[20px] p-8 text-white">
            <div className="text-[11px] tracking-[0.18em] uppercase text-white/50">Testimonials</div>
            <div className="mt-6 space-y-6">
              <div>
                <div className="text-[#c9a96e] text-sm">★★★★★</div>
                <p className="mt-2 text-sm leading-6 text-white/80">“We commissioned three floor mirrors for our château. The patina is indistinguishable from 18th century originals.”</p>
                <div className="mt-3 text-xs text-white/50">— Henri & Marie L., Loire Valley</div>
              </div>
              <div className="border-t border-white/10 pt-6">
                <div className="text-[#c9a96e] text-sm">★★★★★</div>
                <p className="mt-2 text-sm leading-6 text-white/80">“Studio Ayena understood our Manhattan penthouse needed modern glamour, not kitsch. Perfect.”</p>
                <div className="mt-3 text-xs text-white/50">— Alexandra K., New York</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
