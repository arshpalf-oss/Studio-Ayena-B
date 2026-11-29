"use client";

import { useSearchParams } from "next/navigation";
import ShopBrowser from "./ShopBrowser";

/**
 * Reads the query string so /shop (and /shop?category=Antique etc.) can be
 * fully static at the edge. Changing the query remounts the browser with the
 * new scope, which keeps filters, sorting and deep links predictable.
 */
export default function ShopScope() {
  const params = useSearchParams();
  const category = params.get("category") ?? "";
  const house = params.get("house") ?? "";
  const sort = params.get("sort") ?? "";

  return (
    <ShopBrowser
      key={`${category}|${house}|${sort}`}
      initialCategory={category || undefined}
      initialCollection={house || undefined}
      initialSort={sort || undefined}
    />
  );
}
