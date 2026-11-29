import Image from "next/image";
import Link from "next/link";
import Reveal from "../Reveal";
import { ArrowRight } from "../Icons";

export default function Manifesto() {
  return (
    <section className="relative bg-ivory py-20 md:py-28">
      <div className="shell grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
        <Reveal variant="image" className="relative order-2 lg:order-1">
          <div className="relative aspect-[4/5] overflow-hidden bg-parchment">
            <Image
              src="/images/products/odette-venetian.jpg"
              alt="A Venetian etched mirror photographed above a gilded console"
              fill
              sizes="(max-width: 1024px) 90vw, 45vw"
              className="object-cover"
              style={{ objectPosition: "52% 45%" }}
            />
          </div>
          <div className="absolute -bottom-8 -right-4 hidden w-[210px] border border-ink/10 bg-ivory p-5 shadow-[0_24px_60px_-40px_rgba(20,18,15,0.6)] sm:block lg:-right-10">
            <p className="font-display text-[34px] leading-none">47</p>
            <p className="mt-1 text-[10.5px] font-medium tracking-[0.18em] text-ink/70 uppercase">
              Years at the bench
            </p>
            <div className="mt-3 h-px w-full bg-ink/10" />
            <p className="mt-3 text-[12px] leading-5 text-ink/75">
              Three generations of gilders, one workshop behind Bruton Place.
            </p>
          </div>
          <span
            aria-hidden
            className="absolute -left-4 top-6 hidden h-24 w-px bg-gold/40 lg:block"
          />
        </Reveal>

        <div className="order-1 lg:order-2">
          <Reveal>
            <p className="eyebrow text-gold">The house</p>
            <h2 className="mt-5 font-display text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.04] text-balance">
              We do not make mirrors.
              <br />
              We make
              <span className="italic"> rooms that listen.</span>
            </h2>
          </Reveal>

          <Reveal delay={120}>
            <div className="mt-7 space-y-5 text-[15.5px] leading-[1.9] text-ink/80">
              <p>
                Studio Ayena began in 1978 with a single giltwood frame bought at
                a Normandy house sale, restored on a kitchen table in South
                Kensington, and sold before it was finished.
              </p>
              <p>
                Today the same discipline governs the house: nothing leaves the
                atelier until we would hang it ourselves. Antique pieces are
                conserved rather than erased — their foxing, their wear, their
                record of being looked at for two centuries.
              </p>
              <p className="text-ink/80 italic font-display text-[17px] leading-[1.7]">
                “A mirror is the only furniture that furnishes the person
                standing in front of it.”
              </p>
              <p className="text-[10px] tracking-[0.22em] text-ink/40 uppercase">
                — Marguerite Ayena, founder
              </p>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="mt-9 grid grid-cols-3 gap-4 border-t border-ink/10 pt-6">
              {[
                { value: "1,240+", label: "Rooms dressed" },
                { value: "38", label: "Countries delivered" },
                { value: "100%", label: "Hand-finished" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-[26px] leading-none">{stat.value}</p>
                  <p className="mt-1.5 text-[10.5px] leading-4 tracking-[0.14em] text-ink/65 uppercase">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
            <Link href="/about" className="link-u mt-8 inline-flex items-center gap-2 text-[11.5px] font-medium tracking-[0.16em] uppercase">
              Read our story
              <ArrowRight className="size-3.5" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
