/** Exact-ish factorial for classroom-sized numbers. */
export function factorial(n: number): number {
  if (!Number.isInteger(n) || n < 0) {
    throw new Error("Faktorial hanya untuk bilangan bulat ≥ 0.");
  }
  let result = 1;
  for (let i = 2; i <= n; i += 1) result *= i;
  return result;
}

/** nPr = n! / (n − r)! — urutan diperhatikan. */
export function permutations(n: number, r: number): number {
  if (!Number.isInteger(n) || !Number.isInteger(r) || n < 0 || r < 0) {
    throw new Error("n dan r harus bilangan bulat ≥ 0.");
  }
  if (r > n) return 0;
  let result = 1;
  for (let i = 0; i < r; i += 1) result *= n - i;
  return result;
}

/** nCr = n! / (r!(n − r)!) — urutan tidak diperhatikan. */
export function combinations(n: number, r: number): number {
  if (!Number.isInteger(n) || !Number.isInteger(r) || n < 0 || r < 0) {
    throw new Error("n dan r harus bilangan bulat ≥ 0.");
  }
  if (r > n) return 0;
  const k = Math.min(r, n - r);
  let result = 1;
  for (let i = 1; i <= k; i += 1) {
    result = (result * (n - k + i)) / i;
  }
  return Math.round(result);
}

/** n! / (n₁! · n₂! · …) untuk objek dengan unsur yang sama. */
export function permutationsWithRepeats(
  total: number,
  groups: number[],
): number {
  const denominator = groups.reduce((product, size) => product * factorial(size), 1);
  return Math.round(factorial(total) / denominator);
}

/** C(n + r − 1, r) — kombinasi r objek dari n jenis, boleh berulang. */
export function combinationsWithRepetition(n: number, r: number): number {
  if (!Number.isInteger(n) || !Number.isInteger(r) || n <= 0 || r < 0) {
    throw new Error("n harus bilangan bulat > 0 dan r bilangan bulat ≥ 0.");
  }
  return combinations(n + r - 1, r);
}
/** (n − 1)! — permutasi siklis. */
export function circularPermutations(n: number): number {
  if (n <= 0) return 0;
  return factorial(n - 1);
}
