"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import type { Product } from "@/data/types";
import { averageRating } from "@/data/products";
import { formatPrice, formatDimensions } from "@/lib/format";
import { useCart } from "@/lib/cart";
import { cn } from "@/lib/utils";
import { ArrowRight, Bag, Check, Heart, Star } from "./Icons";

export default function ProductCard({
  product,
  priority = false,
  className,
}: {
  product: Product;
  priority?: boolean;
  className?: string;
  index?: number;
}) {
  const { addLine } = useCart();
  const [hover, setHover] = useState(false);
  const [added, setAdded] = useState(false);
  const [saved, setSaved] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLElement>(null);
  const rating = averageRating(product);
  const primary = product.images[0];
  const secondary = product.images[1] ?? product.images[0];

  const onMove = (event: React.PointerEvent) => {
    const node = cardRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: x * 5, y: y * -5 });
    node.style.setProperty("--mx", `${(x + 0.5) * 100}%`);
    node.style.setProperty("--my", `${(y + 0.5) * 100}%`);
  };

  const add = () => {
    addLine({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      subtitle: product.subtitle,
      price: product.price,
      image: primary.src,
      quantity: 1,
      sizeLabel: formatDimensions(product.dimensions.h, product.dimensions.w),
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <article
      ref={cardRef}
      className={cn("group flex flex-col", className)}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => {
        setHover(false);
        setTilt({ x: 0, y: 0 });
      }}
      onPointerMove={onMove}
      style={{
        transform: hover
          ? `perspective(1200px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg) translateY(-4px)`
          : undefined,
        transition: "transform 0.6s cubic-bezier(0.22,1,0.36,1)",
      }}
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
              "object-cover transition-all duration-[900ms]",
              hover ? "scale-105 opacity-100" : "opacity-0",
            )}
            style={{ objectPosition: secondary.focus }}
          />

          {/* cursor-tracked sheen */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{
              background:
                "radial-gradient(240px circle at var(--mx,50%) var(--my,50%), rgba(255,255,255,0.28), transparent 65%)",
            }}
          />
          <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />

          <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3">
            {product.badge ? (
              <span className="bg-ivory/95 px-2.5 py-1 text-[10.5px] font-medium tracking-[0.14em] text-ink uppercase shadow-sm backdrop-blur">
                {product.badge}
              </span>
            ) : (
              <span />
            )}
            <div className="flex items-center gap-1.5">
              {!product.inStock && (
                <span className="bg-ink/90 px-2.5 py-1 text-[10.5px] font-medium tracking-[0.14em] text-ivory uppercase backdrop-blur">
                  Waitlist
                </span>
              )}
              {product.compareAt && (
                <span className="bg-clay px-2.5 py-1 text-[10.5px] font-medium tracking-[0.14em] text-ivory uppercase">
                  −{Math.round((1 - product.price / product.compareAt) * 100)}%
                </span>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={(event) => {
              event.preventDefault();
              setSaved((value) => !value);
            }}
            aria-label={saved ? "Remove from saved" : "Save for later"}
            aria-pressed={saved}
            className={cn(
              "absolute right-3 top-12 grid size-9 place-items-center rounded-full border backdrop-blur transition-all duration-400",
              saved
                ? "border-clay bg-clay text-ivory"
                : "border-ink/15 bg-ivory/90 text-ink/70 hover:border-clay hover:text-clay",
            )}
          >
            <Heart className={cn("size-4", saved && "fill-current")} />
          </button>
        </Link>

        <div className="absolute inset-x-2 bottom-2 flex items-center gap-1.5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:inset-x-3 sm:bottom-3 lg:pointer-events-none lg:translate-y-2 lg:opacity-0 lg:group-hover:pointer-events-auto lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
          <button
            type="button"
            onClick={add}
            className={cn(
              "flex flex-1 items-center justify-center gap-2 py-3 text-[11px] font-medium tracking-[0.16em] uppercase shadow-lg backdrop-blur transition-colors duration-300",
              added ? "bg-sage text-ivory" : "bg-ivory/96 text-ink hover:bg-ink hover:text-ivory",
            )}
          >
            {added ? <Check className="size-3.5" /> : <Bag className="size-3.5" />}
            {added ? "Added" : product.inStock ? "Add to selection" : "Waitlist"}
          </button>
          <Link
            href={`/product/${product.slug}`}
            aria-label={`View ${product.name}`}
            className="grid size-10 shrink-0 place-items-center bg-ivory/96 text-ink shadow-lg backdrop-blur transition-colors hover:bg-ink hover:text-ivory"
          >
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>

      <div className="flex flex-1 flex-col pt-4">
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-[11px] font-medium tracking-[0.16em] text-ink/70 uppercase">
            {product.category}
            {product.era.includes("c.") ? " · Antique" : " · Atelier"}
          </p>
          <span className="flex items-center gap-1 text-[11px] font-medium text-ink/70">
            <Star className="size-3 text-gold" />
            {rating.toFixed(1)}
          </span>
        </div>

        <h3 className="mt-1.5 font-display text-[23px] leading-tight">
          <Link href={`/product/${product.slug}`} className="transition-colors hover:text-gold">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1 text-[12.5px] leading-5 text-ink/70">{product.subtitle}</p>

        <div className="mt-2.5 flex flex-wrap items-baseline gap-2">
          <span className="text-[15px] font-medium tabular-nums">{formatPrice(product.price)}</span>
          {product.compareAt && (
            <span className="text-[12px] text-ink/55 line-through tabular-nums">
              {formatPrice(product.compareAt)}
            </span>
          )}
          <span
            className={cn(
              "ml-auto flex items-center gap-1 text-[10.5px] font-medium tracking-[0.1em] uppercase",
              product.inStock ? "text-sage" : "text-clay",
            )}
          >
            <span className="size-1.5 rounded-full bg-current" />
            {product.inStock ? "In vault" : "Waitlist"}
          </span>
        </div>
      </div>
    </article>
  );
}
