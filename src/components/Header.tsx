"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";
import { Bag, Close, Menu, Search } from "./Icons";
import { useCart } from "@/lib/cart";
import { collections } from "@/data/collections";
import { allCategories } from "@/data/products";
import { cn } from "@/lib/utils";
import SearchOverlay from "./SearchOverlay";

const primaryLinks = [
  { href: "/shop", label: "The Collection" },
  { href: "/shop?category=Antique", label: "Antique" },
  { href: "/atelier", label: "Bespoke Atelier" },
  { href: "/journal", label: "Journal" },
  { href: "/about", label: "Our House" },
];

const announcement = [
  "Complimentary white-glove delivery on orders above £2,500",
  "Private viewings at the Mayfair atelier, by appointment",
  "Autumn heritage edit — newly authenticated pieces",
];

export default function Header() {
  const pathname = usePathname();
  const { count, openCart, hydrated } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [notice, setNotice] = useState(0);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > 220 && y > lastY.current && !menuOpen && !searchOpen);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen, searchOpen]);

  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  useEffect(() => {
    if (menuOpen) return;
    const id = setInterval(() => setNotice((n) => (n + 1) % announcement.length), 5200);
    return () => clearInterval(id);
  }, [menuOpen]);

  const cartLabel = hydrated ? (count > 99 ? "99+" : String(count)) : "0";
  // Over the full-bleed home hero the bar is transparent, so it must go ivory.
  const darkTone = pathname === "/" && !scrolled && !menuOpen;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[transform,background-color,border-color,backdrop-filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
          hidden && !menuOpen ? "-translate-y-full" : "translate-y-0",
          scrolled || menuOpen
            ? "border-b border-ink/10 bg-ivory/92 backdrop-blur-xl"
            : "border-b border-transparent bg-gradient-to-b from-ink/55 via-ink/20 to-transparent",
        )}
      >
        <div
          className={cn(
            "overflow-hidden border-b border-ink/8 bg-ink text-ivory transition-[max-height,opacity] duration-700",
            scrolled || darkTone ? "max-h-0 opacity-0" : "max-h-9 opacity-100",
          )}
        >
          <div className="shell flex h-9 items-center justify-center gap-3 overflow-hidden">
            <span className="hidden size-1 rounded-full bg-gilt sm:block" />
            <div className="relative h-4 w-full max-w-[540px] overflow-hidden text-center">
              {announcement.map((item, index) => (
                <p
                  key={item}
                  className={cn(
                    "absolute inset-0 text-[10px] tracking-[0.2em] uppercase transition-all duration-700",
                    index === notice
                      ? "translate-y-0 opacity-100"
                      : "pointer-events-none translate-y-3 opacity-0",
                  )}
                >
                  {item}
                </p>
              ))}
            </div>
            <span className="hidden size-1 rounded-full bg-gilt sm:block" />
          </div>
        </div>

        <div
          className={cn(
            "shell grid grid-cols-[auto_1fr_auto] items-center transition-[height] duration-500 lg:grid-cols-[1fr_auto_1fr]",
            scrolled ? "h-16" : "h-[76px]",
          )}
        >
          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {primaryLinks.slice(0, 3).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "link-u text-[10px] tracking-[0.2em] uppercase transition-colors duration-300",
                  darkTone
                    ? "text-ivory/80 hover:text-gilt"
                    : pathname === link.href.split("?")[0]
                      ? "text-ink hover:text-gold"
                      : "text-ink/70 hover:text-gold",
                )}
              >
                {link.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className={cn(
                "group flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase transition-colors",
                darkTone ? "text-ivory/80 hover:text-gilt" : "text-ink/70 hover:text-gold",
              )}
              aria-haspopup="dialog"
            >
              Maison
              <span className="relative flex h-2 w-2.5 flex-col justify-between">
                <span className="h-px w-full bg-current transition-transform duration-300 group-hover:translate-x-0.5" />
                <span className="h-px w-2/3 bg-current transition-all duration-300 group-hover:w-full" />
              </span>
            </button>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className={cn(
              "flex size-10 items-center justify-center lg:hidden",
              darkTone ? "text-ivory" : "text-ink",
            )}
            aria-label="Open menu"
          >
            <Menu className="size-5" />
          </button>

          <Logo className="justify-self-center" tone={darkTone ? "ivory" : "ink"} />

          <div className="flex items-center justify-end gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className={cn(
                "group flex size-10 items-center justify-center transition-colors",
                darkTone ? "text-ivory/85 hover:text-gilt" : "text-ink/80 hover:text-gold",
              )}
              aria-label="Search the collection"
            >
              <Search className="size-[18px] transition-transform duration-500 group-hover:scale-110" />
            </button>
            <Link
              href="/atelier"
              className={cn(
                "link-u mr-2 hidden text-[10px] tracking-[0.2em] uppercase transition-colors md:block",
                darkTone ? "text-ivory/80 hover:text-gilt" : "text-ink/70 hover:text-gold",
              )}
            >
              Commission
            </Link>
            <button
              type="button"
              onClick={openCart}
              className={cn(
                "group relative flex h-10 items-center gap-2 pl-2 pr-1 transition-colors",
                darkTone ? "text-ivory/85 hover:text-gilt" : "text-ink/80 hover:text-gold",
              )}
              aria-label={`Open cart, ${count} ${count === 1 ? "item" : "items"}`}
            >
              <Bag className="size-[19px] transition-transform duration-500 group-hover:-translate-y-0.5" />
              <span className="min-w-[14px] text-[10px] tracking-[0.1em] tabular-nums">
                {cartLabel}
              </span>
              {hydrated && count > 0 && (
                <span
                  className={cn(
                    "absolute right-0 top-2 size-1.5 rounded-full",
                    darkTone ? "bg-gilt" : "bg-gold",
                  )}
                />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Slide-over navigation */}
      <div
        className={cn(
          "fixed inset-0 z-[70]",
          menuOpen ? "pointer-events-auto" : "pointer-events-none",
        )}
        aria-hidden={!menuOpen}
      >
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setMenuOpen(false)}
          className={cn(
            "absolute inset-0 bg-ink/45 backdrop-blur-[2px] transition-opacity duration-700",
            menuOpen ? "opacity-100" : "opacity-0",
          )}
          tabIndex={menuOpen ? 0 : -1}
        />
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Maison navigation"
          className={cn(
            "absolute inset-y-0 left-0 flex w-full max-w-[560px] flex-col overflow-y-auto bg-ivory transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
            menuOpen ? "translate-x-0" : "-translate-x-full",
          )}
        >
          <div className="flex items-center justify-between border-b border-ink/10 px-6 py-5 md:px-10">
            <Logo />
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="flex size-10 items-center justify-center text-ink/70 transition-colors hover:text-gold"
              aria-label="Close menu"
            >
              <Close className="size-5" />
            </button>
          </div>

          <div
            className="flex-1 px-6 pb-10 pt-8 md:px-10"
            onClick={(event) => {
              const target = event.target as HTMLElement;
              if (target.closest("a")) setMenuOpen(false);
            }}
          >
            <p className="eyebrow text-gold">Navigate</p>
            <nav className="mt-5 flex flex-col">
              {primaryLinks.map((link, index) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group flex items-baseline justify-between border-b border-ink/8 py-4 transition-colors hover:text-gold"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="text-[9px] tracking-[0.2em] text-ink/35 tabular-nums">
                      0{index + 1}
                    </span>
                    <span className="font-display text-[clamp(1.6rem,4.6vw,2.4rem)] leading-none">
                      {link.label}
                    </span>
                  </span>
                  <span className="text-[10px] tracking-[0.18em] text-ink/30 uppercase transition-transform duration-500 group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              ))}
            </nav>

            <p className="eyebrow mt-10 text-gold">The houses</p>
            <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-1">
              {collections.map((collection) => (
                <Link
                  key={collection.id}
                  href={`/collections/${collection.id}`}
                  className="border-b border-ink/8 py-2.5 text-[11px] tracking-[0.12em] text-ink/60 uppercase transition-colors hover:text-gold"
                >
                  {collection.name}
                </Link>
              ))}
              {allCategories.map((category) => (
                <Link
                  key={category}
                  href={`/shop?category=${category}`}
                  className="border-b border-ink/8 py-2.5 text-[11px] tracking-[0.12em] text-ink/60 uppercase transition-colors hover:text-gold"
                >
                  {category}
                </Link>
              ))}
            </div>

            <div className="mt-10 grid gap-4 rounded-sm bg-parchment/70 p-6 sm:grid-cols-2">
              <div>
                <p className="eyebrow text-ink/40">Concierge</p>
                <a href="tel:+442079460018" className="mt-2 block text-sm">
                  +44 20 7946 0018
                </a>
                <a
                  href="mailto:concierge@studioayena.com"
                  className="mt-1 block text-sm text-ink/60"
                >
                  concierge@studioayena.com
                </a>
              </div>
              <div>
                <p className="eyebrow text-ink/40">Atelier</p>
                <p className="mt-2 text-sm leading-6 text-ink/60">
                  14 Bruton Place
                  <br />
                  Mayfair, London W1J 6NE
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
