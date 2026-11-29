import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { ArrowRight } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Our House — since 1978",
  description:
    "Three generations of gilders, a workshop behind Bruton Place, and one standard: nothing leaves until we would hang it ourselves.",
};

const timeline = [
  {
    year: "1978",
    title: "A frame on a kitchen table",
    body: "Marguerite Ayena buys a carved giltwood frame at a Normandy house sale and restores it in South Kensington. It sells before it is finished.",
  },
  {
    year: "1986",
    title: "The Bruton Place workshop",
    body: "The house takes its first permanent bench in Mayfair. The gilding room still occupies the same north-facing space.",
  },
  {
    year: "1998",
    title: "The heritage vault",
    body: "A formal conservation department is established, along with the practice of issuing a written condition report with every antique.",
  },
  {
    year: "2011",
    title: "Paris atelier",
    body: "A second workshop opens near the Marais for European commissions and Venetian silvering.",
  },
  {
    year: "2025",
    title: "Twelve pieces, one standard",
    body: "The collection is deliberately small. Everything is held, measured and photographed by the people who will hang it.",
  },
];

const voices = [
  {
    name: "Camille Rousseau",
    role: "Draughtsman, Paris",
    quote:
      "Every commission starts as an arguing line on paper. My job is to make the argument calm by the time it reaches the carving bench.",
  },
  {
    name: "Ezra Whitlock",
    role: "Master gilder, London",
    quote:
      "Gold is unforgiving. You can hide a wobble in a painted frame; you cannot hide it in leaf. The carving has to be honest first.",
  },
  {
    name: "Noor Haddad",
    role: "Conservator",
    quote:
      "My instinct is always to intervene less. A mirror's history is a material, and our work is to keep it legible.",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-[112px] md:pt-[124px]">
      <section className="shell">
        <nav className="flex items-center gap-2 pb-8 text-[9px] tracking-[0.18em] text-ink/40 uppercase">
          <Link href="/" className="transition-colors hover:text-ink">
            Maison
          </Link>
          <span>/</span>
          <span className="text-ink/70">Our House</span>
        </nav>

        <Reveal>
          <p className="eyebrow text-gold">Est. 1978 · London & Paris</p>
          <h1 className="mt-5 max-w-[900px] font-display text-[clamp(2.6rem,6.6vw,5.2rem)] leading-[0.94] tracking-[-0.025em]">
            A house built on
            <span className="italic"> one good reflection.</span>
          </h1>
        </Reveal>

        <Reveal variant="image" delay={80} className="mt-10">
          <div className="relative aspect-[16/8] overflow-hidden bg-parchment">
            <Image
              src="/images/hero.jpg"
              alt="The Studio Ayena atelier hallway, hung with a monumental gilded mirror"
              fill
              priority
              sizes="100vw"
              className="object-cover"
              style={{ objectPosition: "50% 50%" }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
            <p className="absolute inset-x-6 bottom-5 text-[9px] tracking-[0.18em] text-ivory/70 uppercase">
              The Mayfair hallway · every piece is hung here before it is sold
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal>
            <p className="font-display text-[clamp(1.5rem,2.6vw,2.1rem)] leading-[1.35] text-balance">
              “We are not in the business of new mirrors. We are in the business of
              rooms that feel finished.”
            </p>
            <p className="mt-4 text-[9px] tracking-[0.2em] text-ink/40 uppercase">
              Marguerite Ayena, founder
            </p>
          </Reveal>

          <Reveal delay={100}>
            <div className="space-y-5 text-[13.5px] leading-[1.95] text-ink/65">
              <p>
                Studio Ayena began with a single frame and an inconvenient
                conviction: that a mirror is not a decorative object but a
                structural one. It changes how a room is entered, how a hallway
                behaves at dusk, how a client sees themselves crossing a landing.
              </p>
              <p>
                Nearly five decades later, the house holds a deliberately small
                collection. Two buyers travel to roughly 140 house sales a year
                across France, Italy and the British Isles. Most pieces are
                declined. The ones that arrive are conserved rather than
                restored, photographed at raking angles, and documented to a
                standard usually reserved for museum loans.
              </p>
              <p>
                The commissions are made by the same hands, in the same rooms —
                eight people, four benches, one north-facing gilding space that
                has not moved since 1986.
              </p>
              <div className="grid grid-cols-3 gap-4 border-t border-ink/10 pt-6">
                {[
                  ["8", "In the atelier"],
                  ["1,240+", "Rooms dressed"],
                  ["38", "Countries"],
                ].map(([value, label]) => (
                  <div key={label}>
                    <p className="font-display text-[26px] leading-none">{value}</p>
                    <p className="mt-1.5 text-[8.5px] tracking-[0.16em] text-ink/40 uppercase">
                      {label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mt-16 border-y border-ink/10 bg-parchment py-16">
        <div className="shell">
          <Reveal className="max-w-[520px]">
            <p className="eyebrow text-gold">A short history</p>
            <h2 className="mt-4 font-display text-[clamp(1.9rem,3.6vw,2.8rem)] leading-[1.06]">
              Five dates that matter.
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-px overflow-hidden border border-ink/12 bg-ink/12 sm:grid-cols-2 lg:grid-cols-5">
            {timeline.map((entry, index) => (
              <Reveal key={entry.year} delay={index * 60}>
                <div className="h-full bg-ivory p-5">
                  <p className="font-display text-[30px] leading-none text-gold">
                    {entry.year}
                  </p>
                  <h3 className="mt-3 text-[11.5px] tracking-[0.06em]">{entry.title}</h3>
                  <p className="mt-2 text-[11px] leading-[1.8] text-ink/55">{entry.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-16 md:py-20">
        <Reveal className="max-w-[520px]">
          <p className="eyebrow text-gold">The people</p>
          <h2 className="mt-4 font-display text-[clamp(1.9rem,3.6vw,2.8rem)] leading-[1.06]">
            Eight hands behind every mirror.
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {voices.map((voice, index) => (
            <Reveal key={voice.name} delay={index * 70}>
              <div className="border-t border-ink/15 pt-5">
                <p className="font-display text-[22px] leading-none">{voice.name}</p>
                <p className="mt-1.5 text-[9px] tracking-[0.18em] text-ink/40 uppercase">
                  {voice.role}
                </p>
                <p className="mt-4 text-[12.5px] leading-[1.9] text-ink/60 italic">
                  “{voice.quote}”
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 flex flex-col items-start justify-between gap-5 border-t border-ink/10 pt-7 sm:flex-row sm:items-center">
          <p className="max-w-[460px] font-display text-[22px] leading-[1.4]">
            The vault is open by appointment.
            <span className="text-ink/50"> Come and stand in front of the glass.</span>
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="btn">
              Book a viewing
            </Link>
            <Link href="/shop" className="btn btn-outline group">
              The collection
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
