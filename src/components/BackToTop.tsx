"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const y = window.scrollY;
      setProgress(Math.min(1, y / max));
      setVisible(y > window.innerHeight * 0.9);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const circumference = 2 * Math.PI * 20;

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={cn(
        "fixed bottom-5 right-5 z-[92] grid size-12 place-items-center rounded-full border border-ink/20 bg-linen/95 text-ink shadow-[0_18px_40px_-24px_rgba(15,13,10,0.6)] backdrop-blur transition-all duration-500 hover:border-gold hover:bg-ink hover:text-ivory",
        visible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0",
      )}
    >
      <svg viewBox="0 0 44 44" className="absolute inset-0 size-full -rotate-90" aria-hidden>
        <circle cx="22" cy="22" r="20" fill="none" stroke="currentColor" strokeOpacity="0.15" />
        <circle
          cx="22"
          cy="22"
          r="20"
          fill="none"
          stroke="var(--color-gold)"
          strokeWidth="1.5"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - progress)}
          strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 0.2s linear" }}
        />
      </svg>
      <span className="relative text-[13px] leading-none">↑</span>
    </button>
  );
}
