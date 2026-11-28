"use client";

import { useMemo, useState } from "react";
import { linearRegression, predict, round } from "@/lib/stats";

type Row = { x: string; y: string };

const PRESETS = [
  {
    id: "belajar",
    label: "Jam belajar → nilai",
    xLabel: "Jam belajar",
    yLabel: "Nilai ujian",
    rows: [
      { x: "2", y: "60" },
      { x: "4", y: "70" },
      { x: "6", y: "75" },
      { x: "8", y: "85" },
      { x: "10", y: "90" },
    ],
  },
  {
    id: "jaket",
    label: "Suhu → penjualan jaket",
    xLabel: "Suhu (°C)",
    yLabel: "Jaket terjual",
    rows: [
      { x: "10", y: "95" },
      { x: "15", y: "85" },
      { x: "20", y: "75" },
      { x: "25", y: "70" },
      { x: "30", y: "60" },
    ],
  },
  {
    id: "iklan",
    label: "Iklan → penjualan",
    xLabel: "Iklan (juta rupiah)",
    yLabel: "Penjualan (unit)",
    rows: [
      { x: "1", y: "40" },
      { x: "2", y: "52" },
      { x: "3", y: "48" },
      { x: "4", y: "65" },
      { x: "5", y: "72" },
    ],
  },
] as const;

const WIDTH = 560;
const HEIGHT = 300;
const PAD = { left: 46, right: 18, top: 16, bottom: 34 };

export function RegressionLab() {
  const [presetId, setPresetId] = useState<(typeof PRESETS)[number]["id"]>(
    PRESETS[0].id,
  );
  const preset = PRESETS.find((item) => item.id === presetId) ?? PRESETS[0];
  const [rows, setRows] = useState<Row[]>(PRESETS[0].rows.map((row) => ({ ...row })));
  const [predictX, setPredictX] = useState("7");

  const points = useMemo(
    () =>
      rows
        .map((row) => ({ x: Number(row.x), y: Number(row.y) }))
        .filter((point) => Number.isFinite(point.x) && Number.isFinite(point.y)),
    [rows],
  );

  const regression = useMemo(() => linearRegression(points), [points]);

  const applyPreset = (id: (typeof PRESETS)[number]["id"]) => {
    const next = PRESETS.find((item) => item.id === id);
    if (!next) return;
    setPresetId(id);
    setRows(next.rows.map((row) => ({ ...row })));
    setPredictX("7");
  };

  const updateRow = (index: number, key: keyof Row, value: string) => {
    setRows((current) =>
      current.map((row, rowIndex) =>
        rowIndex === index ? { ...row, [key]: value } : row,
      ),
    );
  };

  const chart = useMemo(() => {
    if (!regression) return null;
    const xs = regression.points.map((point) => point.x);
    const ys = regression.points.map((point) => point.y);
    let minX = Math.min(...xs);
    let maxX = Math.max(...xs);
    let minY = Math.min(...ys);
    let maxY = Math.max(...ys);

    const targetX = Number(predictX);
    if (Number.isFinite(targetX)) {
      minX = Math.min(minX, targetX);
      maxX = Math.max(maxX, targetX);
      const predicted = predict(regression, targetX);
      if (Number.isFinite(predicted)) {
        minY = Math.min(minY, predicted);
        maxY = Math.max(maxY, predicted);
      }
    }

    const lineY1 = predict(regression, minX);
    const lineY2 = predict(regression, maxX);
    minY = Math.min(minY, lineY1);
    maxY = Math.max(maxY, lineY2);

    const spanY = maxY - minY || 1;
    const spanX = maxX - minX || 1;
    minY -= spanY * 0.12;
    maxY += spanY * 0.12;
    minX -= spanX * 0.06;
    maxX += spanX * 0.06;

    const sx = (value: number) =>
      PAD.left +
      ((value - minX) / (maxX - minX)) * (WIDTH - PAD.left - PAD.right);
    const sy = (value: number) =>
      HEIGHT -
      PAD.bottom -
      ((value - minY) / (maxY - minY)) * (HEIGHT - PAD.top - PAD.bottom);

    const yTicks = Array.from({ length: 4 }, (_, index) => {
      const value = minY + ((maxY - minY) * index) / 3;
      return { value, y: sy(value) };
    });
    const xTicks = Array.from({ length: 4 }, (_, index) => {
      const value = minX + ((maxX - minX) * index) / 3;
      return { value, x: sx(value) };
    });

    return { minX, maxX, sx, sy, yTicks, xTicks, lineY1, lineY2 };
  }, [regression, predictX]);

  const predictedValue =
    regression && Number.isFinite(Number(predictX))
      ? predict(regression, Number(predictX))
      : null;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-1.5">
        {PRESETS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => applyPreset(item.id)}
            aria-pressed={item.id === presetId}
            className={`rounded-full border px-3 py-1.5 text-[11px] transition-colors ${
              item.id === presetId
                ? "border-accent/50 bg-accent-soft text-accent"
                : "border-line bg-surface text-muted hover:border-accent/30 hover:text-ink"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="grid gap-5 md:grid-cols-[minmax(0,1fr)_240px]">
        <div className="rounded-lg border border-line bg-paper/60 p-2">
          {chart && regression ? (
            <svg
              viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
              role="img"
              aria-label="Diagram pencar dengan garis regresi"
              className="h-auto w-full"
            >
              {chart.yTicks.map((tick) => (
                <g key={`y${tick.value}`}>
                  <line
                    x1={PAD.left}
                    x2={WIDTH - PAD.right}
                    y1={tick.y}
                    y2={tick.y}
                    stroke="rgba(25,24,19,0.1)"
                  />
                  <text
                    x={PAD.left - 8}
                    y={tick.y + 3}
                    textAnchor="end"
                    fontSize="9"
                    fill="#6d685a"
                    fontFamily="monospace"
                  >
                    {round(tick.value, 0)}
                  </text>
                </g>
              ))}
              {chart.xTicks.map((tick) => (
                <g key={`x${tick.value}`}>
                  <line
                    x1={tick.x}
                    x2={tick.x}
                    y1={PAD.top}
                    y2={HEIGHT - PAD.bottom}
                    stroke="rgba(25,24,19,0.06)"
                  />
                  <text
                    x={tick.x}
                    y={HEIGHT - PAD.bottom + 15}
                    textAnchor="middle"
                    fontSize="9"
                    fill="#6d685a"
                    fontFamily="monospace"
                  >
                    {round(tick.value, 0)}
                  </text>
                </g>
              ))}

              <line
                x1={chart.sx(chart.minX)}
                y1={chart.sy(chart.lineY1)}
                x2={chart.sx(chart.maxX)}
                y2={chart.sy(chart.lineY2)}
                stroke="#2c6b4a"
                strokeWidth="2.2"
              />

              {regression.points.map((point, index) => (
                <circle
                  key={index}
                  cx={chart.sx(point.x)}
                  cy={chart.sy(point.y)}
                  r="4.5"
                  fill="#191813"
                  stroke="#fffcf5"
                  strokeWidth="1.4"
                />
              ))}

              {Number.isFinite(Number(predictX)) ? (
                <g>
                  <line
                    x1={chart.sx(Number(predictX))}
                    x2={chart.sx(Number(predictX))}
                    y1={PAD.top}
                    y2={HEIGHT - PAD.bottom}
                    stroke="#2c6b4a"
                    strokeDasharray="3 4"
                    strokeOpacity="0.5"
                  />
                  {predictedValue !== null ? (
                    <circle
                      cx={chart.sx(Number(predictX))}
                      cy={chart.sy(predictedValue)}
                      r="5"
                      fill="#d8ff4a"
                      stroke="#2c6b4a"
                      strokeWidth="1.6"
                    />
                  ) : null}
                </g>
              ) : null}

              <text
                x={WIDTH - PAD.right}
                y={HEIGHT - 6}
                textAnchor="end"
                fontSize="9"
                fill="#6d685a"
                fontFamily="monospace"
              >
                {preset.xLabel}
              </text>
              <text
                x={12}
                y={PAD.top + 2}
                fontSize="9"
                fill="#6d685a"
                fontFamily="monospace"
              >
                {preset.yLabel}
              </text>
            </svg>
          ) : (
            <p className="px-3 py-12 text-center text-[12px] text-muted">
              Isi minimal dua titik dengan nilai x yang berbeda.
            </p>
          )}
        </div>

        <div>
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-faint">
            Data (bisa diubah)
          </p>
          <div className="mt-2 space-y-1.5">
            <div className="grid grid-cols-[1fr_1fr] gap-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-faint">
              <span>x</span>
              <span>y</span>
            </div>
            {rows.map((row, index) => (
              <div key={index} className="grid grid-cols-[1fr_1fr] gap-1.5">
                <input
                  type="number"
                  value={row.x}
                  onChange={(event) => updateRow(index, "x", event.target.value)}
                  aria-label={`x baris ${index + 1}`}
                  className="w-full rounded-md border border-line bg-surface px-2 py-1.5 font-mono text-[12px] text-ink outline-none focus:border-accent"
                />
                <input
                  type="number"
                  value={row.y}
                  onChange={(event) => updateRow(index, "y", event.target.value)}
                  aria-label={`y baris ${index + 1}`}
                  className="w-full rounded-md border border-line bg-surface px-2 py-1.5 font-mono text-[12px] text-ink outline-none focus:border-accent"
                />
              </div>
            ))}
          </div>

          <label className="mt-3 block">
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-faint">
              Prediksi pada x =
            </span>
            <input
              type="number"
              value={predictX}
              onChange={(event) => setPredictX(event.target.value)}
              className="mt-1 w-full rounded-md border border-line bg-surface px-2 py-1.5 font-mono text-[12px] text-ink outline-none focus:border-accent"
            />
          </label>
        </div>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        <div className="rounded-lg border border-line bg-paper/60 px-4 py-3">
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-faint">
            Persamaan garis
          </p>
          <p className="mt-1 font-mono text-[13px] text-ink">
            {regression
              ? `ŷ = ${round(regression.intercept, 2)} ${
                  regression.slope < 0 ? "−" : "+"
                } ${Math.abs(round(regression.slope, 2))}x`
              : "—"}
          </p>
        </div>
        <div className="rounded-lg border border-line bg-paper/60 px-4 py-3">
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-faint">
            Prediksi
          </p>
          <p className="mt-1 font-mono text-[13px] text-ink">
            {predictedValue !== null
              ? `ŷ(${predictX || "?"}) ≈ ${round(predictedValue, 2)}`
              : "—"}
          </p>
        </div>
        <div className="rounded-lg border border-line bg-paper/60 px-4 py-3">
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-faint">
            Korelasi r
          </p>
          <p className="mt-1 font-mono text-[13px] text-ink">
            {regression ? round(regression.r, 3) : "—"}
          </p>
        </div>
        <div className="rounded-lg border border-line bg-paper/60 px-4 py-3">
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-faint">
            Koefisien determinasi R²
          </p>
          <p className="mt-1 font-mono text-[13px] text-ink">
            {regression ? round(regression.r2, 3) : "—"}
          </p>
        </div>
      </div>
    </div>
  );
}
