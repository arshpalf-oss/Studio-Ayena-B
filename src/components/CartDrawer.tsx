"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useCart } from "@/lib/cart";
import { FREE_SHIPPING_THRESHOLD, formatPrice } from "@/lib/format";
import { products } from "@/data/products";
import { cn } from "@/lib/utils";
import {
  ArrowRight,
  Bag,
  Check,
  Close,
  Lock,
  Minus,
  Plus,
  Shield,
  Sparkle,
  Truck,
} from "./Icons";

const CARE_KIT = {
  productId: "ay-care-kit",
  slug: "atelier-care-kit",
  name: "Atelier Care Kit",
  subtitle: "Chamois, goat-hair brush, gilding wax",
  price: 6400,
  image: "",
};

const STEPS = ["Your pieces", "Delivery", "Confirmed"];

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
    toasts,
    dismissToast,
    undo,
    recentlyRemoved,
  } = useCart();

  const [noteOpen, setNoteOpen] = useState(false);
  const [deliveryStage, setDeliveryStage] = useState<0 | 1>(0);
  const panelRef = useRef<HTMLDivElement>(null);

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const thresholdMet = subtotal >= FREE_SHIPPING_THRESHOLD && subtotal > 0;
  const hasKit = lines.some((line) => line.productId === CARE_KIT.productId);
  const suggested = products
    .filter((product) => !lines.some((line) => line.productId === product.id))
    .slice(0, 3);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, closeCart]);

  return (
    <>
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
            "absolute inset-0 bg-ink/60 backdrop-blur-[3px] transition-opacity duration-700",
            isOpen ? "opacity-100" : "opacity-0",
          )}
        />

        <aside
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Your selection"
          aria-live="polite"
          className={cn(
            "absolute inset-y-0 right-0 flex w-full max-w-[520px] flex-col bg-linen shadow-[-40px_0_100px_-40px_rgba(15,13,10,0.7)] transition-transform duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
            isOpen ? "translate-x-0" : "translate-x-full",
          )}
        >
          {/* Header */}
          <div className="relative border-b border-ink/15 px-6 pb-4 pt-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow text-gold">Your selection</p>
                <h2 className="mt-2 font-display text-[30px] leading-none">
                  {count === 0
                    ? "The cart awaits"
                    : `${count} ${count === 1 ? "piece" : "pieces"} reserved`}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeCart}
                className="flex size-11 items-center justify-center rounded-full border border-ink/20 text-ink transition-all duration-500 hover:rotate-90 hover:border-ink hover:bg-ink hover:text-ivory"
                aria-label="Close cart"
              >
                <Close className="size-5" />
              </button>
            </div>

            {/* Stepper preview */}
            <div className="mt-4 flex items-center gap-2">
              {STEPS.map((label, index) => (
                <div key={label} className="flex flex-1 items-center gap-2">
                  <span
                    className={cn(
                      "flex items-center gap-1.5 text-[11px] font-medium tracking-[0.12em] uppercase",
                      index === deliveryStage ? "text-ink" : "text-ink/55",
                    )}
                  >
                    <span
                      className={cn(
                        "grid size-5 place-items-center rounded-full border text-[10px]",
                        index < deliveryStage
                          ? "border-sage bg-sage text-ivory"
                          : index === deliveryStage
                            ? "border-ink bg-ink text-ivory"
                            : "border-ink/25",
                      )}
                    >
                      {index < deliveryStage ? <Check className="size-3" /> : index + 1}
                    </span>
                    {label}
                  </span>
                  {index < STEPS.length - 1 && (
                    <span
                      className={cn(
                        "h-px flex-1 transition-colors duration-500",
                        index < deliveryStage ? "bg-sage" : "bg-ink/15",
                      )}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Delivery threshold meter */}
          {count > 0 && (
            <div className="border-b border-ink/10 bg-parchment px-6 py-3.5">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[12px] font-medium tracking-[0.04em] text-ink">
                  {thresholdMet ? (
                    <span className="flex items-center gap-1.5 text-sage">
                      <Check className="size-3.5" /> Complimentary white-glove
                      delivery unlocked
                    </span>
                  ) : (
                    <>
                      <span className="tabular-nums">{formatPrice(remaining)}</span>{" "}
                      more for free white-glove delivery
                    </>
                  )}
                </p>
                <Truck className="size-4 shrink-0 text-ink/60" />
              </div>
              <div className="relative mt-2 h-1.5 w-full overflow-hidden rounded-full bg-ink/15">
                <div
                  className={cn(
                    "h-full rounded-full transition-[width] duration-[900ms] ease-out",
                    thresholdMet
                      ? "bg-gradient-to-r from-sage to-[#a9c19f]"
                      : "bg-gradient-to-r from-gold to-gilt",
                  )}
                  style={{ width: `${progress}%` }}
                >
                  <span className="block h-full w-full animate-[shimmer_2.4s_linear_infinite] bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.55),transparent)] bg-[length:200%_100%]" />
                </div>
              </div>
            </div>
          )}

          {lines.length === 0 ? (
            <div className="flex-1 overflow-y-auto px-6 py-8">
              <div className="flex flex-col items-center text-center">
                <span className="relative grid size-20 place-items-center rounded-full border border-ink/15 text-gold">
                  <span className="absolute inset-0 animate-pulse-ring rounded-full" />
                  <Bag className="size-7" />
                </span>
                <p className="mt-6 font-display text-[28px] leading-tight">
                  Nothing chosen yet.
                </p>
                <p className="mt-2 max-w-[300px] text-[14px] leading-7 text-ink/75">
                  Ten authenticated mirrors and open commissions are waiting in
                  the vault.
                </p>
                <Link href="/shop" onClick={closeCart} className="btn mt-6 w-full">
                  Enter the collection
                  <ArrowRight className="size-4" />
                </Link>
              </div>

              <div className="mt-9">
                <p className="eyebrow text-ink/65">Recently added to the vault</p>
                <ul className="mt-3 divide-y divide-ink/10">
                  {products.slice(0, 3).map((product) => (
                    <li key={product.id}>
                      <Link
                        href={`/product/${product.slug}`}
                        onClick={closeCart}
                        className="group flex items-center gap-3.5 py-3"
                      >
                        <div className="relative size-16 shrink-0 overflow-hidden bg-parchment">
                          <Image
                            src={product.images[0].src}
                            alt=""
                            fill
                            sizes="64px"
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                            style={{ objectPosition: product.images[0].focus }}
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-display text-[18px] leading-tight">
                            {product.name}
                          </p>
                          <p className="text-[11.5px] tracking-[0.08em] text-ink/65 uppercase">
                            {product.shape} · {product.category}
                          </p>
                        </div>
                        <span className="text-[12.5px] tabular-nums">
                          {formatPrice(product.price)}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <>
              <ul className="flex-1 overflow-y-auto px-6">
                {lines.map((line) => (
                  <li
                    key={line.key}
                    className={cn(
                      "group relative flex gap-4 border-b border-ink/10 py-5 transition-all duration-700",
                      lastAdded === line.key &&
                        "bg-gradient-to-r from-gold/15 via-gold/5 to-transparent",
                    )}
                  >
                    {lastAdded === line.key && (
                      <span className="absolute inset-y-0 left-0 w-[3px] animate-[fadeIn_0.4s_ease-out] bg-gold" />
                    )}
                    <Link
                      href={line.bespoke ? "/atelier" : `/product/${line.slug}`}
                      onClick={closeCart}
                      className="relative grid h-[112px] w-[92px] shrink-0 place-items-center overflow-hidden bg-parchment"
                    >
                      {line.image ? (
                        <Image
                          src={line.image}
                          alt={line.name}
                          fill
                          sizes="92px"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      ) : (
                        <span className="font-brand text-[28px] text-ink/30">A</span>
                      )}
                    </Link>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="font-display text-[19px] leading-tight">
                            {line.name}
                          </p>
                          <p className="mt-1 text-[11.5px] leading-[1.5] tracking-[0.08em] text-ink/70 uppercase">
                            {line.sizeLabel ?? line.subtitle}
                          </p>
                          {line.finishLabel && (
                            <p className="text-[11.5px] leading-[1.5] tracking-[0.08em] text-ink/70 uppercase">
                              {line.finishLabel}
                            </p>
                          )}
                          {line.engraving && (
                            <p className="mt-1 text-[12px] text-clay italic">
                              Engraved “{line.engraving}”
                            </p>
                          )}
                          {line.bespoke && (
                            <p className="mt-1.5 inline-block rounded-full bg-ink px-2.5 py-0.5 text-[10px] tracking-[0.14em] text-ivory uppercase">
                              Bespoke commission
                            </p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => removeLine(line.key)}
                          className="rounded-full border border-transparent p-1.5 text-ink/55 transition-colors hover:border-clay/40 hover:text-clay"
                          aria-label={`Remove ${line.name}`}
                        >
                          <Close className="size-3.5" />
                        </button>
                      </div>

                      <div className="mt-auto flex items-end justify-between gap-3 pt-3">
                        <div className="flex items-center rounded-full border border-ink/20">
                          <button
                            type="button"
                            onClick={() => setQuantity(line.key, line.quantity - 1)}
                            className="grid size-9 place-items-center rounded-l-full text-ink/70 transition-colors hover:bg-parchment hover:text-ink"
                            aria-label={`Decrease quantity of ${line.name}`}
                          >
                            <Minus className="size-3.5" />
                          </button>
                          <span
                            key={line.quantity}
                            className="w-8 animate-[fadeIn_0.25s_ease-out] text-center text-[13px] font-medium tabular-nums"
                          >
                            {line.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => setQuantity(line.key, line.quantity + 1)}
                            disabled={!line.bespoke && line.quantity >= 6}
                            className="grid size-9 place-items-center rounded-r-full text-ink/70 transition-colors hover:bg-parchment hover:text-ink disabled:opacity-30"
                            aria-label={`Increase quantity of ${line.name}`}
                          >
                            <Plus className="size-3.5" />
                          </button>
                        </div>
                        <div className="text-right">
                          <p className="text-[15px] font-medium tabular-nums">
                            {formatPrice(line.price * line.quantity)}
                          </p>
                          {line.quantity > 1 && (
                            <p className="text-[11px] text-ink/60 tabular-nums">
                              {formatPrice(line.price)} each
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </li>
                ))}

                {/* Upsell rail */}
                <li className="py-5">
                  <p className="eyebrow text-ink/65">Complete the room</p>
                  <div className="no-scrollbar -mx-1 mt-3 flex gap-3 overflow-x-auto px-1 pb-1">
                    {!hasKit && (
                      <button
                        type="button"
                        onClick={() => addLine({ ...CARE_KIT, quantity: 1 }, { open: false })}
                        className="lift flex w-[200px] shrink-0 flex-col justify-between border border-dashed border-ink/25 bg-parchment/50 p-3 text-left"
                      >
                        <span className="flex size-9 items-center justify-center rounded-full bg-ink text-ivory">
                          <Sparkle className="size-4" />
                        </span>
                        <span className="mt-3 block text-[13px] leading-snug font-medium">
                          Atelier Care Kit
                        </span>
                        <span className="block text-[11px] leading-snug text-ink/65">
                          Chamois · brush · wax
                        </span>
                        <span className="mt-2 flex items-center justify-between text-[12px]">
                          {formatPrice(CARE_KIT.price)}
                          <Plus className="size-3.5 text-gold" />
                        </span>
                      </button>
                    )}
                    {suggested.slice(0, 2).map((product) => (
                      <div
                        key={product.id}
                        className="lift flex w-[200px] shrink-0 flex-col border border-ink/12 bg-ivory"
                      >
                        <Link
                          href={`/product/${product.slug}`}
                          onClick={closeCart}
                          className="relative block aspect-[4/3] overflow-hidden bg-parchment"
                        >
                          <Image
                            src={product.images[0].src}
                            alt=""
                            fill
                            sizes="200px"
                            className="object-cover transition-transform duration-700 hover:scale-105"
                            style={{ objectPosition: product.images[0].focus }}
                          />
                        </Link>
                        <div className="flex flex-1 flex-col p-3">
                          <span className="block font-display text-[16px] leading-tight">
                            {product.name}
                          </span>
                          <span className="mt-0.5 text-[11.5px] text-ink/65 tabular-nums">
                            {formatPrice(product.price)}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              addLine(
                                {
                                  productId: product.id,
                                  slug: product.slug,
                                  name: product.name,
                                  subtitle: product.subtitle,
                                  price: product.price,
                                  image: product.images[0].src,
                                  quantity: 1,
                                  sizeLabel: `${product.shape} · ${product.category}`,
                                },
                                { qty: 1, open: false },
                              )
                            }
                            className="mt-2.5 flex items-center justify-center gap-1.5 border border-ink/20 py-2 text-[10.5px] font-medium tracking-[0.14em] uppercase transition-colors hover:border-ink hover:bg-ink hover:text-ivory"
                          >
                            Add <Plus className="size-3" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </li>
              </ul>

              {/* Footer */}
              <div className="border-t border-ink/15 bg-ivory px-6 pb-5 pt-4">
                <div className="flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setNoteOpen((open) => !open)}
                    className="flex items-center gap-1.5 text-[11.5px] font-medium tracking-[0.12em] text-ink/75 uppercase transition-colors hover:text-gold"
                    aria-expanded={noteOpen}
                  >
                    {giftNote ? "Edit gift note" : "Add a gift note"}
                    <span
                      className={cn(
                        "transition-transform duration-400",
                        noteOpen && "rotate-45",
                      )}
                    >
                      <Plus className="size-3" />
                    </span>
                  </button>
                  <span className="text-[11px] tracking-[0.1em] text-ink/60 uppercase">
                    {shipping === 0 ? "Delivery included" : "Delivery"}
                  </span>
                </div>

                <div
                  className={cn(
                    "grid overflow-hidden transition-[grid-template-rows,opacity] duration-500",
                    noteOpen
                      ? "mt-3 grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0",
                  )}
                >
                  <div className="min-h-0">
                    <textarea
                      value={giftNote}
                      onChange={(event) => setGiftNote(event.target.value)}
                      rows={2}
                      maxLength={240}
                      placeholder="Hand-written on our letterpress card…"
                      className="field resize-none text-[15px]"
                      tabIndex={noteOpen ? 0 : -1}
                    />
                    <p className="mt-1 text-right text-[10.5px] text-ink/55">
                      {giftNote.length}/240
                    </p>
                  </div>
                </div>

                <div className="mt-3 space-y-1.5 text-[13.5px]">
                  <div className="flex justify-between text-ink/75">
                    <span>Subtotal ({count})</span>
                    <span className="tabular-nums">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-ink/75">
                    <span>White-glove delivery</span>
                    <span className="tabular-nums">
                      {shipping === 0 ? "Included" : formatPrice(shipping)}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between border-t border-ink/10 pt-2">
                    <span className="font-display text-[22px]">Total</span>
                    <span className="text-[18px] font-medium tabular-nums">
                      {formatPrice(subtotal + shipping)}
                    </span>
                  </div>
                  <p className="text-[10.5px] text-ink/60">
                    GST included · duties paid · ₹ INR
                  </p>
                </div>

                <Link
                  href="/checkout"
                  onClick={() => {
                    setDeliveryStage(1);
                    closeCart();
                  }}
                  className="btn btn-gold group mt-3.5 w-full"
                >
                  Proceed to checkout
                  <Lock className="size-4" />
                </Link>

                <div className="mt-2.5 flex items-center justify-center gap-4 text-[10.5px] font-medium tracking-[0.1em] text-ink/65 uppercase">
                  <span className="flex items-center gap-1.5">
                    <Shield className="size-3.5" /> Insured transit
                  </span>
                  <span className="h-3 w-px bg-ink/20" />
                  <span>30-day returns</span>
                </div>

                <button
                  type="button"
                  onClick={closeCart}
                  className="mt-2.5 w-full text-center text-[11px] tracking-[0.14em] text-ink/65 uppercase transition-colors hover:text-gold"
                >
                  Continue browsing
                </button>
              </div>
            </>
          )}
        </aside>
      </div>

      {/* Cart toasts, below the drawer so they read as a system message */}
      <div
        className={cn(
          "pointer-events-none fixed bottom-5 left-1/2 z-[95] flex w-[calc(100%-2rem)] max-w-[420px] -translate-x-1/2 flex-col gap-2 transition-opacity duration-500",
          toasts.length ? "opacity-100" : "opacity-0",
        )}
        aria-live="polite"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="pointer-events-auto flex animate-[toastIn_0.5s_cubic-bezier(0.22,1,0.36,1)] items-center gap-3 rounded-sm border border-ivory/15 bg-ink px-4 py-3 text-ivory shadow-[0_24px_60px_-30px_rgba(15,13,10,0.8)]"
          >
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-gold text-ink">
              <Check className="size-3.5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[12.5px] font-medium">{toast.title}</p>
              {toast.detail && (
                <p className="truncate text-[11px] text-ivory/70">{toast.detail}</p>
              )}
            </div>
            {recentlyRemoved && toast.kind === "remove" ? (
              <button
                type="button"
                onClick={undo}
                className="shrink-0 border-b border-gilt text-[10.5px] font-medium tracking-[0.12em] text-gilt uppercase"
              >
                Undo
              </button>
            ) : (
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                aria-label="Dismiss"
                className="shrink-0 text-ivory/60 transition-colors hover:text-ivory"
              >
                <Close className="size-3.5" />
              </button>
            )}
          </div>
        ))}
      </div>

      <style>{`
        @keyframes toastIn {
          from { opacity: 0; transform: translate3d(0, 16px, 0) scale(0.98); }
          to { opacity: 1; transform: none; }
        }
        @keyframes shimmer {
          from { background-position: 200% 0; }
          to { background-position: -200% 0; }
        }
        @keyframes pulse-ring {
          0% { box-shadow: 0 0 0 0 rgba(176, 138, 82, 0.4); }
          70% { box-shadow: 0 0 0 16px rgba(176, 138, 82, 0); }
          100% { box-shadow: 0 0 0 0 rgba(176, 138, 82, 0); }
        }
      `}</style>
    </>
  );
}
