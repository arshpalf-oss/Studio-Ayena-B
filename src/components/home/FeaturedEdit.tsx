"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import ProductCard from "../ProductCard";
import Reveal from "../Reveal";
import { ArrowRight } from "../Icons";
import { products } from "@/data/products";
import { cn } from "@/lib/utils";

const filters = ["All", "Antique", "Modern", "Decorative", "Grand"] as const;

export default function FeaturedEdit() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");

  const list = useMemo(() => {
    const base = products.filter((product) => product.featured);
    const filtered =
      active === "All" ? base : base.filter((product) => product.category === active);
    return filtered.slice(0, 4);
  }, [active]);

  return (
    <section id="featured" className="bg-ivory pb-20 md:pb-28">
      <div className="shell">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-gold">The autumn edit · six pieces</p>
            <h2 className="mt-4 font-display text-[clamp(2rem,4.2vw,3.2rem)] leading-[1.05]">
              The pieces we would keep
              <span className="italic"> for ourselves.</span>
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActive(filter)}
                className={cn(
                  "border px-3.5 py-2 text-[9px] tracking-[0.18em] uppercase transition-all duration-500",
                  active === filter
                    ? "border-ink bg-ink text-ivory"
                    : "border-ink/15 text-ink/55 hover:border-ink/40 hover:text-ink",
                )}
                aria-pressed={active === filter}
              >
                {filter}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 md:gap-x-6 lg:grid-cols-4">
          {list.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              index={index}
              className="animate-[fadeIn_0.7s_cubic-bezier(0.22,1,0.36,1)_both]"
            />
          ))}
        </div>

        {list.length === 0 && (
          <p className="mt-12 text-center font-display text-xl text-ink/45">
            Nothing featured in this house this month —{" "}
            <Link href="/shop" className="text-gold underline">
              browse everything
            </Link>
            .
          </p>
        )}

        <Reveal className="mt-12 flex items-center justify-center">
          <Link href="/shop" className="btn btn-outline group">
            View the full collection
            <ArrowRight className="size-3.5 transition-transform duration-500 group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translate3d(0, 14px, 0); }
          to { opacity: 1; transform: none; }
        }
      `}</style>
    </section>
  );
}
