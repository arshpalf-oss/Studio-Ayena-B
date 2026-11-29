"use client";

import Link from "next/link";
import { useState } from "react";
import Logo from "./Logo";
import { ArrowRight, Check, Instagram, Mail, Phone, Pin, Pinterest } from "./Icons";
import { collections } from "@/data/collections";

const shopLinks = [
  { href: "/shop", label: "All mirrors" },
  { href: "/shop?category=Antique", label: "Antique & period" },
  { href: "/shop?category=Modern", label: "Modern & minimal" },
  { href: "/shop?category=Decorative", label: "Decorative" },
  { href: "/shop?category=Grand", label: "Grand scale" },
  { href: "/shop?category=Heritage", label: "Heritage" },
];

const houseLinks = [
  { href: "/about", label: "Our house" },
  { href: "/atelier", label: "Bespoke atelier" },
  { href: "/journal", label: "The Journal" },
  { href: "/care", label: "Care & installation" },
  { href: "/shipping", label: "Delivery & returns" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "done" | "error">("idle");

  const subscribe = (event: React.FormEvent) => {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setState("error");
      return;
    }
    setState("done");
    setEmail("");
  };

  return (
    <footer className="relative overflow-hidden bg-ink text-ivory">
      <div className="pointer-events-none absolute inset-0 opacity-[0.07]">
        <div className="absolute -left-40 top-0 size-[520px] rounded-full bg-gold blur-[130px]" />
        <div className="absolute -right-20 bottom-0 size-[420px] rounded-full bg-clay blur-[130px]" />
      </div>

      <div className="shell relative pb-10 pt-16 md:pt-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.15fr_0.85fr_0.85fr_1.1fr]">
          <div>
            <Logo tone="ivory" />
            <p className="mt-6 max-w-[300px] text-[14px] leading-6 text-ivory/80">
              A house of decorative, antique and commissioned mirrors. Carved,
              gilded and hung by hand since 1978.
            </p>

            <div className="mt-7 space-y-2.5 text-[13.5px] text-ivory/80">
              <a
                href="tel:+442079460018"
                className="flex items-center gap-2.5 transition-colors hover:text-gilt"
              >
                <Phone className="size-3.5" /> +44 20 7946 0018
              </a>
              <a
                href="mailto:concierge@studioayena.com"
                className="flex items-center gap-2.5 transition-colors hover:text-gilt"
              >
                <Mail className="size-3.5" /> concierge@studioayena.com
              </a>
              <p className="flex items-start gap-2.5">
                <Pin className="mt-0.5 size-3.5 shrink-0" />
                14 Bruton Place, Mayfair
                <br />
                London W1J 6NE
              </p>
            </div>

            <div className="mt-7 flex items-center gap-2">
              {[
                { Icon: Instagram, label: "Instagram", href: "https://instagram.com" },
                { Icon: Pinterest, label: "Pinterest", href: "https://pinterest.com" },
              ].map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={label}
                  className="grid size-10 place-items-center rounded-full border border-ivory/15 text-ivory/65 transition-all duration-500 hover:border-gilt/60 hover:text-gilt"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="eyebrow text-ivory/70">The collection</p>
            <ul className="mt-5 space-y-2.5">
              {shopLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="link-u text-[13.5px] text-ivory/85 transition-colors hover:text-ivory"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow text-ivory/70">The house</p>
            <ul className="mt-5 space-y-2.5">
              {houseLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="link-u text-[13.5px] text-ivory/85 transition-colors hover:text-ivory"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="eyebrow mt-8 text-ivory/35">Houses</p>
            <ul className="mt-5 space-y-2.5">
              {collections.slice(0, 3).map((collection) => (
                <li key={collection.id}>
                  <Link
                    href={`/collections/${collection.id}`}
                    className="link-u text-[13.5px] text-ivory/85 transition-colors hover:text-ivory"
                  >
                    {collection.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow text-ivory/70">The Ayena letter</p>
            <p className="mt-4 max-w-[320px] font-display text-[25px] leading-[1.15] text-ivory/90">
              Newly authenticated pieces,
              <span className="text-gilt italic"> before they are listed.</span>
            </p>
            <form onSubmit={subscribe} className="mt-6" noValidate>
              <div className="flex items-center gap-3 border-b border-ivory/25 pb-2 transition-colors focus-within:border-gilt">
                <input
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setState("idle");
                  }}
                  placeholder="Your email address"
                  aria-label="Email address"
                  className="w-full bg-transparent text-[13px] text-ivory outline-none placeholder:text-ivory/35"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="grid size-8 shrink-0 place-items-center rounded-full border border-ivory/25 text-ivory/70 transition-all duration-500 hover:border-gilt hover:text-gilt"
                >
                  {state === "done" ? (
                    <Check className="size-3.5" />
                  ) : (
                    <ArrowRight className="size-3.5" />
                  )}
                </button>
              </div>
              <p className="mt-2 h-4 text-[10px] tracking-[0.08em]" aria-live="polite">
                {state === "done" && (
                  <span className="text-gilt">
                    Welcome — check your inbox for the private list.
                  </span>
                )}
                {state === "error" && (
                  <span className="text-blush">Please enter a valid email address.</span>
                )}
              </p>
            </form>
            <p className="mt-3 text-[11.5px] leading-5 tracking-[0.03em] text-ivory/65">
              By subscribing you agree to our privacy policy. Unsubscribe in one
              click, always.
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-6 border-t border-ivory/10 pt-7 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[10.5px] tracking-[0.16em] text-ivory/70 uppercase">
            <span>© {new Date().getFullYear()} Studio Ayena</span>
            <span className="hidden h-3 w-px bg-ivory/15 sm:block" />
            <span>Est. 1978 · London · Paris</span>
            <span className="hidden h-3 w-px bg-ivory/15 sm:block" />
            <span>Company No. 08914772</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[10.5px] tracking-[0.16em] text-ivory/70 uppercase">
            <Link href="/policies/terms" className="transition-colors hover:text-ivory/70">
              Terms
            </Link>
            <Link href="/policies/privacy" className="transition-colors hover:text-ivory/70">
              Privacy
            </Link>
            <span className="flex items-center gap-1.5 border border-ivory/15 px-2.5 py-1">
              <span className="size-1 rounded-full bg-sage" />
              Atelier is open
            </span>
          </div>
        </div>

        <p
          aria-hidden
          className="mt-10 select-none text-center font-brand text-[clamp(3.2rem,15vw,13rem)] leading-[0.8] tracking-[0.02em] text-ivory/[0.055]"
        >
          Studio Ayena
        </p>
      </div>
    </footer>
  );
}
