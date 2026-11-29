"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowRight, Star } from "../Icons";

export default function Hero() {
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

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
        <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/45 to-ink/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-ink/45" />
      </div>

      <div className="grain absolute inset-0 -z-10 opacity-40" />

      <div className="shell relative flex min-h-[100svh] flex-col justify-end pb-14 pt-32 md:pb-20">
        <div ref={contentRef} className="max-w-[760px] will-change-transform">
          <div className="flex items-center gap-4 opacity-0 [animation:fadeUp_1.1s_cubic-bezier(0.22,1,0.36,1)_0.2s_forwards]">
            <span className="h-px w-10 bg-gilt/70" />
            <p className="text-[9.5px] tracking-[0.34em] text-ivory/75 uppercase">
              Maison de miroirs · Est. 1978
            </p>
          </div>

          <h1 className="mt-6 font-display text-[clamp(2.9rem,7.6vw,6.6rem)] leading-[0.92] tracking-[-0.02em] opacity-0 [animation:fadeUp_1.3s_cubic-bezier(0.22,1,0.36,1)_0.32s_forwards]">
            A room is not finished
            <br />
            until it can
            <span className="italic text-gilt"> see itself.</span>
          </h1>

          <p className="mt-7 max-w-[440px] text-[13.5px] leading-[1.85] text-ivory/70 opacity-0 [animation:fadeUp_1.3s_cubic-bezier(0.22,1,0.36,1)_0.5s_forwards]">
            Authenticated period mirrors, sculptural contemporary forms and
            wholly bespoke commissions — carved, gilded and silvered by hand in
            London and Paris.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3 opacity-0 [animation:fadeUp_1.2s_cubic-bezier(0.22,1,0.36,1)_0.66s_forwards]">
            <Link href="/shop" className="btn btn-light group">
              Explore the collection
              <ArrowRight className="size-3.5 transition-transform duration-500 group-hover:translate-x-1" />
            </Link>
            <Link href="/atelier" className="btn btn-outline-dark">
              Commission a mirror
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 opacity-0 [animation:fadeUp_1.2s_cubic-bezier(0.22,1,0.36,1)_0.82s_forwards]">
            <div className="flex items-center gap-2">
              <span className="flex gap-0.5 text-gilt">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="size-3" />
                ))}
              </span>
              <span className="text-[10px] tracking-[0.14em] text-ivory/55 uppercase">
                4.9 · 486 private clients
              </span>
            </div>
            <span className="hidden h-3 w-px bg-ivory/20 sm:block" />
            <span className="text-[10px] tracking-[0.14em] text-ivory/55 uppercase">
              Provenance dossier with every antique
            </span>
          </div>
        </div>

        <div className="mt-12 flex items-end justify-between border-t border-ivory/15 pt-5">
          <div className="flex items-center gap-3 opacity-0 [animation:fadeUp_1s_ease-out_1s_forwards]">
            <span className="relative grid size-8 place-items-center rounded-full border border-ivory/25">
              <span className="size-1 animate-pulse rounded-full bg-gilt" />
            </span>
            <p className="text-[9px] leading-4 tracking-[0.2em] text-ivory/50 uppercase">
              Autumn edit
              <br />
              Twelve pieces
            </p>
          </div>

          <div className="hidden items-center gap-6 text-[9px] tracking-[0.24em] text-ivory/50 uppercase md:flex">
            <a href="#collections" className="link-u transition-colors hover:text-ivory">
              Houses
            </a>
            <a href="#featured" className="link-u transition-colors hover:text-ivory">
              Featured
            </a>
            <a href="#atelier" className="link-u transition-colors hover:text-ivory">
              Bespoke
            </a>
          </div>

          <a
            href="#collections"
            aria-label="Scroll to collections"
            className="group flex items-center gap-3 text-[9px] tracking-[0.24em] text-ivory/60 uppercase"
          >
            <span className="hidden sm:inline">Scroll</span>
            <span className="grid size-9 place-items-center rounded-full border border-ivory/25 transition-colors group-hover:border-gilt group-hover:text-gilt">
              <span className="block h-3 w-px bg-current transition-transform duration-500 group-hover:translate-y-0.5" />
            </span>
          </a>
        </div>
      </div>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translate3d(0, 24px, 0); }
          to { opacity: 1; transform: none; }
        }
      `}</style>
    </section>
  );
}
