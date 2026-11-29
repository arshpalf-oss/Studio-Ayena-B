"use client";
import Link from "next/link";
import { formatPrice } from "@/lib/format";

type ProductCardProps = {
  slug: string;
  name: string;
  tagline: string;
  price: number;
  originalPrice?: number | null;
  images: string[];
  category: string;
  collection: string;
  inStock: boolean;
};

export default function ProductCard({ slug, name, tagline, price, originalPrice, images, category, collection }: ProductCardProps) {
  return (
    <Link href={`/product/${slug}`} className="group block">
      <div className="relative aspect-[3/4] overflow-hidden rounded-[18px] bg-[#f5f0e8]">
        <img src={images[0]} alt={name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.04] transition duration-700 ease-out" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition" />
        <div className="absolute top-4 left-4 flex gap-2">
          <span className="bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] tracking-[0.14em] uppercase">{category}</span>
          {originalPrice && <span className="bg-[#c9a96e] text-white px-3 py-1 rounded-full text-[10px] tracking-[0.12em] uppercase">Salon Price</span>}
        </div>
        <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition duration-500">
          <span className="bg-white text-[#0f0e0c] px-4 py-2 rounded-full text-[11px] tracking-[0.14em] uppercase">View Detail →</span>
          <span className="bg-[#0f0e0c] text-white w-9 h-9 rounded-full grid place-items-center">♡</span>
        </div>
      </div>
      <div className="mt-4 px-1">
        <div className="text-[10px] tracking-[0.18em] uppercase text-[#c9a96e]">{collection}</div>
        <h3 className="mt-1 leading-tight text-[17px]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>{name}</h3>
        <p className="text-xs text-black/50 line-clamp-2 leading-5 mt-1">{tagline}</p>
        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-[15px] font-medium">{formatPrice(price)}</span>
          {originalPrice && <span className="text-xs line-through text-black/30">{formatPrice(originalPrice)}</span>}
        </div>
      </div>
    </Link>
  );
}
