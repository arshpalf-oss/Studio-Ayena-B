import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import { ArrowRight } from "@/components/Icons";
import { collections, getCollection } from "@/data/collections";
import { products } from "@/data/products";

type Params = Promise<{ id: string }>;

export function generateStaticParams() {
  return collections.map((collection) => ({ id: collection.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { id } = await params;
  const collection = getCollection(id);
  if (!collection) return { title: "House not found" };
  return {
    title: `${collection.name} — ${collection.tagline}`,
    description: collection.description,
    alternates: { canonical: `/collections/${collection.id}` },
  };
}

export default async function CollectionPage({ params }: { params: Params }) {
  const { id } = await params;
  const collection = getCollection(id);
  if (!collection) notFound();

  const house = products.filter((product) => product.collectionId === collection.id);
  const others = collections.filter((entry) => entry.id !== collection.id);

  return (
    <div className="pt-[112px] md:pt-[124px]">
      <section className="shell">
        <nav className="flex items-center gap-2 pb-8 text-[9px] tracking-[0.18em] text-ink/40 uppercase">
          <Link href="/" className="transition-colors hover:text-ink">
            Maison
          </Link>
          <span>/</span>
          <Link href="/shop" className="transition-colors hover:text-ink">
            Houses
          </Link>
          <span>/</span>
          <span className="text-ink/70">{collection.name}</span>
        </nav>

        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-end">
          <Reveal>
            <p className="eyebrow text-gold">{collection.tagline}</p>
            <h1 className="mt-5 max-w-[640px] font-display text-[clamp(2.6rem,6vw,4.6rem)] leading-[0.96] tracking-[-0.02em]">
              {collection.name}
            </h1>
            <p className="mt-5 max-w-[520px] text-[13.5px] leading-[1.95] text-ink/65">
              {collection.description}
            </p>
            <p className="mt-5 text-[9px] tracking-[0.2em] text-ink/40 uppercase">
              {house.length} {house.length === 1 ? "piece" : "pieces"} · held in the
              Mayfair vault
            </p>
          </Reveal>

          <Reveal variant="image" delay={90}>
            <div className="relative aspect-[16/11] overflow-hidden">
              <Image
                src={collection.image}
                alt={collection.name}
                fill
                priority
                sizes="(max-width: 1024px) 92vw, 46vw"
                className="object-cover"
                style={{ objectPosition: "52% 45%" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/30 to-transparent" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="shell py-14 md:py-20">
        {house.length > 0 ? (
          <div className="grid grid-cols-2 gap-x-5 gap-y-12 md:gap-x-6 lg:grid-cols-3">
            {house.map((product, index) => (
              <Reveal key={product.id} delay={index * 60}>
                <ProductCard product={product} priority={index < 3} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="border border-ink/10 px-6 py-20 text-center">
            <p className="font-display text-[28px]">This house is between collections.</p>
            <p className="mx-auto mt-2 max-w-[400px] text-[12.5px] leading-6 text-ink/55">
              Newly authenticated pieces are added quietly, before they are
              announced. Join the letter, or commission directly.
            </p>
            <Link href="/atelier" className="btn mt-6">
              Open the atelier
            </Link>
          </div>
        )}
      </section>

      <section className="border-t border-ink/10 bg-parchment py-14">
        <div className="shell">
          <p className="eyebrow text-gold">Continue exploring</p>
          <div className="mt-6 grid gap-px overflow-hidden border border-ink/10 bg-ink/10 md:grid-cols-3">
            {others.map((entry) => (
              <Link
                key={entry.id}
                href={`/collections/${entry.id}`}
                className="group relative flex aspect-[4/3] flex-col justify-end bg-ivory p-5"
              >
                <Image
                  src={entry.image}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 90vw, 30vw"
                  className="object-cover opacity-90 transition-all duration-[1200ms] group-hover:scale-105 group-hover:opacity-100"
                  style={{ objectPosition: "52% 45%" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/15 to-transparent" />
                <div className="relative">
                  <p className="text-[8.5px] tracking-[0.22em] text-ivory/60 uppercase">
                    {entry.tagline}
                  </p>
                  <p className="mt-1.5 font-display text-[23px] leading-none text-ivory">
                    {entry.name}
                  </p>
                  <span className="mt-2 inline-flex items-center gap-1.5 text-[9px] tracking-[0.16em] text-gilt uppercase">
                    Enter <ArrowRight className="size-3" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
