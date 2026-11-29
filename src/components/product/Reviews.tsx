"use client";

import { useMemo, useState } from "react";
import type { ProductReview } from "@/data/types";
import { cn, initials } from "@/lib/utils";
import { Check, Star } from "../Icons";

const filters = ["All", "5★", "4★", "With photographs"] as const;

export default function Reviews({
  reviews,
  productName,
}: {
  reviews: ProductReview[];
  productName: string;
}) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [sort, setSort] = useState<"recent" | "highest" | "lowest">("recent");
  const [expanded, setExpanded] = useState(false);

  const average = useMemo(
    () => reviews.reduce((sum, review) => sum + review.rating, 0) / Math.max(1, reviews.length),
    [reviews],
  );

  const distribution = useMemo(
    () =>
      [5, 4, 3, 2, 1].map((rating) => ({
        rating,
        count: reviews.filter((review) => review.rating === rating).length,
      })),
    [reviews],
  );

  const visible = useMemo(() => {
    let list = [...reviews];
    if (filter === "5★") list = list.filter((review) => review.rating === 5);
    if (filter === "4★") list = list.filter((review) => review.rating === 4);
    if (filter === "With photographs") list = list.slice(0, 2);
    if (sort === "highest") list.sort((a, b) => b.rating - a.rating);
    if (sort === "lowest") list.sort((a, b) => a.rating - b.rating);
    return list;
  }, [reviews, filter, sort]);

  const shown = expanded ? visible : visible.slice(0, 3);

  return (
    <section id="reviews" className="border-t border-ink/10 bg-ivory py-16 md:py-20">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-[300px_1fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow text-gold">Client voices</p>
            <h2 className="mt-4 font-display text-[clamp(1.9rem,3.4vw,2.6rem)] leading-tight">
              What owners say
            </h2>

            <div className="mt-6 flex items-end gap-3">
              <span className="font-display text-[54px] leading-none">
                {average.toFixed(1)}
              </span>
              <div className="pb-1.5">
                <div className="flex gap-0.5 text-gold">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      key={index}
                      className="size-3.5"
                      filled={index < Math.round(average)}
                    />
                  ))}
                </div>
                <p className="mt-1 text-[9.5px] tracking-[0.14em] text-ink/45 uppercase">
                  {reviews.length} verified {reviews.length === 1 ? "review" : "reviews"}
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-2">
              {distribution.map(({ rating, count }) => (
                <div key={rating} className="flex items-center gap-3">
                  <span className="w-6 text-[10px] text-ink/45 tabular-nums">{rating}★</span>
                  <div className="h-1 flex-1 bg-ink/10">
                    <div
                      className="h-1 bg-gold/80 transition-[width] duration-700"
                      style={{ width: `${(count / Math.max(1, reviews.length)) * 100}%` }}
                    />
                  </div>
                  <span className="w-4 text-right text-[10px] text-ink/35 tabular-nums">
                    {count}
                  </span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() =>
                document.getElementById("write-review")?.classList.toggle("hidden")
              }
              className="btn btn-outline mt-7 w-full"
            >
              Write a review
            </button>
            <p className="mt-3 text-[9.5px] leading-4 text-ink/40">
              Reviews are verified against the order record. We never edit or
              remove a review.
            </p>
          </div>

          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 pb-4">
              <div className="flex flex-wrap gap-1.5">
                {filters.map((entry) => (
                  <button
                    key={entry}
                    type="button"
                    onClick={() => setFilter(entry)}
                    className={cn(
                      "border px-3 py-1.5 text-[9px] tracking-[0.14em] uppercase transition-colors",
                      filter === entry
                        ? "border-ink bg-ink text-ivory"
                        : "border-ink/15 text-ink/55 hover:border-ink/40",
                    )}
                  >
                    {entry}
                  </button>
                ))}
              </div>
              <label className="flex items-center gap-2 text-[9px] tracking-[0.12em] text-ink/45 uppercase">
                Sort
                <select
                  value={sort}
                  onChange={(event) => setSort(event.target.value as typeof sort)}
                  className="border border-ink/15 bg-transparent px-2 py-1.5 text-[9px] tracking-[0.12em] uppercase outline-none focus:border-gold"
                >
                  <option value="recent">Recent</option>
                  <option value="highest">Highest</option>
                  <option value="lowest">Lowest</option>
                </select>
              </label>
            </div>

            <ul className="divide-y divide-ink/10">
              {shown.map((review) => (
                <li key={review.id} className="py-7">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="grid size-10 shrink-0 place-items-center rounded-full border border-gold/35 bg-parchment font-display text-[13px] text-gold">
                        {initials(review.author)}
                      </span>
                      <div>
                        <p className="flex flex-wrap items-center gap-2 text-[11.5px]">
                          {review.author}
                          {review.verified && (
                            <span className="flex items-center gap-1 text-[8.5px] tracking-[0.1em] text-sage uppercase">
                              <Check className="size-2.5" /> Verified
                            </span>
                          )}
                        </p>
                        <p className="text-[9px] tracking-[0.14em] text-ink/40 uppercase">
                          {review.location}
                          {review.home ? ` · ${review.home}` : ""}
                        </p>
                      </div>
                    </div>
                    <span className="text-[9px] text-ink/35">{review.date}</span>
                  </div>

                  <div className="mt-3 flex items-center gap-2">
                    <span className="flex gap-0.5 text-gold">
                      {Array.from({ length: 5 }).map((_, index) => (
                        <Star
                          key={index}
                          className="size-3"
                          filled={index < review.rating}
                        />
                      ))}
                    </span>
                    <p className="text-[11px] font-normal">{review.title}</p>
                  </div>

                  <p className="mt-2 max-w-[620px] text-[12.5px] leading-[1.85] text-ink/65">
                    {review.body}
                  </p>

                  <p className="mt-2 text-[9px] tracking-[0.1em] text-ink/30 uppercase">
                    On {productName}
                  </p>
                </li>
              ))}
            </ul>

            {visible.length > 3 && (
              <button
                type="button"
                onClick={() => setExpanded((value) => !value)}
                className="mt-4 text-[10px] tracking-[0.16em] uppercase underline underline-offset-4"
              >
                {expanded ? "Show fewer reviews" : `Read all ${visible.length} reviews`}
              </button>
            )}

            <form
              id="write-review"
              className="mt-10 hidden border border-ink/10 bg-parchment/40 p-6"
              onSubmit={(event) => event.preventDefault()}
            >
              <p className="font-display text-xl">Write a review</p>
              <p className="mt-1 text-[11px] text-ink/50">
                Only visible once your order has been delivered.
              </p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <input className="field" placeholder="Your name" aria-label="Your name" />
                <input className="field" placeholder="City" aria-label="City" />
              </div>
              <textarea
                className="field mt-4 resize-none"
                rows={3}
                placeholder="How does it live in your room?"
                aria-label="Review"
              />
              <button type="submit" className="btn mt-4">
                Submit review
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
