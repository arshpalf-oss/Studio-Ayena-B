"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/data/types";
import { averageRating } from "@/data/products";
import { formatPrice, formatDimensions } from "@/lib/format";
import { useCart } from "@/lib/cart";
import { cn } from "@/lib/utils";
import { Bag, Star } from "./Icons";

export default function ProductCard({
  product,
  priority = false,
  className,
  index = 0,
}: {
  product: Product;
  priority?: boolean;
  className?: string;
  index?: number;
}) {
  const { addLine } = useCart();
  const [hover, setHover] = useState(false);
  const rating = averageRating(product);
  const primary = product.images[0];
  const secondary = product.images[1] ?? product.images[0];

  return (
    <article
      className={cn("group flex flex-col", className)}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div className="relative">
        <Link
          href={`/product/${product.slug}`}
          className="product-media relative block aspect-[4/5] w-full"
          aria-label={`View ${product.name}`}
        >
          <Image
            src={primary.src}
            alt={primary.alt}
            fill
            priority={priority}
            sizes="(max-width: 640px) 88vw, (max-width: 1024px) 45vw, 30vw"
            className="primary object-cover"
            style={{
              objectPosition: primary.focus,
              transform: primary.zoom ? `scale(${primary.zoom})` : undefined,
            }}
          />
          <Image
            src={secondary.src}
            alt=""
            aria-hidden
            fill
            sizes="(max-width: 640px) 88vw, (max-width: 1024px) 45vw, 30vw"
            className={cn(
              "object-cover transition-opacity duration-[900ms]",
              hover ? "opacity-100" : "opacity-0",
            )}
            style={{ objectPosition: secondary.focus }}
          />

          <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />

          <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3">
            {product.badge ? (
              <span className="bg-ivory/92 px-2.5 py-1 text-[8.5px] tracking-[0.18em] text-ink uppercase backdrop-blur">
                {product.badge}
              </span>
            ) : (
              <span />
            )}
            {!product.inStock && (
              <span className="bg-ink/85 px-2.5 py-1 text-[8.5px] tracking-[0.18em] text-ivory uppercase backdrop-blur">
                Waitlist
              </span>
            )}
            {product.compareAt && (
              <span className="ml-auto bg-clay px-2.5 py-1 text-[8.5px] tracking-[0.18em] text-ivory uppercase">
                −{Math.round((1 - product.price / product.compareAt) * 100)}%
              </span>
            )}
          </div>
        </Link>

        <div className="absolute inset-x-2 bottom-2 flex items-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:inset-x-3 sm:bottom-3 lg:pointer-events-none lg:translate-y-2 lg:opacity-0 lg:group-hover:pointer-events-auto lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
          <button
            type="button"
            onClick={() =>
              addLine({
                productId: product.id,
                slug: product.slug,
                name: product.name,
                subtitle: product.subtitle,
                price: product.price,
                image: primary.src,
                quantity: 1,
                sizeLabel: formatDimensions(
                  product.dimensions.h,
                  product.dimensions.w,
                ),
              })
            }
            className="flex flex-1 items-center justify-center gap-2 bg-ivory/95 py-2.5 text-[9px] tracking-[0.18em] text-ink uppercase backdrop-blur transition-colors duration-300 hover:bg-ink hover:text-ivory sm:py-3 sm:text-[9.5px] sm:tracking-[0.2em]"
          >
            <Bag className="size-3.5" />
            {product.inStock ? "Add to selection" : "Join the waitlist"}
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col pt-4">
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-[9px] tracking-[0.2em] text-ink/40 uppercase">
            {product.category}
            {product.era.includes("c.") ? " · Antique" : " · Atelier"}
          </p>
          <span className="flex items-center gap-1 text-[9px] text-ink/40">
            <Star className="size-2.5 text-gold" />
            {rating.toFixed(1)}
          </span>
        </div>

        <h3 className="mt-1.5 font-display text-[21px] leading-tight">
          <Link
            href={`/product/${product.slug}`}
            className="transition-colors hover:text-gold"
          >
            {product.name}
          </Link>
        </h3>
        <p className="mt-0.5 text-[11px] leading-5 text-ink/50">{product.subtitle}</p>

        <div className="mt-2.5 flex items-baseline gap-2">
          <span className="text-[13px] tabular-nums">{formatPrice(product.price)}</span>
          {product.compareAt && (
            <span className="text-[11px] text-ink/35 line-through tabular-nums">
              {formatPrice(product.compareAt)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
