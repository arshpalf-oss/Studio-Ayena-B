import Image from "next/image";
import Link from "next/link";
import Reveal from "../Reveal";
import { ArrowRight } from "../Icons";
import { journalPosts } from "@/data/journal";

export default function JournalTeaser() {
  return (
    <section className="bg-ivory pb-20 md:pb-28">
      <div className="shell">
        <Reveal className="flex flex-col gap-5 border-b border-ink/10 pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-gold">The Journal</p>
            <h2 className="mt-4 font-display text-[clamp(1.9rem,3.6vw,2.8rem)] leading-[1.06]">
              Notes on glass, gilt and
              <span className="italic"> living with mirrors.</span>
            </h2>
          </div>
          <Link
            href="/journal"
            className="link-u inline-flex shrink-0 items-center gap-2 self-start text-[10px] tracking-[0.2em] uppercase"
          >
            All entries
            <ArrowRight className="size-3.5" />
          </Link>
        </Reveal>

        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {journalPosts.slice(0, 3).map((post, index) => (
            <Reveal key={post.slug} delay={index * 80}>
              <Link href={`/journal/${post.slug}`} className="group block">
                <div className="relative aspect-[5/4] overflow-hidden bg-parchment">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 90vw, 30vw"
                    className="object-cover transition-transform duration-[1300ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                    style={{ objectPosition: post.focus ?? "50% 50%" }}
                  />
                </div>
                <p className="mt-4 flex items-center gap-2 text-[11px] font-medium tracking-[0.16em] text-ink/65 uppercase">
                  <span className="text-gold">{post.category}</span>
                  <span className="size-[3px] rounded-full bg-ink/20" />
                  {post.readingTime}
                </p>
                <h3 className="mt-2 font-display text-[22px] leading-[1.2] transition-colors duration-500 group-hover:text-gold">
                  {post.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-[14px] leading-[1.75] text-ink/75">
                  {post.excerpt}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
