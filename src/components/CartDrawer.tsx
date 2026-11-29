"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import { FREE_SHIPPING_THRESHOLD, formatPrice } from "@/lib/format";
import { products } from "@/data/products";
import { cn, stars } from "@/lib/utils";
import { Close, Lock, Minus, Plus, Shield, Sparkle, Truck } from "./Icons";

const CARE_KIT = {
  productId: "ay-care-kit",
  slug: "atelier-care-kit",
  name: "Atelier Care Kit",
  subtitle: "Chamois, goat-hair brush, gilding wax",
  price: 64,
  image: "",
};

export default function CartDrawer() {
  const {
    lines,
    isOpen,
    closeCart,
    count,
    subtotal,
    shipping,
    removeLine,
    setQuantity,
    addLine,
    giftNote,
    setGiftNote,
    lastAdded,
  } = useCart();
  const [noteOpen, setNoteOpen] = useState(false);

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const hasKit = lines.some((line) => line.productId === CARE_KIT.productId);
  const upsell = products.find((product) => product.slug === "mirage-plaster");
  const thresholdMet = subtotal >= FREE_SHIPPING_THRESHOLD && subtotal > 0;

  return (
    <div
      className={cn(
        "fixed inset-0 z-[90]",
        isOpen ? "pointer-events-auto" : "pointer-events-none",
      )}
      aria-hidden={!isOpen}
    >
      <button
        type="button"
        aria-label="Close cart"
        tabIndex={isOpen ? 0 : -1}
        onClick={closeCart}
        className={cn(
          "absolute inset-0 bg-ink/50 backdrop-blur-[2px] transition-opacity duration-700",
          isOpen ? "opacity-100" : "opacity-0",
        )}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Your selection"
        className={cn(
          "absolute inset-y-0 right-0 flex w-full max-w-[480px] flex-col bg-ivory shadow-[-30px_0_80px_-40px_rgba(20,18,15,0.5)] transition-transform duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
          isOpen ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex items-center justify-between border-b border-ink/10 px-6 py-5">
          <div>
            <p className="eyebrow text-gold">Your selection</p>
            <h2 className="mt-1.5 font-display text-2xl leading-none">
              {count === 0
                ? "The cart awaits"
                : `${count} ${count === 1 ? "piece" : "pieces"} reserved`}
            </h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="flex size-10 items-center justify-center rounded-full border border-ink/12 text-ink/60 transition-all duration-500 hover:rotate-90 hover:border-gold hover:text-gold"
            aria-label="Close cart"
          >
            <Close className="size-4" />
          </button>
        </div>

        {count > 0 && (
          <div className="border-b border-ink/8 bg-parchment/45 px-6 py-3.5">
            <div className="flex items-center justify-between text-[10px] tracking-[0.14em] uppercase">
              <span className="text-ink/55">
                {thresholdMet
                  ? "Complimentary white-glove delivery unlocked"
                  : `${formatPrice(remaining)} to complimentary delivery`}
              </span>
              <Truck className="size-4 text-ink/45" />
            </div>
            <div className="mt-2 h-px w-full bg-ink/12">
              <div
                className="h-px bg-gold transition-[width] duration-700 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {lines.length === 0 ? (
          <div className="flex-1 overflow-y-auto px-6 py-10">
            <div className="flex flex-col items-center text-center">
              <span className="grid size-16 place-items-center rounded-full border border-ink/10 text-gold">
                <Sparkle className="size-6" />
              </span>
              <p className="mt-5 font-display text-[26px] leading-tight">
                Nothing chosen yet.
              </p>
              <p className="mt-2 max-w-[280px] text-sm leading-6 text-ink/55">
                Twelve authenticated mirrors and open commissions are waiting in
                the vault.
              </p>
              <Link
                href="/shop"
                onClick={closeCart}
                className="btn mt-7 w-full"
              >
                Enter the collection
              </Link>
            </div>

            {upsell && (
              <div className="mt-10">
                <p className="eyebrow text-ink/35">Consider first</p>
                <Link
                  href={`/product/${upsell.slug}`}
                  onClick={closeCart}
                  className="group mt-3 flex items-center gap-4 border border-ink/8 p-3 transition-colors hover:border-gold/50"
                >
                  <div className="relative size-20 shrink-0 overflow-hidden bg-parchment">
                    <Image
                      src={upsell.images[0].src}
                      alt={upsell.images[0].alt}
                      fill
                      sizes="80px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      style={{ objectPosition: upsell.images[0].focus }}
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-lg leading-tight">{upsell.name}</p>
                    <p className="text-[10px] tracking-[0.1em] text-ink/45 uppercase">
                      {upsell.shape} · {upsell.materials[0]}
                    </p>
                    <p className="mt-1 text-xs">{formatPrice(upsell.price)}</p>
                  </div>
                </Link>
              </div>
            )}
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto px-6">
              {lines.map((line) => (
                <li
                  key={line.key}
                  className={cn(
                    "flex gap-4 border-b border-ink/8 py-5 transition-colors",
                    lastAdded === line.key && "bg-gold/5",
                  )}
                >
                  <Link
                    href={line.bespoke ? "/atelier" : `/product/${line.slug}`}
                    onClick={closeCart}
                    className="relative grid h-[108px] w-[86px] shrink-0 place-items-center overflow-hidden bg-parchment"
                  >
                    {line.image ? (
                      <Image
                        src={line.image}
                        alt={line.name}
                        fill
                        sizes="86px"
                        className="object-cover"
                      />
                    ) : (
                      <span className="font-brand text-[26px] text-ink/25">A</span>
                    )}
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-display text-[17px] leading-tight">
                          {line.name}
                        </p>
                        <p className="mt-1 text-[10px] leading-4 tracking-[0.1em] text-ink/45 uppercase">
                          {line.sizeLabel ?? line.subtitle}
                        </p>
                        {line.finishLabel && (
                          <p className="text-[10px] leading-4 tracking-[0.1em] text-ink/45 uppercase">
                            {line.finishLabel}
                          </p>
                        )}
                        {line.engraving && (
                          <p className="mt-1 text-[10px] text-gold italic">
                            Engraved “{line.engraving}”
                          </p>
                        )}
                        {line.bespoke && (
                          <p className="mt-1 inline-block rounded-full bg-ink px-2 py-0.5 text-[8px] tracking-[0.16em] text-ivory uppercase">
                            Bespoke commission
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => removeLine(line.key)}
                        className="text-[10px] tracking-[0.08em] text-ink/35 uppercase transition-colors hover:text-clay"
                        aria-label={`Remove ${line.name}`}
                      >
                        Remove
                      </button>
                    </div>

                    <div className="mt-auto flex items-end justify-between pt-3">
                      <div className="flex items-center border border-ink/12">
                        <button
                          type="button"
                          onClick={() => setQuantity(line.key, line.quantity - 1)}
                          className="grid size-8 place-items-center text-ink/60 transition-colors hover:bg-parchment hover:text-ink"
                          aria-label={`Decrease quantity of ${line.name}`}
                        >
                          <Minus className="size-3" />
                        </button>
                        <span className="w-7 text-center text-xs tabular-nums">
                          {line.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => setQuantity(line.key, line.quantity + 1)}
                          disabled={!line.bespoke && line.quantity >= 6}
                          className="grid size-8 place-items-center text-ink/60 transition-colors hover:bg-parchment hover:text-ink disabled:opacity-30"
                          aria-label={`Increase quantity of ${line.name}`}
                        >
                          <Plus className="size-3" />
                        </button>
                      </div>
                      <p className="text-sm tabular-nums">
                        {formatPrice(line.price * line.quantity)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-ink/8 px-6 pb-6 pt-4">
              {!hasKit && (
                <button
                  type="button"
                  onClick={() => addLine({ ...CARE_KIT, quantity: 1 }, { open: false })}
                  className="mb-4 flex w-full items-center gap-3 border border-dashed border-ink/15 px-3 py-2.5 text-left transition-colors hover:border-gold"
                >
                  <Plus className="size-4 shrink-0 text-gold" />
                  <span className="flex-1">
                    <span className="block text-[11px]">
                      Add the Atelier Care Kit — {formatPrice(CARE_KIT.price)}
                    </span>
                    <span className="block text-[9px] tracking-[0.08em] text-ink/40 uppercase">
                      Chamois, goat-hair brush, gilding wax
                    </span>
                  </span>
                </button>
              )}

              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setNoteOpen((open) => !open)}
                  className="link-u text-[10px] tracking-[0.16em] text-ink/60 uppercase"
                >
                  {giftNote ? "Edit gift note" : "Add a gift note"}
                </button>
                <span className="text-[10px] tracking-[0.12em] text-ink/40 uppercase">
                  {shipping === 0 ? "Delivery included" : "Delivery"}
                </span>
              </div>

              <div
                className={cn(
                  "grid overflow-hidden transition-[grid-template-rows,opacity] duration-500",
                  noteOpen ? "mt-3 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                )}
              >
                <div className="min-h-0">
                  <textarea
                    value={giftNote}
                    onChange={(event) => setGiftNote(event.target.value)}
                    rows={2}
                    maxLength={240}
                    placeholder="Hand-written on our letterpress card…"
                    className="field resize-none text-sm"
                    tabIndex={noteOpen ? 0 : -1}
                  />
                  <p className="mt-1 text-right text-[9px] text-ink/35">
                    {giftNote.length}/240
                  </p>
                </div>
              </div>

              <div className="mt-4 space-y-1.5 text-sm">
                <div className="flex justify-between text-ink/60">
                  <span>Subtotal</span>
                  <span className="tabular-nums">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-ink/60">
                  <span>White-glove delivery</span>
                  <span className="tabular-nums">
                    {shipping === 0 ? "Included" : formatPrice(shipping)}
                  </span>
                </div>
                <div className="flex items-baseline justify-between pt-2 text-base">
                  <span className="font-display text-xl">Total</span>
                  <span className="tabular-nums">{formatPrice(subtotal + shipping)}</span>
                </div>
              </div>

              <Link
                href="/checkout"
                onClick={closeCart}
                className="btn mt-4 w-full"
              >
                Proceed to checkout
                <Lock className="size-3.5" />
              </Link>

              <div className="mt-3 flex items-center justify-center gap-4 text-[9px] tracking-[0.12em] text-ink/40 uppercase">
                <span className="flex items-center gap-1.5">
                  <Shield className="size-3.5" /> Insured transit
                </span>
                <span className="h-3 w-px bg-ink/15" />
                <span>30-day returns</span>
              </div>

              <button
                type="button"
                onClick={closeCart}
                className="mt-3 w-full text-center text-[10px] tracking-[0.14em] text-ink/45 uppercase transition-colors hover:text-gold"
              >
                Continue browsing
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
