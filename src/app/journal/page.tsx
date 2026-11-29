import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { journalPosts } from "@/data/journal";

export const metadata: Metadata = {
  title: "The Journal — notes on glass, gilt and living with mirrors",
  description:
    "Collecting guides, care notes and commission diaries from the Studio Ayena atelier.",
};

export default function JournalPage() {
  const [lead, ...rest] = journalPosts;

  return (
    <div className="pt-[112px] md:pt-[124px]">
      <section className="shell">
        <nav className="flex items-center gap-2 pb-8 text-[9px] tracking-[0.18em] text-ink/40 uppercase">
          <Link href="/" className="transition-colors hover:text-ink">
            Maison
          </Link>
          <span>/</span>
          <span className="text-ink/70">The Journal</span>
        </nav>

        <Reveal className="max-w-[700px]">
          <p className="eyebrow text-gold">The Journal</p>
          <h1 className="mt-5 font-display text-[clamp(2.6rem,6vw,4.6rem)] leading-[0.96] tracking-[-0.02em]">
            Notes on glass, gilt
            <span className="italic"> and living with mirrors.</span>
          </h1>
          <p className="mt-5 max-w-[520px] text-[13.5px] leading-[1.95] text-ink/65">
            Written by the people who hang the pieces — conservators, gilders and
            the curator who answers the phone at Bruton Place.
          </p>
        </Reveal>

        <Reveal className="mt-12" variant="image">
          <Link href={`/journal/${lead.slug}`} className="group grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="relative aspect-[16/10] overflow-hidden bg-parchment">
              <Image
                src={lead.image}
                alt={lead.title}
                fill
                priority
                sizes="(max-width: 1024px) 92vw, 55vw"
                className="object-cover transition-transform duration-[1400ms] group-hover:scale-[1.03]"
                style={{ objectPosition: lead.focus }}
              />
            </div>
            <div>
              <p className="flex items-center gap-2 text-[9px] tracking-[0.18em] text-ink/40 uppercase">
                <span className="text-gold">{lead.category}</span>
                <span className="size-[3px] rounded-full bg-ink/20" />
                {lead.readingTime}
                <span className="size-[3px] rounded-full bg-ink/20" />
                {lead.date}
              </p>
              <h2 className="mt-4 font-display text-[clamp(1.8rem,3.6vw,2.8rem)] leading-[1.06] transition-colors duration-500 group-hover:text-gold">
                {lead.title}
              </h2>
              <p className="mt-4 max-w-[460px] text-[13px] leading-[1.9] text-ink/60">
                {lead.excerpt}
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-[10px] tracking-[0.18em] uppercase">
                Read the entry <span aria-hidden>→</span>
              </span>
            </div>
          </Link>
        </Reveal>
      </section>

      <section className="shell py-16 md:py-20">
        <div className="grid gap-10 border-t border-ink/10 pt-10 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((post, index) => (
            <Reveal key={post.slug} delay={index * 60}>
              <Link href={`/journal/${post.slug}`} className="group block">
                <div className="relative aspect-[5/4] overflow-hidden bg-parchment">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 90vw, 30vw"
                    className="object-cover transition-transform duration-[1300ms] group-hover:scale-[1.05]"
                    style={{ objectPosition: post.focus }}
                  />
                </div>
                <p className="mt-4 flex items-center gap-2 text-[9px] tracking-[0.18em] text-ink/40 uppercase">
                  <span className="text-gold">{post.category}</span>
                  <span className="size-[3px] rounded-full bg-ink/20" />
                  {post.readingTime}
                </p>
                <h2 className="mt-2 font-display text-[22px] leading-[1.2] transition-colors duration-500 group-hover:text-gold">
                  {post.title}
                </h2>
                <p className="mt-2 line-clamp-2 text-[12px] leading-6 text-ink/55">
                  {post.excerpt}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
