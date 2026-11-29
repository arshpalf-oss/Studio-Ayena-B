"use client";

import { useMemo, useState } from "react";
import {
  basePrice,
  bevels,
  engravingPrice,
  frames,
  glasses,
  illuminations,
  mounts,
  patinas,
  plaques,
  scripts,
  silhouettes,
  sizeOptions,
} from "@/data/atelier";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import { ArrowRight, Check, Clock, Hammer, Ruler, Shield, Sparkle } from "../Icons";
import MirrorPreview, { type PreviewState } from "./MirrorPreview";

const STEPS = [
  { id: "silhouette", label: "Silhouette", hint: "The form" },
  { id: "size", label: "Dimensions", hint: "The scale" },
  { id: "frame", label: "Frame", hint: "The finish" },
  { id: "glass", label: "Glass", hint: "The reflection" },
  { id: "detail", label: "Details", hint: "Bevel · light · mount" },
  { id: "inscription", label: "Inscription", hint: "The words" },
  { id: "review", label: "Review", hint: "Your brief" },
] as const;

type StepId = (typeof STEPS)[number]["id"];

export default function AtelierBuilder() {
  const { addLine, openCart } = useCart();
  const [stepId, setStepId] = useState<StepId>("silhouette");
  const [silhouette, setSilhouette] = useState(silhouettes[0]);
  const [size, setSize] = useState(sizeOptions[1]);
  const [frame, setFrame] = useState(frames[0]);
  const [glass, setGlass] = useState(glasses[1]);
  const [bevel, setBevel] = useState(bevels[0]);
  const [mount, setMount] = useState(mounts[0]);
  const [illumination, setIllumination] = useState(illuminations[0]);
  const [patina, setPatina] = useState(patinas[0]);
  const [plaque, setPlaque] = useState(plaques[0]);
  const [script, setScript] = useState(scripts[0]);
  const [engraving, setEngraving] = useState("");
  const [engravingOn, setEngravingOn] = useState(false);
  const [sizeNudge, setSizeNudge] = useState({ h: 0, w: 0 });
  const [added, setAdded] = useState(false);

  const height = size.h + sizeNudge.h;
  const width = size.w + sizeNudge.w;
  const stepIndex = STEPS.findIndex((step) => step.id === stepId);

  const quote = useMemo(() => {
    const parts =
      basePrice +
      silhouette.price +
      frame.price +
      glass.price +
      bevel.price +
      mount.price +
      illumination.price +
      plaque.price +
      (engravingOn && engraving.trim() ? engravingPrice : 0);
    const areaFactor = (height * width) / (sizeOptions[1].h * sizeOptions[1].w);
    return Math.round(parts * areaFactor * patina.adjust);
  }, [silhouette, frame, glass, bevel, mount, illumination, plaque, engraving, engravingOn, height, width, patina]);

  const deposit = Math.round(quote * 0.25);
  const leadWeeks = matchLeadTime(mount, illumination);

  const preview: PreviewState = {
    silhouette,
    frame,
    glass,
    height,
    width,
    bevel: bevel.id,
    illumination: illumination.id,
    engraving: engravingOn ? engraving : "",
    scriptClass: script.className,
    plaqueHex: plaque.hex,
    patina: patina.id,
    mount: mount.id,
    finishNote: patina.name,
  };

  const addCommission = () => {
    addLine({
      productId: `bespoke-${silhouette.id}-${size.id}-${frame.id}`,
      slug: "atelier-commission",
      name: `Bespoke Commission — ${silhouette.name}`,
      subtitle: `${frame.name} · ${glass.name}`,
      price: quote,
      image: "/images/hero.jpg",
      quantity: 1,
      sizeLabel: `${size.name} · H ${height} × W ${width} cm`,
      finishLabel: `${frame.name} · ${glass.name} · ${patina.name} · ${bevel.name}`,
      engraving: engravingOn && engraving.trim() ? engraving : undefined,
      bespoke: true,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2600);
  };

  const go = (direction: 1 | -1) => {
    const next = Math.max(0, Math.min(STEPS.length - 1, stepIndex + direction));
    setStepId(STEPS[next].id);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
      {/* ================= Preview column ================= */}
      <div className="lg:sticky lg:top-24 lg:self-start">
        <MirrorPreview state={preview} onOpenDimensions={() => setStepId("size")} />

        <div className="mt-3 bg-ink px-5 py-4 text-ivory">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[10.5px] tracking-[0.2em] text-ivory/65 uppercase">
                Indicative commission
              </p>
              <p
                key={quote}
                className="mt-1 animate-[quotePop_0.45s_cubic-bezier(0.22,1,0.36,1)] font-display text-[32px] leading-none text-gilt tabular-nums"
              >
                {formatPrice(quote)}
              </p>
              <p className="mt-1.5 text-[11px] text-ivory/65">
                25% deposit · {formatPrice(deposit)} to begin drawing
              </p>
            </div>
            <div className="text-right">
              <p className="flex items-center justify-end gap-1.5 text-[11px] tracking-[0.12em] text-ivory/65 uppercase">
                <Clock className="size-3.5" /> {leadWeeks}
              </p>
              <p className="mt-1 text-[11px] text-ivory/55">Hand-made in London</p>
            </div>
          </div>
          <button
            type="button"
            onClick={addCommission}
            className={cn("btn btn-gold mt-4 w-full", added && "pointer-events-none")}
          >
            {added ? (
              <>
                <Check className="size-4" /> In your selection
              </>
            ) : (
              <>
                Reserve commission <ArrowRight className="size-4" />
              </>
            )}
          </button>
        </div>
        <button
          type="button"
          onClick={openCart}
          className="mt-2 w-full text-center text-[11px] tracking-[0.16em] text-ink/70 uppercase underline underline-offset-4 hover:text-gold"
        >
          View selection
        </button>
      </div>

      {/* ================= Controls column ================= */}
      <div>
        {/* Progress rail */}
        <div className="relative">
          <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-2">
            {STEPS.map((step, index) => {
              const done = index < stepIndex;
              const active = index === stepIndex;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setStepId(step.id)}
                  className={cn(
                    "group flex shrink-0 items-center gap-2 rounded-full border px-3 py-2 transition-all duration-400",
                    active
                      ? "border-ink bg-ink text-ivory"
                      : done
                        ? "border-gold/60 bg-gold/10 text-ink"
                        : "border-ink/20 text-ink/70 hover:border-ink/50 hover:text-ink",
                  )}
                  aria-current={active ? "step" : undefined}
                >
                  <span
                    className={cn(
                      "grid size-5 place-items-center rounded-full text-[10px] font-medium",
                      active
                        ? "bg-gold text-ink"
                        : done
                          ? "bg-gold/25 text-ink"
                          : "border border-ink/25",
                    )}
                  >
                    {done ? <Check className="size-3" /> : index + 1}
                  </span>
                  <span className="text-[11.5px] font-medium tracking-[0.1em] uppercase">
                    {step.label}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-ink/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-gold to-gilt transition-[width] duration-700 ease-out"
              style={{ width: `${((stepIndex + 1) / STEPS.length) * 100}%` }}
            />
          </div>
        </div>

        <div key={stepId} className="animate-[stepIn_0.5s_cubic-bezier(0.22,1,0.36,1)] pt-6">
          {stepId === "silhouette" && (
            <Panel
              eyebrow="01 — Silhouette"
              title="Choose the form"
              body="Each silhouette changes how a room is entered. An arch lifts the eye; a sunburst performs; a rectangle holds the wall."
            >
              <div className="grid gap-2.5 sm:grid-cols-2">
                {silhouettes.map((option) => (
                  <OptionCard
                    key={option.id}
                    active={silhouette.id === option.id}
                    onClick={() => setSilhouette(option)}
                    title={option.name}
                    price={option.price}
                    description={option.description}
                    glyph={
                      <span
                        className="grid size-11 place-items-center border font-display text-lg"
                        style={{ borderRadius: option.radius === "0" ? 2 : option.radius }}
                      >
                        {option.monogram}
                      </span>
                    }
                  />
                ))}
              </div>
            </Panel>
          )}

          {stepId === "size" && (
            <Panel
              eyebrow="02 — Dimensions"
              title="Set the scale"
              body="Start from an atelier template, then fine-tune each dimension to your wall. The quote updates as you move."
            >
              <div className="grid gap-2.5">
                {sizeOptions.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => {
                      setSize(option);
                      setSizeNudge({ h: 0, w: 0 });
                    }}
                    className={cn(
                      "flex items-center justify-between rounded-sm border px-4 py-3.5 text-left transition-all duration-300",
                      size.id === option.id
                        ? "border-ink bg-ink text-ivory"
                        : "border-ink/20 hover:border-ink/50",
                    )}
                  >
                    <span className="flex items-center gap-3.5">
                      <Ruler
                        className={cn("size-4", size.id === option.id ? "text-gilt" : "text-ink/50")}
                      />
                      <span>
                        <span className="block text-[14px] font-medium">{option.name}</span>
                        <span
                          className={cn(
                            "block text-[11.5px] tracking-[0.06em] uppercase",
                            size.id === option.id ? "text-ivory/70" : "text-ink/60",
                          )}
                        >
                          {option.note}
                        </span>
                      </span>
                    </span>
                    <span className="text-[12px] tabular-nums">
                      H {option.h} × W {option.w} cm
                    </span>
                  </button>
                ))}
              </div>

              <div className="mt-5 space-y-5 rounded-sm border border-ink/15 bg-parchment/50 p-4">
                <Slider
                  label="Height"
                  value={height}
                  min={90}
                  max={330}
                  onChange={(value) => setSizeNudge((n) => ({ ...n, h: value - size.h }))}
                />
                <Slider
                  label="Width"
                  value={width}
                  min={50}
                  max={Math.round(height * 2.4)}
                  onChange={(value) => setSizeNudge((n) => ({ ...n, w: value - size.w }))}
                />
                <p className="text-[11.5px] leading-5 text-ink/70">
                  Final millimetre dimensions are agreed on the drawing. Overflow
                  beyond these sliders is welcome — just tell the curator.
                </p>
              </div>
            </Panel>
          )}

          {stepId === "frame" && (
            <Panel
              eyebrow="03 — Frame"
              title="Choose a finish"
              body="Every finish is applied by hand. Metal and lacquer are left unlacquered so they age with the room."
            >
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {frames.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setFrame(option)}
                    aria-pressed={frame.id === option.id}
                    className={cn(
                      "group flex flex-col items-start gap-2 rounded-sm border p-3 text-left transition-all duration-300",
                      frame.id === option.id
                        ? "border-ink bg-ink text-ivory"
                        : "border-ink/18 hover:border-ink/50",
                    )}
                  >
                    <span
                      className="size-10 rounded-full shadow-[inset_0_0_0_1px_rgba(0,0,0,0.15)] transition-transform duration-500 group-hover:scale-105"
                      style={{
                        background: `radial-gradient(circle at 30% 26%, ${option.hex}, ${option.edge})`,
                      }}
                    />
                    <span className="text-[12.5px] leading-tight font-medium">
                      {option.name}
                    </span>
                    <span
                      className={cn(
                        "text-[11px] tabular-nums",
                        frame.id === option.id ? "text-gilt" : "text-ink/60",
                      )}
                    >
                      {option.price ? `+${formatPrice(option.price)}` : "Included"}
                    </span>
                  </button>
                ))}
              </div>

              <p className="mt-4 text-[12px] leading-6 text-ink/70">{frame.description}</p>

              <div className="mt-5">
                <p className="eyebrow text-ink/70">Patina</p>
                <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {patinas.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setPatina(option)}
                      className={cn(
                        "rounded-sm border px-2.5 py-2 text-left transition-colors",
                        patina.id === option.id
                          ? "border-ink bg-ink text-ivory"
                          : "border-ink/18 hover:border-ink/50",
                      )}
                    >
                      <span className="block text-[12px] font-medium">{option.name}</span>
                      <span
                        className={cn(
                          "block text-[10.5px]",
                          patina.id === option.id ? "text-ivory/70" : "text-ink/60",
                        )}
                      >
                        {option.note}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </Panel>
          )}

          {stepId === "glass" && (
            <Panel
              eyebrow="04 — Glass"
              title="Choose how it reflects"
              body="This is the decision owners notice longest — warm and patinated, or bright and true."
            >
              <div className="grid gap-2.5">
                {glasses.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setGlass(option)}
                    className={cn(
                      "flex items-center gap-4 rounded-sm border p-3 text-left transition-all duration-300",
                      glass.id === option.id
                        ? "border-ink bg-ink text-ivory"
                        : "border-ink/18 hover:border-ink/50",
                    )}
                  >
                    <span
                      className="size-14 shrink-0 overflow-hidden rounded-sm border border-white/30"
                      style={{ background: option.wash, backgroundColor: "#b9b2a4" }}
                    />
                    <span className="flex-1">
                      <span className="flex items-baseline justify-between gap-2">
                        <span className="text-[13.5px] font-medium">{option.name}</span>
                        <span
                          className={cn(
                            "text-[11px] tabular-nums",
                            glass.id === option.id ? "text-gilt" : "text-ink/60",
                          )}
                        >
                          {option.price ? `+${formatPrice(option.price)}` : "Included"}
                        </span>
                      </span>
                      <span
                        className={cn(
                          "mt-1 block text-[11.5px] leading-5",
                          glass.id === option.id ? "text-ivory/75" : "text-ink/65",
                        )}
                      >
                        {option.description}
                      </span>
                    </span>
                    {glass.id === option.id && <Check className="size-4 shrink-0 text-gilt" />}
                  </button>
                ))}
              </div>

              <div className="mt-5">
                <p className="eyebrow text-ink/70">Edge</p>
                <div className="mt-2.5 grid gap-2">
                  {bevels.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setBevel(option)}
                      className={cn(
                        "flex items-center justify-between gap-3 rounded-sm border px-3 py-2.5 text-left transition-colors",
                        bevel.id === option.id
                          ? "border-gold bg-gold/12"
                          : "border-ink/15 hover:border-ink/40",
                      )}
                    >
                      <span>
                        <span className="block text-[12.5px] font-medium">{option.name}</span>
                        <span className="block text-[11px] text-ink/65">{option.description}</span>
                      </span>
                      <span className="shrink-0 text-[11px] tabular-nums">
                        {option.price ? `+${formatPrice(option.price)}` : "Incl."}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </Panel>
          )}

          {stepId === "detail" && (
            <Panel
              eyebrow="05 — Details"
              title="Light, mount and presence"
              body="How the piece meets the wall — and whether it glows after dark."
            >
              <div>
                <p className="eyebrow text-ink/70">Mounting</p>
                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  {mounts.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setMount(option)}
                      className={cn(
                        "rounded-sm border p-3 text-left transition-colors",
                        mount.id === option.id
                          ? "border-ink bg-ink text-ivory"
                          : "border-ink/18 hover:border-ink/50",
                      )}
                    >
                      <span className="block text-[12.5px] font-medium">{option.name}</span>
                      <span
                        className={cn(
                          "mt-0.5 block text-[11px] leading-4",
                          mount.id === option.id ? "text-ivory/70" : "text-ink/65",
                        )}
                      >
                        {option.description}
                      </span>
                      <span
                        className={cn(
                          "mt-1.5 block text-[11px] tabular-nums",
                          mount.id === option.id ? "text-gilt" : "text-ink/60",
                        )}
                      >
                        {option.price ? `+${formatPrice(option.price)}` : "Included"}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5">
                <p className="eyebrow text-ink/70">Illumination</p>
                <div className="mt-2.5 grid gap-2">
                  {illuminations.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setIllumination(option)}
                      className={cn(
                        "flex items-center justify-between gap-3 rounded-sm border px-3 py-2.5 text-left transition-colors",
                        illumination.id === option.id
                          ? "border-gold bg-gold/12"
                          : "border-ink/15 hover:border-ink/40",
                      )}
                    >
                      <span>
                        <span className="block text-[12.5px] font-medium">{option.name}</span>
                        <span className="block text-[11px] text-ink/65">{option.description}</span>
                      </span>
                      <span className="shrink-0 text-[11px] tabular-nums">
                        {option.price ? `+${formatPrice(option.price)}` : "Incl."}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </Panel>
          )}

          {stepId === "inscription" && (
            <Panel
              eyebrow="06 — Inscription"
              title="Make it yours"
              body="Hand-engraved on a plinth plate and set into the lower frame."
            >
              <button
                type="button"
                onClick={() => setEngravingOn((value) => !value)}
                className={cn(
                  "flex w-full items-center justify-between rounded-sm border px-4 py-3.5 transition-colors",
                  engravingOn ? "border-ink bg-ink text-ivory" : "border-ink/20",
                )}
                aria-pressed={engravingOn}
              >
                <span className="flex items-center gap-3">
                  <span
                    className={cn(
                      "grid size-5 place-items-center rounded border",
                      engravingOn ? "border-gold bg-gold text-ink" : "border-ink/30",
                    )}
                  >
                    {engravingOn && <Check className="size-3" />}
                  </span>
                  <span className="text-[13.5px] font-medium">
                    Add an engraved plinth plate
                  </span>
                </span>
                <span className={cn("text-[12px] tabular-nums", engravingOn ? "text-gilt" : "text-ink/65")}>
                  +{formatPrice(engravingPrice)}
                </span>
              </button>

              {engravingOn && (
                <div className="mt-4">
                  <input
                    value={engraving}
                    onChange={(event) => setEngraving(event.target.value.slice(0, 32))}
                    placeholder="A date, a name, a room"
                    className="field"
                    aria-label="Engraving text"
                  />
                  <p className="mt-1 flex justify-between text-[10.5px] text-ink/55">
                    <span>32 characters · upper and lower case</span>
                    <span>{engraving.length}/32</span>
                  </p>

                  <p className="eyebrow mt-4 text-ink/70">Script</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {scripts.map((option) => (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setScript(option)}
                        className={cn(
                          "rounded-sm border px-3 py-2 font-display text-[13px] transition-colors",
                          option.className,
                          script.id === option.id
                            ? "border-ink bg-ink text-ivory"
                            : "border-ink/18 hover:border-ink/50",
                        )}
                      >
                        Ayena
                      </button>
                    ))}
                  </div>

                  <p className="eyebrow mt-4 text-ink/70">Plaque metal</p>
                  <div className="mt-2 flex gap-2">
                    {plaques.map((option) => (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setPlaque(option)}
                        className={cn(
                          "flex items-center gap-2 rounded-sm border px-3 py-2 text-[11.5px] transition-colors",
                          plaque.id === option.id
                            ? "border-ink bg-ink text-ivory"
                            : "border-ink/18 hover:border-ink/50",
                        )}
                      >
                        <span
                          className="size-3.5 rounded-full ring-1 ring-black/20"
                          style={{ background: option.hex }}
                        />
                        {option.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-5 rounded-sm border border-ink/12 bg-parchment/50 p-4">
                <p className="eyebrow text-ink/70">What happens next</p>
                <ol className="mt-3 space-y-2.5">
                  {[
                    "You reserve the commission with a 25% deposit.",
                    "A curator calls within two working days.",
                    "Elevation drawings arrive within five days.",
                    "Carving begins once you approve — unlimited revisions.",
                  ].map((line, index) => (
                    <li key={line} className="flex gap-3 text-[12px] leading-5 text-ink/75">
                      <span className="font-display text-[12px] text-gold">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {line}
                    </li>
                  ))}
                </ol>
              </div>
            </Panel>
          )}

          {stepId === "review" && (
            <Panel
              eyebrow="07 — Review"
              title="Your commission"
              body="A summary of the brief. Nothing is charged until you and the curator have spoken."
            >
              <dl className="divide-y divide-ink/10 border-y border-ink/15">
                {[
                  ["Silhouette", silhouette.name],
                  ["Dimensions", `${size.name} · H ${height} × W ${width} cm`],
                  ["Frame", frame.name],
                  ["Patina", patina.name],
                  ["Glass", glass.name],
                  ["Edge", bevel.name],
                  ["Mount", mount.name],
                  ["Illumination", illumination.name],
                  ["Inscription", engravingOn && engraving.trim() ? `“${engraving}”` : "None"],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-baseline justify-between gap-4 py-2.5">
                    <dt className="text-[11px] tracking-[0.14em] text-ink/65 uppercase">{label}</dt>
                    <dd className="text-right text-[13px] text-ink">{value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-5 flex items-center justify-between rounded-sm bg-ink px-4 py-3 text-ivory">
                <span className="text-[12px] tracking-[0.14em] uppercase">Total</span>
                <span className="font-display text-[24px] text-gilt tabular-nums">
                  {formatPrice(quote)}
                </span>
              </div>

              <div className="mt-4 flex items-start gap-3 border border-ink/15 p-4">
                <Shield className="mt-0.5 size-4 shrink-0 text-gold" />
                <p className="text-[11.5px] leading-5 text-ink/70">
                  Ten-year structural guarantee · insured white-glove installation ·
                  complimentary scaled placement before a single cut is made.
                </p>
              </div>
            </Panel>
          )}
        </div>

        {/* Step controls */}
        <div className="mt-6 flex items-center justify-between gap-3 border-t border-ink/15 pt-5">
          <button
            type="button"
            onClick={() => go(-1)}
            disabled={stepIndex === 0}
            className="text-[12px] font-medium tracking-[0.14em] uppercase disabled:opacity-35"
          >
            ← Previous
          </button>

          <div className="flex items-center gap-2">
            <span className="mr-1 text-[11px] text-ink/60 tabular-nums">
              {stepIndex + 1}/{STEPS.length}
            </span>
            {stepIndex < STEPS.length - 1 ? (
              <button type="button" onClick={() => go(1)} className="btn btn-outline group">
                Continue
                <ArrowRight className="size-3.5 transition-transform duration-500 group-hover:translate-x-1" />
              </button>
            ) : (
              <button type="button" onClick={addCommission} className="btn btn-gold group">
                {added ? "Reserved" : `Reserve · ${formatPrice(deposit)}`}
                <ArrowRight className="size-3.5 transition-transform duration-500 group-hover:translate-x-1" />
              </button>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes stepIn {
          from { opacity: 0; transform: translate3d(0, 14px, 0); }
          to { opacity: 1; transform: none; }
        }
        @keyframes quotePop {
          0% { opacity: 0.4; transform: translateY(4px) scale(0.98); }
          100% { opacity: 1; transform: none; }
        }
      `}</style>
    </div>
  );
}

function matchLeadTime(mount: { id: string }, light: { id: string }) {
  if (mount.id === "floor") return "14–16 weeks";
  if (light.id !== "none") return "12–14 weeks";
  return "10–12 weeks";
}

function Panel({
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
      <h2 className="mt-2.5 font-display text-[clamp(1.75rem,3.2vw,2.35rem)] leading-tight">
        {title}
      </h2>
      <p className="mt-2 max-w-[520px] text-[13px] leading-[1.8] text-ink/70">{body}</p>
      <div className="mt-5">{children}</div>
    </div>
  );
}

function OptionCard({
  active,
  onClick,
  title,
  description,
  price,
  glyph,
}: {
  active: boolean;
  onClick: () => void;
  title: string;
  description: string;
  price: number;
  glyph: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "group flex items-start gap-3.5 rounded-sm border p-3.5 text-left transition-all duration-300",
        active ? "border-ink bg-ink text-ivory" : "border-ink/18 hover:border-ink/50",
      )}
    >
      <span
        className={cn(
          "mt-0.5 shrink-0 transition-colors",
          active ? "text-gilt" : "text-ink/55 group-hover:text-gold",
        )}
      >
        {glyph}
      </span>
      <span className="flex-1">
        <span className="flex items-baseline justify-between gap-2">
          <span className="text-[13.5px] font-medium">{title}</span>
          <span className={cn("text-[11px] tabular-nums", active ? "text-gilt" : "text-ink/60")}>
            {price ? `+${formatPrice(price)}` : "Incl."}
          </span>
        </span>
        <span
          className={cn(
            "mt-1 block text-[11.5px] leading-5",
            active ? "text-ivory/75" : "text-ink/65",
          )}
        >
          {description}
        </span>
      </span>
    </button>
  );
}

function Slider({
  label,
  value,
  min,
  max,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
}) {
  return (
    <label className="block">
      <span className="flex items-baseline justify-between">
        <span className="text-[11px] font-medium tracking-[0.16em] text-ink/75 uppercase">
          {label}
        </span>
        <span className="font-display text-[18px] tabular-nums">{value} cm</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="atelier-range mt-2 w-full"
        aria-label={`${label} in centimetres`}
      />
    </label>
  );
}
