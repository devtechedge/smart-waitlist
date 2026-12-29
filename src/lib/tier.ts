/** Paid tiers accepted by checkout and webhook handlers. */
export const CHECKOUT_TIERS = ["pro", "founder"] as const;
export type CheckoutTier = (typeof CHECKOUT_TIERS)[number];

/** Narrow an untrusted value to a known paid tier without dynamic lookup. */
export function isCheckoutTier(value: unknown): value is CheckoutTier {
  return typeof value === "string" && CHECKOUT_TIERS.includes(value as CheckoutTier);
}
