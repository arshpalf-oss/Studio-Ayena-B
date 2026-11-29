import Link from "next/link";

export default function PageHero({
  eyebrow,
  title,
  intro,
  crumb,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: string;
  crumb: string;
}) {
  return (
    <section className="shell pb-10">
      <nav className="flex items-center gap-2 pb-8 text-[9px] tracking-[0.18em] text-ink/40 uppercase">
        <Link href="/" className="transition-colors hover:text-ink">
          Maison
        </Link>
        <span>/</span>
        <span className="text-ink/70">{crumb}</span>
      </nav>
      <p className="eyebrow text-gold">{eyebrow}</p>
      <h1 className="mt-5 max-w-[860px] font-display text-[clamp(2.4rem,5.6vw,4.2rem)] leading-[0.98] tracking-[-0.02em]">
        {title}
      </h1>
      {intro && (
        <p className="mt-5 max-w-[560px] text-[13.5px] leading-[1.95] text-ink/65">
          {intro}
        </p>
      )}
    </section>
  );
}
