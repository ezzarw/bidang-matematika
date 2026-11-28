"use client";

import { useMemo, useState } from "react";

const BASES = {
  kuadrat: {
    label: "x²",
    f: (x: number) => x * x,
    note: "Parabola dengan titik puncak di (0, 0).",
  },
  akar: {
    label: "√x",
    f: (x: number) => (x >= 0 ? Math.sqrt(x) : Number.NaN),
    note: "Hanya terdefinisi untuk x ≥ 0.",
  },
  absolut: {
    label: "|x|",
    f: (x: number) => Math.abs(x),
    note: "Berbentuk huruf V dengan sudut di (0, 0).",
  },
  sinus: {
    label: "sin x",
    f: (x: number) => Math.sin(x),
    note: "Bergelombang dengan periode 2π.",
  },
  kubik: {
    label: "x³",
    f: (x: number) => x * x * x,
    note: "Naik perlahan lalu cepat, melewati (0, 0).",
  },
} as const;

type BaseId = keyof typeof BASES;

const WIDTH = 560;
const HEIGHT = 380;
const VIEW = 6;
const PAD = 18;

function format(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(1);
}

export function TransformLab() {
  const [baseId, setBaseId] = useState<BaseId>("kuadrat");
  const [a, setA] = useState(1);
  const [bMagnitude, setBMagnitude] = useState(1);
  const [mirror, setMirror] = useState(false);
  const [h, setH] = useState(0);
  const [k, setK] = useState(0);
  const [showBase, setShowBase] = useState(true);

  const b = mirror ? -bMagnitude : bMagnitude;
  const base = BASES[baseId];

  const chart = useMemo(() => {
    const scaleX = (WIDTH - PAD * 2) / (VIEW * 2);
    const scaleY = (HEIGHT - PAD * 2) / (VIEW * 2);
    const toX = (x: number) => PAD + (x + VIEW) * scaleX;
    const toY = (y: number) => HEIGHT - PAD - (y + VIEW) * scaleY;

    const buildPath = (evaluate: (x: number) => number): string => {
      let path = "";
      let penDown = false;
      const steps = 480;
      for (let i = 0; i <= steps; i += 1) {
        const x = -VIEW + (i / steps) * VIEW * 2;
        const y = evaluate(x);
        if (!Number.isFinite(y) || y < -VIEW * 1.8 || y > VIEW * 1.8) {
          penDown = false;
          continue;
        }
        path += `${penDown ? "L" : "M"}${toX(x).toFixed(2)} ${toY(y).toFixed(2)} `;
        penDown = true;
      }
      return path.trim();
    };

    const basePath = buildPath((x) => base.f(x));
    const transformedPath = buildPath((x) => a * base.f(b * (x - h)) + k);

    return { toX, toY, basePath, transformedPath };
  }, [a, b, h, k, base]);

  const aPrefix = a === 1 ? "" : a === -1 ? "−" : `${format(a)} · `;
  const bPrefix = b === 1 ? "" : b === -1 ? "−" : `${format(b)}`;
  const inner =
    h === 0 ? "x" : `x ${h > 0 ? "−" : "+"} ${format(Math.abs(h))}`;
  const argument = bPrefix === "" ? inner : `${bPrefix}(${inner})`;
  const kSuffix =
    k === 0 ? "" : ` ${k > 0 ? "+" : "−"} ${format(Math.abs(k))}`;
  const equation = `y = ${aPrefix}f(${argument})${kSuffix}`;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {(Object.keys(BASES) as BaseId[]).map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => setBaseId(id)}
            aria-pressed={id === baseId}
            className={`rounded-full border px-3 py-1.5 font-mono text-[11px] transition-colors ${
              id === baseId
                ? "border-accent/50 bg-accent-soft text-accent"
                : "border-line bg-surface text-muted hover:border-accent/30 hover:text-ink"
            }`}
          >
            {BASES[id].label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_220px]">
        <div className="rounded-lg border border-line bg-paper/60 p-2">
          <svg
            viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
            role="img"
            aria-label="Grafik fungsi dasar dan hasil transformasinya"
            className="h-auto w-full"
          >
            {Array.from({ length: VIEW * 2 + 1 }, (_, index) => {
              const value = index - VIEW;
              return (
                <g key={value}>
                  <line
                    x1={chart.toX(value)}
                    x2={chart.toX(value)}
                    y1={PAD}
                    y2={HEIGHT - PAD}
                    stroke={value === 0 ? "rgba(25,24,19,0.28)" : "rgba(25,24,19,0.08)"}
                  />
                  <line
                    x1={PAD}
                    x2={WIDTH - PAD}
                    y1={chart.toY(value)}
                    y2={chart.toY(value)}
                    stroke={value === 0 ? "rgba(25,24,19,0.28)" : "rgba(25,24,19,0.08)"}
                  />
                  {value % 2 === 0 && value !== 0 ? (
                    <>
                      <text
                        x={chart.toX(value)}
                        y={chart.toY(0) + 12}
                        textAnchor="middle"
                        fontSize="9"
                        fill="#6d685a"
                        fontFamily="monospace"
                      >
                        {value}
                      </text>
                      <text
                        x={chart.toX(0) - 8}
                        y={chart.toY(value) + 3}
                        textAnchor="end"
                        fontSize="9"
                        fill="#6d685a"
                        fontFamily="monospace"
                      >
                        {value}
                      </text>
                    </>
                  ) : null}
                </g>
              );
            })}

            {showBase ? (
              <path
                d={chart.basePath}
                fill="none"
                stroke="#9a9484"
                strokeWidth="1.6"
                strokeDasharray="4 4"
              />
            ) : null}

            <path
              d={chart.transformedPath}
              fill="none"
              stroke="#2c6b4a"
              strokeWidth="2.4"
              strokeLinecap="round"
            />

            <circle
              cx={chart.toX(h)}
              cy={chart.toY(k)}
              r="4.5"
              fill="#d8ff4a"
              stroke="#2c6b4a"
              strokeWidth="1.6"
            />
          </svg>
        </div>

        <div className="space-y-3">
          <div className="rounded-lg border border-line bg-paper/60 px-3.5 py-2.5">
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-faint">
              Fungsi hasil
            </p>
            <p className="mt-1 break-words font-mono text-[11px] leading-relaxed text-ink">
              {equation}
            </p>
            <p className="mt-1 text-[10px] text-faint">
              f(x) = {base.label} · titik (0,0) → ({format(h)}, {format(k)})
            </p>
          </div>

          {[
            { label: "a — regang vertikal", value: a, min: -3, max: 3, step: 0.1, set: setA },
            {
              label: "b — regang horizontal",
              value: bMagnitude,
              min: 0.2,
              max: 3,
              step: 0.1,
              set: setBMagnitude,
            },
            { label: "h — geser kiri/kanan", value: h, min: -5, max: 5, step: 0.5, set: setH },
            { label: "k — geser atas/bawah", value: k, min: -5, max: 5, step: 0.5, set: setK },
          ].map((control) => (
            <label key={control.label} className="block">
              <span className="flex items-baseline justify-between gap-2">
                <span className="text-[10.5px] text-muted">{control.label}</span>
                <span className="font-mono text-[10px] text-ink">
                  {format(control.value)}
                </span>
              </span>
              <input
                type="range"
                min={control.min}
                max={control.max}
                step={control.step}
                value={control.value}
                onChange={(event) => control.set(Number(event.target.value))}
                className="mt-0.5 w-full"
                aria-label={control.label}
              />
            </label>
          ))}

          <div className="flex flex-col gap-1.5 border-t border-line pt-2">
            <label className="flex items-center gap-2 text-[11px] text-muted">
              <input
                type="checkbox"
                checked={mirror}
                onChange={(event) => setMirror(event.target.checked)}
                className="h-3.5 w-3.5 accent-[#2c6b4a]"
              />
              Cermin horizontal (b negatif)
            </label>
            <label className="flex items-center gap-2 text-[11px] text-muted">
              <input
                type="checkbox"
                checked={showBase}
                onChange={(event) => setShowBase(event.target.checked)}
                className="h-3.5 w-3.5 accent-[#2c6b4a]"
              />
              Tampilkan fungsi dasar
            </label>
          </div>
        </div>
      </div>

      <p className="rounded-lg border border-line bg-surface px-4 py-3 text-[11.5px] leading-relaxed text-muted">
        {base.note} Geser <span className="font-mono text-ink">h</span> dan lihat
        arah pergeseran: <span className="font-mono text-ink">x − h</span> berarti
        grafik bergerak ke <strong>kanan</strong> saat h positif.
      </p>
    </div>
  );
}
