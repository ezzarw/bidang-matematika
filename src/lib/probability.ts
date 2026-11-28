export type ProbabilityPair = {
  pA: number;
  pB: number;
  /** P(A ∩ B) */
  pBoth: number;
  /** P(A ∪ B) */
  pUnion: number;
  /** P(A | B) */
  pAGivenB: number;
  /** P(B | A) */
  pBGivenA: number;
  mutuallyExclusive: boolean;
  independent: boolean;
};

const clamp = (value: number) => Math.min(Math.max(value, 0), 1);

/**
 * Combines two events. Values outside [0, 1] are clamped, and P(A ∩ B) is
 * limited to min(P(A), P(B)) so the union never turns negative.
 */
export function combineEvents(pA: number, pB: number, pBoth: number): ProbabilityPair {
  const a = clamp(pA);
  const b = clamp(pB);
  const both = clamp(Math.min(pBoth, a, b));
  const union = clamp(a + b - both);

  return {
    pA: a,
    pB: b,
    pBoth: both,
    pUnion: union,
    pAGivenB: b > 0 ? both / b : 0,
    pBGivenA: a > 0 ? both / a : 0,
    mutuallyExclusive: Math.abs(both) < 1e-9,
    independent: Math.abs(both - a * b) < 1e-9,
  };
}

/** P(Aᶜ) = 1 − P(A) */
export function complement(p: number): number {
  return clamp(1 - clamp(p));
}

/** At least one of independent events: 1 − Π(1 − pᵢ). */
export function atLeastOne(probabilities: number[]): number {
  return 1 - probabilities.reduce((none, p) => none * (1 - clamp(p)), 1);
}
