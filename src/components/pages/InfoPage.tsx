import type { ReactNode } from "react";
import Link from "next/link";
import PageHero from "./PageHero";
import Reveal from "../Reveal";

export type InfoSection = {
  heading: string;
  body?: string[];
  list?: string[];
};

export default function InfoPage({
  eyebrow,
  title,
  intro,
  crumb,
  sections,
  aside,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  crumb: string;
  sections: InfoSection[];
  aside?: { title: string; body: string; href: string; cta: string };
}) {
  return (
    <div className="pt-[112px] md:pt-[124px]">
      <PageHero eyebrow={eyebrow} title={title} intro={intro} crumb={crumb} />

      <section className="shell pb-20">
        <div className="grid gap-12 border-t border-ink/10 pt-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <div className="space-y-10">
            {sections.map((section, index) => (
              <Reveal key={section.heading} delay={index * 40}>
                <div>
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-[12px] text-gold">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h2 className="font-display text-[24px] leading-tight">
                      {section.heading}
                    </h2>
                  </div>
                  {section.body?.map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 20)}
                      className="mt-3 text-[13px] leading-[1.95] text-ink/65"
                    >
                      {paragraph}
                    </p>
                  ))}
                  {section.list && (
                    <ul className="mt-3 space-y-2">
                      {section.list.map((item) => (
                        <li
                          key={item}
                          className="flex gap-3 text-[12.5px] leading-[1.85] text-ink/60"
                        >
                          <span className="mt-2 size-1 shrink-0 rotate-45 bg-gold" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </Reveal>
            ))}
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="border border-ink/10 p-6">
              <p className="eyebrow text-ink/40">Still unsure?</p>
              <p className="mt-3 font-display text-[23px] leading-[1.35]">
                The concierge answers in hours, not days.
              </p>
              <div className="mt-5 space-y-2 text-[12px]">
                <a href="tel:+442079460018" className="block transition-colors hover:text-gold">
                  +44 20 7946 0018
                </a>
                <a
                  href="mailto:concierge@studioayena.com"
                  className="block text-ink/60 transition-colors hover:text-gold"
                >
                  concierge@studioayena.com
                </a>
              </div>
              <Link href="/contact" className="btn mt-5 w-full">
                Contact the atelier
              </Link>
            </div>

            {aside && (
              <div className="mt-4 bg-parchment p-6">
                <p className="eyebrow text-gold">{aside.title}</p>
                <p className="mt-3 text-[12.5px] leading-6 text-ink/65">{aside.body}</p>
                <Link
                  href={aside.href}
                  className="link-u mt-4 inline-flex items-center gap-2 text-[10px] tracking-[0.16em] uppercase"
                >
                  {aside.cta} <span aria-hidden>→</span>
                </Link>
              </div>
            )}
          </aside>
        </div>
      </section>
    </div>
  );
}
