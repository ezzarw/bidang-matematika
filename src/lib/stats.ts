export type DataPoint = { x: number; y: number };

export type RegressionResult = {
  n: number;
  meanX: number;
  meanY: number;
  /** Σ(x − x̄)² */
  sxx: number;
  /** Σ(x − x̄)(y − ȳ) */
  sxy: number;
  /** Σ(y − ȳ)² */
  syy: number;
  /** Slope of ŷ = a + bx. */
  slope: number;
  /** Intercept of ŷ = a + bx. */
  intercept: number;
  /** Pearson correlation coefficient. */
  r: number;
  /** Coefficient of determination, r². */
  r2: number;
  /** Standard error of the slope estimate is out of scope; kept for UI symmetry. */
  points: DataPoint[];
};

/**
 * Ordinary least squares for a simple linear regression.
 * Returns null when there are fewer than two points or x does not vary.
 */
export function linearRegression(points: DataPoint[]): RegressionResult | null {
  const valid = points.filter(
    (point) => Number.isFinite(point.x) && Number.isFinite(point.y),
  );
  const n = valid.length;
  if (n < 2) return null;

  const sumX = valid.reduce((total, point) => total + point.x, 0);
  const sumY = valid.reduce((total, point) => total + point.y, 0);
  const meanX = sumX / n;
  const meanY = sumY / n;

  let sxx = 0;
  let sxy = 0;
  let syy = 0;
  for (const point of valid) {
    const dx = point.x - meanX;
    const dy = point.y - meanY;
    sxx += dx * dx;
    sxy += dx * dy;
    syy += dy * dy;
  }

  if (sxx <= 1e-12) return null;

  const slope = sxy / sxx;
  const intercept = meanY - slope * meanX;
  const r = syy <= 1e-12 ? 0 : sxy / Math.sqrt(sxx * syy);

  return {
    n,
    meanX,
    meanY,
    sxx,
    sxy,
    syy,
    slope,
    intercept,
    r,
    r2: r * r,
    points: valid,
  };
}

export function predict(regression: RegressionResult, x: number): number {
  return regression.intercept + regression.slope * x;
}

/** Rounds for display without trailing zeros. */
export function round(value: number, digits = 2): number {
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
}
