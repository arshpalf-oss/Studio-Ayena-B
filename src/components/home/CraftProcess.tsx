import Image from "next/image";
import Link from "next/link";
import Reveal from "../Reveal";
import { ArrowRight } from "../Icons";

const steps = [
  {
    number: "I",
    title: "Sourcing",
    body: "Two buyers, 140 house sales a year across France, Italy and the British Isles. We buy the piece, not the story.",
  },
  {
    number: "II",
    title: "Conservation",
    body: "Loose joins consolidated, losses stabilised, gilding toned — never over-restored. Every intervention is photographed.",
  },
  {
    number: "III",
    title: "Silvering",
    body: "Period plates are left waxed and untouched where possible. Replacements are hand-silvered in the original method.",
  },
  {
    number: "IV",
    title: "Installation",
    body: "Crated in ply, delivered by fitters who level, anchor and hang — then take the packaging away with them.",
  },
];

export default function CraftProcess() {
  return (
    <section className="bg-parchment py-20 md:py-28">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <Reveal>
              <p className="eyebrow text-gold">The making</p>
              <h2 className="mt-4 font-display text-[clamp(2rem,4.2vw,3.2rem)] leading-[1.04] text-balance">
                Four hands, eleven weeks,
                <span className="italic"> one mirror.</span>
              </h2>
              <p className="mt-5 max-w-[420px] text-[15px] leading-[1.9] text-ink/80">
                A commission passes through the same four stages as a piece
                recovered from a château — because the standard should not
                depend on the century.
              </p>
            </Reveal>

            <Reveal delay={100} className="mt-9 grid grid-cols-2 gap-3">
              <div className="relative col-span-2 aspect-[16/9] overflow-hidden bg-smoke">
                <Image
                  src="/images/products/lune-minuit.jpg"
                  alt="Gilded rays of a sunburst mirror catching the light"
                  fill
                  sizes="(max-width: 1024px) 90vw, 40vw"
                  className="object-cover"
                  style={{ objectPosition: "50% 42%" }}
                />
              </div>
              <div className="relative aspect-square overflow-hidden bg-smoke">
                <Image
                  src="/images/products/mirage-plaster.jpg"
                  alt="Hand-troweled plaster rim of the Mirage mirror"
                  fill
                  sizes="25vw"
                  className="object-cover"
                  style={{ objectPosition: "30% 32%", transform: "scale(2.1)" }}
                />
              </div>
              <div className="relative aspect-square overflow-hidden bg-smoke">
                <Image
                  src="/images/products/odette-venetian.jpg"
                  alt="Hand-etching on Venetian glass"
                  fill
                  sizes="25vw"
                  className="object-cover"
                  style={{ objectPosition: "26% 42%", transform: "scale(2.1)" }}
                />
              </div>
            </Reveal>
          </div>

          <div className="lg:pt-14">
            <ol className="border-t border-ink/12">
              {steps.map((step, index) => (
                <Reveal as="li" key={step.number} delay={index * 70}>
                  <div className="group grid grid-cols-[52px_1fr] items-start gap-4 border-b border-ink/12 py-6 transition-colors duration-500 hover:bg-ivory/60 md:grid-cols-[70px_1fr_auto]">
                    <span className="font-display text-[26px] leading-none text-ink/25 transition-colors duration-500 group-hover:text-gold">
                      {step.number}
                    </span>
                    <div>
                      <h3 className="font-display text-[22px] leading-tight">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 max-w-[420px] text-[14px] leading-[1.8] text-ink/75">
                        {step.body}
                      </p>
                    </div>
                    <span className="hidden text-[9px] tracking-[0.18em] text-ink/25 uppercase md:block">
                      0{index + 1}
                    </span>
                  </div>
                </Reveal>
              ))}
            </ol>

            <Reveal delay={260} className="mt-8 flex flex-wrap items-center gap-5">
              <Link href="/about" className="link-u inline-flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase">
                Inside the atelier
                <ArrowRight className="size-3.5" />
              </Link>
              <span className="text-[10px] tracking-[0.16em] text-ink/40 uppercase">
                Visits by appointment, Bruton Place
              </span>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
