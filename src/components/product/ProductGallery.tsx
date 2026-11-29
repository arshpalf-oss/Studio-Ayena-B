"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { ProductImage } from "@/data/types";
import { cn } from "@/lib/utils";
import { ArrowLeft, ArrowRight, Close } from "../Icons";

export default function ProductGallery({
  images,
  name,
  badge,
}: {
  images: ProductImage[];
  name: string;
  badge?: string;
}) {
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightbox(false);
      if (event.key === "ArrowRight") setActive((i) => (i + 1) % images.length);
      if (event.key === "ArrowLeft") setActive((i) => (i - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [lightbox, images.length]);

  return (
    <>
      {/* Desktop: large stage + thumbnails */}
      <div className="hidden lg:block">
        <div className="relative aspect-[4/5] overflow-hidden bg-parchment">
          {images.map((image, index) => (
            <Image
              key={`${image.src}-${index}`}
              src={image.src}
              alt={image.alt}
              fill
              priority={index === 0}
              sizes="52vw"
              className={cn(
                "cursor-zoom-in object-cover transition-opacity duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                active === index ? "opacity-100" : "opacity-0",
              )}
              style={{
                objectPosition: image.focus,
                transform: image.zoom ? `scale(${image.zoom})` : undefined,
              }}
              onClick={() => setLightbox(true)}
            />
          ))}
          {badge && (
            <span className="absolute left-4 top-4 bg-ivory/92 px-3 py-1.5 text-[8.5px] tracking-[0.2em] uppercase backdrop-blur">
              {badge}
            </span>
          )}
          <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-ivory/88 px-3 py-1.5 text-[8.5px] tracking-[0.16em] text-ink/60 uppercase backdrop-blur">
            {images[active].label}
            <span className="text-ink/25">·</span>
            {active + 1}/{images.length}
          </div>
        </div>

        <div className="mt-3 grid grid-cols-4 gap-3">
          {images.map((image, index) => (
            <button
              key={`${image.src}-thumb-${index}`}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`View ${image.label}`}
              aria-current={active === index}
              className={cn(
                "relative aspect-square overflow-hidden bg-parchment transition-all duration-500",
                active === index
                  ? "ring-1 ring-ink ring-offset-2 ring-offset-ivory"
                  : "opacity-60 hover:opacity-100",
              )}
            >
              <Image
                src={image.src}
                alt=""
                fill
                sizes="120px"
                className="object-cover"
                style={{
                  objectPosition: image.focus,
                  transform: image.zoom ? `scale(${image.zoom})` : undefined,
                }}
              />
            </button>
          ))}
        </div>
      </div>

      {/* Mobile: swipeable rail */}
      <div className="lg:hidden">
        <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory overflow-x-auto">
          {images.map((image, index) => (
            <div
              key={`${image.src}-mobile-${index}`}
              className="relative aspect-[4/5] w-[86%] shrink-0 snap-center overflow-hidden bg-parchment"
              style={{ marginLeft: index === 0 ? "1.25rem" : "0.5rem" }}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority={index === 0}
                sizes="86vw"
                className="object-cover"
                style={{
                  objectPosition: image.focus,
                  transform: image.zoom ? `scale(${image.zoom})` : undefined,
                }}
              />
              {badge && index === 0 && (
                <span className="absolute left-3 top-3 bg-ivory/92 px-2.5 py-1 text-[8px] tracking-[0.18em] uppercase backdrop-blur">
                  {badge}
                </span>
              )}
            </div>
          ))}
          <div className="w-4 shrink-0" />
        </div>
        <div className="mt-2 flex items-center gap-1.5 px-5">
          {images.map((image, index) => (
            <span
              key={`${image.src}-dot-${index}`}
              className="h-px flex-1 bg-ink/15"
              aria-hidden
            />
          ))}
        </div>
        <p className="mt-2 px-5 text-[9px] tracking-[0.16em] text-ink/40 uppercase">
          Swipe for {images.length} views
        </p>
      </div>

      {/* Lightbox */}
      <div
        className={cn(
          "fixed inset-0 z-[95] bg-ink/95 transition-opacity duration-500",
          lightbox ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        aria-hidden={!lightbox}
        role="dialog"
        aria-modal="true"
        aria-label={`${name} gallery`}
      >
        <div className="relative flex h-full flex-col">
          <div className="flex items-center justify-between px-5 py-4 text-ivory">
            <p className="text-[10px] tracking-[0.2em] uppercase">
              {name} · {images[active].label}
            </p>
            <button
              type="button"
              onClick={() => setLightbox(false)}
              className="grid size-10 place-items-center rounded-full border border-ivory/25 text-ivory/80 transition-colors hover:border-gilt hover:text-gilt"
              aria-label="Close gallery"
              tabIndex={lightbox ? 0 : -1}
            >
              <Close className="size-4" />
            </button>
          </div>
          <div className="relative flex-1">
            {images.map((image, index) => (
              <Image
                key={`${image.src}-lightbox-${index}`}
                src={image.src}
                alt={image.alt}
                fill
                sizes="100vw"
                className={cn(
                  "object-contain px-4 pb-20 transition-opacity duration-500",
                  active === index ? "opacity-100" : "opacity-0",
                )}
              />
            ))}
          </div>
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-4 px-5 pb-6">
            <button
              type="button"
              onClick={() => setActive((i) => (i - 1 + images.length) % images.length)}
              className="grid size-10 place-items-center rounded-full border border-ivory/25 text-ivory/80 transition-colors hover:border-gilt hover:text-gilt"
              aria-label="Previous image"
              tabIndex={lightbox ? 0 : -1}
            >
              <ArrowLeft className="size-4" />
            </button>
            <span className="text-[10px] tracking-[0.2em] text-ivory/50 tabular-nums">
              {active + 1} / {images.length}
            </span>
            <button
              type="button"
              onClick={() => setActive((i) => (i + 1) % images.length)}
              className="grid size-10 place-items-center rounded-full border border-ivory/25 text-ivory/80 transition-colors hover:border-gilt hover:text-gilt"
              aria-label="Next image"
              tabIndex={lightbox ? 0 : -1}
            >
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
