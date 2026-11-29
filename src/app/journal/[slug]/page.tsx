import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import { getPost, journalPosts } from "@/data/journal";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return journalPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Entry not found" };
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/journal/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.image }],
    },
  };
}

export default async function JournalPostPage({ params }: { params: Params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const more = journalPosts.filter((entry) => entry.slug !== post.slug).slice(0, 2);

  return (
    <article className="pt-[112px] md:pt-[124px]">
      <div className="shell">
        <nav className="flex items-center gap-2 pb-8 text-[9px] tracking-[0.18em] text-ink/40 uppercase">
          <Link href="/" className="transition-colors hover:text-ink">
            Maison
          </Link>
          <span>/</span>
          <Link href="/journal" className="transition-colors hover:text-ink">
            Journal
          </Link>
          <span>/</span>
          <span className="max-w-[220px] truncate text-ink/70">{post.title}</span>
        </nav>

        <header className="mx-auto max-w-[760px] text-center">
          <p className="flex items-center justify-center gap-2 text-[9px] tracking-[0.18em] text-ink/40 uppercase">
            <span className="text-gold">{post.category}</span>
            <span className="size-[3px] rounded-full bg-ink/20" />
            {post.readingTime}
            <span className="size-[3px] rounded-full bg-ink/20" />
            {post.date}
          </p>
          <h1 className="mt-5 font-display text-[clamp(2.2rem,5.2vw,3.9rem)] leading-[1.02] tracking-[-0.02em] text-balance">
            {post.title}
          </h1>
          <p className="mx-auto mt-5 max-w-[560px] text-[13.5px] leading-[1.9] text-ink/60">
            {post.excerpt}
          </p>
        </header>

        <Reveal variant="image" className="mx-auto mt-10 max-w-[1060px]">
          <div className="relative aspect-[16/9] overflow-hidden bg-parchment">
            <Image
              src={post.image}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 1060px) 94vw, 1060px"
              className="object-cover"
              style={{ objectPosition: post.focus }}
            />
          </div>
          <p className="mt-2.5 text-[9px] tracking-[0.14em] text-ink/35 uppercase">
            From the Studio Ayena archive
          </p>
        </Reveal>

        <div className="mx-auto mt-12 max-w-[640px]">
          {post.body.map((paragraph) => (
            <p
              key={paragraph.slice(0, 24)}
              className="mb-6 text-[14px] leading-[1.95] text-ink/70 first:text-[15.5px] first:text-ink/80"
            >
              {paragraph}
            </p>
          ))}

          <div className="mt-10 border-t border-ink/10 pt-6">
            <p className="text-[9px] tracking-[0.18em] text-ink/40 uppercase">
              Written by the atelier
            </p>
            <p className="mt-2 text-[12px] leading-6 text-ink/55">
              Studio Ayena, 14 Bruton Place, Mayfair. Questions on anything in
              this entry are welcome at{" "}
              <a href="mailto:concierge@studioayena.com" className="underline underline-offset-4">
                concierge@studioayena.com
              </a>
              .
            </p>
          </div>
        </div>
      </div>

      <section className="shell py-16 md:py-20">
        <div className="border-t border-ink/10 pt-8">
          <div className="flex items-end justify-between">
            <p className="eyebrow text-gold">Keep reading</p>
            <Link href="/journal" className="link-u text-[10px] tracking-[0.18em] uppercase">
              All entries
            </Link>
          </div>
          <div className="mt-6 grid gap-8 md:grid-cols-2">
            {more.map((entry) => (
              <Link key={entry.slug} href={`/journal/${entry.slug}`} className="group flex gap-4">
                <div className="relative aspect-square w-[38%] shrink-0 overflow-hidden bg-parchment">
                  <Image
                    src={entry.image}
                    alt=""
                    fill
                    sizes="200px"
                    className="object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                    style={{ objectPosition: entry.focus }}
                  />
                </div>
                <div className="self-center">
                  <p className="text-[9px] tracking-[0.16em] text-gold uppercase">
                    {entry.category}
                  </p>
                  <h2 className="mt-1.5 font-display text-[20px] leading-[1.25] transition-colors group-hover:text-gold">
                    {entry.title}
                  </h2>
                  <p className="mt-1.5 text-[10px] tracking-[0.1em] text-ink/40 uppercase">
                    {entry.readingTime}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
