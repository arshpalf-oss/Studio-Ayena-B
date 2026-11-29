"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import {
  basePrice,
  engravingPrice,
  frames,
  glasses,
  silhouettes,
  sizeOptions,
} from "@/data/atelier";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import { ArrowRight, Check, Hammer, Ruler, Shield, Sparkle } from "../Icons";

const timeline = ["0–5 days", "5–12 days", "12–60 days", "60–70 days"];

const stepLabels = [
  "Silhouette",
  "Dimensions",
  "Frame",
  "Glass",
  "Inscription",
  "Review",
];

export default function AtelierBuilder() {
  const { addLine, openCart } = useCart();
  const [silhouette, setSilhouette] = useState(silhouettes[0]);
  const [size, setSize] = useState(sizeOptions[1]);
  const [frame, setFrame] = useState(frames[0]);
  const [glass, setGlass] = useState(glasses[1]);
  const [engraving, setEngraving] = useState("");
  const [engravingOn, setEngravingOn] = useState(false);
  const [finish, setFinish] = useState("matte");
  const [step, setStep] = useState(0);
  const [added, setAdded] = useState(false);

  const quote = useMemo(() => {
    const frameAndGlass = basePrice + silhouette.price + frame.price + glass.price;
    const areaFactor =
      (size.h * size.w) / (sizeOptions[1].h * sizeOptions[1].w);
    const finishAdjust = finish === "antique" ? 1.07 : finish === "bright" ? 1.04 : 1;
    const engravingTotal = engravingOn && engraving.trim() ? engravingPrice : 0;
    return Math.round(frameAndGlass * areaFactor * finishAdjust + engravingTotal);
  }, [silhouette, size, frame, glass, finish, engraving, engravingOn]);

  const deposit = Math.round(quote * 0.25);

  const addCommission = () => {
    addLine({
      productId: `bespoke-${silhouette.id}-${size.id}`,
      slug: "atelier-commission",
      name: `Bespoke Commission — ${silhouette.name}`,
      subtitle: `${frame.name} · ${glass.name}`,
      price: quote,
      image: "/images/hero.jpg",
      quantity: 1,
      sizeLabel: `${size.name} · H ${size.h} × W ${size.w} cm`,
      finishLabel: `${frame.name} · ${glass.name} · ${finish} finish`,
      engraving: engravingOn && engraving.trim() ? engraving : undefined,
      bespoke: true,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2400);
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
      {/* ---------- Preview ---------- */}
      <div className="lg:sticky lg:top-24 lg:self-start">
        <div className="relative overflow-hidden bg-umber p-6 md:p-8">
          <div className="pointer-events-none absolute inset-0 opacity-40">
            <div className="absolute -left-16 top-10 size-64 rounded-full bg-gold/25 blur-3xl" />
            <div className="absolute -right-10 bottom-10 size-52 rounded-full bg-clay/25 blur-3xl" />
          </div>

          <div className="relative flex items-center justify-between">
            <p className="text-[8.5px] tracking-[0.24em] text-ivory/50 uppercase">
              Live material preview
            </p>
            <span className="flex items-center gap-1.5 border border-ivory/20 px-2.5 py-1 text-[8px] tracking-[0.16em] text-ivory/60 uppercase">
              <span className="size-1 animate-pulse rounded-full bg-gilt" />
              Atelier
            </span>
          </div>

          <div className="relative mt-8 grid place-items-center pb-2">
            <div
              className="relative w-[70%] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ aspectRatio: `${silhouette.ratio < 1 ? 1 : silhouette.ratio}` }}
            >
              <div
                className="relative h-full w-full overflow-hidden shadow-[0_40px_100px_-30px_rgba(0,0,0,0.9)] transition-all duration-700"
                style={{
                  borderRadius: silhouette.radius,
                  padding: frame.id === "plaster" ? 18 : frame.id === "gold" ? 16 : 11,
                  background: `linear-gradient(148deg, ${frame.hex} 0%, ${frame.edge} 58%, ${frame.hex} 100%)`,
                }}
              >
                <div
                  className="relative h-full w-full overflow-hidden"
                  style={{ borderRadius: silhouette.radius }}
                >
                  <Image
                    src="/images/products/triptych-palais.jpg"
                    alt="Preview of the bespoke commission"
                    fill
                    sizes="(max-width: 1024px) 70vw, 420px"
                    className="object-cover transition-all duration-700"
                    style={{
                      objectPosition: "55% 45%",
                      filter:
                        glass.id === "smoked"
                          ? "saturate(0.62) brightness(0.58)"
                          : glass.id === "antique"
                            ? "sepia(0.24) saturate(0.88) brightness(1.05)"
                            : "brightness(1.05) contrast(1.03)",
                    }}
                  />
                  <div
                    className="pointer-events-none absolute inset-0 transition-opacity duration-700"
                    style={{ background: glass.wash }}
                  />
                  {glass.id === "bevel" && (
                    <div className="pointer-events-none absolute inset-0 border-[12px] border-white/25" />
                  )}
                  {glass.id === "etched" && (
                    <div className="pointer-events-none absolute inset-3 border border-white/40" style={{ borderRadius: silhouette.radius }} />
                  )}
                  {silhouette.id === "triptych" && (
                    <>
                      <div className="absolute inset-y-0 left-1/3 w-[3px] bg-black/30" />
                      <div className="absolute inset-y-0 left-2/3 w-[3px] bg-black/30" />
                    </>
                  )}
                  {silhouette.id === "octagon" && (
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(135deg, transparent 49.4%, rgba(247,243,236,0.18) 49.6%, rgba(247,243,236,0.18) 50.4%, transparent 50.6%)",
                      }}
                    />
                  )}
                  {engravingOn && engraving.trim() && (
                    <span className="absolute bottom-4 left-1/2 max-w-[80%] -translate-x-1/2 truncate bg-ivory/85 px-3 py-1 font-display text-[10px] tracking-[0.14em] text-ink uppercase backdrop-blur">
                      {engraving}
                    </span>
                  )}
                </div>
              </div>
              {/* Floor reflection */}
              <div
                aria-hidden
                className="absolute -left-2 -right-2 h-6 opacity-25 blur-md"
                style={{
                  top: "100%",
                  background: `linear-gradient(to bottom, ${frame.edge}, transparent)`,
                }}
              />
            </div>
          </div>

          <div className="relative mt-8 grid grid-cols-2 gap-2 text-[9px] text-ivory/55">
            <span className="border border-ivory/10 px-3 py-2">
              H {size.h} × W {size.w} cm
            </span>
            <span className="border border-ivory/10 px-3 py-2">
              ≈ {Math.round((size.h * size.w) / 1200)} kg
            </span>
            <span className="border border-ivory/10 px-3 py-2">{frame.name}</span>
            <span className="border border-ivory/10 px-3 py-2">{glass.name}</span>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between bg-ink px-5 py-4 text-ivory">
          <div>
            <p className="text-[8.5px] tracking-[0.2em] text-ivory/45 uppercase">
              Indicative commission
            </p>
            <p className="mt-1 font-display text-[26px] leading-none text-gilt">
              {formatPrice(quote)}
            </p>
            <p className="mt-1 text-[9px] text-ivory/40">
              25% deposit · {formatPrice(deposit)} to begin drawing
            </p>
          </div>
          <button
            type="button"
            onClick={addCommission}
            className={cn(
              "btn btn-light min-w-[180px]",
              added && "pointer-events-none",
            )}
          >
            {added ? (
              <>
                <Check className="size-3.5" /> In selection
              </>
            ) : (
              <>
                Reserve commission
                <ArrowRight className="size-3.5" />
              </>
            )}
          </button>
        </div>
        <button
          type="button"
          onClick={openCart}
          className="mt-2 w-full text-center text-[9px] tracking-[0.16em] text-ink/45 uppercase underline underline-offset-4"
        >
          View selection
        </button>
      </div>

      {/* ---------- Controls ---------- */}
      <div>
        <div className="no-scrollbar flex gap-1 overflow-x-auto border-b border-ink/10 pb-3">
          {stepLabels.map((label, index) => (
            <button
              key={label}
              type="button"
              onClick={() => setStep(index)}
              className={cn(
                "flex shrink-0 items-center gap-2 px-2.5 py-1.5 text-[9px] tracking-[0.14em] uppercase transition-colors",
                index === step ? "text-gold" : "text-ink/40 hover:text-ink",
              )}
            >
              <span
                className={cn(
                  "grid size-4 place-items-center rounded-full border text-[7.5px]",
                  index === step
                    ? "border-gold bg-gold text-ivory"
                    : index < step
                      ? "border-gold/50 text-gold"
                      : "border-ink/20",
                )}
              >
                {index < step ? "✓" : index + 1}
              </span>
              {label}
            </button>
          ))}
        </div>

        <div className="pt-6">
          {step === 0 && (
            <Field
              eyebrow="01 — Silhouette"
              title="Choose the form"
              body="Each silhouette changes the presence of a room. An arch lifts; a sunburst performs; a rectangle holds the wall."
            >
              <div className="grid gap-2.5 sm:grid-cols-2">
                {silhouettes.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setSilhouette(option)}
                    className={cn(
                      "group flex items-start gap-4 border p-4 text-left transition-all duration-400",
                      silhouette.id === option.id
                        ? "border-ink bg-ink text-ivory"
                        : "border-ink/12 hover:border-ink/35",
                    )}
                  >
                    <span
                      className={cn(
                        "mt-0.5 grid size-11 shrink-0 place-items-center border font-display text-lg transition-colors",
                        silhouette.id === option.id
                          ? "border-gilt/50 text-gilt"
                          : "border-ink/15 text-ink/40",
                      )}
                      style={{ borderRadius: option.radius }}
                    >
                      {option.monogram}
                    </span>
                    <span className="flex-1">
                      <span className="flex items-baseline justify-between gap-2">
                        <span className="text-[12px]">{option.name}</span>
                        <span
                          className={cn(
                            "text-[9px] tabular-nums",
                            silhouette.id === option.id ? "text-gilt" : "text-ink/40",
                          )}
                        >
                          {option.price ? `+${formatPrice(option.price)}` : "Included"}
                        </span>
                      </span>
                      <span
                        className={cn(
                          "mt-1 block text-[10px] leading-4",
                          silhouette.id === option.id ? "text-ivory/55" : "text-ink/45",
                        )}
                      >
                        {option.description}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </Field>
          )}

          {step === 1 && (
            <Field
              eyebrow="02 — Dimensions"
              title="Set the scale"
              body="Start from one of four atelier templates. Exact dimensions are confirmed on the drawing — additions and subtractions are welcomed."
            >
              <div className="grid gap-2.5">
                {sizeOptions.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setSize(option)}
                    className={cn(
                      "flex items-center justify-between border px-4 py-3.5 text-left transition-all duration-400",
                      size.id === option.id
                        ? "border-ink bg-ink text-ivory"
                        : "border-ink/12 hover:border-ink/35",
                    )}
                  >
                    <span className="flex items-center gap-4">
                      <Ruler
                        className={cn(
                          "size-4",
                          size.id === option.id ? "text-gilt" : "text-ink/40",
                        )}
                      />
                      <span>
                        <span className="block text-[12px]">{option.name}</span>
                        <span
                          className={cn(
                            "block text-[9.5px] tracking-[0.08em] uppercase",
                            size.id === option.id ? "text-ivory/50" : "text-ink/40",
                          )}
                        >
                          {option.note}
                        </span>
                      </span>
                    </span>
                    <span className="text-[10px] tabular-nums">
                      H {option.h} × W {option.w} cm
                    </span>
                  </button>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-3 border border-dashed border-ink/20 p-4">
                <Sparkle className="size-4 text-gold" />
                <p className="flex-1 text-[11px] leading-5 text-ink/55">
                  Need an exact size — to the millimetre, to the cornice? The
                  draughtsman will draw to your wall at no additional cost.
                </p>
              </div>
            </Field>
          )}

          {step === 2 && (
            <Field
              eyebrow="03 — Frame"
              title="Choose a finish"
              body="Every finish is applied by hand. Metal and lacquer are left unlacquered so they age with the room."
            >
              <div className="grid gap-2.5 sm:grid-cols-2">
                {frames.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setFrame(option)}
                    className={cn(
                      "flex items-center gap-3.5 border p-3.5 text-left transition-all duration-400",
                      frame.id === option.id
                        ? "border-ink bg-ink text-ivory"
                        : "border-ink/12 hover:border-ink/35",
                    )}
                  >
                    <span
                      className="size-9 shrink-0 rounded-full ring-1 ring-inset ring-black/10"
                      style={{
                        background: `radial-gradient(circle at 30% 26%, ${option.hex}, ${option.edge})`,
                      }}
                    />
                    <span className="flex-1">
                      <span className="flex items-baseline justify-between gap-2">
                        <span className="text-[11.5px]">{option.name}</span>
                        <span
                          className={cn(
                            "text-[9px] tabular-nums",
                            frame.id === option.id ? "text-gilt" : "text-ink/40",
                          )}
                        >
                          +{formatPrice(option.price)}
                        </span>
                      </span>
                      <span
                        className={cn(
                          "mt-0.5 block text-[9.5px] leading-4",
                          frame.id === option.id ? "text-ivory/50" : "text-ink/45",
                        )}
                      >
                        {option.description}
                      </span>
                    </span>
                  </button>
                ))}
              </div>

              <div className="mt-5">
                <p className="eyebrow text-ink/40">Add a finish patina</p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {[
                    { id: "matte", label: "Matte (as made)" },
                    { id: "bright", label: "Brightened +4%" },
                    { id: "antique", label: "Hand-antiqued +7%" },
                  ].map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setFinish(option.id)}
                      className={cn(
                        "border px-3 py-2 text-[9px] tracking-[0.12em] uppercase transition-colors",
                        finish === option.id
                          ? "border-ink bg-ink text-ivory"
                          : "border-ink/15 text-ink/55 hover:border-ink/40",
                      )}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            </Field>
          )}

          {step === 3 && (
            <Field
              eyebrow="04 — Glass"
              title="Choose how it reflects"
              body="This is the decision owners notice longest. Warm and patinated, or bright and true."
            >
              <div className="grid gap-2.5">
                {glasses.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setGlass(option)}
                    className={cn(
                      "flex items-center gap-4 border p-3.5 text-left transition-all duration-400",
                      glass.id === option.id
                        ? "border-ink bg-ink text-ivory"
                        : "border-ink/12 hover:border-ink/35",
                    )}
                  >
                    <span
                      className="size-12 shrink-0 overflow-hidden border border-white/30"
                      style={{ background: option.wash, backgroundColor: "#b9b2a4" }}
                    />
                    <span className="flex-1">
                      <span className="flex items-baseline justify-between gap-2">
                        <span className="text-[11.5px]">{option.name}</span>
                        <span
                          className={cn(
                            "text-[9px] tabular-nums",
                            glass.id === option.id ? "text-gilt" : "text-ink/40",
                          )}
                        >
                          {option.price ? `+${formatPrice(option.price)}` : "Included"}
                        </span>
                      </span>
                      <span
                        className={cn(
                          "mt-0.5 block text-[9.5px] leading-4",
                          glass.id === option.id ? "text-ivory/50" : "text-ink/45",
                        )}
                      >
                        {option.description}
                      </span>
                    </span>
                    {glass.id === option.id && (
                      <Check className="size-4 shrink-0 text-gilt" />
                    )}
                  </button>
                ))}
              </div>
            </Field>
          )}

          {step === 4 && (
            <Field
              eyebrow="05 — Inscription"
              title="Make it yours"
              body="Hand-engraved on a small brass plinth plate and set into the lower frame."
            >
              <button
                type="button"
                onClick={() => setEngravingOn((value) => !value)}
                className="flex w-full items-center justify-between border border-ink/12 px-4 py-3.5"
                aria-pressed={engravingOn}
              >
                <span className="flex items-center gap-3">
                  <span
                    className={cn(
                      "grid size-4 place-items-center border",
                      engravingOn ? "border-gold bg-gold text-ivory" : "border-ink/25",
                    )}
                  >
                    {engravingOn && <Check className="size-2.5" />}
                  </span>
                  <span className="text-[12px]">
                    Add an engraved plinth plate
                    <span className="ml-2 text-ink/40">+{formatPrice(engravingPrice)}</span>
                  </span>
                </span>
                <Hammer className="size-4 text-ink/40" />
              </button>

              {engravingOn && (
                <div className="mt-3">
                  <input
                    value={engraving}
                    onChange={(event) => setEngraving(event.target.value.slice(0, 32))}
                    placeholder="A date, a name, a room"
                    className="field"
                    aria-label="Engraving text"
                  />
                  <p className="mt-1 flex justify-between text-[9px] text-ink/35">
                    <span>Upper and lower case, 32 characters</span>
                    <span>{engraving.length}/32</span>
                  </p>
                </div>
              )}

              <div className="mt-5 border border-ink/10 bg-parchment/40 p-4">
                <p className="eyebrow text-ink/40">What happens next</p>
                <ol className="mt-3 space-y-2.5">
                  {[
                    "You reserve the commission with a 25% deposit.",
                    "A curator calls within two working days.",
                    "Elevation drawings arrive within five days.",
                    "Carving begins once you approve — unlimited revisions.",
                  ].map((line, index) => (
                    <li key={line} className="flex gap-3 text-[11px] leading-5 text-ink/60">
                      <span className="font-display text-[11px] text-gold">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {line}
                    </li>
                  ))}
                </ol>
              </div>
            </Field>
          )}

          {step === 5 && (
            <Field
              eyebrow="06 — Review"
              title="Your commission"
              body="A summary of the drawing brief. Nothing is charged until you and the curator have spoken."
            >
              <dl className="divide-y divide-ink/8 border-y border-ink/10">
                {[
                  ["Silhouette", silhouette.name],
                  ["Dimensions", `${size.name} · H ${size.h} × W ${size.w} cm`],
                  ["Frame", frame.name],
                  ["Patina", finish === "antique" ? "Hand-antiqued" : finish === "bright" ? "Brightened" : "Matte"],
                  ["Glass", glass.name],
                  ["Inscription", engravingOn && engraving.trim() ? `“${engraving}”` : "None"],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="text-[9px] tracking-[0.16em] text-ink/40 uppercase">
                      {label}
                    </dt>
                    <dd className="text-right text-[11.5px] text-ink/75">{value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-5 grid grid-cols-2 gap-2.5">
                {timeline.map((label, index) => (
                  <div
                    key={label}
                    className="border border-ink/10 px-3 py-2.5 text-[9px] tracking-[0.1em] text-ink/50 uppercase"
                  >
                    <span className="block text-[8px] text-gold">
                      Stage {index + 1}
                    </span>
                    {label}
                  </div>
                ))}
              </div>

              <div className="mt-5 flex items-start gap-3 bg-ink p-4 text-ivory">
                <Shield className="mt-0.5 size-4 shrink-0 text-gilt" />
                <p className="text-[10.5px] leading-5 text-ivory/60">
                  Ten-year structural guarantee · insured white-glove installation
                  · complimentary scaled placement before a single cut is made.
                </p>
              </div>
            </Field>
          )}
        </div>

        <div className="mt-7 flex items-center justify-between border-t border-ink/10 pt-5">
          <button
            type="button"
            onClick={() => setStep((value) => Math.max(0, value - 1))}
            disabled={step === 0}
            className="text-[10px] tracking-[0.16em] uppercase disabled:opacity-30"
          >
            ← Previous
          </button>
          {step < stepLabels.length - 1 ? (
            <button
              type="button"
              onClick={() => setStep((value) => Math.min(stepLabels.length - 1, value + 1))}
              className="btn btn-outline group"
            >
              Continue
              <ArrowRight className="size-3.5 transition-transform duration-500 group-hover:translate-x-1" />
            </button>
          ) : (
            <button
              type="button"
              onClick={addCommission}
              className={cn("btn group", added && "pointer-events-none")}
            >
              {added ? (
                <>
                  <Check className="size-3.5" /> Reserved
                </>
              ) : (
                <>
                  Reserve with {formatPrice(deposit)} deposit
                  <ArrowRight className="size-3.5 transition-transform duration-500 group-hover:translate-x-1" />
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({
  eyebrow,
  title,
  body,
  children,
}: {
  eyebrow: string;
  title: string;
  body: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="eyebrow text-gold">{eyebrow}</p>
      <h2 className="mt-3 font-display text-[clamp(1.6rem,3vw,2.2rem)] leading-tight">
        {title}
      </h2>
      <p className="mt-2 max-w-[520px] text-[12px] leading-[1.85] text-ink/55">{body}</p>
      <div className="mt-5">{children}</div>
    </div>
  );
}
