import Link from "next/link";
import Image from "next/image";
import Reveal from "../Reveal";
import { ArrowRight, Shield, Ruler, Truck, Sparkle } from "../Icons";
import { products } from "@/data/products";
import { formatPrice } from "@/lib/format";

const spotlights = [
  {
    slug: "lune-minuit",
    eyebrow: "In the spotlight",
    headline: "The sunburst, reimagined for a\ncandlelit room.",
    copy: "Two hundred and twelve hand-carved rays, gilded in three tones around a hand-silvered convex plate. A Regency parlour conceit that turns any wall into an event.",
  },
];

export function Spotlight() {
  const product = products.find((item) => item.slug === spotlights[0].slug);
  if (!product) return null;

  return (
    <section className="relative overflow-hidden bg-ink text-ivory">
      <div className="grid lg:grid-cols-2">
        <div className="relative aspect-[4/5] lg:aspect-auto lg:min-h-[620px]">
          <Image
            src="/images/products/lune-minuit.jpg"
            alt="Gilded sunburst convex mirror on a charcoal wall"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
            style={{ objectPosition: "50% 45%" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent lg:bg-gradient-to-r" />
          <span className="absolute left-6 top-6 border border-ivory/25 px-3 py-1.5 text-[8.5px] tracking-[0.22em] text-ivory/75 uppercase backdrop-blur">
            Piece no. 03
          </span>
        </div>

        <div className="flex items-center px-6 py-16 md:px-16 lg:py-24">
          <div className="max-w-[480px]">
            <Reveal>
              <p className="eyebrow text-gilt">In the spotlight</p>
              <h2 className="mt-5 font-display text-[clamp(2.1rem,4.4vw,3.4rem)] leading-[1.03] text-balance text-ivory">
                The sunburst, reimagined
                <span className="italic text-gilt"> for a candlelit room.</span>
              </h2>
              <p className="mt-6 text-[15px] leading-[1.9] text-ivory/85">
                {spotlights[0].copy}
              </p>

              <dl className="mt-8 grid grid-cols-2 gap-y-4 border-t border-ivory/12 pt-6 text-[11px]">
                {[
                  ["Diameter", "132 cm"],
                  ["Plate", "40 cm convex"],
                  ["Rays", "212, triple-gilt"],
                  ["Edition", "3 remaining"],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-[10.5px] tracking-[0.18em] text-ivory/65 uppercase">
                      {label}
                    </dt>
                    <dd className="mt-1 text-[13px] text-ivory">{value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link href={`/product/${product.slug}`} className="btn btn-light group">
                  {formatPrice(product.price)} — View piece
                  <ArrowRight className="size-3.5 transition-transform duration-500 group-hover:translate-x-1" />
                </Link>
                <Link href="/shop" className="link-u text-[10px] tracking-[0.2em] text-ivory/60 uppercase">
                  See all decorative
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServiceStrip() {
  const services = [
    {
      Icon: Truck,
      title: "White-glove delivery",
      body: "Two-person install, levelling and packaging removal. Complimentary above ₹2,50,000.",
    },
    {
      Icon: Ruler,
      title: "Free wall survey",
      body: "Unsure of load or proportion? Send a photo; we reply with a fixing plan within 48 hours.",
    },
    {
      Icon: Shield,
      title: "Provenance & guarantee",
      body: "Dossier with every antique. Ten-year structural guarantee on all commissions.",
    },
    {
      Icon: Sparkle,
      title: "Personal curation",
      body: "A concierge who knows the vault — one call, three suggestions, no obligation.",
    },
  ];

  return (
    <section className="border-t border-ink/10 bg-ivory py-14">
      <div className="shell grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {services.map(({ Icon, title, body }, index) => (
          <Reveal key={title} delay={index * 60} className="flex gap-4">
            <Icon className="mt-0.5 size-5 shrink-0 text-gold" />
            <div>
              <h3 className="text-[12.5px] font-medium tracking-[0.12em] uppercase">{title}</h3>
              <p className="mt-2 text-[13px] leading-6 text-ink/75">{body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
