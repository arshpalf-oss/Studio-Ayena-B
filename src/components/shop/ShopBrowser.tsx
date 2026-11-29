"use client";

import { useEffect, useMemo, useState } from "react";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import { Chevron, Close, Filter, Plus } from "@/components/Icons";
import { products } from "@/data/products";
import { collections } from "@/data/collections";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Category, Product } from "@/data/types";

type SortId = "featured" | "price-asc" | "price-desc" | "rating" | "newest";

const sortOptions: { id: SortId; label: string }[] = [
  { id: "featured", label: "Curated order" },
  { id: "price-asc", label: "Price · low to high" },
  { id: "price-desc", label: "Price · high to low" },
  { id: "rating", label: "Most loved" },
  { id: "newest", label: "Recent arrivals" },
];

const categories: Array<Category | "All"> = [
  "All",
  "Antique",
  "Heritage",
  "Modern",
  "Decorative",
  "Grand",
];

const shapes = ["Arch", "Rectangle", "Oval", "Round", "Sunburst", "Triptych", "Irregular"];

const materialGroups = [
  { id: "gilt", label: "Gilt & gold leaf", match: ["gold", "gilded", "giltwood"] },
  { id: "brass", label: "Brass & bronze", match: ["brass", "bronze"] },
  { id: "wood", label: "Carved wood", match: ["oak", "beech", "limewood", "mahogany", "walnut", "pine", "wood"] },
  { id: "plaster", label: "Plaster & stone", match: ["plaster", "gypsum", "limestone"] },
  { id: "glass", label: "Glass-led", match: ["glass"] },
];

const priceBands = [
  { id: "under-3", label: "Under £3,000", min: 0, max: 2999 },
  { id: "3-6", label: "£3,000 – £6,999", min: 3000, max: 6999 },
  { id: "7-12", label: "£7,000 – £12,999", min: 7000, max: 12999 },
  { id: "12-plus", label: "£13,000 +", min: 13000, max: Infinity },
];

type Filters = {
  categories: string[];
  shapes: string[];
  materials: string[];
  bands: string[];
  available: boolean;
  collection: string;
};

const emptyFilters: Filters = {
  categories: [],
  shapes: [],
  materials: [],
  bands: [],
  available: false,
  collection: "",
};

const ratingFor = (product: Product) =>
  product.reviews.reduce((sum, review) => sum + review.rating, 0) /
  Math.max(1, product.reviews.length);

function toggle(list: string[], value: string) {
  return list.includes(value) ? list.filter((entry) => entry !== value) : [...list, value];
}

function matchesFilters(product: Product, filters: Filters) {
  if (filters.categories.length && !filters.categories.includes(product.category)) return false;
  if (filters.shapes.length && !filters.shapes.includes(product.shape)) return false;
  if (filters.collection && product.collectionId !== filters.collection) return false;
  if (filters.available && !product.inStock) return false;

  if (filters.materials.length) {
    const haystack = product.materials.join(" ").toLowerCase();
    const hit = filters.materials.some((id) => {
      const group = materialGroups.find((entry) => entry.id === id);
      return group ? group.match.some((word) => haystack.includes(word)) : false;
    });
    if (!hit) return false;
  }

  if (filters.bands.length) {
    const hit = filters.bands.some((id) => {
      const band = priceBands.find((entry) => entry.id === id);
      return band ? product.price >= band.min && product.price <= band.max : false;
    });
    if (!hit) return false;
  }

  return true;
}

const activeCount = (filters: Filters) =>
  filters.categories.length +
  filters.shapes.length +
  filters.materials.length +
  filters.bands.length +
  (filters.available ? 1 : 0) +
  (filters.collection ? 1 : 0);

const FILTER_KEY = "ayena.shop.filters.v1";

type StoredFilters = Omit<Filters, "collection"> & { collection?: string };

function readStoredFilters(): StoredFilters | null {
  try {
    const raw = window.localStorage.getItem(FILTER_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredFilters>;
    return {
      categories: Array.isArray(parsed.categories) ? parsed.categories : [],
      shapes: Array.isArray(parsed.shapes) ? parsed.shapes : [],
      materials: Array.isArray(parsed.materials) ? parsed.materials : [],
      bands: Array.isArray(parsed.bands) ? parsed.bands : [],
      available: Boolean(parsed.available),
      collection: typeof parsed.collection === "string" ? parsed.collection : "",
    };
  } catch {
    return null;
  }
}

export default function ShopBrowser({
  initialCategory,
  initialCollection,
  initialSort,
}: {
  initialCategory?: string;
  initialCollection?: string;
  initialSort?: string;
}) {
  const [filters, setFilters] = useState<Filters>({
    ...emptyFilters,
    categories:
      initialCategory && categories.includes(initialCategory as Category)
        ? [initialCategory]
        : [],
    collection: initialCollection ?? "",
  });
  const [sort, setSort] = useState<SortId>(
    sortOptions.some((option) => option.id === initialSort)
      ? (initialSort as SortId)
      : "featured",
  );
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);

  // Restore the last refinement set, except when a link carries its own scope.
  useEffect(() => {
    if (initialCategory || initialCollection) return;
    const stored = readStoredFilters();
    if (stored) {
      queueMicrotask(() => {
        setFilters({
          categories: stored.categories,
          shapes: stored.shapes,
          materials: stored.materials,
          bands: stored.bands,
          available: stored.available,
          collection: stored.collection ?? "",
        });
      });
    }
  }, [initialCategory, initialCollection]);

  useEffect(() => {
    try {
      window.localStorage.setItem(FILTER_KEY, JSON.stringify(filters));
    } catch {
      /* storage unavailable */
    }
  }, [filters]);

  const results = useMemo(() => {
    const filtered = products.filter((product) => matchesFilters(product, filters));
    const sorted = [...filtered];
    switch (sort) {
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        sorted.sort((a, b) => ratingFor(b) - ratingFor(a));
        break;
      case "newest":
        sorted.sort((a, b) => Number(b.id.slice(-3)) - Number(a.id.slice(-3)));
        break;
      default:
        sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
    }
    return sorted;
  }, [filters, sort]);

  // Keep the address bar shareable without a navigation.
  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.categories.length === 1) params.set("category", filters.categories[0]);
    if (filters.collection) params.set("house", filters.collection);
    if (sort !== "featured") params.set("sort", sort);
    const query = params.toString();
    window.history.replaceState(null, "", query ? `/shop?${query}` : "/shop");
  }, [filters, sort]);

  useEffect(() => {
    document.documentElement.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [drawerOpen]);

  const count = activeCount(filters);

  const FilterPanel = (
    <div className="space-y-8">
      <FilterGroup title="House">
        <div className="space-y-1">
          {collections.map((collection) => {
            const isActive = filters.collection === collection.id;
            const total = products.filter((p) => p.collectionId === collection.id).length;
            return (
              <button
                key={collection.id}
                type="button"
                onClick={() =>
                  setFilters((current) => ({
                    ...current,
                    collection: isActive ? "" : collection.id,
                  }))
                }
                className={cn(
                  "flex w-full items-baseline justify-between py-1.5 text-left text-[11.5px] transition-colors",
                  isActive ? "text-gold" : "text-ink/60 hover:text-ink",
                )}
              >
                <span>{collection.name}</span>
                <span className="text-[9px] text-ink/30 tabular-nums">{total}</span>
              </button>
            );
          })}
        </div>
      </FilterGroup>

      <FilterGroup title="Category">
        <div className="flex flex-wrap gap-1.5">
          {categories.map((category) => {
            const isActive = filters.categories.includes(category);
            const total =
              category === "All"
                ? products.length
                : products.filter((p) => p.category === category).length;
            return (
              <button
                key={category}
                type="button"
                onClick={() =>
                  setFilters((current) => ({
                    ...current,
                    categories:
                      category === "All"
                        ? []
                        : toggle(current.categories, category),
                  }))
                }
                className={cn(
                  "border px-3 py-1.5 text-[9px] tracking-[0.14em] uppercase transition-colors",
                  (category === "All" && filters.categories.length === 0) || isActive
                    ? "border-ink bg-ink text-ivory"
                    : "border-ink/15 text-ink/55 hover:border-ink/40 hover:text-ink",
                )}
              >
                {category}
                <span className="ml-1.5 opacity-50">{total}</span>
              </button>
            );
          })}
        </div>
      </FilterGroup>

      <FilterGroup title="Silhouette">
        <div className="grid grid-cols-2 gap-x-3">
          {shapes.map((shape) => {
            const isActive = filters.shapes.includes(shape);
            return (
              <button
                key={shape}
                type="button"
                onClick={() =>
                  setFilters((current) => ({
                    ...current,
                    shapes: toggle(current.shapes, shape),
                  }))
                }
                className={cn(
                  "flex items-center gap-2 py-1 text-left text-[11.5px] transition-colors",
                  isActive ? "text-gold" : "text-ink/60 hover:text-ink",
                )}
              >
                <span
                  className={cn(
                    "grid size-3 place-items-center border transition-colors",
                    isActive ? "border-gold bg-gold text-ivory" : "border-ink/25",
                  )}
                >
                  {isActive && (
                    <svg viewBox="0 0 12 12" className="size-2 fill-none stroke-current" strokeWidth={2}>
                      <path d="m2.5 6.5 2.5 2.5 4.5-5" />
                    </svg>
                  )}
                </span>
                {shape}
              </button>
            );
          })}
        </div>
      </FilterGroup>

      <FilterGroup title="Material">
        <div className="space-y-1">
          {materialGroups.map((group) => {
            const isActive = filters.materials.includes(group.id);
            return (
              <button
                key={group.id}
                type="button"
                onClick={() =>
                  setFilters((current) => ({
                    ...current,
                    materials: toggle(current.materials, group.id),
                  }))
                }
                className={cn(
                  "flex items-center gap-2 py-1 text-left text-[11.5px] transition-colors",
                  isActive ? "text-gold" : "text-ink/60 hover:text-ink",
                )}
              >
                <span
                  className={cn(
                    "grid size-3 place-items-center border transition-colors",
                    isActive ? "border-gold bg-gold text-ivory" : "border-ink/25",
                  )}
                >
                  {isActive && (
                    <svg viewBox="0 0 12 12" className="size-2 fill-none stroke-current" strokeWidth={2}>
                      <path d="m2.5 6.5 2.5 2.5 4.5-5" />
                    </svg>
                  )}
                </span>
                {group.label}
              </button>
            );
          })}
        </div>
      </FilterGroup>

      <FilterGroup title="Investment">
        <div className="space-y-1">
          {priceBands.map((band) => {
            const isActive = filters.bands.includes(band.id);
            return (
              <button
                key={band.id}
                type="button"
                onClick={() =>
                  setFilters((current) => ({
                    ...current,
                    bands: toggle(current.bands, band.id),
                  }))
                }
                className={cn(
                  "flex w-full items-baseline justify-between py-1 text-left text-[11.5px] transition-colors",
                  isActive ? "text-gold" : "text-ink/60 hover:text-ink",
                )}
              >
                {band.label}
                <span className="text-[9px] text-ink/30 tabular-nums">
                  {products.filter((p) => p.price >= band.min && p.price <= band.max).length}
                </span>
              </button>
            );
          })}
        </div>
      </FilterGroup>

      <FilterGroup title="Availability">
        <button
          type="button"
          onClick={() =>
            setFilters((current) => ({ ...current, available: !current.available }))
          }
          className="flex w-full items-center justify-between py-1 text-[11.5px] text-ink/60 transition-colors hover:text-ink"
        >
          Ready to hang
          <span
            className={cn(
              "relative h-4 w-8 rounded-full transition-colors duration-400",
              filters.available ? "bg-ink" : "bg-ink/15",
            )}
          >
            <span
              className={cn(
                "absolute top-0.5 size-3 rounded-full bg-ivory transition-all duration-400",
                filters.available ? "left-[18px]" : "left-0.5",
              )}
            />
          </span>
        </button>
      </FilterGroup>

      {count > 0 && (
        <button
          type="button"
          onClick={() => setFilters(emptyFilters)}
          className="text-[10px] tracking-[0.16em] text-clay uppercase underline underline-offset-4"
        >
          Clear all filters
        </button>
      )}
    </div>
  );

  return (
    <div className="shell pb-24">
      <div className="grid gap-10 lg:grid-cols-[236px_1fr] xl:gap-14">
        <aside className="hidden lg:block">
          <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pb-8 pr-2">
            <div className="mb-6 flex items-baseline justify-between">
              <p className="eyebrow text-ink/40">Refine</p>
              {count > 0 && (
                <span className="text-[9px] tracking-[0.1em] text-gold uppercase">
                  {count} active
                </span>
              )}
            </div>
            {FilterPanel}
          </div>
        </aside>

        <div>
          <div className="sticky top-[76px] z-20 -mx-5 mb-6 flex items-center justify-between gap-3 border-b border-ink/10 bg-ivory/92 px-5 py-3.5 backdrop-blur-md md:-mx-10 md:px-10 lg:static lg:mx-0 lg:mb-8 lg:border-0 lg:bg-transparent lg:px-0 lg:py-0 lg:backdrop-blur-none">
            <p className="text-[10px] tracking-[0.16em] text-ink/50 uppercase">
              <span className="text-ink">{results.length}</span> of {products.length} pieces
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="flex items-center gap-2 border border-ink/15 px-3 py-2 text-[9px] tracking-[0.14em] uppercase transition-colors hover:border-ink/40 lg:hidden"
              >
                <Filter className="size-3.5" />
                Filters{count > 0 ? ` (${count})` : ""}
              </button>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setSortOpen((open) => !open)}
                  className="flex items-center gap-2 border border-ink/15 px-3 py-2 text-[9px] tracking-[0.14em] uppercase transition-colors hover:border-ink/40"
                  aria-haspopup="listbox"
                  aria-expanded={sortOpen}
                >
                  {sortOptions.find((option) => option.id === sort)?.label}
                  <Chevron
                    className={cn(
                      "size-3 transition-transform duration-300",
                      sortOpen && "rotate-180",
                    )}
                  />
                </button>
                {sortOpen && (
                  <>
                    <button
                      type="button"
                      aria-label="Close sorting"
                      className="fixed inset-0 z-10 cursor-default"
                      onClick={() => setSortOpen(false)}
                    />
                    <ul
                      role="listbox"
                      className="absolute right-0 z-20 mt-1.5 w-[210px] border border-ink/10 bg-ivory py-1 shadow-[0_20px_50px_-30px_rgba(20,18,15,0.6)]"
                    >
                      {sortOptions.map((option) => (
                        <li key={option.id}>
                          <button
                            type="button"
                            role="option"
                            aria-selected={sort === option.id}
                            onClick={() => {
                              setSort(option.id);
                              setSortOpen(false);
                            }}
                            className={cn(
                              "flex w-full items-center justify-between px-4 py-2.5 text-left text-[11px] transition-colors hover:bg-parchment",
                              sort === option.id ? "text-gold" : "text-ink/65",
                            )}
                          >
                            {option.label}
                            {sort === option.id && <span>·</span>}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </div>
          </div>

          {count > 0 && (
            <div className="mb-6 flex flex-wrap items-center gap-1.5">
              {filters.collection && (
                <Chip
                  label={
                    collections.find((entry) => entry.id === filters.collection)?.name ??
                    filters.collection
                  }
                  onRemove={() =>
                    setFilters((current) => ({ ...current, collection: "" }))
                  }
                />
              )}
              {[...filters.categories, ...filters.shapes, ...filters.materials].map((value) => (
                <Chip
                  key={value}
                  label={
                    materialGroups.find((group) => group.id === value)?.label ?? value
                  }
                  onRemove={() =>
                    setFilters((current) => ({
                      ...current,
                      categories: current.categories.filter((c) => c !== value),
                      shapes: current.shapes.filter((c) => c !== value),
                      materials: current.materials.filter((c) => c !== value),
                    }))
                  }
                />
              ))}
              {filters.bands.map((bandId) => (
                <Chip
                  key={bandId}
                  label={priceBands.find((band) => band.id === bandId)?.label ?? bandId}
                  onRemove={() =>
                    setFilters((current) => ({
                      ...current,
                      bands: current.bands.filter((band) => band !== bandId),
                    }))
                  }
                />
              ))}
              {filters.available && (
                <Chip
                  label="Ready to hang"
                  onRemove={() =>
                    setFilters((current) => ({ ...current, available: false }))
                  }
                />
              )}
              <button
                type="button"
                onClick={() => setFilters(emptyFilters)}
                className="ml-1 text-[9px] tracking-[0.14em] text-ink/40 uppercase underline underline-offset-4 hover:text-ink"
              >
                Clear
              </button>
            </div>
          )}

          {results.length > 0 ? (
            <div className="grid grid-cols-2 gap-x-5 gap-y-12 md:gap-x-6 lg:grid-cols-2 xl:grid-cols-3">
              {results.map((product, index) => (
                <Reveal key={product.id} delay={Math.min(index, 5) * 50}>
                  <ProductCard product={product} priority={index < 3} index={index} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center border border-ink/10 px-6 py-20 text-center">
              <p className="font-display text-[28px]">No piece answers to that brief.</p>
              <p className="mt-2 max-w-[380px] text-[12.5px] leading-6 text-ink/55">
                The vault turns over slowly. Reset your filters, or let the atelier
                make exactly what you are looking for.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setFilters(emptyFilters)}
                  className="btn btn-outline"
                >
                  Clear filters
                </button>
                <a href="/atelier" className="btn">
                  Commission it
                </a>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile filter drawer */}
      <div
        className={cn(
          "fixed inset-0 z-[85] lg:hidden",
          drawerOpen ? "pointer-events-auto" : "pointer-events-none",
        )}
        aria-hidden={!drawerOpen}
      >
        <button
          type="button"
          aria-label="Close filters"
          tabIndex={drawerOpen ? 0 : -1}
          onClick={() => setDrawerOpen(false)}
          className={cn(
            "absolute inset-0 bg-ink/45 backdrop-blur-[2px] transition-opacity duration-500",
            drawerOpen ? "opacity-100" : "opacity-0",
          )}
        />
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Refine the collection"
          className={cn(
            "absolute inset-y-0 right-0 flex w-full max-w-[360px] flex-col bg-ivory transition-transform duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
            drawerOpen ? "translate-x-0" : "translate-x-full",
          )}
        >
          <div className="flex items-center justify-between border-b border-ink/10 px-6 py-4">
            <p className="font-display text-xl">Refine</p>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              className="grid size-9 place-items-center rounded-full border border-ink/12 text-ink/60"
              aria-label="Close filters"
            >
              <Close className="size-4" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-6 py-6">{FilterPanel}</div>
          <div className="border-t border-ink/10 p-5">
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              className="btn w-full"
            >
              Show {results.length} {results.length === 1 ? "piece" : "pieces"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function FilterGroup({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(true);
  return (
    <div className="border-t border-ink/10 pt-4">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center justify-between pb-3"
        aria-expanded={open}
      >
        <span className="text-[9px] tracking-[0.2em] text-ink/45 uppercase">{title}</span>
        <Plus
          className={cn(
            "size-3 text-ink/35 transition-transform duration-400",
            open && "rotate-45",
          )}
        />
      </button>
      <div
        className={cn(
          "grid overflow-hidden transition-[grid-template-rows,opacity] duration-500",
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="min-h-0">{children}</div>
      </div>
    </div>
  );
}

function Chip({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <span className="flex items-center gap-1.5 border border-ink/15 bg-parchment/60 px-2.5 py-1 text-[9px] tracking-[0.12em] uppercase">
      {label}
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove ${label} filter`}
        className="text-ink/40 transition-colors hover:text-clay"
      >
        <Close className="size-2.5" />
      </button>
    </span>
  );
}
