"use client";
import { useEffect, useMemo, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import FilterBar from "@/components/FilterBar";

type Product = {
  id: number;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  originalPrice: number | null;
  category: string;
  collection: string;
  material: string;
  dimensions: string;
  finish: string;
  inStock: boolean;
  featured: boolean;
  images: string[];
};

const fallback: Product[] = [
  { id: 1, slug: "le-grand-versailles", name: "Le Grand Versailles — 240cm Floor Mirror", tagline: "Hand-carved linden, 24kt gold leaf, Versailles provenance", description: "", price: 890000, originalPrice: null, category: "Heritage", collection: "Versailles Heritage", material: "Carved Linden", dimensions: "H 240 × W 110 cm", finish: "24kt Gold Leaf", inStock: true, featured: true, images: ["https://images.pexels.com/photos/20559523/pexels-photo-20559523.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800"] },
  { id: 2, slug: "nocturne-obsidian-arch", name: "Nocturne — Obsidian Arch Mirror", tagline: "Smoked glass, blackened brass for modern nocturnes", description: "", price: 425000, originalPrice: 510000, category: "Modern", collection: "Noir Atelier", material: "Smoked Glass", dimensions: "H 190 × W 85 cm", finish: "Blackened Brass", inStock: true, featured: true, images: ["https://images.pexels.com/photos/36173241/pexels-photo-36173241.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800"] },
  { id: 3, slug: "celeste-oval-vitrine", name: "Céleste — Oval Vitrine Mirror", tagline: "Aesthetic purity, brushed champagne frame", description: "", price: 298000, originalPrice: null, category: "Decorative", collection: "Celestial Aesthetic", material: "Brass", dimensions: "H 140 × W 75 cm", finish: "Champagne", inStock: true, featured: true, images: ["https://images.pexels.com/photos/17619357/pexels-photo-17619357.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800"] },
  { id: 4, slug: "chateau-chenonceau", name: "Château Chenonceau Hall Mirror", tagline: "Grand corridor proportions, patinated oak & mercury glass", description: "", price: 1250000, originalPrice: null, category: "Grand", collection: "Château Collection", material: "Patinated Oak", dimensions: "H 260 × W 140 cm", finish: "Mercury Glass", inStock: true, featured: true, images: ["https://images.pexels.com/photos/36894790/pexels-photo-36894790.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"] },
  { id: 5, slug: "medallion-louis-xiv", name: "Médaillon Louis XIV — Pier Mirror", tagline: "Gilt cartouche, beveled glass, candlelit glow", description: "", price: 560000, originalPrice: null, category: "Heritage", collection: "Versailles Heritage", material: "Giltwood", dimensions: "H 180 × W 95 cm", finish: "Antiqued Gold", inStock: true, featured: false, images: ["https://images.pexels.com/photos/26755502/pexels-photo-26755502.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800"] },
  { id: 6, slug: "mirage-lunaire", name: "Mirage Lunaire — Full Moon Mirror", tagline: "Perfect circle, pearl lacquer, celestial minimalism", description: "", price: 189000, originalPrice: null, category: "Decorative", collection: "Celestial Aesthetic", material: "Lacquered Timber", dimensions: "Ø 100 cm", finish: "Pearl Lacquer", inStock: true, featured: false, images: ["https://images.pexels.com/photos/15269290/pexels-photo-15269290.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"] },
  { id: 7, slug: "palazzo-obsession", name: "Palazzo Obsession — Baroque Triptych", tagline: "Three panels, Venetian glass, palatial drama", description: "", price: 980000, originalPrice: null, category: "Grand", collection: "Versailles Heritage", material: "Venetian Glass", dimensions: "H 210 × W 240 cm (total)", finish: "Gilt & Silvered", inStock: true, featured: false, images: ["https://images.pexels.com/photos/17619358/pexels-photo-17619358.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800"] },
  { id: 8, slug: "atelier-brut", name: "Atelier Brut — Industrial Portal", tagline: "Forged iron, raw honesty for loft mansions", description: "", price: 345000, originalPrice: null, category: "Modern", collection: "Noir Atelier", material: "Forged Iron", dimensions: "H 200 × W 100 cm", finish: "Graphite Waxed", inStock: true, featured: false, images: ["https://images.pexels.com/photos/6821738/pexels-photo-6821738.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"] },
  { id: 9, slug: "opale-petals", name: "Opale — Petal Vanity Mirror", tagline: "Scalloped edge, dusty rose patina, boudoir grace", description: "", price: 265000, originalPrice: 320000, category: "Decorative", collection: "Celestial Aesthetic", material: "Resin & Brass", dimensions: "H 90 × W 70 cm", finish: "Opaline Blush", inStock: true, featured: false, images: ["https://images.pexels.com/photos/24706212/pexels-photo-24706212.png?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800"] },
  { id: 10, slug: "imperial-corridor", name: "Imperial Corridor — Double Height Mirror", tagline: "320cm monolith for entrance halls — a statement", description: "", price: 1850000, originalPrice: null, category: "Grand", collection: "Château Collection", material: "Solid Mahogany", dimensions: "H 320 × W 130 cm", finish: "Ebonised & Gilt", inStock: true, featured: true, images: ["https://images.pexels.com/photos/39182029/pexels-photo-39182029.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"] },
  { id: 11, slug: "bijou-bombe", name: "Bijou Bombé — Convex Butlers Mirror", tagline: "Convex silvered glass, Empire ormolu frame", description: "", price: 410000, originalPrice: null, category: "Heritage", collection: "Versailles Heritage", material: "Silvered Glass", dimensions: "Ø 85 cm", finish: "Ormolu", inStock: true, featured: false, images: ["https://images.pexels.com/photos/13511059/pexels-photo-13511059.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"] },
  { id: 12, slug: "aura-cube", name: "Aura — Cubic Fragment Mirror", tagline: "Deconstructed cubes, playful light for modern collectors", description: "", price: 225000, originalPrice: null, category: "Modern", collection: "Celestial Aesthetic", material: "Mirrored Cubes", dimensions: "H 120 × W 120 cm", finish: "Museum Glass", inStock: true, featured: false, images: ["https://images.pexels.com/photos/5238325/pexels-photo-5238325.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"] },
];

function ShopInner() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "All";
  const initialCollection = searchParams.get("collection") || "";

  const [products, setProducts] = useState<Product[]>(fallback);
  const [category, setCategory] = useState(initialCategory);
  const [sort, setSort] = useState("featured");
  const [search, setSearch] = useState(initialCollection);

  useEffect(() => {
    fetch("/api/products").then(r => r.json()).then(data => {
      if (Array.isArray(data) && data.length > 0) setProducts(data);
    }).catch(()=>{});
  }, []);

  const filtered = useMemo(() => {
    let list = [...products];
    if (category !== "All") list = list.filter(p => p.category === category);
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(q) || p.collection.toLowerCase().includes(q) || p.tagline.toLowerCase().includes(q));
    }
    if (sort === "price_asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price_desc") list.sort((a, b) => b.price - a.price);
    if (sort === "newest") list.sort((a, b) => b.id - a.id);
    if (sort === "featured") list.sort((a, b) => Number(b.featured) - Number(a.featured));
    return list;
  }, [products, category, sort, search]);

  return (
    <div className="bg-[#fdfbf7]">
      <section className="max-w-[1400px] mx-auto px-6 lg:px-10 py-10">
        <div className="flex flex-col lg:flex-row justify-between gap-6">
          <div>
            <div className="text-[11px] tracking-[0.22em] uppercase text-[#c9a96e]">Curated Collection</div>
            <h1 className="mt-3 text-[36px] leading-none" style={{ fontFamily: "'Cormorant Garamond', serif" }}>The Shop — <span className="italic font-light">Mirrors as heirlooms</span></h1>
            <p className="mt-3 text-sm text-black/60 max-w-xl">Each piece exists in limited atelier runs. Bespoke sizes and finishes available — visit the Atelier to customise any mirror to your walls.</p>
          </div>
          <div className="lg:text-right">
            <div className="text-[11px] tracking-[0.16em] uppercase text-black/40">Showing {filtered.length} mirrors</div>
            <div className="mt-2 inline-flex items-center gap-2 bg-white border border-black/10 rounded-full px-4 py-2 text-xs">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" /> All pieces made to order • 6–8 weeks
            </div>
          </div>
        </div>

        <div className="mt-8">
          <FilterBar category={category} setCategory={setCategory} sort={sort} setSort={setSort} search={search} setSearch={setSearch} />
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filtered.map(p => (
            <ProductCard key={p.slug} slug={p.slug} name={p.name} tagline={p.tagline} price={p.price} originalPrice={p.originalPrice} images={p.images} category={p.category} collection={p.collection} inStock={p.inStock} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="py-20 text-center">
            <div className="text-lg" style={{ fontFamily: "'Cormorant Garamond', serif" }}>No mirrors match your search</div>
            <button onClick={() => { setCategory("All"); setSearch(""); }} className="mt-4 text-sm underline">Clear filters</button>
          </div>
        )}

        <div className="mt-14 bg-[#0f0e0c] rounded-[24px] p-8 lg:p-10 flex flex-col lg:flex-row justify-between items-center gap-6 text-white">
          <div>
            <div className="text-[11px] tracking-[0.2em] uppercase text-[#c9a96e]">Not Found Your Mirror?</div>
            <div className="mt-2 text-xl" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Commission a mirror from scratch — dimensions, glass and frame entirely yours.</div>
          </div>
          <a href="/atelier" className="bg-[#c9a96e] text-[#0f0e0c] px-8 py-4 rounded-full text-[11px] tracking-[0.18em] uppercase font-medium whitespace-nowrap">Start Bespoke →</a>
        </div>
      </section>
    </div>
  );
}

export default function ShopPage() {
  return <Suspense fallback={<div className="p-10 text-center">Loading collection…</div>}><ShopInner /></Suspense>
}
