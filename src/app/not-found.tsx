import Link from "next/link";

export default function NotFound() {
  return (
    <div className="relative flex min-h-[80svh] items-center overflow-hidden bg-ivory pt-24">
      <div className="shell">
        <div className="max-w-[560px]">
          <p className="eyebrow text-gold">404 — nothing here</p>
          <h1 className="mt-5 font-display text-[clamp(2.6rem,7vw,5rem)] leading-[0.96]">
            This room
            <span className="italic"> has no mirror.</span>
          </h1>
          <p className="mt-5 max-w-[420px] text-[13px] leading-[1.9] text-ink/60">
            The page you were looking for has been moved, sold, or never existed.
            The collection, however, is exactly where you left it.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/shop" className="btn">
              The collection
            </Link>
            <Link href="/atelier" className="btn btn-outline">
              Commission a piece
            </Link>
          </div>
        </div>
        <p
          aria-hidden
          className="pointer-events-none absolute -bottom-10 right-0 select-none font-brand text-[clamp(8rem,26vw,22rem)] leading-none text-ink/[0.04]"
        >
          404
        </p>
      </div>
    </div>
  );
}
