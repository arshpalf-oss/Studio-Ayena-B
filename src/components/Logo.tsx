import Link from "next/link";
import { cn } from "@/lib/utils";

export default function Logo({
  className,
  tone = "ink",
  compact = false,
}: {
  className?: string;
  tone?: "ink" | "ivory";
  compact?: boolean;
}) {
  return (
    <Link
      href="/"
      aria-label="Studio Ayena — home"
      className={cn(
        "group inline-flex shrink-0 items-center gap-2.5",
        tone === "ivory" ? "text-ivory" : "text-ink",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          "relative grid size-8 shrink-0 place-items-center overflow-hidden rounded-full border transition-colors duration-700 xl:size-9",
          tone === "ivory" ? "border-ivory/35" : "border-ink/25",
        )}
      >
        <span
          className={cn(
            "font-brand text-[15px] leading-none tracking-[0.08em] transition-transform duration-700 group-hover:-translate-y-full",
            tone === "ivory" ? "text-ivory" : "text-ink",
          )}
        >
          A
        </span>
        <span
          className="absolute inset-0 grid translate-y-full place-items-center font-brand text-[15px] leading-none tracking-[0.08em] text-gold transition-transform duration-700 group-hover:translate-y-0"
        >
          A
        </span>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-brand text-[19px] leading-none tracking-[0.14em] whitespace-nowrap uppercase xl:text-[21px] xl:tracking-[0.16em]">
          Ayena
        </span>
        {!compact && (
          <span
            className={cn(
              "mt-1 whitespace-nowrap text-[8px] tracking-[0.34em] uppercase xl:tracking-[0.4em]",
              tone === "ivory" ? "text-ivory/55" : "text-ink/45",
            )}
          >
            Studio · Mirrors
          </span>
        )}
      </span>
    </Link>
  );
}
