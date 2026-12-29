/**
 * Rules behind the healthcare package builder. The packageBuilder copy in
 * content.ts also mentions these numbers (₱500 a month, ₱34 to NZ$1, 5%), so
 * change both together.
 */
export const PACKAGE_RULES = {
  /** Pesos per NZ dollar. */
  phpPerNzd: 34,
  fortnightsPerYear: 26,
  /** 2026 PhilHealth contribution: share of monthly income, with limits in pesos. */
  philHealthRate: 0.05,
  philHealthMin: 500,
  philHealthMax: 5000,
  /** Pesos a month, per family, already paid for by the membership. */
  philHealthIncluded: 500,
} as const;

export type PhilHealthStatus = "covered" | "dependent" | "pays" | "none";
export type ParentChoice = { status: PhilHealthStatus; income: string };

/** Pesos a month for one parent, before the included amount is taken off. */
export function monthlyContribution({ status, income }: ParentChoice): number {
  if (status !== "pays") return 0;
  const { philHealthRate, philHealthMin, philHealthMax } = PACKAGE_RULES;
  const declared = Math.max(0, Number(income) || 0);
  return Math.min(philHealthMax, Math.max(philHealthMin, declared * philHealthRate));
}

/** NZD a fortnight the family pays on top of the included contributions. */
export function philHealthPerFortnight(parents: ParentChoice[]): number {
  const { philHealthIncluded, phpPerNzd, fortnightsPerYear } = PACKAGE_RULES;
  const monthly = parents.reduce((sum, parent) => sum + monthlyContribution(parent), 0);
  const extraPerYear = Math.max(0, monthly - philHealthIncluded) * 12;
  return Math.round((extraPerYear / phpPerNzd / fortnightsPerYear) * 100) / 100;
}

/** Reads the number out of an editable price such as "NZ$45". */
export function parsePrice(price: string): number {
  return Number(price.replace(/[^\d.]/g, "")) || 0;
}
