"use client";

import { useState } from "react";
import { combineEvents } from "@/lib/probability";

const pct = (value: number) => `${Math.round(value * 100)}%`;

function Slider({
  label,
  value,
  max,
  onChange,
}: {
  label: string;
  value: number;
  max: number;
  onChange: (value: number) => void;
}) {
  return (
    <label className="block">
      <span className="flex items-baseline justify-between gap-2">
        <span className="text-[11px] text-muted">{label}</span>
        <span className="font-mono text-[11px] text-ink">{pct(value)}</span>
      </span>
      <input
        type="range"
        min={0}
        max={max}
        step={0.01}
        value={Math.min(value, max)}
        onChange={(event) => onChange(Number(event.target.value))}
        className="mt-0.5 w-full"
        aria-label={label}
      />
    </label>
  );
}

export function ProbabilityLab() {
  const [pA, setPA] = useState(0.6);
  const [pB, setPB] = useState(0.45);
  const [pBoth, setPBoth] = useState(0.25);

  const pair = combineEvents(pA, pB, pBoth);
  const aOnly = Math.max(pair.pA - pair.pBoth, 0);
  const bOnly = Math.max(pair.pB - pair.pBoth, 0);
  const neither = Math.max(1 - pair.pUnion, 0);
  const overlapMax = Math.min(pair.pA, pair.pB);

  const segments = [
    { label: "A saja", value: aOnly, color: "#2c6b4a" },
    { label: "A ∩ B", value: pair.pBoth, color: "#191813" },
    { label: "B saja", value: bOnly, color: "#2f5f8f" },
    { label: "tidak keduanya", value: neither, color: "#ddd6c4" },
  ];

  return (
    <div className="space-y-4">
      <div>
        <div
          className="flex h-9 w-full overflow-hidden rounded-md border border-line"
          role="img"
          aria-label="Diagram peluang gabungan dua kejadian"
        >
          {segments.map((segment) => (
            <div
              key={segment.label}
              className="flex items-center justify-center overflow-hidden text-[9px] font-medium"
              style={{
                width: `${segment.value * 100}%`,
                backgroundColor: segment.color,
                color: segment.label === "tidak keduanya" ? "#191813" : "#f6f2e8",
              }}
            >
              {segment.value > 0.09 ? pct(segment.value) : ""}
            </div>
          ))}
        </div>
        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
          {segments.map((segment) => (
            <span
              key={segment.label}
              className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.08em] text-faint"
            >
              <span
                className="h-2 w-2 rounded-[2px]"
                style={{ backgroundColor: segment.color }}
              />
              {segment.label} {pct(segment.value)}
            </span>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-[1fr_1fr]">
        <div className="space-y-3 rounded-lg border border-line bg-paper/60 px-4 py-3">
          <Slider label="P(A)" value={pA} max={1} onChange={setPA} />
          <Slider label="P(B)" value={pB} max={1} onChange={setPB} />
          <Slider
            label="P(A ∩ B)"
            value={pBoth}
            max={overlapMax}
            onChange={setPBoth}
          />
        </div>

        <div className="space-y-1.5 rounded-lg border border-line bg-surface px-4 py-3 font-mono text-[11px]">
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-[10px] text-faint">P(A ∪ B)</span>
            <span className="text-ink">
              {pair.pUnion.toFixed(2)} ({pct(pair.pUnion)})
            </span>
          </div>
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-[10px] text-faint">P(A | B)</span>
            <span className="text-ink">{pair.pAGivenB.toFixed(2)}</span>
          </div>
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-[10px] text-faint">P(B | A)</span>
            <span className="text-ink">{pair.pBGivenA.toFixed(2)}</span>
          </div>
          <div className="flex items-baseline justify-between gap-3 border-t border-line pt-1.5">
            <span className="text-[10px] text-faint">P(A)·P(B)</span>
            <span className="text-ink">{(pair.pA * pair.pB).toFixed(2)}</span>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-1.5">
            <span
              className={`rounded-full px-2 py-0.5 text-[9px] ${
                pair.mutuallyExclusive
                  ? "bg-accent text-paper"
                  : "bg-ink/[0.06] text-muted"
              }`}
            >
              {pair.mutuallyExclusive ? "saling lepas" : "tidak saling lepas"}
            </span>
            <span
              className={`rounded-full px-2 py-0.5 text-[9px] ${
                pair.independent
                  ? "bg-ink text-paper"
                  : "bg-ink/[0.06] text-muted"
              }`}
            >
              {pair.independent ? "saling bebas" : "tidak saling bebas"}
            </span>
          </div>
        </div>
      </div>

      <p className="text-[11px] leading-relaxed text-muted">
        Geser <span className="font-mono text-ink">P(A ∩ B)</span> ke 0: keduanya
        jadi saling lepas. Atur nilainya tepat sama dengan P(A)·P(B): keduanya jadi
        saling bebas.
      </p>
    </div>
  );
}
