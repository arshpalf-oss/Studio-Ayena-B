"use client";

import { useState } from "react";
import PageHero from "@/components/pages/PageHero";
import { Check, Sparkle } from "@/components/Icons";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

const amounts = [25000, 50000, 100000, 250000, 500000];

export default function GiftPage() {
  const [amount, setAmount] = useState(500);
  const [custom, setCustom] = useState("");
  const [to, setTo] = useState("");
  const [from, setFrom] = useState("");
  const [note, setNote] = useState("");
  const [done, setDone] = useState(false);

  const value = custom
    ? Math.min(2500000, Math.max(10000, Number(custom) || 0))
    : amount;

  return (
    <div className="pt-[112px] md:pt-[124px]">
      <PageHero
        eyebrow="The gift of reflection"
        crumb="Gift cards"
        title={
          <>
            Impossible to wrap.
            <span className="italic"> Perfect to receive.</span>
          </>
        }
        intro="A Studio Ayena card may be used against any piece in the vault or towards a commission. It never expires, and the balance can be split."
      />

      <section className="shell pb-20">
        <div className="grid gap-12 border-t border-ink/10 pt-10 lg:grid-cols-[1fr_0.85fr] lg:gap-20">
          <div className="max-w-[560px]">
            <p className="eyebrow text-ink/40">1 — Value</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {amounts.map((entry) => (
                <button
                  key={entry}
                  type="button"
                  onClick={() => {
                    setAmount(entry);
                    setCustom("");
                  }}
                  className={cn(
                    "border px-4 py-2.5 text-[11px] tabular-nums transition-colors",
                    !custom && amount === entry
                      ? "border-ink bg-ink text-ivory"
                      : "border-ink/15 hover:border-ink/40",
                  )}
                >
                  {formatPrice(entry)}
                </button>
              ))}
            </div>
            <label className="mt-4 block max-w-[220px]">
              <span className="label">Or a custom amount</span>
              <input
                value={custom}
                onChange={(event) => setCustom(event.target.value.replace(/[^\d]/g, "").slice(0, 5))}
                className="field"
                placeholder="₹ 10,000 – 25,00,000"
                inputMode="numeric"
                aria-label="Custom gift card amount"
              />
            </label>

            <p className="eyebrow mt-8 text-ink/40">2 — The card</p>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              <label>
                <span className="label">To</span>
                <input className="field" value={to} onChange={(e) => setTo(e.target.value)} aria-label="Recipient name" />
              </label>
              <label>
                <span className="label">From</span>
                <input className="field" value={from} onChange={(e) => setFrom(e.target.value)} aria-label="Sender name" />
              </label>
            </div>
            <label className="mt-4 block">
              <span className="label">Note</span>
              <textarea
                rows={3}
                className="field resize-none"
                value={note}
                onChange={(e) => setNote(e.target.value.slice(0, 200))}
                placeholder="Hand-written on the insert, in letterpress ink."
                aria-label="Gift note"
              />
            </label>

            <button
              type="button"
              onClick={() => setDone(true)}
              className="btn mt-6 w-full max-w-[320px]"
            >
              {done ? (
                <>
                  <Check className="size-3.5" /> Card prepared — demo only
                </>
              ) : (
                <>Create gift card — {formatPrice(value)}</>
              )}
            </button>
            <p className="mt-3 text-[9px] leading-4 text-ink/40">
              This is a demonstration storefront. No payment is taken.
            </p>
          </div>

          <div>
            <div className="relative overflow-hidden bg-ink p-7 text-ivory">
              <div className="pointer-events-none absolute -right-10 -top-10 size-44 rounded-full bg-gold/20 blur-3xl" />
              <div className="flex items-start justify-between">
                <Sparkle className="size-5 text-gilt" />
                <p className="font-brand text-[13px] tracking-[0.28em] uppercase">Ayena</p>
              </div>
              <p className="mt-10 text-[8.5px] tracking-[0.26em] text-ivory/40 uppercase">
                Gift card · never expires
              </p>
              <p className="mt-2 font-display text-[42px] leading-none text-gilt">
                {formatPrice(value)}
              </p>
              <div className="mt-8 flex items-end justify-between border-t border-ivory/12 pt-4">
                <div>
                  <p className="text-[8px] tracking-[0.2em] text-ivory/35 uppercase">To</p>
                  <p className="mt-0.5 font-display text-[16px]">{to || "—"}</p>
                </div>
                <div className="text-right">
                  <p className="text-[8px] tracking-[0.2em] text-ivory/35 uppercase">From</p>
                  <p className="mt-0.5 font-display text-[16px]">{from || "—"}</p>
                </div>
              </div>
              {note && (
                <p className="mt-4 border-t border-ivory/10 pt-3 font-display text-[13px] leading-[1.6] text-ivory/65 italic">
                  “{note}”
                </p>
              )}
            </div>
            <p className="mt-3 text-[9px] leading-5 tracking-[0.06em] text-ink/40 uppercase">
              Delivered by email within minutes, or posted as a letterpress card
              in a linen envelope — choose at checkout.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
