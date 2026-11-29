"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import Reveal from "../Reveal";
import { ArrowRight, Hammer } from "../Icons";
import { basePrice, engravingPrice, frames, glasses, silhouettes, sizeOptions, templates } from "@/data/atelier";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

export default function AtelierTeaser() {
  const [silhouette, setSilhouette] = useState(silhouettes[0]);
  const [frame, setFrame] = useState(frames[0]);
  const [glass, setGlass] = useState(glasses[1]);
  const [size, setSize] = useState(sizeOptions[1]);

  const estimate = useMemo(
    () =>
      Math.round(
        (basePrice + silhouette.price + frame.price + glass.price) *
          size.factor *
          0.96,
      ),
    [silhouette, frame, glass, size],
  );

  return (
    <section id="atelier" className="relative overflow-hidden bg-umber py-20 text-ivory md:py-28">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-ink/60 to-transparent" />
      </div>

      <div className="shell relative grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-20">
        <div>
          <Reveal>
            <div className="flex items-center gap-3">
              <Hammer className="size-4 text-gilt" />
              <p className="eyebrow text-gilt">The bespoke atelier</p>
            </div>
            <h2 className="mt-5 font-display text-[clamp(2.1rem,4.6vw,3.6rem)] leading-[1.02] text-balance">
              Design the mirror
              <br />
              your room
              <span className="italic text-gilt"> has been missing.</span>
            </h2>
            <p className="mt-6 max-w-[440px] text-[15px] leading-[1.9] text-ivory/85">
              Choose a silhouette, a finish and a glass, then set your own
              dimensions. Our draughtsman sends an elevation within five days;
              the atelier carves, gilds and silveres to your wall.
            </p>
          </Reveal>

          <Reveal delay={120} className="mt-9 space-y-7">
            <div>
              <p className="eyebrow text-ivory/70">Silhouette</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {silhouettes.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setSilhouette(option)}
                    className={cn(
                      "border px-3 py-2 text-[9px] tracking-[0.14em] uppercase transition-all duration-400",
                      silhouette.id === option.id
                        ? "border-gilt bg-gilt/10 text-gilt"
                        : "border-ivory/15 text-ivory/55 hover:border-ivory/40 hover:text-ivory",
                    )}
                  >
                    {option.name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="eyebrow text-ivory/70">Finish</p>
              <div className="mt-3 flex flex-wrap items-center gap-2.5">
                {frames.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setFrame(option)}
                    title={option.name}
                    aria-label={option.name}
                    aria-pressed={frame.id === option.id}
                    className={cn(
                      "relative size-8 rounded-full transition-all duration-400",
                      frame.id === option.id
                        ? "ring-1 ring-gilt ring-offset-2 ring-offset-umber"
                        : "opacity-70 hover:opacity-100",
                    )}
                    style={{
                      background: `radial-gradient(circle at 32% 28%, ${option.hex}, ${option.edge})`,
                    }}
                  />
                ))}
                <span className="ml-1 text-[10px] tracking-[0.12em] text-ivory/55 uppercase">
                  {frame.name}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="eyebrow text-ivory/70">Glass</p>
                <select
                  aria-label="Glass finish"
                  value={glass.id}
                  onChange={(event) =>
                    setGlass(glasses.find((g) => g.id === event.target.value) ?? glasses[0])
                  }
                  className="mt-2 w-full border border-ivory/15 bg-transparent px-3 py-2.5 text-[11px] text-ivory outline-none transition-colors focus:border-gilt"
                >
                  {glasses.map((option) => (
                    <option key={option.id} value={option.id} className="bg-umber">
                      {option.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <p className="eyebrow text-ivory/70">Scale</p>
                <select
                  aria-label="Scale"
                  value={size.id}
                  onChange={(event) =>
                    setSize(sizeOptions.find((s) => s.id === event.target.value) ?? sizeOptions[1])
                  }
                  className="mt-2 w-full border border-ivory/15 bg-transparent px-3 py-2.5 text-[11px] text-ivory outline-none transition-colors focus:border-gilt"
                >
                  {sizeOptions.map((option) => (
                    <option key={option.id} value={option.id} className="bg-umber">
                      {option.name} · {option.h} cm
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </Reveal>

          <Reveal delay={160} className="mt-8 grid grid-cols-2 gap-2 text-[11.5px] text-ivory/75 sm:grid-cols-4">
            {[
              ["Silhouettes", "8 forms"],
              ["Frames", "8 finishes"],
              ["Glass", "5 reflections"],
              ["Inscription", "3 scripts"],
            ].map(([label, value]) => (
              <div key={label} className="rounded-sm border border-ivory/15 px-3 py-2">
                <span className="block text-[10px] tracking-[0.16em] text-gilt uppercase">
                  {value}
                </span>
                {label}
              </div>
            ))}
          </Reveal>

          <Reveal delay={200} className="mt-7 flex flex-wrap items-center gap-5 border-t border-ivory/15 pt-6">
            <div>
              <p className="text-[10.5px] tracking-[0.18em] text-ivory/70 uppercase">
                Indicative commission
              </p>
              <p className="mt-1 font-display text-[30px] leading-none text-gilt">
                {formatPrice(estimate)}
              </p>
              <p className="mt-1 text-[11px] tracking-[0.06em] text-ivory/65">
                from, includes engraving options · {formatPrice(engravingPrice)} each
              </p>
            </div>
            <Link href="/atelier" className="btn btn-light group ml-auto">
              Open the atelier
              <ArrowRight className="size-3.5 transition-transform duration-500 group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <Reveal delay={240} className="mt-7 border-t border-ivory/15 pt-5">
            <div className="flex items-baseline justify-between gap-3">
              <p className="eyebrow text-ivory/70">Or start from a pre-built mirror</p>
              <Link
                href="/atelier#templates"
                className="text-[10.5px] tracking-[0.16em] text-gilt uppercase underline underline-offset-4"
              >
                All six
              </Link>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {templates.map((entry) => (
                <Link
                  key={entry.id}
                  href={`/atelier?template=${entry.id}#configurator`}
                  className="group flex items-center gap-2 rounded-full border border-ivory/20 py-1 pl-1 pr-3 transition-colors hover:border-gilt/70 hover:bg-gilt/10"
                >
                  <span
                    className="size-5 rounded-full ring-1 ring-ivory/25"
                    style={{ background: entry.swatch }}
                  />
                  <span className="text-[10.5px] tracking-[0.06em] text-ivory/85 group-hover:text-ivory">
                    {entry.name}
                  </span>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal variant="image" delay={80} className="relative">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[520px]">
            <div className="absolute inset-0 grid place-items-center">
              <div
                className="relative overflow-hidden shadow-[0_50px_120px_-40px_rgba(0,0,0,0.85)] transition-all duration-700"
                style={{
                  width: `${Math.min(100, 62 * (size.w / 100))}%`,
                  aspectRatio: `${silhouette.ratio < 1 ? 1 / (1 / silhouette.ratio) : 1}`,
                  borderRadius: silhouette.radius,
                  padding: frame.id === "gold" ? 12 : 9,
                  background: `linear-gradient(145deg, ${frame.hex}, ${frame.edge})`,
                }}
              >
                <div
                  className="relative h-full w-full overflow-hidden"
                  style={{ borderRadius: silhouette.radius }}
                >
                  <Image
                    src="/images/hero.jpg"
                    alt="Preview of the bespoke mirror composition"
                    fill
                    sizes="(max-width: 1024px) 80vw, 460px"
                    className="object-cover transition-all duration-700"
                    style={{
                      objectPosition: "50% 55%",
                      filter:
                        glass.id === "smoked"
                          ? "saturate(0.7) brightness(0.62)"
                          : glass.id === "antique"
                            ? "sepia(0.22) saturate(0.9) brightness(1.04)"
                            : glass.id === "clear"
                              ? "brightness(1.06) contrast(1.04)"
                              : "brightness(1.02)",
                    }}
                  />
                  <div
                    className="pointer-events-none absolute inset-0 transition-opacity duration-700"
                    style={{ background: glass.wash }}
                  />
                  {glass.id === "bevel" && (
                    <div className="pointer-events-none absolute inset-0 border-[10px] border-white/25" />
                  )}
                  {silhouette.id === "triptych" && (
                    <>
                      <div className="absolute inset-y-0 left-1/3 w-px bg-white/25" />
                      <div className="absolute inset-y-0 left-2/3 w-px bg-white/25" />
                    </>
                  )}
                  {silhouette.id === "octagon" && (
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(135deg, transparent 49.4%, rgba(247,243,236,0.16) 49.6%, rgba(247,243,236,0.16) 50.4%, transparent 50.6%)",
                      }}
                    />
                  )}
                </div>
              </div>
            </div>
            <div className="absolute inset-x-6 bottom-4 flex items-center justify-between border-t border-ivory/15 pt-3 text-[11px] tracking-[0.14em] text-ivory/75 uppercase">
              <span>{silhouette.name}</span>
              <span>
                H {size.h} × W {size.w} cm
              </span>
            </div>
          </div>
          <p className="mt-4 text-center text-[11px] tracking-[0.18em] text-ivory/60 uppercase">
            Live material preview · final rendering issued by the atelier
          </p>
        </Reveal>
      </div>
    </section>
  );
}
