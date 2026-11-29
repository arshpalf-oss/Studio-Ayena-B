"use client";

import { useState } from "react";
import type { Product } from "@/data/types";
import { cn } from "@/lib/utils";
import { Minus, Plus } from "../Icons";

const tabs = ["The piece", "Provenance", "Specification", "Care & installation"] as const;

export default function ProductDetails({ product }: { product: Product }) {
  const [tab, setTab] = useState<(typeof tabs)[number]>("The piece");

  return (
    <section className="border-t border-ink/10 bg-ivory">
      <div className="shell">
        <div className="no-scrollbar flex overflow-x-auto border-b border-ink/10">
          {tabs.map((entry) => (
            <button
              key={entry}
              type="button"
              onClick={() => setTab(entry)}
              className={cn(
                "relative shrink-0 px-5 py-4 text-[9.5px] tracking-[0.2em] uppercase transition-colors first:pl-0",
                tab === entry ? "text-ink" : "text-ink/40 hover:text-ink/70",
              )}
              aria-selected={tab === entry}
              role="tab"
            >
              {entry}
              {tab === entry && (
                <span className="absolute inset-x-0 bottom-0 h-px bg-ink" />
              )}
            </button>
          ))}
        </div>

        <div className="grid gap-10 py-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          <div role="tabpanel">
            {tab === "The piece" && (
              <div className="max-w-[640px] space-y-5 text-[13.5px] leading-[1.95] text-ink/65">
                {product.description.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
                <div className="border-l border-gold/50 pl-5 pt-2">
                  <p className="font-display text-[19px] leading-[1.6] text-ink/85 italic">
                    “{product.story}”
                  </p>
                </div>
              </div>
            )}

            {tab === "Provenance" && (
              <div className="max-w-[640px]">
                <p className="text-[13.5px] leading-[1.95] text-ink/65">{product.story}</p>
                <div className="mt-7 border border-ink/10">
                  <div className="flex items-center justify-between border-b border-ink/10 px-5 py-3">
                    <p className="text-[9px] tracking-[0.2em] text-ink/45 uppercase">
                      Dossier includes
                    </p>
                    <span className="rounded-full bg-parchment px-2.5 py-0.5 text-[8px] tracking-[0.14em] uppercase">
                      Included
                    </span>
                  </div>
                  <ul className="divide-y divide-ink/8">
                    {[
                      "Condition report, written by the atelier conservator",
                      "Eleven raking-light photographs of plate and carving",
                      "Auction or house-sale record where available",
                      "Conservation history and materials used",
                      "Fixing plan specific to your wall construction",
                    ].map((item) => (
                      <li key={item} className="flex gap-3 px-5 py-3 text-[12px] text-ink/60">
                        <span className="mt-1.5 size-1 shrink-0 rotate-45 bg-gold" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {tab === "Specification" && (
              <dl className="grid max-w-[640px] grid-cols-1 gap-x-10 sm:grid-cols-2">
                {product.details.map((detail) => (
                  <div
                    key={detail.label}
                    className="flex items-baseline justify-between gap-4 border-b border-ink/8 py-3"
                  >
                    <dt className="text-[9.5px] tracking-[0.16em] text-ink/40 uppercase">
                      {detail.label}
                    </dt>
                    <dd className="text-right text-[12px] text-ink/75">{detail.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            {tab === "Care & installation" && (
              <div className="max-w-[640px]">
                <ul className="space-y-4">
                  {product.care.map((item) => (
                    <li key={item} className="flex gap-3 text-[13px] leading-[1.85] text-ink/65">
                      <span className="mt-2 size-1 shrink-0 rounded-full bg-gold" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 bg-parchment/60 p-6">
                  <p className="eyebrow text-ink/40">Installation</p>
                  <p className="mt-3 text-[12.5px] leading-6 text-ink/65">
                    {product.weightKg > 40
                      ? "This piece requires solid masonry and a two-person install. Our fitters survey the wall, install the anchors and level the frame against the cornice."
                      : "Delivered with a fixing kit matched to your wall type and a single-page levelling guide. A fitter can be added at checkout."}
                  </p>
                  <p className="mt-3 text-[10px] tracking-[0.1em] text-ink/40 uppercase">
                    {product.leadTime} · {product.weightKg} kg
                  </p>
                </div>
              </div>
            )}
          </div>

          <aside className="lg:pl-10">
            <div className="border border-ink/10 p-6">
              <p className="eyebrow text-gold">At a glance</p>
              <dl className="mt-4 space-y-3">
                {[
                  ["Silhouette", product.shape],
                  ["Glass", product.glass],
                  ["Dimensions", `H ${product.dimensions.h} × W ${product.dimensions.w} × D ${product.dimensions.d} cm`],
                  ["Weight", `${product.weightKg} kg`],
                  ["Materials", product.materials.join(", ")],
                  ["Lead time", product.leadTime],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-start justify-between gap-4">
                    <dt className="text-[8.5px] tracking-[0.16em] text-ink/40 uppercase">
                      {label}
                    </dt>
                    <dd className="max-w-[58%] text-right text-[11.5px] leading-5 text-ink/70">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-4 border border-ink/10 p-6">
              <p className="eyebrow text-ink/40">Frequently asked</p>
              <div className="mt-3 divide-y divide-ink/8">
                {[
                  [
                    "Can I see it in my room first?",
                    "Yes — send a photograph and dimensions of the wall and we return a scaled composite within 48 hours.",
                  ],
                  [
                    "Will this fit through my door?",
                    "Every crate is measured against a standard 80 cm opening. For stair halls we can deliver in sections.",
                  ],
                  [
                    "Is the antique plate replaced?",
                    "No. Original glass is retained wherever it is structurally sound; that is the point of buying period.",
                  ],
                ].map(([question, answer]) => (
                  <Faq key={question} question={question} answer={answer} />
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function Faq({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="py-3">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-start justify-between gap-3 text-left"
        aria-expanded={open}
      >
        <span className="text-[11.5px] leading-5">{question}</span>
        {open ? (
          <Minus className="mt-1 size-3 shrink-0 text-ink/40" />
        ) : (
          <Plus className="mt-1 size-3 shrink-0 text-ink/40" />
        )}
      </button>
      <div
        className={cn(
          "grid overflow-hidden transition-[grid-template-rows] duration-500",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="min-h-0">
          <p className="pt-2 text-[11px] leading-[1.8] text-ink/55">{answer}</p>
        </div>
      </div>
    </div>
  );
}
