"use client";

import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/data/types";
import { useCart } from "@/lib/cart";
import { formatDimensions, formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import { ArrowRight, Check, Heart, Minus, Plus, Shield, Truck } from "../Icons";

const SIZE_VARIANTS = [
  { id: "as-shown", label: "As shown", note: "exact period dimensions", delta: 0 },
  { id: "grand", label: "Grand scale", note: "+18% dimensions", delta: 0.22 },
  { id: "petite", label: "Petite", note: "−15% dimensions", delta: -0.15 },
];

export default function ProductPurchase({ product }: { product: Product }) {
  const { addLine, openCart } = useCart();
  const [size, setSize] = useState(product.madeToOrder ? SIZE_VARIANTS[1].id : SIZE_VARIANTS[0].id);
  const [quantity, setQuantity] = useState(1);
  const [engraving, setEngraving] = useState("");
  const [engravingOn, setEngravingOn] = useState(false);
  const [saved, setSaved] = useState(false);
  const [added, setAdded] = useState(false);

  const variant = SIZE_VARIANTS.find((entry) => entry.id === size) ?? SIZE_VARIANTS[0];
  const engravingPrice = engravingOn && engraving.trim() ? 69000 : 0;
  const unit = Math.round(product.price * (1 + variant.delta)) + engravingPrice;
  const total = unit * quantity;
  const maxQty = product.inStock ? Math.max(1, Math.min(6, product.stock || 6)) : 6;

  const addToCart = () => {
    addLine(
      {
        productId: product.id,
        slug: product.slug,
        name: product.name,
        subtitle: product.subtitle,
        price: unit,
        image: product.images[0].src,
        quantity,
        sizeLabel:
          variant.id === "as-shown"
            ? formatDimensions(product.dimensions.h, product.dimensions.w)
            : `${variant.label} · ${formatDimensions(
                Math.round(product.dimensions.h * (1 + variant.delta)),
                Math.round(product.dimensions.w * (1 + variant.delta)),
              )}`,
        finishLabel: product.materials.join(" · "),
        engraving: engravingOn ? engraving.trim() : undefined,
      },
      { qty: quantity },
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[9px] tracking-[0.22em] text-ink/40 uppercase">
            {product.category} · {product.era}
          </p>
          <h1 className="mt-2 font-display text-[clamp(2.1rem,4vw,3rem)] leading-[0.98] tracking-[-0.02em]">
            {product.name}
          </h1>
          <p className="mt-2 text-[12.5px] text-ink/55">{product.subtitle}</p>
        </div>
        <div className="text-right">
          <div className="flex items-baseline justify-end gap-2">
            {product.compareAt && (
              <span className="text-[12px] text-ink/35 line-through tabular-nums">
                {formatPrice(product.compareAt)}
              </span>
            )}
            <span className="font-display text-[27px] leading-none tabular-nums">
              {formatPrice(total)}
            </span>
          </div>
          <p className="mt-1.5 text-[9px] tracking-[0.12em] text-ink/40 uppercase">
            {total >= 250000 ? "Delivery included" : "+ ₹9,500 white-glove"} · Duties paid
          </p>
        </div>
      </div>

      <p className="mt-6 max-w-[520px] text-[13px] leading-[1.9] text-ink/65">
        {product.intro}
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[10px] tracking-[0.12em] uppercase">
        <span
          className={cn(
            "flex items-center gap-1.5",
            product.inStock ? "text-sage" : "text-clay",
          )}
        >
          <span className="size-1.5 rounded-full bg-current" />
          {product.inStock
            ? product.stock <= 2
              ? `Only ${product.stock} in the vault`
              : "In the vault, ready to hang"
            : "Awaiting the next authenticated piece"}
        </span>
        <span className="text-ink/20">|</span>
        <span className="text-ink/45">{product.leadTime}</span>
      </div>

      <div className="mt-7 border-t border-ink/10 pt-6">
        <div className="flex items-center justify-between">
          <p className="eyebrow text-ink/45">Size</p>
          <span className="text-[9px] tracking-[0.1em] text-ink/35 uppercase">
            {product.madeToOrder ? "Made to order" : "Period dimensions fixed"}
          </span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {SIZE_VARIANTS.map((entry) => {
            const disabled = !product.madeToOrder && entry.id !== "as-shown";
            return (
              <button
                key={entry.id}
                type="button"
                disabled={disabled}
                onClick={() => setSize(entry.id)}
                className={cn(
                  "border px-3 py-3 text-left transition-all duration-400",
                  size === entry.id
                    ? "border-ink bg-ink text-ivory"
                    : "border-ink/15 hover:border-ink/40",
                  disabled && "cursor-not-allowed opacity-35 hover:border-ink/15",
                )}
                aria-pressed={size === entry.id}
              >
                <span className="block text-[10.5px] tracking-[0.06em]">{entry.label}</span>
                <span
                  className={cn(
                    "mt-0.5 block text-[8.5px] tracking-[0.1em] uppercase",
                    size === entry.id ? "text-ivory/55" : "text-ink/40",
                  )}
                >
                  {entry.note}
                </span>
              </button>
            );
          })}
        </div>
        <p className="mt-2.5 text-[10px] tracking-[0.08em] text-ink/40">
          {variant.id === "as-shown"
            ? formatDimensions(product.dimensions.h, product.dimensions.w, product.dimensions.d)
            : `${variant.label} · ${formatDimensions(
                Math.round(product.dimensions.h * (1 + variant.delta)),
                Math.round(product.dimensions.w * (1 + variant.delta)),
                product.dimensions.d,
              )}`}{" "}
          · {product.weightKg} kg
        </p>
      </div>

      <div className="mt-6 border-t border-ink/10 pt-6">
        <button
          type="button"
          onClick={() => setEngravingOn((value) => !value)}
          className="flex w-full items-center justify-between"
          aria-expanded={engravingOn}
        >
          <span className="flex items-center gap-3">
            <span
              className={cn(
                "grid size-4 place-items-center border transition-colors",
                engravingOn ? "border-gold bg-gold text-ivory" : "border-ink/25",
              )}
            >
              {engravingOn && <Check className="size-2.5" />}
            </span>
            <span className="text-[11.5px]">
              Add a hand-engraved inscription
              <span className="ml-1.5 text-ink/65">— {formatPrice(69000)}</span>
            </span>
          </span>
          <span className="text-[9px] tracking-[0.1em] text-ink/35 uppercase">Plinth plate</span>
        </button>
        <div
          className={cn(
            "grid overflow-hidden transition-[grid-template-rows,opacity] duration-500",
            engravingOn ? "mt-3 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
          )}
        >
          <div className="min-h-0">
            <input
              value={engraving}
              onChange={(event) => setEngraving(event.target.value.slice(0, 32))}
              placeholder="e.g. Pour Marguerite, 1978"
              className="field"
              tabIndex={engravingOn ? 0 : -1}
              aria-label="Engraving text"
            />
            <p className="mt-1 flex justify-between text-[9px] text-ink/35">
              <span>Engraved by hand on a brass plinth plate</span>
              <span>{engraving.length}/32</span>
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-stretch gap-2.5">
        <div className="flex items-center border border-ink/20">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="grid size-12 place-items-center text-ink/60 transition-colors hover:bg-parchment"
            aria-label="Decrease quantity"
          >
            <Minus className="size-3.5" />
          </button>
          <span className="w-9 text-center text-sm tabular-nums">{quantity}</span>
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.min(maxQty, q + 1))}
            disabled={quantity >= maxQty}
            className="grid size-12 place-items-center text-ink/60 transition-colors hover:bg-parchment disabled:opacity-30"
            aria-label="Increase quantity"
          >
            <Plus className="size-3.5" />
          </button>
        </div>

        <button type="button" onClick={addToCart} className="btn min-w-[210px] flex-1">
          {added ? (
            <>
              <Check className="size-3.5" /> Added to selection
            </>
          ) : (
            <>
              {product.inStock ? "Add to selection" : "Join the waitlist"} — {formatPrice(total)}
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => setSaved((value) => !value)}
          aria-pressed={saved}
          aria-label={saved ? "Remove from saved" : "Save for later"}
          className={cn(
            "grid size-12 place-items-center border transition-colors",
            saved ? "border-clay text-clay" : "border-ink/20 text-ink/50 hover:border-ink/50",
          )}
        >
          <Heart className={cn("size-4", saved && "fill-current")} />
        </button>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[9px] tracking-[0.1em] text-ink/40 uppercase">
        <span className="flex items-center gap-1.5">
          <Truck className="size-3.5" /> Two-person install
        </span>
        <span className="flex items-center gap-1.5">
          <Shield className="size-3.5" /> Insured transit
        </span>
        <span>30-day returns</span>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-ink/10 pt-5">
        <button
          type="button"
          onClick={openCart}
          className="link-u text-[10px] tracking-[0.16em] uppercase"
        >
          View selection
        </button>
        <Link
          href="/atelier"
          className="link-u inline-flex items-center gap-1.5 text-[10px] tracking-[0.16em] uppercase"
        >
          Commission a variation
          <ArrowRight className="size-3" />
        </Link>
        {!product.inStock && (
          <Link href="/contact" className="text-[10px] tracking-[0.16em] text-gold uppercase underline underline-offset-4">
            Ask the concierge
          </Link>
        )}
      </div>
    </div>
  );
}
