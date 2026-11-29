import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import ShopBrowser from "@/components/shop/ShopBrowser";
import Reveal from "@/components/Reveal";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "The Collection — mirrors, antique and modern",
  description:
    "Twelve authenticated and atelier-made mirrors: giltwood antiques, Venetian etchings, sculptural plaster and blackened bronze. Filter by house, silhouette, material and investment.",
};

type SearchParams = Promise<{ category?: string; house?: string; sort?: string }>;

export default async function ShopPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;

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

      <ShopBrowser
        initialCategory={params.category}
        initialCollection={params.house}
        initialSort={params.sort}
      />
    </div>
  );
}
