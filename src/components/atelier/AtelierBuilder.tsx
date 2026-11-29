"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  addOns,
  basePrice,
  bevels,
  borders,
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
  templates,
  type AddOnId,
  type BorderId,
} from "@/data/atelier";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import { ArrowRight, Check, Clock, Minus, Plus, Ruler, Shield, Sparkle } from "../Icons";
import MirrorModel from "./MirrorModel";

type Mode = "template" | "scratch";

const STEPS = [
  { id: "start", label: "Start", hint: "Template or scratch" },
  { id: "form", label: "Form", hint: "Silhouette & size" },
  { id: "frame", label: "Frame", hint: "Finish, border, patina" },
  { id: "glass", label: "Glass", hint: "Reflection & edge" },
  { id: "extras", label: "Extras", hint: "Storage, light, mounts" },
  { id: "inscription", label: "Words", hint: "Inscription" },
  { id: "review", label: "Review", hint: "Your brief" },
] as const;

type StepId = (typeof STEPS)[number]["id"];

const byId = <T extends { id: string }>(list: T[], id: string) =>
  list.find((entry) => entry.id === id) ?? list[0];

export default function AtelierBuilder({ initialTemplateId }: { initialTemplateId?: string }) {
  const { addLine, openCart } = useCart();
  const [requested, setRequested] = useState<string | undefined>(initialTemplateId);

  // A ?template= deep link seeds the whole brief and jumps straight to Form.
  const seed = (templates.find((entry) => entry.id === requested) ?? templates[0]).config;
  const seeded = templates.find((entry) => entry.id === requested);

  const [mode, setMode] = useState<Mode>("template");
  const [templateId, setTemplateId] = useState(seeded?.id ?? templates[0].id);
  const [stepId, setStepId] = useState<StepId>(seeded ? "form" : "start");

  const [silhouetteId, setSilhouetteId] = useState(seed.silhouetteId);
  const [sizeId, setSizeId] = useState(seed.sizeId);
  const [height, setHeight] = useState(byId(sizeOptions, seed.sizeId).h);
  const [width, setWidth] = useState(byId(sizeOptions, seed.sizeId).w);
  const [frameId, setFrameId] = useState(seed.frameId);
  const [glassId, setGlassId] = useState(seed.glassId);
  const [bevelId, setBevelId] = useState(seed.bevelId);
  const [mountId, setMountId] = useState(seed.mountId);
  const [illuminationId, setIlluminationId] = useState(seed.illuminationId);
  const [patinaId, setPatinaId] = useState(seed.patinaId);
  const [plaqueId, setPlaqueId] = useState(seed.plaqueId);
  const [borderId, setBorderId] = useState<BorderId>(seed.borderId);
  const [selectedAddOns, setSelectedAddOns] = useState<AddOnId[]>([...seed.addOns]);
  const [scriptId, setScriptId] = useState(scripts[0].id);
  const [engraving, setEngraving] = useState("");
  const [engravingOn, setEngravingOn] = useState(false);
  const [added, setAdded] = useState(false);

  const silhouette = byId(silhouettes, silhouetteId);
  const size = byId(sizeOptions, sizeId);
  const frame = byId(frames, frameId);
  const glass = byId(glasses, glassId);
  const bevel = byId(bevels, bevelId);
  const mount = byId(mounts, mountId);
  const illumination = byId(illuminations, illuminationId);
  const patina = byId(patinas, patinaId);
  const plaque = byId(plaques, plaqueId);
  const border = byId(borders, borderId);
  const script = byId(scripts, scriptId);
  const template = templates.find((entry) => entry.id === templateId) ?? templates[0];

  const stepIndex = STEPS.findIndex((step) => step.id === stepId);

  const addOnTotal = selectedAddOns.reduce(
    (sum, id) => sum + (addOns.find((entry) => entry.id === id)?.price ?? 0),
    0,
  );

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
      border.price +
      addOnTotal +
      (engravingOn && engraving.trim() ? engravingPrice : 0);
    const areaFactor = (height * width) / (sizeOptions[1].h * sizeOptions[1].w);
    return Math.round(parts * areaFactor * patina.adjust);
  }, [
    silhouette, frame, glass, bevel, mount, illumination, plaque, border,
    addOnTotal, engravingOn, engraving, height, width, patina,
  ]);

  const deposit = Math.round(quote * 0.25);
  const leadWeeks =
    mount.id === "floor" ? "14–16 weeks" : illumination.id !== "none" ? "12–14 weeks" : "10–12 weeks";

  const applyTemplate = (id: string) => {
    setRequested(id);
    applyById(id);
  };

  const startScratch = () => {
    setMode("scratch");
    setSilhouetteId("arch");
    setSizeId("salon");
    setHeight(180);
    setWidth(100);
    setFrameId("gold");
    setGlassId("antique");
    setBevelId("bevel");
    setMountId("cleat");
    setIlluminationId("none");
    setPatinaId("matte");
    setPlaqueId("brass");
    setBorderId("bead");
    setSelectedAddOns([]);
    setEngraving("");
    setEngravingOn(false);
    setStepId("form");
  };

  const toggleAddOn = (id: AddOnId) =>
    setSelectedAddOns((current) =>
      current.includes(id) ? current.filter((entry) => entry !== id) : [...current, id],
    );

  const applyById = (id: string) => {
    const next = templates.find((entry) => entry.id === id);
    if (!next) return;
    const c = next.config;
    setTemplateId(id);
    setMode("template");
    setSilhouetteId(c.silhouetteId);
    setSizeId(c.sizeId);
    setHeight(byId(sizeOptions, c.sizeId).h);
    setWidth(byId(sizeOptions, c.sizeId).w);
    setFrameId(c.frameId);
    setGlassId(c.glassId);
    setBevelId(c.bevelId);
    setMountId(c.mountId);
    setIlluminationId(c.illuminationId);
    setPatinaId(c.patinaId);
    setPlaqueId(c.plaqueId);
    setBorderId(c.borderId);
    setSelectedAddOns([...c.addOns]);
    setStepId("form");
  };

  // Gallery cards (and ?template= links) talk to the builder through events,
  // so /atelier never has to read searchParams on the server.
  useEffect(() => {
    const onTemplate = (event: Event) => {
      const id = (event as CustomEvent<string>).detail;
      if (typeof id === "string") {
        setRequested(id);
        applyById(id);
      }
    };
    const onScratch = () => startScratch();
    window.addEventListener("ayena:template", onTemplate);
    window.addEventListener("ayena:scratch", onScratch);
    return () => {
      window.removeEventListener("ayena:template", onTemplate);
      window.removeEventListener("ayena:scratch", onScratch);
    };
  }, []);

  const pickSize = (optionId: string) => {
    const option = byId(sizeOptions, optionId);
    setSizeId(option.id);
    setHeight(option.h);
    setWidth(option.w);
  };

  const clampHeight = (value: number) => {
    setHeight(value);
    if (width > value * 1.9) setWidth(Math.round(value * 1.9));
  };

  const reset = () => {
    startScratch();
  };

  const addCommission = () => {
    addLine({
      productId: `bespoke-${silhouette.id}-${size.id}-${frame.id}-${border.id}`,
      slug: "atelier-commission",
      name:
        mode === "template"
          ? `${template.name} — customised`
          : `Bespoke Commission — ${silhouette.name}`,
      subtitle: `${frame.name} · ${glass.name}`,
      price: quote,
      image: "/images/hero.jpg",
      quantity: 1,
      sizeLabel: `${size.name} · H ${height} × W ${width} cm`,
      finishLabel: `${frame.name} · ${border.name} · ${glass.name} · ${patina.name}`,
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

  const extraCount = selectedAddOns.length + (borderId !== "none" ? 1 : 0) + (illuminationId !== "none" ? 1 : 0);

  return (
    <div className="grid gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
      {/* ================= Model column ================= */}
      <div className="lg:sticky lg:top-24 lg:self-start">
        <div className="mb-2 flex items-center justify-between gap-2">
          <p className="text-[11px] font-medium tracking-[0.2em] text-ink/70 uppercase">
            Live model
          </p>
          <div className="flex items-center gap-1.5">
            {mode === "template" && (
              <span className="rounded-full bg-ink px-2.5 py-1 text-[10px] font-medium tracking-[0.1em] text-ivory uppercase">
                {template.name}
              </span>
            )}
            <span className="rounded-full border border-ink/25 px-2.5 py-1 text-[10px] font-medium tracking-[0.1em] text-ink/70 uppercase">
              {extraCount + 1} layers
            </span>
          </div>
        </div>

        <MirrorModel
          config={{
            silhouetteId: silhouette.id,
            frameId: frame.id,
            glassId: glass.id,
            glassWash: glass.wash,
            frameHex: frame.hex,
            frameEdge: frame.edge,
            height,
            width,
            stageH: 420,
            stageW: 296,
            borderId: border.id,
            addOns: selectedAddOns,
            inscription: engravingOn ? engraving : "",
            scriptClass: script.className,
            plaqueHex: plaque.hex,
            mountId: mount.id,
            showRoom: true,
          }}
        />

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
              <p className="mt-1.5 text-[11px] text-ivory/70">
                25% deposit · {formatPrice(deposit)} to begin drawing
              </p>
            </div>
            <div className="text-right">
              <p className="flex items-center justify-end gap-1.5 text-[11px] tracking-[0.12em] text-ivory/70 uppercase">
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
        <div className="mt-2 flex items-center justify-between">
          <button
            type="button"
            onClick={openCart}
            className="text-[11px] tracking-[0.14em] text-ink/70 uppercase underline underline-offset-4 hover:text-gold"
          >
            View selection
          </button>
          <button
            type="button"
            onClick={reset}
            className="text-[11px] tracking-[0.14em] text-ink/70 uppercase underline underline-offset-4 hover:text-gold"
          >
            Start again
          </button>
        </div>
      </div>

      {/* ================= Controls ================= */}
      <div>
        <div className="no-scrollbar -mx-1 flex snap-x gap-1.5 overflow-x-auto px-1 pb-2">
          {STEPS.map((step, index) => {
            const done = index < stepIndex;
            const active = index === stepIndex;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setStepId(step.id)}
                className={cn(
                  "flex shrink-0 snap-start items-center gap-2 rounded-full border px-3 py-2 transition-all duration-400",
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
                    active ? "bg-gold text-ink" : done ? "bg-gold/25 text-ink" : "border border-ink/25",
                  )}
                >
                  {done ? <Check className="size-3" /> : index + 1}
                </span>
                <span className="text-[11.5px] font-medium tracking-[0.08em] uppercase">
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

        <div key={stepId} className="min-h-[560px] animate-[stepIn_0.45s_cubic-bezier(0.22,1,0.36,1)] pt-6">
          {stepId === "start" && (
            <Panel
              eyebrow="01 — Where to begin"
              title="Start from a built mirror, or from nothing"
              body="Choose one of our six pre-built mirrors to customise, or begin with a blank commission. Everything stays editable either way."
            >
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setMode("template")}
                  className={cn(
                    "rounded-sm border p-3 text-left transition-colors",
                    mode === "template" ? "border-ink bg-ink text-ivory" : "border-ink/20 hover:border-ink/50",
                  )}
                >
                  <Sparkle className={cn("size-4", mode === "template" ? "text-gilt" : "text-gold")} />
                  <span className="mt-2 block text-[13px] font-medium">From a template</span>
                  <span className={cn("mt-0.5 block text-[11.5px] leading-4", mode === "template" ? "text-ivory/70" : "text-ink/65")}>
                    Six signature builds
                  </span>
                </button>
                <button
                  type="button"
                  onClick={startScratch}
                  className={cn(
                    "rounded-sm border p-3 text-left transition-colors",
                    mode === "scratch" ? "border-ink bg-ink text-ivory" : "border-ink/20 hover:border-ink/50",
                  )}
                >
                  <Ruler className={cn("size-4", mode === "scratch" ? "text-gilt" : "text-gold")} />
                  <span className="mt-2 block text-[13px] font-medium">From scratch</span>
                  <span className={cn("mt-0.5 block text-[11.5px] leading-4", mode === "scratch" ? "text-ivory/70" : "text-ink/65")}>
                    Blank commission
                  </span>
                </button>
              </div>

              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {templates.map((entry) => (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => applyTemplate(entry.id)}
                    className={cn(
                      "group flex flex-col overflow-hidden rounded-sm border text-left transition-all duration-300",
                      templateId === entry.id && mode === "template"
                        ? "border-ink shadow-[0_10px_30px_-18px_rgba(15,13,10,0.6)]"
                        : "border-ink/18 hover:border-ink/50",
                    )}
                  >
                    <span className="relative block h-16 w-full" style={{ background: entry.swatch }}>
                      <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/55 to-transparent px-2.5 py-1.5">
                        <span className="text-[9.5px] font-medium tracking-[0.14em] text-ivory/90 uppercase">
                          {entry.pricePattern}
                        </span>
                        {templateId === entry.id && mode === "template" && (
                          <Check className="size-3.5 text-ivory" />
                        )}
                      </span>
                    </span>
                    <span className="flex flex-1 flex-col gap-1 p-3">
                      <span className="flex items-baseline justify-between gap-2">
                        <span className="text-[13px] font-medium">{entry.name}</span>
                        <span className="text-[10px] tracking-[0.1em] text-gold uppercase">Use</span>
                      </span>
                      <span className="text-[11px] leading-4 text-ink/65">{entry.tagline}</span>
                      <span className="mt-1 text-[10.5px] leading-4 text-ink/55">{entry.story}</span>
                    </span>
                  </button>
                ))}
              </div>

              <p className="mt-4 text-[11.5px] leading-5 text-ink/65">
                Templates are real atelier builds — selecting one loads its silhouette,
                frame, border, glass, storage and lighting into the model. Change
                anything; the quote follows.
              </p>
            </Panel>
          )}

          {stepId === "form" && (
            <Panel
              eyebrow="02 — Form"
              title="Silhouette and dimensions"
              body="Each silhouette changes how a room is entered. Then set the exact height and width — the model scales live."
            >
              <div className="grid gap-2.5 sm:grid-cols-2">
                {silhouettes.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setSilhouetteId(option.id)}
                    aria-pressed={silhouette.id === option.id}
                    className={cn(
                      "flex items-start gap-3 rounded-sm border p-3 text-left transition-all duration-300",
                      silhouette.id === option.id
                        ? "border-ink bg-ink text-ivory"
                        : "border-ink/18 hover:border-ink/50",
                    )}
                  >
                    <span
                      className={cn(
                        "mt-0.5 grid size-9 shrink-0 place-items-center border font-display text-base",
                        silhouette.id === option.id ? "border-gilt/50 text-gilt" : "border-ink/20 text-ink/55",
                      )}
                      style={{ borderRadius: option.radius === "0" ? 2 : option.radius }}
                    >
                      {option.monogram}
                    </span>
                    <span className="flex-1">
                      <span className="flex items-baseline justify-between gap-2">
                        <span className="text-[12.5px] font-medium">{option.name}</span>
                        <span className={cn("text-[10.5px] tabular-nums", silhouette.id === option.id ? "text-gilt" : "text-ink/60")}>
                          {option.price ? `+${formatPrice(option.price)}` : "Incl."}
                        </span>
                      </span>
                      <span className={cn("mt-0.5 block text-[11px] leading-4", silhouette.id === option.id ? "text-ivory/70" : "text-ink/65")}>
                        {option.description}
                      </span>
                    </span>
                  </button>
                ))}
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {sizeOptions.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => pickSize(option.id)}
                    className={cn(
                      "rounded-sm border px-2.5 py-2 text-left transition-colors",
                      size.id === option.id ? "border-ink bg-ink text-ivory" : "border-ink/18 hover:border-ink/50",
                    )}
                  >
                    <span className="block text-[12px] font-medium">{option.name}</span>
                    <span className={cn("block text-[10.5px]", size.id === option.id ? "text-ivory/70" : "text-ink/60")}>
                      {option.h} × {option.w} cm
                    </span>
                  </button>
                ))}
              </div>

              <SizeControls
                height={height}
                width={width}
                onHeight={clampHeight}
                onWidth={(value) => setWidth(Math.min(value, Math.round(height * 1.9)))}
              />

              <div className="mt-3 grid grid-cols-2 gap-2">
                <NumberField
                  label="Height (cm)"
                  value={height}
                  min={80}
                  max={340}
                  onChange={clampHeight}
                />
                <NumberField
                  label="Width (cm)"
                  value={width}
                  min={40}
                  max={Math.round(height * 1.9)}
                  onChange={(value) => setWidth(value)}
                />
              </div>
            </Panel>
          )}

          {stepId === "frame" && (
            <Panel
              eyebrow="03 — Frame"
              title="Finish, border and patina"
              body="The frame is where the luxury lives. Choose a metal or wood, then a carved border and how the patina is aged."
            >
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {frames.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setFrameId(option.id)}
                    aria-pressed={frame.id === option.id}
                    className={cn(
                      "flex flex-col items-start gap-1.5 rounded-sm border p-2.5 text-left transition-all duration-300",
                      frame.id === option.id ? "border-ink bg-ink text-ivory" : "border-ink/18 hover:border-ink/50",
                    )}
                  >
                    <span
                      className="size-9 rounded-full shadow-[inset_0_0_0_1px_rgba(0,0,0,0.15)]"
                      style={{ background: `radial-gradient(circle at 30% 26%, ${option.hex}, ${option.edge})` }}
                    />
                    <span className="text-[11.5px] leading-tight font-medium">{option.name}</span>
                    <span className={cn("text-[10.5px] tabular-nums", frame.id === option.id ? "text-gilt" : "text-ink/60")}>
                      {option.price ? `+${formatPrice(option.price)}` : "Incl."}
                    </span>
                  </button>
                ))}
              </div>

              <p className="mt-3 text-[11.5px] leading-5 text-ink/65">{frame.description}</p>

              <p className="eyebrow mt-5 text-ink/70">Carved border</p>
              <div className="mt-2 grid gap-1.5">
                {borders.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setBorderId(option.id)}
                    className={cn(
                      "flex items-center justify-between gap-3 rounded-sm border px-3 py-2 text-left transition-colors",
                      border.id === option.id ? "border-gold bg-gold/12" : "border-ink/15 hover:border-ink/40",
                    )}
                  >
                    <span>
                      <span className="block text-[12px] font-medium">{option.name}</span>
                      <span className="block text-[10.5px] text-ink/65">{option.description}</span>
                    </span>
                    <span className="shrink-0 text-[10.5px] tabular-nums">
                      {option.price ? `+${formatPrice(option.price)}` : "Incl."}
                    </span>
                  </button>
                ))}
              </div>

              <p className="eyebrow mt-5 text-ink/70">Patina</p>
              <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {patinas.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setPatinaId(option.id)}
                    className={cn(
                      "rounded-sm border px-2.5 py-2 text-left transition-colors",
                      patina.id === option.id ? "border-ink bg-ink text-ivory" : "border-ink/18 hover:border-ink/50",
                    )}
                  >
                    <span className="block text-[11.5px] font-medium">{option.name}</span>
                    <span className={cn("block text-[10px]", patina.id === option.id ? "text-ivory/70" : "text-ink/60")}>
                      {option.note}
                    </span>
                  </button>
                ))}
              </div>
            </Panel>
          )}

          {stepId === "glass" && (
            <Panel
              eyebrow="04 — Glass"
              title="Reflection and edge"
              body="This is the decision owners notice longest — warm and patinated, or bright and true."
            >
              <div className="grid gap-2">
                {glasses.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setGlassId(option.id)}
                    className={cn(
                      "flex items-center gap-3.5 rounded-sm border p-2.5 text-left transition-all duration-300",
                      glass.id === option.id ? "border-ink bg-ink text-ivory" : "border-ink/18 hover:border-ink/50",
                    )}
                  >
                    <span
                      className="size-12 shrink-0 overflow-hidden rounded-sm border border-white/30"
                      style={{ background: option.wash, backgroundColor: "#b9b2a4" }}
                    />
                    <span className="flex-1">
                      <span className="flex items-baseline justify-between gap-2">
                        <span className="text-[13px] font-medium">{option.name}</span>
                        <span className={cn("text-[10.5px] tabular-nums", glass.id === option.id ? "text-gilt" : "text-ink/60")}>
                          {option.price ? `+${formatPrice(option.price)}` : "Incl."}
                        </span>
                      </span>
                      <span className={cn("mt-0.5 block text-[11px] leading-4", glass.id === option.id ? "text-ivory/70" : "text-ink/65")}>
                        {option.description}
                      </span>
                    </span>
                  </button>
                ))}
              </div>

              <p className="eyebrow mt-5 text-ink/70">Edge</p>
              <div className="mt-2 grid gap-1.5">
                {bevels.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setBevelId(option.id)}
                    className={cn(
                      "flex items-center justify-between gap-3 rounded-sm border px-3 py-2 text-left transition-colors",
                      bevel.id === option.id ? "border-gold bg-gold/12" : "border-ink/15 hover:border-ink/40",
                    )}
                  >
                    <span>
                      <span className="block text-[12px] font-medium">{option.name}</span>
                      <span className="block text-[10.5px] text-ink/65">{option.description}</span>
                    </span>
                    <span className="shrink-0 text-[10.5px] tabular-nums">
                      {option.price ? `+${formatPrice(option.price)}` : "Incl."}
                    </span>
                  </button>
                ))}
              </div>
            </Panel>
          )}

          {stepId === "extras" && (
            <Panel
              eyebrow="05 — Extras"
              title="Storage, light and mounting"
              body="Add function behind and around the glass. Everything you switch on appears on the model immediately."
            >
              {(["Storage", "Lighting", "Details"] as const).map((group) => (
                <div key={group} className="mb-4">
                  <p className="eyebrow text-ink/70">{group}</p>
                  <div className="mt-2 grid gap-1.5 sm:grid-cols-2">
                    {addOns
                      .filter((entry) => entry.group === group)
                      .map((option) => {
                        const active = selectedAddOns.includes(option.id);
                        return (
                          <button
                            key={option.id}
                            type="button"
                            onClick={() => toggleAddOn(option.id)}
                            aria-pressed={active}
                            className={cn(
                              "flex items-start justify-between gap-2 rounded-sm border px-3 py-2 text-left transition-colors",
                              active ? "border-ink bg-ink text-ivory" : "border-ink/18 hover:border-ink/50",
                            )}
                          >
                            <span>
                              <span className="flex items-center gap-1.5 text-[12px] font-medium">
                                {option.name}
                                {active && <Check className="size-3 text-gilt" />}
                              </span>
                              <span className={cn("block text-[10.5px] leading-4", active ? "text-ivory/70" : "text-ink/65")}>
                                {option.description}
                              </span>
                            </span>
                            <span className={cn("shrink-0 text-[10.5px] tabular-nums", active ? "text-gilt" : "text-ink/60")}>
                              +{formatPrice(option.price)}
                            </span>
                          </button>
                        );
                      })}
                  </div>
                </div>
              ))}

              <p className="eyebrow text-ink/70">Mounting</p>
              <div className="mt-2 grid grid-cols-2 gap-1.5">
                {mounts.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setMountId(option.id)}
                    className={cn(
                      "rounded-sm border p-2.5 text-left transition-colors",
                      mount.id === option.id ? "border-ink bg-ink text-ivory" : "border-ink/18 hover:border-ink/50",
                    )}
                  >
                    <span className="block text-[12px] font-medium">{option.name}</span>
                    <span className={cn("block text-[10.5px] leading-4", mount.id === option.id ? "text-ivory/70" : "text-ink/65")}>
                      {option.description}
                    </span>
                    <span className={cn("mt-1 block text-[10.5px] tabular-nums", mount.id === option.id ? "text-gilt" : "text-ink/60")}>
                      {option.price ? `+${formatPrice(option.price)}` : "Incl."}
                    </span>
                  </button>
                ))}
              </div>

              <p className="eyebrow mt-5 text-ink/70">Illumination</p>
              <div className="mt-2 grid gap-1.5">
                {illuminations.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setIlluminationId(option.id)}
                    className={cn(
                      "flex items-center justify-between gap-3 rounded-sm border px-3 py-2 text-left transition-colors",
                      illumination.id === option.id ? "border-gold bg-gold/12" : "border-ink/15 hover:border-ink/40",
                    )}
                  >
                    <span>
                      <span className="block text-[12px] font-medium">{option.name}</span>
                      <span className="block text-[10.5px] text-ink/65">{option.description}</span>
                    </span>
                    <span className="shrink-0 text-[10.5px] tabular-nums">
                      {option.price ? `+${formatPrice(option.price)}` : "Incl."}
                    </span>
                  </button>
                ))}
              </div>
            </Panel>
          )}

          {stepId === "inscription" && (
            <Panel
              eyebrow="06 — Words"
              title="Inscription and plaque"
              body="Hand-engraved on a plinth plate and set into the lower frame. The text appears on the model."
            >
              <button
                type="button"
                onClick={() => setEngravingOn((value) => !value)}
                className={cn(
                  "flex w-full items-center justify-between rounded-sm border px-3.5 py-3 transition-colors",
                  engravingOn ? "border-ink bg-ink text-ivory" : "border-ink/20",
                )}
                aria-pressed={engravingOn}
              >
                <span className="flex items-center gap-2.5">
                  <span
                    className={cn(
                      "grid size-5 place-items-center rounded border",
                      engravingOn ? "border-gold bg-gold text-ink" : "border-ink/30",
                    )}
                  >
                    {engravingOn && <Check className="size-3" />}
                  </span>
                  <span className="text-[13px] font-medium">Add an engraved plinth plate</span>
                </span>
                <span className={cn("text-[11.5px] tabular-nums", engravingOn ? "text-gilt" : "text-ink/65")}>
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
                        onClick={() => setScriptId(option.id)}
                        className={cn(
                          "rounded-sm border px-3 py-2 font-display text-[13px] transition-colors",
                          option.className,
                          script.id === option.id ? "border-ink bg-ink text-ivory" : "border-ink/18 hover:border-ink/50",
                        )}
                      >
                        Ayena
                      </button>
                    ))}
                  </div>

                  <p className="eyebrow mt-4 text-ink/70">Plaque metal</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {plaques.map((option) => (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setPlaqueId(option.id)}
                        className={cn(
                          "flex items-center gap-2 rounded-sm border px-3 py-2 text-[11.5px] transition-colors",
                          plaque.id === option.id ? "border-ink bg-ink text-ivory" : "border-ink/18 hover:border-ink/50",
                        )}
                      >
                        <span className="size-3.5 rounded-full ring-1 ring-black/20" style={{ background: option.hex }} />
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
              title={mode === "template" ? `Your ${template.name}` : "Your commission"}
              body="A summary of the brief. Nothing is charged until you and the curator have spoken."
            >
              <dl className="divide-y divide-ink/10 border-y border-ink/15">
                {[
                  ["Starting point", mode === "template" ? `${template.name} (template)` : "From scratch"],
                  ["Silhouette", silhouette.name],
                  ["Dimensions", `${size.name} · H ${height} × W ${width} cm`],
                  ["Frame", frame.name],
                  ["Border", border.name],
                  ["Patina", patina.name],
                  ["Glass", glass.name],
                  ["Edge", bevel.name],
                  ["Mount", mount.name],
                  ["Illumination", illumination.name],
                  [
                    "Add-ons",
                    selectedAddOns.length
                      ? selectedAddOns
                          .map((id) => addOns.find((entry) => entry.id === id)?.name ?? id)
                          .join(", ")
                      : "None",
                  ],
                  ["Inscription", engravingOn && engraving.trim() ? `“${engraving}”` : "None"],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-baseline justify-between gap-4 py-2.5">
                    <dt className="shrink-0 text-[11px] tracking-[0.14em] text-ink/65 uppercase">{label}</dt>
                    <dd className="text-right text-[12.5px] text-ink">{value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-5 flex items-center justify-between rounded-sm bg-ink px-4 py-3 text-ivory">
                <span className="text-[12px] tracking-[0.14em] uppercase">Total</span>
                <span className="font-display text-[24px] text-gilt tabular-nums">{formatPrice(quote)}</span>
              </div>

              <div className="mt-4 flex items-start gap-3 border border-ink/15 p-4">
                <Shield className="mt-0.5 size-4 shrink-0 text-gold" />
                <p className="text-[11.5px] leading-5 text-ink/70">
                  Ten-year structural guarantee · insured white-glove installation ·
                  complimentary scaled placement before a single cut is made.
                </p>
              </div>

              <p className="mt-3 text-[11px] leading-5 text-ink/60">
                Want to compare against the catalogue?{" "}
                <Link href="/shop" className="underline underline-offset-4 hover:text-gold">
                  Browse ten finished mirrors
                </Link>
                .
              </p>
            </Panel>
          )}
        </div>

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-ink/15 pt-5">
          <button
            type="button"
            onClick={() => go(-1)}
            disabled={stepIndex <= 0}
            className="text-[12px] font-medium tracking-[0.14em] uppercase disabled:opacity-35"
          >
            ← Back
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
          from { opacity: 0; transform: translate3d(0, 12px, 0); }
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

/* ---------------- Controls ---------------- */

function SizeControls({
  height,
  width,
  onHeight,
  onWidth,
}: {
  height: number;
  width: number;
  onHeight: (value: number) => void;
  onWidth: (value: number) => void;
}) {
  return (
    <div className="mt-4 space-y-5 rounded-sm border border-ink/15 bg-parchment/50 p-4">
      <div>
        <div className="flex items-baseline justify-between">
          <span className="text-[11px] font-medium tracking-[0.16em] text-ink/75 uppercase">
            Height
          </span>
          <span className="font-display text-[18px] tabular-nums">{height} cm</span>
        </div>
        <div className="mt-1.5 flex items-center gap-2">
          <button
            type="button"
            onClick={() => onHeight(Math.max(80, height - 5))}
            aria-label="Decrease height"
            className="grid size-8 shrink-0 place-items-center rounded-full border border-ink/25 transition-colors hover:bg-ink hover:text-ivory"
          >
            <Minus className="size-3" />
          </button>
          <input
            type="range"
            min={80}
            max={340}
            step={5}
            value={height}
            onChange={(event) => onHeight(Number(event.target.value))}
            className="atelier-range w-full"
            aria-label="Height in centimetres"
          />
          <button
            type="button"
            onClick={() => onHeight(Math.min(340, height + 5))}
            aria-label="Increase height"
            className="grid size-8 shrink-0 place-items-center rounded-full border border-ink/25 transition-colors hover:bg-ink hover:text-ivory"
          >
            <Plus className="size-3" />
          </button>
        </div>
      </div>

      <div>
        <div className="flex items-baseline justify-between">
          <span className="text-[11px] font-medium tracking-[0.16em] text-ink/75 uppercase">
            Width
          </span>
          <span className="font-display text-[18px] tabular-nums">{width} cm</span>
        </div>
        <div className="mt-1.5 flex items-center gap-2">
          <button
            type="button"
            onClick={() => onWidth(Math.max(40, width - 5))}
            aria-label="Decrease width"
            className="grid size-8 shrink-0 place-items-center rounded-full border border-ink/25 transition-colors hover:bg-ink hover:text-ivory"
          >
            <Minus className="size-3" />
          </button>
          <input
            type="range"
            min={40}
            max={Math.round(height * 2.4)}
            step={5}
            value={width}
            onChange={(event) => onWidth(Number(event.target.value))}
            className="atelier-range w-full"
            aria-label="Width in centimetres"
          />
          <button
            type="button"
            onClick={() => onWidth(Math.min(Math.round(height * 2.4), width + 5))}
            aria-label="Increase width"
            className="grid size-8 shrink-0 place-items-center rounded-full border border-ink/25 transition-colors hover:bg-ink hover:text-ivory"
          >
            <Plus className="size-3" />
          </button>
        </div>
      </div>

      <p className="text-[11px] leading-5 text-ink/65">
        Real proportions are drawn to scale on the model. Exact millimetres are
        confirmed on the drawing — anything outside these sliders is welcome.
      </p>
    </div>
  );
}

function NumberField({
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
  const [draft, setDraft] = useState(String(value));
  const commit = (raw: string) => {
    const parsed = Number(raw.replace(/[^\d]/g, ""));
    if (!Number.isFinite(parsed) || parsed <= 0) {
      setDraft(String(value));
      return;
    }
    const clamped = Math.min(max, Math.max(min, Math.round(parsed)));
    onChange(clamped);
    setDraft(String(clamped));
  };

  return (
    <label className="block">
      <span className="label">{label}</span>
      <input
        value={draft}
        onChange={(event) => setDraft(event.target.value.replace(/[^\d]/g, "").slice(0, 3))}
        onBlur={(event) => commit(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter") commit((event.target as HTMLInputElement).value);
        }}
        inputMode="numeric"
        className="field text-[15px] tabular-nums"
        aria-label={label}
        placeholder={`${min}–${max}`}
      />
      <span className="mt-1 block text-[10px] text-ink/55 tabular-nums">
        {min}–{max} cm · shown as {value} cm
      </span>
    </label>
  );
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
      <h2 className="mt-2.5 font-display text-[clamp(1.7rem,3.1vw,2.3rem)] leading-tight">
        {title}
      </h2>
      <p className="mt-2 max-w-[520px] text-[13px] leading-[1.8] text-ink/70">{body}</p>
      <div className="mt-5">{children}</div>
    </div>
  );
}
