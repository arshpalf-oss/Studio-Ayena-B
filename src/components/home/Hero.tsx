"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Star } from "../Icons";
import { formatPrice, formatPriceCompact } from "@/lib/format";
import { products } from "@/data/products";

const WORDS = ["see itself.", "hold the light.", "remember you."];

export default function Hero() {
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const [word, setWord] = useState(0);
  const hero = products.find((product) => product.slug === "chateau-verre") ?? products[0];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        const y = window.scrollY;
        const limit = window.innerHeight;
        if (y > limit) {
          frame = 0;
          return;
        }
        if (imageRef.current) {
          imageRef.current.style.transform = `translate3d(0, ${y * 0.14}px, 0) scale(1.14)`;
        }
        if (contentRef.current) {
          contentRef.current.style.transform = `translate3d(0, ${y * -0.06}px, 0)`;
          contentRef.current.style.opacity = String(Math.max(0, 1 - y / (limit * 0.85)));
        }
        frame = 0;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Pointer-tracked lamplight
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onMove = (event: PointerEvent) => {
      const node = glowRef.current;
      if (!node) return;
      node.style.left = `${event.clientX}px`;
      node.style.top = `${event.clientY}px`;
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useEffect(() => {
    const id = setInterval(() => setWord((index) => (index + 1) % WORDS.length), 4200);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden bg-ink text-ivory">
      <div ref={imageRef} className="absolute inset-0 -z-10 will-change-transform">
        <Image
          src="/images/hero.jpg"
          alt="A monumental gilded Louis XV mirror in the candlelit stone hallway of a château"
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: "58% 48%" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 via-45% to-ink/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-ink/60" />
      </div>

      <div ref={glowRef} className="cursor-glow -z-10 hidden lg:block" aria-hidden />
      <div className="grain absolute inset-0 -z-10 opacity-40" />

      <div className="shell relative flex min-h-[100svh] flex-col justify-end pb-12 pt-28 md:pb-16">
        <div ref={contentRef} className="max-w-[820px] will-change-transform">
          <div className="flex items-center gap-4 opacity-0 [animation:fadeUp_1.1s_cubic-bezier(0.22,1,0.36,1)_0.2s_forwards]">
            <span className="h-px w-10 bg-gilt" />
            <p className="text-[12px] font-medium tracking-[0.3em] text-ivory uppercase">
              Maison de miroirs · Est. 1978
            </p>
          </div>

          <h1 className="on-image-title mt-5 font-display text-[clamp(3rem,7.8vw,6.8rem)] leading-[0.9] tracking-[-0.025em] opacity-0 [animation:fadeUp_1.3s_cubic-bezier(0.22,1,0.36,1)_0.32s_forwards]">
            A room is not finished
            <br />
            until it can
            <span className="relative ml-3 inline-block align-baseline">
              {WORDS.map((entry, index) => (
                <span
                  key={entry}
                  className={`text-gilt italic transition-all duration-700 ${
                    index === word
                      ? "relative opacity-100 blur-0"
                      : "pointer-events-none absolute left-0 top-0 opacity-0 blur-[3px]"
                  }`}
                >
                  {entry}
                </span>
              ))}
              <span className="invisible italic">{WORDS[0]}</span>
            </span>
          </h1>

          <p className="on-image-body mt-6 max-w-[470px] text-[15px] leading-[1.85] opacity-0 [animation:fadeUp_1.3s_cubic-bezier(0.22,1,0.36,1)_0.5s_forwards]">
            Authenticated period mirrors, sculptural contemporary forms and wholly
            bespoke commissions — carved, gilded and silvered by hand in London,
            Paris and Jaipur. Priced in ₹ INR.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3 opacity-0 [animation:fadeUp_1.2s_cubic-bezier(0.22,1,0.36,1)_0.66s_forwards]">
            <Link href="/shop" className="btn btn-gold group">
              Explore the collection
              <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1" />
            </Link>
            <Link href="/atelier" className="btn btn-outline-dark">
              Commission a mirror
            </Link>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3 opacity-0 [animation:fadeUp_1.2s_cubic-bezier(0.22,1,0.36,1)_0.82s_forwards]">
            <div className="flex items-center gap-2">
              <span className="flex gap-0.5 text-gilt">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="size-3.5" />
                ))}
              </span>
              <span className="text-[11.5px] font-medium tracking-[0.12em] text-ivory uppercase">
                4.9 · 486 private clients
              </span>
            </div>
            <span className="hidden h-4 w-px bg-ivory/30 sm:block" />
            <span className="text-[11.5px] font-medium tracking-[0.12em] text-ivory uppercase">
              Provenance dossier with every antique
            </span>
          </div>
        </div>

        {/* Floating featured card */}
        <div className="mt-10 flex flex-wrap items-end justify-between gap-5 border-t border-ivory/25 pt-5">
          <Link
            href={`/product/${hero.slug}`}
            className="group flex items-center gap-3.5 rounded-sm border border-ivory/20 bg-ink/45 p-2 pr-5 backdrop-blur-md transition-all duration-500 hover:border-gilt/60 hover:bg-ink/70"
          >
            <span className="relative size-14 overflow-hidden">
              <Image
                src={hero.images[0].src}
                alt=""
                fill
                sizes="56px"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                style={{ objectPosition: hero.images[0].focus }}
              />
            </span>
            <span>
              <span className="block text-[10px] tracking-[0.2em] text-gilt uppercase">
                In the vault now
              </span>
              <span className="on-image-title mt-0.5 block font-display text-[17px] leading-tight">
                {hero.name}
              </span>
              <span className="block text-[11.5px] text-ivory/75 tabular-nums">
                {formatPrice(hero.price)} · {formatPriceCompact(hero.price)}
              </span>
            </span>
            <ArrowRight className="ml-1 size-4 text-gilt transition-transform duration-500 group-hover:translate-x-1" />
          </Link>

          <div className="hidden items-center gap-6 text-[11px] font-medium tracking-[0.22em] text-ivory/80 uppercase md:flex">
            <a href="#collections" className="link-u transition-colors hover:text-gilt">
              Houses
            </a>
            <a href="#featured" className="link-u transition-colors hover:text-gilt">
              Featured
            </a>
            <a href="#atelier" className="link-u transition-colors hover:text-gilt">
              Bespoke
            </a>
          </div>

          <a
            href="#collections"
 aria-label="Scroll to collections"
            className="group flex items-center gap-3 text-[11px] font-medium tracking-[0.22em] text-ivory/80 uppercase"
          >
            <span className="hidden sm:inline">Scroll</span>
            <span className="grid size-10 place-items-center rounded-full border border-ivory/40 transition-colors group-hover:border-gilt group-hover:bg-gilt group-hover:text-ink">
              <span className="block h-3.5 w-px animate-[bob_1.8s_ease-in-out_infinite] bg-current" />
            </span>
          </a>
        </div>
      </div>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translate3d(0, 24px, 0); }
          to { opacity: 1; transform: none; }
        }
        @keyframes bob {
          0%, 100% { transform: translateY(-2px); opacity: 0.7; }
          50% { transform: translateY(3px); opacity: 1; }
        }
      `}</style>
    </section>
  );
}
