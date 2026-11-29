import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AtelierBuilder from "@/components/atelier/AtelierBuilder";
import TemplateGallery from "@/components/atelier/TemplateGallery";
import Reveal from "@/components/Reveal";
import { ArrowRight, Hammer, Ruler, Shield, Sparkle } from "@/components/Icons";
import { atelierSteps } from "@/data/atelier";

export const metadata: Metadata = {
  title: "The Bespoke Atelier — design a mirror from scratch",
  description:
    "Choose a silhouette, dimensions, frame finish and glass, add a hand-engraved inscription, and reserve a bespoke mirror commission with Studio Ayena.",
};

const practicalities = [
  { Icon: Ruler, label: "Exact dimensions", value: "To the millimetre" },
  { Icon: Sparkle, label: "Material samples", value: "Posted free" },
  { Icon: Hammer, label: "Lead time", value: "10–12 weeks" },
  { Icon: Shield, label: "Guarantee", value: "10 years" },
];

export default function AtelierPage() {
  return (
    <div className="pt-[120px] md:pt-[132px]">
      <section className="shell">
        <nav className="flex items-center gap-2 pb-8 text-[9px] tracking-[0.18em] text-ink/40 uppercase">
          <Link href="/" className="transition-colors hover:text-ink">
            Maison
          </Link>
          <span>/</span>
          <span className="text-ink/70">Bespoke Atelier</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <Reveal>
            <p className="eyebrow text-gold">L&apos;atelier sur mesure · since 1978</p>
            <h1 className="mt-5 font-display text-[clamp(2.8rem,6.6vw,5.4rem)] leading-[0.94] tracking-[-0.02em]">
              Design a mirror
              <br />
              <span className="italic">from nothing at all.</span>
            </h1>
            <p className="mt-6 max-w-[540px] text-[14px] leading-[1.95] text-ink/75">
              Begin with one of six pre-built mirrors, or with nothing at all.
              Then set the silhouette, the exact height and width, the frame,
              the carved border, the glass, the storage, the lighting and the
              line of engraving — and watch the model change as you choose.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a href="#templates" className="btn group">
                Browse pre-built mirrors
                <ArrowRight className="size-3.5 transition-transform duration-500 group-hover:translate-x-1" />
              </a>
              <a
                href="#configurator"
                className="text-[11.5px] font-medium tracking-[0.16em] uppercase underline underline-offset-4 hover:text-gold"
              >
                Design from scratch
              </a>
            </div>
          </Reveal>

          <Reveal variant="image" delay={100}>
            <div className="relative aspect-[5/4] overflow-hidden">
              <Image
                src="/images/products/chateau-verre.jpg"
                alt="Carving and gilding detail in the atelier"
                fill
                sizes="(max-width: 1024px) 90vw, 40vw"
                className="object-cover"
                style={{ objectPosition: "50% 22%", transform: "scale(1.6)" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/45 to-transparent" />
              <p className="absolute inset-x-5 bottom-4 text-[9px] leading-4 tracking-[0.16em] text-ivory/75 uppercase">
                Bruton Place workshop · 47 years at the same bench
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden border border-ink/10 bg-ink/10 sm:grid-cols-4">
          {practicalities.map(({ Icon, label, value }) => (
            <div key={label} className="flex items-center gap-3 bg-ivory px-4 py-3.5">
              <Icon className="size-4 shrink-0 text-gold" />
              <div>
                <p className="text-[8px] tracking-[0.18em] text-ink/40 uppercase">{label}</p>
                <p className="mt-0.5 text-[11px]">{value}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="templates" className="shell scroll-mt-28 pb-4 pt-12 md:pt-16">
        <TemplateGallery />
      </section>

      <section id="configurator" className="shell scroll-mt-24 py-12 md:py-16">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-t border-ink/12 pt-8">
          <div>
            <p className="eyebrow text-gold">03 — The configurator</p>
            <h2 className="mt-2 font-display text-[clamp(1.8rem,3.4vw,2.6rem)] leading-[1.05]">
              One mirror, every variable.
            </h2>
          </div>
          <p className="max-w-[420px] text-[12.5px] leading-[1.85] text-ink/70">
            The model on the left is drawn to your exact proportions. Storage,
            lighting, borders and add-ons appear on it the moment you select
            them — nothing is a stock photograph.
          </p>
        </div>
        <AtelierBuilder />
      </section>

      <section className="border-t border-ink/10 bg-parchment py-16 md:py-20">
        <div className="shell">
          <Reveal className="max-w-[560px]">
            <p className="eyebrow text-gold">From call to cornice</p>
            <h2 className="mt-4 font-display text-[clamp(1.9rem,3.6vw,2.8rem)] leading-[1.05]">
              Four stages, eleven weeks,
              <span className="italic"> no surprises.</span>
            </h2>
          </Reveal>

          <div className="mt-9 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {atelierSteps.map((step, index) => (
              <Reveal key={step.index} delay={index * 70}>
                <p className="font-display text-[46px] leading-none text-ink/15">
                  {step.index}
                </p>
                <h3 className="mt-2 font-display text-[22px] leading-tight">{step.title}</h3>
                <p className="mt-2 text-[12px] leading-[1.85] text-ink/55">{step.body}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-ink/12 pt-7 sm:flex-row sm:items-center">
            <p className="max-w-[480px] font-display text-[22px] leading-[1.4]">
              Prefer to begin with a conversation?
              <span className="text-ink/50">
                {" "}
                Our curator answers within four hours, seven days a week.
              </span>
            </p>
            <div className="flex gap-3">
              <a href="mailto:atelier@studioayena.com" className="btn btn-outline">
                Email the atelier
              </a>
              <a href="tel:+442079460018" className="btn">
                Call +44 20 7946 0018
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory py-16">
        <div className="shell grid gap-10 lg:grid-cols-2 lg:items-center">
          <Reveal variant="image">
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src="/images/products/triptych-palais.jpg"
                alt="A completed triptych commission in a panelled salon"
                fill
                sizes="(max-width: 1024px) 90vw, 50vw"
                className="object-cover"
                style={{ objectPosition: "50% 45%" }}
              />
            </div>
          </Reveal>
          <div>
            <Reveal>
              <p className="eyebrow text-gold">Not sure where to begin?</p>
              <h2 className="mt-4 font-display text-[clamp(1.8rem,3.4vw,2.6rem)] leading-[1.08]">
                Send us the wall.
                <br />
                <span className="italic">We&apos;ll send back the mirror.</span>
              </h2>
              <p className="mt-5 max-w-[440px] text-[13px] leading-[1.9] text-ink/60">
                Photograph the space with your phone, note the ceiling height and
                anything that must stay. Within 48 hours you receive a true-scale
                composite of two or three pieces — including commissions not yet
                drawn for anyone else.
              </p>
              <Link href="/contact" className="btn mt-7">
                Request a placement study
                <ArrowRight className="size-3.5" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
