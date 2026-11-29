"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { products } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import { Close, Search } from "./Icons";

const suggestions = [
  "Antique gilt",
  "Arched floor mirror",
  "Sunburst",
  "Venetian",
  "Blackened bronze",
  "Commission",
];

export default function SearchOverlay({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      const id = setTimeout(() => inputRef.current?.focus(), 260);
      document.documentElement.style.overflow = "hidden";
      return () => {
        clearTimeout(id);
        document.documentElement.style.overflow = "";
      };
    }
    document.documentElement.style.overflow = "";
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 4);
    return products
      .filter((product) =>
        [
          product.name,
          product.subtitle,
          product.category,
          product.era,
          product.glass,
          product.shape,
          ...product.materials,
          ...product.tags,
          product.collectionId,
        ]
          .join(" ")
          .toLowerCase()
          .includes(q),
      )
      .slice(0, 5);
  }, [query]);

  return (
    <div
      className={cn(
        "fixed inset-0 z-[80] transition-opacity duration-500",
        open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
      )}
      aria-hidden={!open}
    >
      <button
        type="button"
        aria-label="Close search"
        tabIndex={open ? 0 : -1}
        onClick={onClose}
        className="absolute inset-0 bg-ink/55 backdrop-blur-sm"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search the collection"
        className={cn(
          "relative mx-auto mt-0 flex h-full w-full max-w-[900px] flex-col bg-ivory transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:h-auto sm:max-h-[86vh] sm:rounded-b-sm",
          open ? "translate-y-0" : "-translate-y-6",
        )}
      >
        <div className="flex items-center gap-4 border-b border-ink/10 px-6 py-5 md:px-9">
          <Search className="size-5 shrink-0 text-ink/40" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search antiques, makers, silhouettes…"
            className="w-full bg-transparent font-display text-xl outline-none placeholder:text-ink/30 md:text-2xl"
            tabIndex={open ? 0 : -1}
          />
          <button
            type="button"
            onClick={onClose}
            className="flex size-9 shrink-0 items-center justify-center rounded-full border border-ink/15 text-ink/60 transition-colors hover:border-gold hover:text-gold"
            aria-label="Close search"
            tabIndex={open ? 0 : -1}
          >
            <Close className="size-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 md:px-9">
          <div className="flex flex-wrap items-center gap-2">
            <span className="eyebrow mr-1 text-ink/35">Try</span>
            {suggestions.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className="rounded-full border border-ink/25 px-3.5 py-2 text-[11.5px] font-medium tracking-[0.1em] text-ink/80 uppercase transition-colors hover:border-gold hover:text-gold"
                tabIndex={open ? 0 : -1}
              >
                {term}
              </button>
            ))}
          </div>

          <p className="eyebrow mt-8 text-ink/35">
            {query.trim()
              ? `${results.length} ${results.length === 1 ? "piece" : "pieces"} found`
              : "Recently added"}
          </p>

          <ul className="mt-4 divide-y divide-ink/8">
            {results.map((product) => (
              <li key={product.id}>
                <Link
                  href={`/product/${product.slug}`}
                  onClick={onClose}
                  className="group flex items-center gap-4 py-4"
                  tabIndex={open ? 0 : -1}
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
                    <p className="truncate font-display text-lg leading-tight">
                      {product.name}
                    </p>
                    <p className="truncate text-[11px] tracking-[0.08em] text-ink/45 uppercase">
                      {product.category} · {product.shape}
                    </p>
                  </div>
                  <span className="text-xs tabular-nums text-ink/70">
                    {formatPrice(product.price)}
                  </span>
                </Link>
              </li>
            ))}
            {results.length === 0 && (
              <li className="py-10 text-center">
                <p className="font-display text-xl text-ink/50">
                  Nothing in the vault by that name.
                </p>
                <Link
                  href="/atelier"
                  onClick={onClose}
                  className="mt-3 inline-block text-[10px] tracking-[0.2em] text-gold uppercase"
                >
                  Commission it instead →
                </Link>
              </li>
            )}
          </ul>
        </div>

        <div className="border-t border-ink/10 px-6 py-4 md:px-9">
          <Link
            href="/shop"
            onClick={onClose}
            className="flex items-center justify-between text-[10px] tracking-[0.2em] uppercase transition-colors hover:text-gold"
            tabIndex={open ? 0 : -1}
          >
            Browse the full collection
            <span>→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
