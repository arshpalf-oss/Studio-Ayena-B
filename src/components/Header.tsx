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
  { href: "/shop", label: "Collection" },
  // The broad shelves open up once there is room; below xl the full index
  // lives in the Maison drawer, which is why the bar never has to wrap.
  { href: "/shop?category=Antique", label: "Antique", wideOnly: true },
  { href: "/atelier", label: "Atelier" },
];

const announcement = [
  "Complimentary white-glove delivery above ₹2,50,000",
  "All prices in ₹ INR · duties included",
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
  const [progress, setProgress] = useState(0);
  const [bump, setBump] = useState(false);
  const lastY = useRef(0);
  const lastCount = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrolled(y > 24);
      setProgress(Math.min(1, y / max));
      setHidden(y > 240 && y > lastY.current && !menuOpen && !searchOpen);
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

  // Pop the cart button whenever the basket grows.
  useEffect(() => {
    if (count > lastCount.current && hydrated) {
      setBump(true);
      const id = setTimeout(() => setBump(false), 620);
      lastCount.current = count;
      return () => clearTimeout(id);
    }
    lastCount.current = count;
    return;
  }, [count, hydrated]);

  const cartLabel = hydrated ? (count > 99 ? "99+" : String(count)) : "0";

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-[transform,background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          hidden && !menuOpen ? "-translate-y-full" : "translate-y-0",
          scrolled || menuOpen
            ? "border-ink/15 bg-ivory/95 shadow-[0_18px_40px_-32px_rgba(15,13,10,0.55)] backdrop-blur-xl"
            : "border-ink/12 bg-linen/95 backdrop-blur-md",
        )}
      >
        <div
          className={cn(
            "overflow-hidden border-b border-ink/8 bg-ink text-ivory transition-[max-height,opacity] duration-700",
            scrolled || pathname === "/" ? "max-h-0 opacity-0" : "max-h-9 opacity-100",
          )}
        >
          <div className="shell flex h-9 items-center justify-center gap-3 overflow-hidden">
            <span className="hidden size-1 rounded-full bg-gilt sm:block" />
            <div className="relative h-4 w-full max-w-[540px] overflow-hidden text-center">
              {announcement.map((item, index) => (
                <p
                  key={item}
                  className={cn(
                    "absolute inset-0 flex items-center justify-center gap-2 text-[11.5px] font-medium tracking-[0.16em] uppercase transition-all duration-700",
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
            "shell grid grid-cols-[auto_1fr_auto] items-center gap-3 whitespace-nowrap transition-[height] duration-500 lg:grid-cols-[1fr_auto_1fr]",
            scrolled ? "h-[68px]" : "h-[76px]",
          )}
        >
          <nav
            aria-label="Primary"
            className="hidden items-center gap-4 whitespace-nowrap xl:gap-7 lg:flex"
          >
            {primaryLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "group relative py-2 text-[12px] font-medium tracking-[0.12em] whitespace-nowrap uppercase transition-colors duration-300 xl:text-[12.5px] xl:tracking-[0.16em]",
                  link.wideOnly && "hidden xl:inline-block",
                  pathname === link.href.split("?")[0]
                    ? "text-ink"
                    : "text-ink/80 hover:text-ink",
                )}
              >
                {link.label}
                <span
                  className={cn(
                    "absolute -bottom-0.5 left-0 h-[2px] w-full origin-left scale-x-0 bg-gold transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100",
                    pathname === link.href.split("?")[0] && "scale-x-100",
                  )}
                />
              </Link>
            ))}
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="group flex items-center gap-2 py-2 text-[12px] font-medium tracking-[0.12em] whitespace-nowrap text-ink/80 uppercase transition-colors hover:text-ink xl:text-[12.5px] xl:tracking-[0.16em]"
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
            className="flex size-11 items-center justify-center text-ink transition-colors hover:text-gold lg:hidden"
            aria-label="Open menu"
          >
            <Menu className="size-5" />
          </button>

          <Logo className="justify-self-center" />

          <div className="flex items-center justify-end gap-1 whitespace-nowrap sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="group flex size-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-parchment hover:text-gold"
              aria-label="Search the collection"
            >
              <Search className="size-[18px] transition-transform duration-500 group-hover:scale-110" />
            </button>
            <Link
              href="/atelier"
              className="mr-1 hidden border-b border-ink/40 pb-0.5 text-[11.5px] font-medium tracking-[0.14em] whitespace-nowrap text-ink uppercase transition-colors hover:border-gold hover:text-gold xl:block"
            >
              Commission
            </Link>
            <button
              type="button"
              onClick={openCart}
              className="group relative ml-1 flex h-11 items-center gap-2.5 rounded-full border border-ink/15 bg-parchment/60 px-3.5 transition-all duration-400 hover:border-ink hover:bg-ink hover:text-ivory"
              aria-label={`Open cart, ${count} ${count === 1 ? "item" : "items"}`}
            >
              <Bag
                className={cn(
                  "size-[19px] transition-transform duration-500 group-hover:-translate-y-0.5",
                  bump && "animate-[cartPop_0.6s_cubic-bezier(0.22,1,0.36,1)]",
                )}
              />
              <span className="min-w-[16px] text-[12.5px] font-medium tracking-[0.04em] tabular-nums">
                {cartLabel}
              </span>
              {hydrated && count > 0 && (
                <span className="absolute -right-0.5 -top-0.5 grid size-[18px] place-items-center rounded-full bg-gold text-[9.5px] font-semibold text-ink">
                  {count > 9 ? "9+" : count}
                </span>
              )}
            </button>
          </div>
        </div>
        <span
          aria-hidden
          className="scroll-progress"
          style={{ transform: `scaleX(${progress})` }}
        />
      </header>

      <style>{`
        @keyframes cartPop {
          0% { transform: scale(1) rotate(0deg); }
          35% { transform: scale(1.28) rotate(-8deg); }
          70% { transform: scale(0.95) rotate(4deg); }
          100% { transform: scale(1) rotate(0deg); }
        }
      `}</style>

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
                    <span className="text-[11px] font-medium tracking-[0.18em] text-gold tabular-nums">
                      0{index + 1}
                    </span>
                    <span className="font-display text-[clamp(1.9rem,5vw,2.7rem)] leading-none">
                      {link.label}
                    </span>
                  </span>
                  <span className="text-[13px] text-ink/50 uppercase transition-all duration-500 group-hover:translate-x-1.5 group-hover:text-gold">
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
                  className="border-b border-ink/10 py-3 text-[12.5px] font-medium tracking-[0.1em] text-ink/75 uppercase transition-colors hover:text-gold"
                >
                  {collection.name}
                </Link>
              ))}
              {allCategories.map((category) => (
                <Link
                  key={category}
                  href={`/shop?category=${category}`}
                  className="border-b border-ink/10 py-3 text-[12.5px] font-medium tracking-[0.1em] text-ink/75 uppercase transition-colors hover:text-gold"
                >
                  {category}
                </Link>
              ))}
            </div>

            <div className="mt-10 grid gap-4 rounded-sm bg-parchment/70 p-6 sm:grid-cols-2">
              <div>
                <p className="eyebrow text-ink/70">Concierge</p>
                <a href="tel:+442079460018" className="mt-2 block text-[15px]">
                  +44 20 7946 0018
                </a>
                <a
                  href="mailto:concierge@studioayena.com"
                  className="mt-1 block text-[14px] text-ink/75"
                >
                  concierge@studioayena.com
                </a>
              </div>
              <div>
                <p className="eyebrow text-ink/70">Atelier</p>
                <p className="mt-2 text-[14px] leading-6 text-ink/75">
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
