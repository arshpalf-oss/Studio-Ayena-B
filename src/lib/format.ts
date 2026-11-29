export const CURRENCY = "GBP";

export function formatPrice(
  value: number,
  options: { decimals?: boolean } = {},
) {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: CURRENCY,
    minimumFractionDigits: options.decimals ? 2 : 0,
    maximumFractionDigits: options.decimals ? 2 : 0,
  }).format(value);
}

export function formatDimensions(h: number, w: number, d?: number) {
  return `H ${h} × W ${w}${d ? ` × D ${d}` : ""} cm`;
}

export const FREE_SHIPPING_THRESHOLD = 2500;
export const WHITE_GLOVE_SHIPPING = 95;

export function shippingFor(subtotal: number) {
  if (subtotal <= 0) return 0;
  return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : WHITE_GLOVE_SHIPPING;
}
