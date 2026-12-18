/**
 * Prices for the "Pick your plan" page (/plans). Edit here.
 *
 * NGN: the current agreed prices.
 * GBP and both Pay As You Go rates: DUMMY PRICES for DGCL's style review (December 2026).
 * Replace once DGCL confirms them.
 *
 * Quarterly and Yearly totals, per-month figures and savings are worked out from `monthly`
 * and the discounts, so only change `monthly`, the discounts and `payg`.
 */
export type Currency = 'GBP' | 'NGN';

export const planPrices: Record<Currency, { symbol: string; label: string; monthly: number; quarterlyOff: number; yearlyOff: number; payg: { amount: number; unit: string } }> = {
  GBP: { symbol: '£', label: '£ GBP', monthly: 250, quarterlyOff: 0.1, yearlyOff: 0.2, payg: { amount: 45, unit: 'per hour' } },
  NGN: { symbol: '₦', label: '₦ NGN', monthly: 55000, quarterlyOff: 0.1, yearlyOff: 0.2, payg: { amount: 15000, unit: 'per hour' } },
};

/** Keep /plans out of the menu, sitemap and search results until the prices are final. */
export const plansPublic = false;
