import { linearRegression } from "@/lib/stats";

/* ------------------------------------------------------------------ */
/* 01 — Scatter plot with a least-squares line                          */
/* ------------------------------------------------------------------ */

const scatterData = [
  { x: 2, y: 60 },
  { x: 4, y: 70 },
  { x: 6, y: 75 },
  { x: 8, y: 85 },
  { x: 10, y: 90 },
];

const scatterFit = linearRegression(scatterData)!;

const SCATTER = { w: 320, h: 190, pad: 26 };

function scatterX(x: number): number {
  const min = 1;
  const max = 11;
  return SCATTER.pad + ((x - min) / (max - min)) * (SCATTER.w - SCATTER.pad * 2);
}

function scatterY(y: number): number {
  const min = 50;
  const max = 100;
  return (
    SCATTER.h -
    SCATTER.pad -
    ((y - min) / (max - min)) * (SCATTER.h - SCATTER.pad * 2)
  );
}

export function RegressionFigure() {
  const lineStart = scatterFit.intercept + scatterFit.slope * 1.5;
  const lineEnd = scatterFit.intercept + scatterFit.slope * 10.5;

  return (
    <svg viewBox="0 0 320 190" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="reg-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fffdf7" />
          <stop offset="100%" stopColor="#f2eee2" />
        </linearGradient>
      </defs>
      <rect width="320" height="190" fill="url(#reg-bg)" />

      {[0, 1, 2, 3].map((index) => {
        const y = SCATTER.pad + (index / 3) * (SCATTER.h - SCATTER.pad * 2);
        return (
          <line
            key={index}
            x1={SCATTER.pad}
            x2={SCATTER.w - SCATTER.pad}
            y1={y}
            y2={y}
            stroke="rgba(25,24,19,0.08)"
          />
        );
      })}
      {[0, 1, 2, 3].map((index) => {
        const x = SCATTER.pad + (index / 3) * (SCATTER.w - SCATTER.pad * 2);
        return (
          <line
            key={index}
            x1={x}
            x2={x}
            y1={SCATTER.pad}
            y2={SCATTER.h - SCATTER.pad}
            stroke="rgba(25,24,19,0.06)"
          />
        );
      })}

      <line
        x1={scatterX(1.5)}
        y1={scatterY(lineStart)}
        x2={scatterX(10.5)}
        y2={scatterY(lineEnd)}
        stroke="#2c6b4a"
        strokeWidth="2"
      />

      {scatterData.map((point) => (
        <circle
          key={`${point.x}-${point.y}`}
          cx={scatterX(point.x)}
          cy={scatterY(point.y)}
          r="4"
          fill="#191813"
          stroke="#fffdf7"
          strokeWidth="1.3"
        />
      ))}

      <line
        x1={SCATTER.pad}
        x2={SCATTER.w - SCATTER.pad}
        y1={SCATTER.h - SCATTER.pad}
        y2={SCATTER.h - SCATTER.pad}
        stroke="rgba(25,24,19,0.3)"
      />
      <line
        x1={SCATTER.pad}
        x2={SCATTER.pad}
        y1={SCATTER.pad}
        y2={SCATTER.h - SCATTER.pad}
        stroke="rgba(25,24,19,0.3)"
      />

      <text
        x={SCATTER.w - SCATTER.pad}
        y={SCATTER.h - 8}
        textAnchor="end"
        fontSize="8.5"
        fontFamily="monospace"
        fill="#6d685a"
      >
        jam belajar
      </text>
      <text
        x={10}
        y={SCATTER.pad + 2}
        fontSize="8.5"
        fontFamily="monospace"
        fill="#6d685a"
      >
        nilai
      </text>
      <text
        x={SCATTER.w - SCATTER.pad}
        y={SCATTER.pad + 10}
        textAnchor="end"
        fontSize="9"
        fontFamily="monospace"
        fill="#2c6b4a"
      >
        ŷ = 53,5 + 3,75x
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* 02 — Two parabolas: base and transformed                            */
/* ------------------------------------------------------------------ */

const TRANSFORM = { w: 320, h: 190, minX: -1, maxX: 7, minY: -6, maxY: 6 };

const tx = (x: number) =>
  16 +
  ((x - TRANSFORM.minX) / (TRANSFORM.maxX - TRANSFORM.minX)) *
    (TRANSFORM.w - 32);

const ty = (y: number) =>
  TRANSFORM.h -
  16 -
  ((y - TRANSFORM.minY) / (TRANSFORM.maxY - TRANSFORM.minY)) *
    (TRANSFORM.h - 32);

function parabolaPath(transform: (x: number) => number): string {
  let path = "";
  const steps = 160;
  let started = false;

  for (let i = 0; i <= steps; i += 1) {
    const x = TRANSFORM.minX + (i / steps) * (TRANSFORM.maxX - TRANSFORM.minX);
    const y = transform(x);
    if (!Number.isFinite(y) || y < TRANSFORM.minY - 2 || y > TRANSFORM.maxY + 2) {
      started = false;
      continue;
    }
    path += `${started ? "L" : "M"}${tx(x).toFixed(1)} ${ty(y).toFixed(1)} `;
    started = true;
  }
  return path.trim();
}

const baseCurve = parabolaPath((x) => x * x);
const transformedCurve = parabolaPath((x) => -2 * (x - 3) ** 2 + 4);

export function TransformFigure() {
  return (
    <svg viewBox="0 0 320 190" className="h-full w-full" aria-hidden="true">
      <rect width="320" height="190" fill="#fffdf7" />
      {Array.from({ length: 9 }, (_, index) => {
        const y = TRANSFORM.minY + (index / 8) * 12;
        return (
          <line
            key={`h${index}`}
            x1={16}
            x2={TRANSFORM.w - 16}
            y1={ty(y)}
            y2={ty(y)}
            stroke={Math.abs(y) < 0.1 ? "rgba(25,24,19,0.28)" : "rgba(25,24,19,0.07)"}
          />
        );
      })}
      {Array.from({ length: 9 }, (_, index) => {
        const x = TRANSFORM.minX + (index / 8) * 8;
        return (
          <line
            key={`v${index}`}
            x1={tx(x)}
            x2={tx(x)}
            y1={16}
            y2={TRANSFORM.h - 16}
            stroke={Math.abs(x) < 0.1 ? "rgba(25,24,19,0.28)" : "rgba(25,24,19,0.07)"}
          />
        );
      })}

      <path
        d={baseCurve}
        fill="none"
        stroke="#9a9484"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      <path
        d={transformedCurve}
        fill="none"
        stroke="#2c6b4a"
        strokeWidth="2.2"
      />

      <circle cx={tx(3)} cy={ty(4)} r="4.5" fill="#d8ff4a" stroke="#2c6b4a" strokeWidth="1.6" />
      <text x={tx(3) + 7} y={ty(4) - 4} fontSize="9" fontFamily="monospace" fill="#191813">
        (3, 4)
      </text>
      <text x={tx(4.6)} y={ty(1.2)} fontSize="8.5" fontFamily="monospace" fill="#2c6b4a">
        y = −2(x − 3)² + 4
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* 03 — Venn diagram of two events                                     */
/* ------------------------------------------------------------------ */

export function ProbabilityFigure() {
  return (
    <svg viewBox="0 0 320 190" className="h-full w-full" aria-hidden="true">
      <rect width="320" height="190" fill="#fffdf7" />
      <text x="16" y="22" fontSize="8.5" fontFamily="monospace" fill="#6d685a">
        S
      </text>
      <rect
        x="12"
        y="10"
        width="296"
        height="168"
        rx="8"
        fill="none"
        stroke="rgba(25,24,19,0.18)"
      />

      <circle cx="130" cy="96" r="56" fill="#2c6b4a" fillOpacity="0.14" stroke="#2c6b4a" strokeWidth="1.4" />
      <circle cx="190" cy="96" r="56" fill="#2f5f8f" fillOpacity="0.14" stroke="#2f5f8f" strokeWidth="1.4" />
      <path
        d="M160 57.7a56 56 0 0 1 0 76.6 56 56 0 0 1 0-76.6Z"
        fill="#191813"
        fillOpacity="0.1"
      />

      <text x="76" y="100" fontSize="13" fontFamily="Georgia, serif" fontStyle="italic" fill="#2c6b4a">
        A
      </text>
      <text x="234" y="100" fontSize="13" fontFamily="Georgia, serif" fontStyle="italic" fill="#2f5f8f">
        B
      </text>
      <text x="150" y="100" fontSize="9" fontFamily="monospace" fill="#191813">
        A ∩ B
      </text>

      <text x="16" y="166" fontSize="8.5" fontFamily="monospace" fill="#6d685a">
        P(A ∪ B) = P(A) + P(B) − P(A ∩ B)
      </text>
    </svg>
  );
}
