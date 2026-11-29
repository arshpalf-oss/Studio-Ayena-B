"use client";

import { useEffect, useState } from "react";
import { templates } from "@/data/atelier";
import { ArrowRight, Check } from "@/components/Icons";
import { cn } from "@/lib/utils";

/**
 * Six pre-built mirrors shown before the builder. Clicking one scrolls to the
 * configurator and seeds it — the state is shared through a small custom event
 * so the page can stay static (no searchParams on the server).
 */
export default function TemplateGallery() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get("template");
    if (!requested || !templates.some((entry) => entry.id === requested)) return;
    const frame = requestAnimationFrame(() => {
      setActive(requested);
      window.dispatchEvent(new CustomEvent("ayena:template", { detail: requested }));
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const choose = (id: string) => {
    setActive(id);
    window.dispatchEvent(new CustomEvent("ayena:template", { detail: id }));
    const target = document.getElementById("configurator");
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-[520px]">
          <p className="eyebrow text-gold">02 — Pre-built mirrors</p>
          <h2 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,2.8rem)] leading-[1.05]">
            Start from a finished idea.
          </h2>
          <p className="mt-3 text-[13.5px] leading-[1.9] text-ink/70">
            Six mirrors we have made before. Choose one and it loads into the
            configurator below — then change the frame, the border, the storage,
            the lighting, anything at all.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setActive(null);
            window.dispatchEvent(new CustomEvent("ayena:scratch"));
            document.getElementById("configurator")?.scrollIntoView({ behavior: "smooth", block: "start" });
          }}
          className="btn btn-outline"
        >
          Build from scratch
          <ArrowRight className="size-3.5" />
        </button>
      </div>

      <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {templates.map((entry, index) => {
          const isActive = active === entry.id;
          return (
            <button
              key={entry.id}
              type="button"
              onClick={() => choose(entry.id)}
              className={cn(
                "group relative overflow-hidden border text-left transition-all duration-500",
                isActive
                  ? "border-ink shadow-[0_24px_60px_-30px_rgba(15,13,10,0.65)]"
                  : "border-ink/15 hover:border-ink/45 hover:shadow-[0_24px_60px_-38px_rgba(15,13,10,0.5)]",
              )}
            >
              <span className="relative block h-28 w-full overflow-hidden" style={{ background: entry.swatch }}>
                <span
                  className="absolute inset-0 opacity-40 transition-transform duration-700 group-hover:scale-110"
                  style={{
                    background:
                      "radial-gradient(circle at 70% 20%, rgba(255,248,230,0.55), transparent 55%)",
                  }}
                />
                <span className="absolute left-3 top-3 text-[9.5px] font-medium tracking-[0.18em] text-ivory/90 uppercase">
                  {String(index + 1).padStart(2, "0")} · {entry.pricePattern}
                </span>
                <span className="absolute right-3 top-3 grid size-6 place-items-center rounded-full border border-ivory/50 text-ivory transition-colors group-hover:bg-ivory group-hover:text-ink">
                  {isActive ? <Check className="size-3" /> : <ArrowRight className="size-3" />}
                </span>
              </span>
              <span className="block bg-ivory p-4">
                <span className="block font-display text-[19px] leading-tight">{entry.name}</span>
                <span className="mt-1 block text-[11px] tracking-[0.08em] text-gold uppercase">
                  {entry.tagline}
                </span>
                <span className="mt-2 block text-[11.5px] leading-[1.7] text-ink/65">
                  {entry.story}
                </span>
                <span className="mt-3 flex items-center gap-3 text-[10px] tracking-[0.14em] text-ink/55 uppercase">
                  {entry.config.addOns.length > 0
                    ? `${entry.config.addOns.length} add-ons`
                    : "Pure frame"}
                  <span className="h-px flex-1 bg-ink/12" />
                  {entry.config.borderId === "none" ? "Plain edge" : `${entry.config.borderId} border`}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
