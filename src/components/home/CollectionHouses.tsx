import Image from "next/image";
import Link from "next/link";
import Reveal from "../Reveal";
import { ArrowRight } from "../Icons";
import { collections } from "@/data/collections";
import { products } from "@/data/products";
import { formatPrice } from "@/lib/format";

export default function CollectionHouses() {
  return (
    <section id="collections" className="bg-ivory pb-20 pt-4 md:pb-28">
      <div className="shell">
        <Reveal className="flex flex-col gap-6 border-b border-ink/10 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-gold">Four houses, one atelier</p>
            <h2 className="mt-4 max-w-[620px] font-display text-[clamp(2rem,4.2vw,3.2rem)] leading-[1.05] text-balance">
              Begin with a mood — a period, a silhouette, a way of living.
            </h2>
          </div>
          <Link
            href="/shop"
            className="link-u inline-flex shrink-0 items-center gap-2 self-start text-[10px] tracking-[0.2em] uppercase md:self-end"
          >
            All twelve pieces
            <ArrowRight className="size-3.5" />
          </Link>
        </Reveal>

        <div className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-2">
          {collections.map((collection, index) => {
            const inHouse = products.filter(
              (product) => product.collectionId === collection.id,
            );
            const minimum = inHouse.reduce(
              (min, product) => Math.min(min, product.price),
              Infinity,
            );
            const count = inHouse.length;
            return (
              <Reveal key={collection.id} delay={index * 90} variant="image">
                <Link
                  href={`/collections/${collection.id}`}
                  className="group block"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-parchment">
                    <Image
                      src={collection.image}
                      alt={`${collection.name} collection`}
                      fill
                      sizes="(max-width: 768px) 90vw, 45vw"
                      className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                      style={{ objectPosition: "52% 45%" }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/5 to-transparent opacity-70 transition-opacity duration-700 group-hover:opacity-95" />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 md:p-7">
                      <div>
                        <p className="text-[9px] tracking-[0.26em] text-ivory/60 uppercase">
                          {String(index + 1).padStart(2, "0")} — {count}{" "}
                          {count === 1 ? "piece" : "pieces"}
                        </p>
                        <h3 className="mt-2 font-display text-[clamp(1.5rem,2.6vw,2.1rem)] leading-none text-ivory">
                          {collection.name}
                        </h3>
                        <p className="mt-1.5 max-w-[340px] text-[11px] leading-5 text-ivory/65">
                          {collection.description}
                        </p>
                      </div>
                      <span className="hidden size-11 shrink-0 place-items-center rounded-full border border-ivory/35 text-ivory transition-all duration-500 group-hover:border-gilt group-hover:bg-gilt group-hover:text-ink sm:grid">
                        <ArrowRight className="size-4" />
                      </span>
                    </div>
                    {minimum !== Infinity && (
                      <div className="absolute right-4 top-4 hidden max-w-[190px] bg-ivory/92 p-3 backdrop-blur md:block">
                        <p className="text-[8px] tracking-[0.2em] text-ink/40 uppercase">
                          From
                        </p>
                        <p className="mt-1 font-display text-lg leading-none">
                          {formatPrice(minimum)}
                        </p>
                      </div>
                    )}
                  </div>
                  <div className="mt-3.5 flex items-center justify-between">
                    <p className="text-[11px] font-medium tracking-[0.16em] text-ink/70 uppercase">
                      {collection.tagline}
                    </p>
                    <span className="text-[10px] tracking-[0.16em] text-gold uppercase opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                      Enter
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
