import type { Metadata } from "next";
import PageHero from "@/components/pages/PageHero";
import ContactForm from "@/components/pages/ContactForm";
import Reveal from "@/components/Reveal";
import { Mail, Phone, Pin } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Contact & private viewings",
  description:
    "Speak to the Studio Ayena concierge, book a private viewing at 14 Bruton Place, or send us a photograph of your wall.",
};

export default function ContactPage() {
  return (
    <div className="pt-[112px] md:pt-[124px]">
      <PageHero
        eyebrow="Concierge · seven days a week"
        title={
          <>
            Begin with a conversation,
            <span className="italic"> not a cart.</span>
          </>
        }
        intro="A curator answers every enquiry personally, usually within four hours. Send a photograph, a dimension, or simply a description of the room."
        crumb="Contact"
      />

      <section className="shell pb-20">
        <div className="grid gap-12 border-t border-ink/10 pt-10 lg:grid-cols-[1fr_0.8fr] lg:gap-20">
          <ContactForm />

          <Reveal delay={80}>
            <div className="space-y-8">
              <div>
                <p className="eyebrow text-ink/40">The atelier</p>
                <div className="mt-4 space-y-4 text-[13px] leading-7 text-ink/70">
                  <p className="flex gap-3">
                    <Pin className="mt-1.5 size-4 shrink-0 text-gold" />
                    14 Bruton Place
                    <br />
                    Mayfair, London W1J 6NE
                  </p>
                  <p className="flex gap-3">
                    <Phone className="mt-1.5 size-4 shrink-0 text-gold" />
                    <a href="tel:+442079460018" className="transition-colors hover:text-gold">
                      +44 20 7946 0018
                    </a>
                  </p>
                  <p className="flex gap-3">
                    <Mail className="mt-1.5 size-4 shrink-0 text-gold" />
                    <a
                      href="mailto:concierge@studioayena.com"
                      className="transition-colors hover:text-gold"
                    >
                      concierge@studioayena.com
                    </a>
                  </p>
                </div>
              </div>

              <div className="border-t border-ink/10 pt-6">
                <p className="eyebrow text-ink/40">Opening hours</p>
                <dl className="mt-4 space-y-2 text-[12px]">
                  {[
                    ["Monday – Friday", "09:00 – 18:00"],
                    ["Saturday", "10:00 – 17:00"],
                    ["Sunday", "By appointment"],
                    ["Private viewings", "Daily, 08:00 – 20:00"],
                  ].map(([day, hours]) => (
                    <div key={day} className="flex justify-between border-b border-ink/8 pb-2">
                      <dt className="text-ink/55">{day}</dt>
                      <dd>{hours}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="bg-ink p-6 text-ivory">
                <p className="eyebrow text-gilt">Paris atelier</p>
                <p className="mt-3 font-display text-[22px] leading-[1.4]">
                  18 rue de Poitou
                  <br />
                  75003 Paris
                </p>
                <p className="mt-3 text-[11px] leading-5 text-ivory/55">
                  European commissions and Venetian silvering. Visits by
                  appointment only.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
