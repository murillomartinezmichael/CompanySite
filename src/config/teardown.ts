/** Teardown, the website audit tool for agencies. Single source for /teardown/. */
export const TEARDOWN = {
  priceUsdPerMonth: 79,
  refundDays: 14,
  /** Public Stripe payment link. While null the page asks visitors to write instead of showing a dead button. */
  checkoutUrl: null as string | null,
} as const;
