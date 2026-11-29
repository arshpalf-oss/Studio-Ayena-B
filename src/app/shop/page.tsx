import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import ShopScope from "@/components/shop/ShopScope";
import Reveal from "@/components/Reveal";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "The Collection — mirrors, antique and modern",
  description:
    "Twelve authenticated and atelier-made mirrors: giltwood antiques, Venetian etchings, sculptural plaster and blackened bronze. Filter by house, silhouette, material and investment.",
};

function ShopFallback() {
  return (
    <div className="shell pb-24">
      <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index}>
            <div className="skeleton aspect-[4/5] w-full" />
            <div className="skeleton mt-4 h-2.5 w-1/3" />
            <div className="skeleton mt-2 h-4 w-3/4" />
            <div className="skeleton mt-2 h-2.5 w-1/4" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <div className="pt-[124px] md:pt-[136px]">
      <section className="shell pb-10">
        <Reveal className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <nav className="flex items-center gap-2 text-[9px] tracking-[0.18em] text-ink/40 uppercase">
              <Link href="/" className="transition-colors hover:text-ink">
                Maison
              </Link>
              <span>/</span>
              <span className="text-ink/70">The Collection</span>
            </nav>
            <h1 className="mt-6 max-w-[760px] font-display text-[clamp(2.6rem,6vw,4.6rem)] leading-[0.98] tracking-[-0.02em]">
              Twelve mirrors,
              <span className="italic"> one standard.</span>
            </h1>
            <p className="mt-5 max-w-[520px] text-[13px] leading-[1.9] text-ink/60">
              Every piece here has been held, measured, photographed and
              approved by the atelier. Antiques carry their full history —
              including the parts that cannot be restored away.
            </p>
          </div>

          <div className="hidden w-[220px] shrink-0 lg:block">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="/images/products/celeste-oval.jpg"
                alt="A giltwood oval mirror above a linen-covered bed"
                fill
                sizes="220px"
                className="object-cover"
                style={{ objectPosition: "52% 35%" }}
              />
            </div>
            <p className="mt-3 text-[9px] leading-4 tracking-[0.14em] text-ink/40 uppercase">
              Currently in the vault · {products.length} pieces · 3 houses
            </p>
          </div>
        </Reveal>
      </section>

      <Suspense fallback={<ShopFallback />}>
        <ShopScope />
      </Suspense>
    </div>
  );
}
