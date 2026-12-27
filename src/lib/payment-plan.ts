/**
 * Rules behind the flexible payments calculator. The calculator copy in
 * content.ts also mentions the 60% minimum and the 2 payments, so change
 * both together.
 */
export const PAYMENT_PLAN = {
  /** NZD, shared across every member on the plan. */
  maxPurchase: 600,
  membersCovered: 2,
  minInitialPercent: 60,
  /** Charged on the remaining balance only. */
  feePercent: 5,
  instalments: 2,
} as const;

export type PaymentBreakdown = {
  initial: number;
  remaining: number;
  fee: number;
  instalments: number[];
  total: number;
};

/** Works in whole cents, so the payments always add up to the total exactly. */
export function calculatePayments(amount: number, initialPercent: number): PaymentBreakdown {
  const { feePercent, instalments: count } = PAYMENT_PLAN;

  const amountCents = Math.round(amount * 100);
  const initialCents = Math.round((amountCents * initialPercent) / 100);
  const remainingCents = amountCents - initialCents;
  const feeCents = Math.round((remainingCents * feePercent) / 100);

  const owedCents = remainingCents + feeCents;
  const base = Math.floor(owedCents / count);
  const leftover = owedCents % count;

  return {
    initial: initialCents / 100,
    remaining: remainingCents / 100,
    fee: feeCents / 100,
    instalments:
      remainingCents > 0
        ? Array.from({ length: count }, (_, i) => (base + (i < leftover ? 1 : 0)) / 100)
        : [],
    total: (amountCents + feeCents) / 100,
  };
}
