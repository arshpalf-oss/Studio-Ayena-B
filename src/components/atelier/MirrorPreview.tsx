"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { cn } from "@/lib/utils";
import type { AtelierOption } from "@/data/atelier";
import { Ruler } from "../Icons";

type Silhouette = AtelierOption & { ratio: number; radius: string; monogram: string };
type Frame = AtelierOption & { hex: string; edge: string };
type Glass = AtelierOption & { wash: string };

export type PreviewState = {
  silhouette: Silhouette;
  frame: Frame;
  glass: Glass;
  height: number;
  width: number;
  bevel: string;
  illumination: string;
  engraving: string;
  scriptClass: string;
  plaqueHex: string;
  patina: string;
  mount: string;
  finishNote: string;
};

const SHAPE_PATH: Record<string, string> = {
  radius: "",
};

function radiusFor(id: string) {
  switch (id) {
    case "arch":
      return "50% 50% 3px 3px / 38% 38% 3px 3px";
    case "oval":
      return "50%";
    case "round":
    case "sunburst":
      return "50%";
    case "octagon":
      return "0";
    case "triptych":
      return "50% 50% 3px 3px / 24% 24% 3px 3px";
    case "crest":
      return "3px 3px 6px 6px";
    default:
      return "3px";
  }
}

export default function MirrorPreview({
  state,
  onOpenDimensions,
}: {
  state: PreviewState;
  onOpenDimensions?: () => void;
}) {
  const { silhouette, frame, glass, height, width, bevel, illumination, engraving, scriptClass, plaqueHex, mount } = state;
  const [hover, setHover] = useState(false);
  const [sheen, setSheen] = useState(0);
  const stage = useRef<HTMLDivElement>(null);

  // Light follows the pointer across the glass: the mirror "reflects" you.
  useEffect(() => {
    const node = stage.current;
    if (!node) return;
    const onMove = (event: PointerEvent) => {
      const rect = node.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      setSheen(Math.max(0, Math.min(100, x)));
      node.style.setProperty("--px", `${x}%`);
      node.style.setProperty("--py", `${y}%`);
    };
    node.addEventListener("pointermove", onMove);
    return () => node.removeEventListener("pointermove", onMove);
  }, []);

  const aspect = silhouette.ratio;
  const frameThickness = frame.id === "plaster" ? 22 : frame.id === "gold" ? 18 : 12;

  const glassFilters: Record<string, string> = {
    smoked: "saturate(0.6) brightness(0.55)",
    antique: "sepia(0.28) saturate(0.85) brightness(1.06)",
    clear: "brightness(1.07) contrast(1.05)",
    bevel: "brightness(1.03) contrast(1.04)",
    etched: "brightness(1.0)",
  };

  return (
    <div
      ref={stage}
      className="relative overflow-hidden rounded-sm bg-umber p-6 md:p-8"
      style={{ ["--px" as string]: "50%", ["--py" as string]: "50%" }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {/* Room light */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 opacity-70 transition-opacity duration-700"
          style={{
            background:
              "radial-gradient(120% 90% at 20% 0%, rgba(224,199,149,0.22), transparent 55%), radial-gradient(90% 80% at 90% 100%, rgba(164,121,92,0.25), transparent 60%)",
          }}
        />
      </div>

      <div className="relative flex items-center justify-between">
        <p className="text-[11px] font-medium tracking-[0.22em] text-ivory/85 uppercase">
          Live material preview
        </p>
        <span className="flex items-center gap-1.5 rounded-full border border-gilt/40 bg-ink/40 px-2.5 py-1 text-[10px] tracking-[0.16em] text-gilt uppercase">
          <span className="size-1.5 animate-pulse rounded-full bg-gilt" />
          Atelier
        </span>
      </div>

      {/* The mirror itself */}
      <div className="relative mt-6 grid place-items-center pb-1">
        <div
          className="relative transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            width: `min(78%, ${Math.round((width / Math.max(height, 1)) * 250)}px)`,
            aspectRatio: `${aspect < 1 ? 1 : aspect} / 1`,
            transform: hover ? "scale(1.015)" : "scale(1)",
          }}
        >
          {/* Backlight halo */}
          {illumination === "halo" && (
            <div
              aria-hidden
              className="absolute -inset-8 -z-10 rounded-full opacity-80 blur-2xl transition-opacity duration-700"
              style={{
                background:
                  "radial-gradient(circle, rgba(255,226,170,0.55), rgba(255,196,120,0.15) 55%, transparent 72%)",
              }}
            />
          )}

          {/* Frame */}
          <div
            className="relative h-full w-full overflow-hidden shadow-[0_50px_120px_-30px_rgba(0,0,0,0.95)] transition-all duration-700"
            style={{
              borderRadius: radiusFor(silhouette.id),
              padding: frameThickness,
              background: `linear-gradient(148deg, ${frame.hex} 0%, ${frame.edge} 52%, ${frame.hex} 100%)`,
              boxShadow: `inset 0 0 0 1px rgba(255,255,255,0.14), inset 0 0 22px rgba(0,0,0,0.35), 0 50px 120px -30px rgba(0,0,0,0.95)`,
            }}
          >
            {/* Frame grain */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-25 mix-blend-overlay"
              style={{
                borderRadius: radiusFor(silhouette.id),
                backgroundImage:
                  "repeating-linear-gradient(96deg, rgba(255,255,255,0.35) 0 1px, transparent 1px 4px)",
              }}
            />

            {/* Sunburst rays */}
            {silhouette.id === "sunburst" && (
              <div aria-hidden className="pointer-events-none absolute inset-[-9%]">
                {Array.from({ length: 64 }).map((_, index) => (
                  <span
                    key={index}
                    className="absolute left-1/2 top-1/2 origin-bottom"
                    style={{
                      height: index % 2 === 0 ? "54%" : "46%",
                      width: index % 2 === 0 ? 3 : 1.6,
                      background: `linear-gradient(to top, transparent, ${frame.hex}, ${frame.edge})`,
                      transform: `translate(-50%, -100%) rotate(${index * (360 / 64)}deg)`,
                      borderRadius: 2,
                    }}
                  />
                ))}
              </div>
            )}

            {/* Crest cartouche */}
            {silhouette.id === "crest" && (
              <div
                aria-hidden
                className="absolute left-1/2 top-[-7%] h-[12%] w-[38%] -translate-x-1/2"
                style={{
                  background: `linear-gradient(160deg, ${frame.hex}, ${frame.edge})`,
                  borderRadius: "999px 999px 30% 30%",
                  boxShadow: "0 8px 18px -10px rgba(0,0,0,0.8)",
                }}
              />
            )}

            {/* Glass */}
            <div
              className="relative h-full w-full overflow-hidden"
              style={{ borderRadius: radiusFor(silhouette.id) }}
            >
              <Image
                src="/images/products/chateau-verre.jpg"
                alt="Reflection inside the bespoke mirror preview"
                fill
                sizes="(max-width: 1024px) 78vw, 460px"
                className="object-cover transition-all duration-700"
                style={{
                  objectPosition: `${silhouette.id === "sunburst" ? "50% 42%" : "52% 46%"}`,
                  filter: glassFilters[glass.id] ?? glassFilters.clear,
                  transform: silhouette.id === "sunburst" ? "scale(1.5)" : "scale(1.02)",
                }}
              />

              {/* glass wash */}
              <div
                className="pointer-events-none absolute inset-0 transition-opacity duration-700"
                style={{ background: glass.wash }}
              />

              {/* etched border */}
              {glass.id === "etched" && (
                <div
                  className="pointer-events-none absolute inset-[7%] border border-white/45"
                  style={{ borderRadius: radiusFor(silhouette.id) }}
                >
                  <div className="absolute inset-1 border border-white/25" />
                </div>
              )}

              {/* bevel ring */}
              {bevel !== "none" && (
                <div
                  className={cn(
                    "pointer-events-none absolute inset-0 border-white/30",
                    bevel === "bevel" ? "border-[10px]" : "border-[14px]",
                  )}
                  style={{ borderRadius: radiusFor(silhouette.id) }}
                />
              )}

              {/* pointer sheen */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  opacity: hover ? 0.55 : 0,
                  background: `radial-gradient(220px circle at var(--px) var(--py), rgba(255,255,255,0.32), transparent 70%)`,
                }}
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-white/25 to-transparent transition-transform duration-[1400ms] ease-out"
                style={{ transform: `translateX(${sheen * 2 - 60}%)` }}
              />

              {/* mullions for triptych */}
              {silhouette.id === "triptych" && (
                <>
                  <div className="absolute inset-y-0 left-1/3 w-[4px] bg-gradient-to-b from-white/40 via-white/10 to-white/40" />
                  <div className="absolute inset-y-0 left-2/3 w-[4px] bg-gradient-to-b from-white/40 via-white/10 to-white/40" />
                </>
              )}

              {/* octagon facets */}
              {silhouette.id === "octagon" && (
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(135deg, transparent 49.3%, rgba(247,243,236,0.22) 49.5%, rgba(247,243,236,0.22) 50.5%, transparent 50.7%), linear-gradient(45deg, transparent 49.3%, rgba(247,243,236,0.16) 49.5%, rgba(247,243,236,0.16) 50.5%, transparent 50.7%)",
                  }}
                />
              )}

              {/* sconces */}
              {illumination === "sconce" && (
                <>
                  {[18, 82].map((left) => (
                    <div key={left} className="absolute top-[12%]" style={{ left: `${left}%` }}>
                      <div className="size-2 rounded-full bg-[#ffe6b8] shadow-[0_0_22px_10px_rgba(255,214,150,0.55)]" />
                      <div className="mx-auto h-4 w-px bg-gold/80" />
                    </div>
                  ))}
                </>
              )}

              {/* engraving plaque */}
              {engraving.trim() && (
                <div
                  className="absolute bottom-[5%] left-1/2 -translate-x-1/2 rounded-sm px-3 py-1 backdrop-blur-sm transition-all duration-500"
                  style={{
                    background: `${plaqueHex}dd`,
                    boxShadow: "0 6px 18px -8px rgba(0,0,0,0.8), inset 0 0 0 1px rgba(255,255,255,0.25)",
                  }}
                >
                  <span
                    className={cn(
                      "block max-w-[220px] truncate font-display text-[11px] leading-none text-ink",
                      scriptClass,
                    )}
                  >
                    {engraving}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Reflection beneath (floor pieces only) */}
          {(mount === "easel" || mount === "floor") && (
            <div
              aria-hidden
              className="absolute -left-4 -right-4 h-8 opacity-30 blur-md"
              style={{
                top: "100%",
                background: `linear-gradient(to bottom, ${frame.edge}, transparent)`,
              }}
            />
          )}
          {mount === "floor" && (
            <div
              aria-hidden
              className="absolute left-1/2 top-full h-3 w-[112%] -translate-x-1/2 rounded-[2px]"
              style={{ background: `linear-gradient(to bottom, #4a3527, #211710)` }}
            />
          )}
        </div>
      </div>

      {/* Measurements */}
      <div className="relative mt-7 grid grid-cols-2 gap-2 text-[11px] text-ivory/80">
        <button
          type="button"
          onClick={onOpenDimensions}
          className="flex items-center justify-between border border-ivory/20 bg-ink/30 px-3 py-2 text-left transition-colors hover:border-gilt hover:text-gilt"
        >
          <span className="tabular-nums">
            H {height} × W {width} cm
          </span>
          <Ruler className="size-3.5" />
        </button>
        <span className="border border-ivory/20 bg-ink/30 px-3 py-2 tabular-nums">
          ≈ {Math.max(6, Math.round((height * width) / 1200))} kg
        </span>
        <span className="border border-ivory/20 bg-ink/30 px-3 py-2">{frame.name}</span>
        <span className="border border-ivory/20 bg-ink/30 px-3 py-2">{glass.name}</span>
      </div>

      <p className="relative mt-3 text-center text-[10.5px] tracking-[0.16em] text-ivory/55 uppercase">
        Move across the glass — the light follows you
      </p>
    </div>
  );
}
