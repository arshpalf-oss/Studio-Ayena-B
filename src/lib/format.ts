/**
 * Studio Ayena — pricing utilities.
 * Prices are held in INR (₹). Indian grouping (1,24,800) is used throughout.
 */

export const CURRENCY = "INR";
export const CURRENCY_SYMBOL = "₹";
export const CURRENCY_LOCALE = "en-IN";

const inrFormatter = new Intl.NumberFormat(CURRENCY_LOCALE, {
  style: "currency",
  currency: CURRENCY,
  maximumFractionDigits: 0,
});

const inrCompact = new Intl.NumberFormat(CURRENCY_LOCALE, {
  style: "currency",
  currency: CURRENCY,
  notation: "compact",
  maximumFractionDigits: 1,
});

/** ₹1,24,800 */
export function formatPrice(value: number, options: { decimals?: boolean } = {}) {
  if (!Number.isFinite(value)) return `${CURRENCY_SYMBOL}0`;
  if (options.decimals) {
    return new Intl.NumberFormat(CURRENCY_LOCALE, {
      style: "currency",
      currency: CURRENCY,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  }
  return inrFormatter.format(Math.round(value));
}

/** ₹1.2L / ₹18L — for tight spaces such as filters and chips. */
export function formatPriceCompact(value: number) {
  if (!Number.isFinite(value)) return `${CURRENCY_SYMBOL}0`;
  return inrCompact.format(value);
}

/** 1,24,800 (no symbol) */
export function formatNumber(value: number) {
  return new Intl.NumberFormat(CURRENCY_LOCALE).format(Math.round(value));
}

export function formatDimensions(h: number, w: number, d?: number) {
  return `H ${h} × W ${w}${d ? ` × D ${d}` : ""} cm`;
}

/** Complimentary white-glove above ₹2,50,000 */
export const FREE_SHIPPING_THRESHOLD = 250000;
export const WHITE_GLOVE_SHIPPING = 9500;

export function shippingFor(subtotal: number) {
  if (subtotal <= 0) return 0;
  return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : WHITE_GLOVE_SHIPPING;
}
