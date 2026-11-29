"use client";

import { useEffect, useRef, useState } from "react";
import Reveal from "../Reveal";
import { Star } from "../Icons";
import { initials } from "@/lib/utils";

const voices = [
  {
    quote:
      "The condition report was more thorough than the one we received for our apartment. We knew exactly what we were buying — and then it was better in the room.",
    author: "Isabelle Marchetti",
    detail: "Villa, Lake Como",
    piece: "Château Verre",
  },
  {
    quote:
      "Our stair hall is fifteenth century and this does not embarrass itself. Monumental without being gaudy. They surveyed the plaster before a drill went anywhere near it.",
    author: "Fiona MacAllister",
    detail: "Castle, Perthshire",
    piece: "Aurelia Cathedral",
  },
  {
    quote:
      "I was going to buy something from a department store. My husband suggested one more look. The sunburst arrived in two crates, foam cut to each ray — nothing broken, everything perfect.",
    author: "Elena Vasquez",
    detail: "Coastal villa, Marbella",
    piece: "Lune de Minuit",
  },
  {
    quote:
      "Our flat is concrete and glass. This mirror rounds everything off. There is a faint trowel mark near the bottom left and it is now my favourite detail in the house.",
    author: "Thomas & Ada Lindberg",
    detail: "Apartment, Copenhagen",
    piece: "Mirage Plaster",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (paused) return;
    timer.current = setInterval(() => {
      setActive((current) => (current + 1) % voices.length);
    }, 7000);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [paused]);

  return (
    <section
      className="relative overflow-hidden bg-ivory py-20 md:py-28"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="shell">
        <Reveal className="flex flex-col items-center text-center">
          <div className="flex gap-1 text-gold">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star key={index} className="size-3.5" />
            ))}
          </div>
          <p className="mt-3 text-[11.5px] font-medium tracking-[0.2em] text-ink/70 uppercase">
            4.9 average · 486 private clients · 38 countries
          </p>
        </Reveal>

        <div className="relative mx-auto mt-12 min-h-[430px] max-w-[920px] sm:min-h-[360px] md:min-h-[290px]">
          {voices.map((voice, index) => (
            <figure
              key={voice.author}
              aria-hidden={active !== index}
              className={`absolute inset-0 flex flex-col items-center text-center transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                active === index
                  ? "pointer-events-auto translate-y-0 opacity-100"
                  : "pointer-events-none translate-y-4 opacity-0"
              }`}
            >
              <blockquote className="font-display text-[clamp(1.55rem,3.2vw,2.3rem)] leading-[1.4] text-balance text-ink">
                <span className="mr-1 text-gold">“</span>
                {voice.quote}
                <span className="ml-1 text-gold">”</span>
              </blockquote>
              <figcaption className="mt-7 flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full border border-gold/40 bg-parchment font-display text-[13px] text-gold">
                  {initials(voice.author)}
                </span>
                <span className="text-left">
                  <span className="block text-[12.5px] font-medium tracking-[0.04em]">
                    {voice.author}
                  </span>
                  <span className="block text-[11px] tracking-[0.14em] text-ink/65 uppercase">
                    {voice.detail} · {voice.piece}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-center gap-2.5">
          {voices.map((voice, index) => (
            <button
              key={voice.author}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Read testimonial from ${voice.author}`}
              aria-pressed={active === index}
              className={`h-px transition-all duration-700 ${
                active === index ? "w-10 bg-ink" : "w-5 bg-ink/20 hover:bg-ink/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
