// lib/programme-fees.ts
// Publish only agreed payment amounts. Unknown or unpublished plans require confirmation.
export type Fee = {
  total: number;
  three?: [number, number, number];
  visible: boolean;
};
const standard: Fee = {
  total: 500000,
  three: [200000, 150000, 150000],
  visible: true,
};
const prices: Record<string, Fee> = {
  "software-development": standard,
  "cyber-security": standard,
  "mobile-development": standard,
  "data-analytics": standard,
  "data-science-ai": standard,
  "database-administration": { total: 300000, visible: true },
};
/** Resolve total and equal halves without applying the standard three-payment split to other fees. */
export function feeFor(slug: string) {
  const fee = prices[slug];
  if (!fee?.visible) return null;
  const { total, three } = fee;
  return {
    total,
    half: total / 2,
    three: three?.reduce((a, b) => a + b, 0) === total ? three : undefined,
  };
}
