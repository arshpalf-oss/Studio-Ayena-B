"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { cn } from "@/lib/utils";
import type { AddOnId, BorderId } from "@/data/atelier";

export type ModelConfig = {
  silhouetteId: string;
  frameId: string;
  glassId: string;
  glassWash: string;
  frameHex: string;
  frameEdge: string;
  height: number;
  width: number;
  /** Pixel envelope the plate is fitted into. */
  stageH?: number;
  stageW?: number;
  borderId: BorderId;
  addOns: AddOnId[];
  inscription: string;
  scriptClass: string;
  plaqueHex: string;
  mountId: string;
  showRoom: boolean;
};

/**
 * Space the model may occupy, in screen pixels, before the real aspect ratio is
 * applied. Generous enough that a Monumental piece fills the stage while a
 * Petite one still reads clearly.
 */
const AREA_W = 232;
const AREA_H = 340;

/** Overall shape of the plate. */
const RADII: Record<string, string> = {
  arch: "50% 50% 4px 4px / 42% 42% 4px 4px",
  oval: "50%",
  round: "50%",
  sunburst: "50%",
  octagon: "0",
  triptych: "50% 50% 4px 4px / 26% 26% 4px 4px",
  crest: "4px 4px 8px 8px",
  rectangle: "4px",
};
function plateRadius(id: string) {
  return RADII[id] ?? "4px";
}

export function modelBox(height: number, width: number, maxW = AREA_W, maxH = AREA_H) {
  const ratio = width / Math.max(height, 1);
  // Fit the real-world aspect inside maxW × maxH without distortion.
  let w = maxW;
  let h = w / ratio;
  if (h > maxH) {
    h = maxH;
    w = h * ratio;
  }
  return { w: Math.round(w), h: Math.round(h) };
}

export default function MirrorModel({ config }: { config: ModelConfig }) {
  const {
    silhouetteId,
    glassId,
    glassWash,
    frameHex,
    frameEdge,
    height,
    width,
    stageH,
    stageW,
    borderId,
    addOns,
    inscription,
    scriptClass,
    plaqueHex,
    mountId,
  } = config;

  const has = (id: AddOnId) => addOns.includes(id);
  // Fit the true aspect inside the stage, then scale the piece up so a
  // Monumental mirror reads larger than a Petite one — the size slider is
  // visible as well as measurable.
  const fit = modelBox(height, width, stageW ?? AREA_W, stageH ?? AREA_H);
  const scale =
    0.5 + 0.5 * Math.sqrt(Math.min(1, (height * width) / (290 * 170)));
  const box = {
    w: Math.round(fit.w * scale),
    h: Math.round(fit.h * scale),
    area: fit,
  };
  const stage = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const node = stage.current;
    if (!node) return;
    const onMove = (event: PointerEvent) => {
      const rect = node.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      node.style.setProperty("--px", `${px * 100}%`);
      node.style.setProperty("--py", `${py * 100}%`);
      setTilt({ x: (px - 0.5) * 7, y: (0.5 - py) * 7 });
    };
    node.addEventListener("pointermove", onMove);
    return () => node.removeEventListener("pointermove", onMove);
  }, []);

  const light = lighten(frameHex);
  const frameThickness = frameHex === "#e2d5bf" ? 24 : borderId === "crest" ? 26 : 16;
  const hasSconces = addOns.includes("sconces") || addOns.includes("lights");
  const radius = plateRadius(silhouetteId);
  const lit = hasSconces || has("led");

  return (
    <div
      ref={stage}
      className="relative flex min-h-[430px] items-center justify-center overflow-hidden rounded-sm bg-umber px-4 py-7 md:min-h-[500px]"
      style={{
        ["--px" as string]: "50%",
        ["--py" as string]: "50%",
        perspective: "1400px",
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => {
        setHover(false);
        setTilt({ x: 0, y: 0 });
      }}
    >
      {/* Scaled room: a metre rule and a doorway give the piece its size */}
      <ScaleReference box={fit} />

      {/* Room atmosphere */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(110% 80% at 18% 0%, rgba(224,199,149,0.24), transparent 55%), radial-gradient(90% 80% at 92% 100%, rgba(164,121,92,0.28), transparent 62%)",
        }}
      />
      {config.showRoom && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[22%]"
          style={{
            background:
              "linear-gradient(to bottom, rgba(58,43,27,0.75), rgba(34,25,17,0.92))",
          }}
        >
          <div className="absolute inset-x-6 top-0 h-px bg-white/12" />
        </div>
      )}

      <div
        className="relative flex flex-col items-center"
        style={{
          transform: hover
            ? `rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`
            : "rotateX(0deg) rotateY(0deg)",
          transition: "transform 0.5s cubic-bezier(0.22,1,0.36,1)",
          transformStyle: "preserve-3d",
        }}
      >
        {/* halo backlight */}
        {(has("led") || glassId === "smoked") && (
          <div
            aria-hidden
            className="absolute -inset-8 -z-10 rounded-[40%] blur-2xl"
            style={{
              background:
                "radial-gradient(circle, rgba(255,228,180,0.55), rgba(255,196,120,0.18) 55%, transparent 74%)",
            }}
          />
        )}

        <div
          className="relative"
          style={{
            width: box.w,
            height: box.h,
            transition: "width 0.45s cubic-bezier(0.22,1,0.36,1), height 0.45s cubic-bezier(0.22,1,0.36,1)",
          }}
        >
          {/* Wall sconces flanking the piece */}
          {addOns.includes("sconces") && (
            <>
              {[-1, 1].map((side) => (
                <div
                  key={side}
                  aria-hidden
                  className="absolute top-[14%] flex flex-col items-center"
                  style={{
                    [side === -1 ? "right" : "left"]: "100%",
                    marginInline: 14,
                  }}
                >
                  <span className="size-3 rounded-full bg-[#ffe9c2] shadow-[0_0_26px_12px_rgba(255,214,150,0.55)]" />
                  <span className="mt-1 h-5 w-[2px] bg-[#b99653]" />
                  <span className="h-1.5 w-6 rounded-full bg-[#8c6f39]" />
                </div>
              ))}
            </>
          )}

          {/* Frame */}
          <div
            className="relative h-full w-full"
            style={{
              borderRadius: radius,
              padding: frameThickness,
              background: `linear-gradient(148deg, ${frameHex} 0%, ${frameEdge} 52%, ${frameHex} 100%)`,
              boxShadow: `inset 0 0 0 1px rgba(255,255,255,0.16), inset 0 0 26px rgba(0,0,0,0.4), 0 46px 90px -34px rgba(0,0,0,0.95)`,
              transition: "padding 0.5s cubic-bezier(0.22,1,0.36,1)",
            }}
          >
            <BorderLayer
              borderId={borderId}
              frameHex={frameHex}
              frameEdge={frameEdge}
              light={light}
              radius={radius}
            />

            {/* Glass */}
            <div
              className="relative h-full w-full overflow-hidden"
              style={{ borderRadius: radius }}
            >
              <Image
                src="/images/products/chateau-verre.jpg"
                alt=""
                fill
                sizes="(max-width: 1024px) 70vw, 340px"
                className="object-cover"
                style={{
                  objectPosition: silhouetteId === "sunburst" ? "50% 40%" : "52% 46%",
                  filter:
                    glassId === "smoked"
                      ? "saturate(0.55) brightness(0.52)"
                      : glassId === "antique"
                        ? "sepia(0.28) saturate(0.85) brightness(1.06)"
                        : "brightness(1.05) contrast(1.04)",
                  transform: silhouetteId === "sunburst" ? "scale(1.55)" : "scale(1.02)",
                }}
              />
              <div className="pointer-events-none absolute inset-0" style={{ background: glassWash }} />

              {/* etched border */}
              {glassId === "etched" && (
                <div
                  className="pointer-events-none absolute inset-[8%] border border-white/50"
                  style={{ borderRadius: radius }}
                >
                  <div className="absolute inset-1.5 border border-white/25" />
                </div>
              )}

              {/* etched monogram */}
              {has("etched") && (
                <div className="absolute inset-x-0 top-[10%] flex flex-col items-center">
                  <span className="font-display text-[22px] leading-none tracking-[0.2em] text-white/85">
                    A
                  </span>
                  <span className="mt-0.5 h-[6px] w-10 rounded-full border-t border-white/50" />
                </div>
              )}

              {/* clock insert in the crest */}
              {has("clock") && (
                <div className="absolute left-1/2 top-[-3%] -translate-x-1/2">
                  <div className="grid size-9 place-items-center rounded-full border border-white/40 bg-ivory/25 backdrop-blur-sm">
                    <span className="relative block size-6 rounded-full border border-ivory/80">
                      <span className="absolute left-1/2 top-1/2 h-2 w-px origin-bottom -translate-x-1/2 -translate-y-full bg-ivory" />
                      <span
                        className="absolute left-1/2 top-1/2 h-2.5 w-px origin-bottom -translate-x-1/2 -translate-y-full bg-ivory"
                        style={{ transform: "translate(-50%,-100%) rotate(90deg)" }}
                      />
                    </span>
                  </div>
                </div>
              )}

              {/* sheen follows the pointer */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 transition-opacity duration-500"
                style={{
                  opacity: hover ? 0.6 : 0.25,
                  background:
                    "radial-gradient(200px circle at var(--px) var(--py), rgba(255,255,255,0.34), transparent 68%)",
                }}
              />

              {silhouetteId === "triptych" && (
                <>
                  <div className="absolute inset-y-0 left-1/3 w-[3px] bg-gradient-to-b from-white/50 via-white/15 to-white/50" />
                  <div className="absolute inset-y-0 left-2/3 w-[3px] bg-gradient-to-b from-white/50 via-white/15 to-white/50" />
                </>
              )}
              {silhouetteId === "octagon" && (
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(135deg, transparent 49.3%, rgba(247,243,236,0.24) 49.5%, rgba(247,243,236,0.24) 50.5%, transparent 50.7%), linear-gradient(45deg, transparent 49.3%, rgba(247,243,236,0.16) 49.5%, rgba(247,243,236,0.16) 50.5%, transparent 50.7%)",
                  }}
                />
              )}

              {/* floating glass shelves */}
              {has("glassShelf") && (
                <>
                  {[34, 62].map((top) => (
                    <div
                      key={top}
                      className="pointer-events-none absolute inset-x-[10%]"
                      style={{ top: `${top}%` }}
                    >
                      <div className="h-[3px] rounded-full bg-gradient-to-r from-white/20 via-white/70 to-white/20 shadow-[0_6px_12px_-6px_rgba(0,0,0,0.7)]" />
                    </div>
                  ))}
                </>
              )}

              {/* frame lighting strip */}
              {has("lights") && (
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    boxShadow: "inset 0 0 34px 6px rgba(255,222,164,0.45)",
                  }}
                />
              )}

              {/* inscription plaque */}
              {inscription.trim() && (
                <div
                  className="absolute bottom-[6%] left-1/2 -translate-x-1/2 rounded-sm px-3 py-1"
                  style={{
                    background: `${plaqueHex}e6`,
                    boxShadow:
                      "0 6px 18px -8px rgba(0,0,0,0.8), inset 0 0 0 1px rgba(255,255,255,0.25)",
                  }}
                >
                  <span
                    className={cn(
                      "block max-w-[190px] truncate font-display text-[11px] leading-none text-ink",
                      scriptClass,
                    )}
                  >
                    {inscription}
                  </span>
                </div>
              )}

              {/* vanity tray inside the base */}
              {has("tray") && (
                <div className="absolute inset-x-[16%] bottom-[3%] h-2 rounded-full bg-gradient-to-b from-[#d9b877] to-[#8c6f39] shadow-inner" />
              )}
            </div>
          </div>

          {/* beaded hooks on the frame edge */}
          {has("hooks") && (
            <>
              {[30, 50, 70].map((top) => (
                <span
                  key={top}
                  aria-hidden
                  className="absolute right-[-10px] size-2.5 rounded-full border border-white/40"
                  style={{
                    top: `${top}%`,
                    background: `radial-gradient(circle at 35% 30%, ${frameHex}, ${frameEdge})`,
                  }}
                />
              ))}
            </>
          )}

          {/* lower display shelf */}
          {has("shelf") && (
            <div className="absolute inset-x-[-6%] top-full">
              <div className="h-2.5 rounded-[2px] bg-gradient-to-b from-[#f2ece1] to-[#cfc4b1] shadow-lg" />
              <div className="mx-2 h-1 bg-black/30 blur-sm" />
            </div>
          )}

          {/* jewellery drawer */}
          {has("drawer") && (
            <div className="absolute inset-x-[8%] top-[calc(100%+6px)]">
              <div className="flex h-7 items-center justify-center rounded-[3px] border border-black/25 bg-gradient-to-b from-[#3b2f24] to-[#241d15] shadow-lg">
                <span className="h-1 w-8 rounded-full bg-[#c9a96e]" />
              </div>
            </div>
          )}

          {/* cabinet stores */}
          {has("storage") && (
            <>
              {[-1, 1].map((side) => (
                <div
                  key={side}
                  aria-hidden
                  className="absolute top-[6%] h-[88%] w-3 rounded-sm"
                  style={{
                    [side === -1 ? "right" : "left"]: `calc(100% + ${frameThickness * 0.55}px)`,
                    background: `linear-gradient(${side === -1 ? "90deg" : "270deg"}, ${frameEdge}, transparent)`,
                    opacity: 0.85,
                  }}
                />
              ))}
            </>
          )}

          {/* easel / plinth */}
          {(mountId === "easel" || mountId === "floor") && (
            <div
              aria-hidden
              className="absolute left-1/2 top-[calc(100%+4px)] h-3 -translate-x-1/2 rounded-[2px]"
              style={{
                width: mountId === "floor" ? "104%" : "52%",
                background: `linear-gradient(to bottom, ${frameEdge}, #171310)`,
              }}
            />
          )}
        </div>

        {/* floating annotations */}
        <div className="mt-5 flex items-center gap-2 text-[10.5px] font-medium tracking-[0.1em] text-ivory/70 uppercase">
          <span className="rounded-full border border-gold/40 bg-ink/50 px-2.5 py-1 text-gilt tabular-nums">
            H {height} cm
          </span>
          <span className="rounded-full border border-ivory/20 bg-ink/50 px-2.5 py-1 tabular-nums">
            W {width} cm
          </span>
          <span className="hidden rounded-full border border-ivory/20 bg-ink/50 px-2.5 py-1 sm:inline">
            ≈ {Math.max(6, Math.round((height * width) / 1200))} kg
          </span>
        </div>

        {lit && (
          <p className="mt-2 flex items-center gap-1.5 text-[10px] tracking-[0.18em] text-gilt uppercase">
            <span className="size-1.5 animate-pulse rounded-full bg-gilt" />
            Lighting on · 2700K
          </p>
        )}
      </div>

      {/* dimension rulers */}
      <div aria-hidden className="pointer-events-none absolute inset-y-8 left-2 w-px bg-ivory/15">
        <span className="absolute -left-1 top-0 size-1.5 rounded-full bg-ivory/40" />
        <span className="absolute -left-1 bottom-0 size-1.5 rounded-full bg-ivory/40" />
      </div>
      <div aria-hidden className="pointer-events-none absolute bottom-2 left-8 right-8 h-px bg-ivory/15" />
    </div>
  );
}

/** Carved border band drawn inside the frame's own width. */
function BorderLayer({
  borderId,
  frameHex,
  frameEdge,
  light,
  radius,
}: {
  borderId: BorderId;
  frameHex: string;
  frameEdge: string;
  light: string;
  radius: string;
}) {
  if (borderId === "none") return null;

  const inset = 4;
  const common = {
    inset,
    borderRadius: radius,
  } as const;

  if (borderId === "bead" || borderId === "pearl") {
    const count = borderId === "bead" ? 22 : 16;
    const size = borderId === "bead" ? 3.2 : 2.6;
    const dot = (index: number, style: CSSProperties) => (
      <span
        key={index}
        style={{
          position: "absolute",
          width: size,
          height: size,
          borderRadius: 999,
          background: `radial-gradient(circle at 32% 28%, ${light}, ${frameHex})`,
          boxShadow: "0 1px 2px rgba(0,0,0,0.35)",
          ...style,
        }}
      />
    );

    return (
      <div aria-hidden className="pointer-events-none absolute" style={common}>
        {Array.from({ length: count }).map((_, index) => {
          const pct = (index / (count - 1)) * 100;
          return (
            <span key={`set-${index}`}>
              {dot(index * 4, { left: `${pct}%`, top: 0, transform: "translate(-50%, -50%)" })}
              {dot(index * 4 + 1, { left: `${pct}%`, bottom: 0, transform: "translate(-50%, 50%)" })}
              {dot(index * 4 + 2, { top: `${pct}%`, left: 0, transform: "translate(-50%, -50%)" })}
              {dot(index * 4 + 3, { top: `${pct}%`, right: 0, transform: "translate(50%, -50%)" })}
            </span>
          );
        })}
      </div>
    );
  }

  if (borderId === "greek") {
    return (
      <div
        aria-hidden
        className="pointer-events-none absolute"
        style={{
          ...common,
          border: `5px solid ${frameEdge}`,
          boxShadow: `inset 0 0 0 1.5px ${light}66`,
          backgroundImage: `repeating-linear-gradient(90deg, transparent 0 10px, ${light}55 10px 12px)`,
        }}
      />
    );
  }

  if (borderId === "acanthus" || borderId === "vine") {
    return (
      <div
        aria-hidden
        className="pointer-events-none absolute overflow-hidden"
        style={{
          ...common,
          backgroundImage: `repeating-linear-gradient(45deg, transparent 0 6px, ${light}4d 6px 7px, transparent 7px 13px)`,
          boxShadow: `inset 0 0 0 6px ${frameEdge}, inset 0 0 22px rgba(0,0,0,0.35)`,
        }}
      >
        <div
          className="absolute inset-0 opacity-70"
          style={{
            backgroundImage: `radial-gradient(circle at 12% 8%, ${light}88 0 2px, transparent 2px), radial-gradient(circle at 88% 92%, ${light}88 0 2px, transparent 2px)`,
            backgroundSize: "26px 26px",
          }}
        />
      </div>
    );
  }

  if (borderId === "rosette") {
    return (
      <div aria-hidden className="pointer-events-none absolute" style={common}>
        {[
          ["6%", "6%"],
          ["6%", "94%"],
          ["94%", "6%"],
          ["94%", "94%"],
          ["6%", "50%"],
          ["94%", "50%"],
        ].map(([top, left], index) => (
          <span
            key={index}
            className="absolute grid size-4 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full"
            style={{
              top,
              left,
              background: `radial-gradient(circle at 35% 30%, ${light}, ${frameHex} 60%, ${frameEdge})`,
              boxShadow: "0 1px 3px rgba(0,0,0,0.45)",
            }}
          >
            <span className="size-1 rounded-full bg-white/70" />
          </span>
        ))}
      </div>
    );
  }

  // crest
  return (
    <div aria-hidden className="pointer-events-none absolute" style={common}>
      <div
        className="absolute left-1/2 top-[-14px] h-9 w-24 -translate-x-1/2"
        style={{
          background: `linear-gradient(160deg, ${light}, ${frameHex} 45%, ${frameEdge})`,
          borderRadius: "999px 999px 40% 40%",
          boxShadow: "0 8px 16px -8px rgba(0,0,0,0.8)",
        }}
      />
      {[
        ["-2%", "-2%"],
        ["-2%", "98%"],
        ["98%", "-2%"],
        ["98%", "98%"],
      ].map(([top, left], index) => (
        <span
          key={index}
          className="absolute size-5 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            top,
            left,
            background: `radial-gradient(circle at 34% 30%, ${light}, ${frameHex} 55%, ${frameEdge})`,
            boxShadow: "0 2px 5px rgba(0,0,0,0.5)",
          }}
        />
      ))}
    </div>
  );
}

/** A faint doorway and metre rule, so 120 cm and 290 cm read differently. */
function ScaleReference({ box }: { box: { w: number; h: number } }) {
  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[22%] left-[8%] hidden w-[46px] border-x border-t border-ivory/15 bg-ivory/[0.03] sm:block"
        style={{ height: 150 }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[24%] right-[9%] hidden sm:block"
        style={{ height: box.h }}
      >
        <div className="flex h-full flex-col items-end justify-between">
          <span className="text-[8px] tracking-[0.18em] text-ivory/45 tabular-nums">cm</span>
          <div className="relative flex-1">
            <div className="absolute inset-y-0 right-0 w-px bg-ivory/25" />
            {[0, 25, 50, 75, 100].map((tick) => (
              <span
                key={tick}
                className="absolute right-0 h-px bg-ivory/25"
                style={{ top: `${tick}%`, width: tick % 50 === 0 ? 9 : 5 }}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

/** Mix a hex colour toward ivory, for beading highlights. */
function lighten(hex: string, amount = 0.55) {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return "#fff8e6";
  const num = parseInt(clean, 16);
  const r = Math.round(((num >> 16) & 255) * (1 - amount) + 255 * amount);
  const g = Math.round(((num >> 8) & 255) * (1 - amount) + 255 * amount);
  const b = Math.round((num & 255) * (1 - amount) + 255 * amount);
  return `rgb(${r}, ${g}, ${b})`;
}
