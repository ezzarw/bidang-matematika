import type { ReactNode } from "react";
import { Tex } from "@/components/math/tex";

export function Section({
  id,
  index,
  title,
  intro,
  children,
}: {
  id: string;
  index: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-28 border-t border-line pt-10 first:border-t-0 first:pt-0"
    >
      <div className="flex items-baseline gap-3">
        <span className="font-mono text-[10px] tracking-[0.18em] text-accent">
          {index}
        </span>
        <h2 className="font-display text-[clamp(1.7rem,3vw,2.15rem)] leading-tight">
          {title}
        </h2>
      </div>
      {intro ? (
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">
          {intro}
        </p>
      ) : null}
      <div className="prose mt-5 max-w-none [&>*:first-child]:mt-0">
        {children}
      </div>
    </section>
  );
}

export function Example({
  number,
  title,
  problem,
  steps,
  result,
  note,
}: {
  number: string;
  title: string;
  problem: ReactNode;
  steps: ReactNode[];
  result: ReactNode;
  note?: ReactNode;
}) {
  return (
    <div className="not-prose my-6 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-line bg-accent-soft/60 px-5 py-3">
        <span className="rounded-full bg-accent px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-paper">
          Contoh {number}
        </span>
        <h3 className="font-display text-lg leading-tight">{title}</h3>
      </div>

      <div className="space-y-4 px-5 py-5">
        <div className="text-[14.5px] leading-relaxed text-ink">{problem}</div>

        <div className="border-t border-dashed border-line pt-4">
          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-faint">
            Pembahasan
          </p>
          <ol className="mt-3 space-y-3">
            {steps.map((step, index) => (
              <li key={index} className="flex gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-accent/30 bg-accent-soft font-mono text-[10px] text-accent">
                  {index + 1}
                </span>
                <div className="min-w-0 flex-1 text-[14px] leading-relaxed text-ink/90">
                  {step}
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="rounded-lg border border-accent/25 bg-accent-soft/70 px-4 py-3">
          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-accent">
            Hasil
          </p>
          <div className="mt-1 text-[14.5px] leading-relaxed text-ink">{result}</div>
        </div>

        {note ? (
          <p className="text-[12px] leading-relaxed text-muted">{note}</p>
        ) : null}
      </div>
    </div>
  );
}

const CALLOUT_STYLES = {
  intuisi: {
    label: "Intuisi",
    wrapper: "border-accent/25 bg-accent-soft/60",
    badge: "bg-accent text-paper",
  },
  awas: {
    label: "Awas",
    wrapper: "border-ember/25 bg-ember/[0.06]",
    badge: "bg-ember text-paper",
  },
  tips: {
    label: "Tips",
    wrapper: "border-line bg-surface",
    badge: "bg-ink text-paper",
  },
} as const;

export function Callout({
  kind = "intuisi",
  title,
  children,
}: {
  kind?: keyof typeof CALLOUT_STYLES;
  title?: string;
  children: ReactNode;
}) {
  const style = CALLOUT_STYLES[kind];
  return (
    <aside className={`not-prose my-5 rounded-xl border px-5 py-4 ${style.wrapper}`}>
      <div className="flex items-center gap-2">
        <span
          className={`rounded-full px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] ${style.badge}`}
        >
          {style.label}
        </span>
        {title ? (
          <p className="text-[13px] font-medium text-ink">{title}</p>
        ) : null}
      </div>
      <div className="mt-2 space-y-2 text-[13.5px] leading-relaxed text-ink/85">
        {children}
      </div>
    </aside>
  );
}

export function Formula({
  children,
  caption,
}: {
  children: string;
  caption?: string;
}) {
  return (
    <figure className="not-prose my-5">
      <Tex display>{children}</Tex>
      {caption ? (
        <figcaption className="mt-1 text-center text-[11px] text-faint">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

export function InlineFormula({ children }: { children: string }) {
  return <Tex>{children}</Tex>;
}

export function Practice({
  items,
}: {
  items: { question: ReactNode; answer: ReactNode }[];
}) {
  return (
    <div className="not-prose my-6 space-y-3">
      {items.map((item, index) => (
        <details
          key={index}
          className="group rounded-xl border border-line bg-surface px-5 py-4 open:bg-surface"
        >
          <summary className="flex items-start gap-3">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ink font-mono text-[10px] text-paper">
              {index + 1}
            </span>
            <span className="flex-1 text-[14px] leading-relaxed text-ink">
              {item.question}
            </span>
            <span className="mt-0.5 shrink-0 font-mono text-[10px] text-faint transition-colors group-open:text-accent">
              <span className="group-open:hidden">lihat jawaban</span>
              <span className="hidden group-open:inline">tutup</span>
            </span>
          </summary>
          <div className="mt-3 border-t border-dashed border-line pt-3 pl-8 text-[13.5px] leading-relaxed text-ink/85">
            {item.answer}
          </div>
        </details>
      ))}
    </div>
  );
}

export function KeyPoints({ items }: { items: ReactNode[] }) {
  return (
    <ul className="not-prose my-5 grid gap-2.5 sm:grid-cols-2">
      {items.map((item, index) => (
        <li
          key={index}
          className="flex gap-2.5 rounded-lg border border-line bg-surface px-4 py-3 text-[13px] leading-relaxed text-ink/85"
        >
          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function SummaryCard({
  items,
}: {
  items: { label: string; formula: string; note?: string }[];
}) {
  return (
    <div className="not-prose my-6 rounded-xl border border-line bg-surface p-5">
      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
        Ringkasan rumus
      </p>
      <div className="mt-4 grid gap-px overflow-hidden rounded-lg bg-line sm:grid-cols-2">
        {items.map((item) => (
          <div key={item.label} className="bg-surface px-4 py-3.5">
            <p className="text-[11px] text-muted">{item.label}</p>
            <div className="mt-1 overflow-x-auto text-[14px]">
              <Tex>{item.formula}</Tex>
            </div>
            {item.note ? (
              <p className="mt-1 text-[10px] text-faint">{item.note}</p>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}

export function DataTable({
  columns,
  rows,
  caption,
  highlightLast = true,
  align = "right",
}: {
  columns: string[];
  rows: ReactNode[][];
  caption?: string;
  highlightLast?: boolean;
  /** Numeric tables read best right-aligned; text tables left-aligned. */
  align?: "left" | "right";
}) {
  return (
    <figure className="not-prose my-5 overflow-x-auto">
      <table className="w-full min-w-[420px] border-collapse text-[12.5px]">
        <thead>
          <tr className="border-y border-line bg-accent-soft/50">
            {columns.map((column) => (
              <th
                key={column}
                className="px-3 py-2 text-left font-mono text-[10px] font-normal uppercase tracking-[0.1em] text-muted"
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              className={`border-b border-line ${
                highlightLast && rowIndex === rows.length - 1
                  ? "bg-ink/[0.035] font-medium"
                  : ""
              }`}
            >
              {row.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className={`px-3 py-2 font-mono tabular-nums text-ink first:text-left ${
                    align === "right" ? "text-right" : "text-left"
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {caption ? (
        <figcaption className="mt-2 text-[11px] text-faint">{caption}</figcaption>
      ) : null}
    </figure>
  );
}

export function Figure({
  children,
  caption,
  label,
}: {
  children: ReactNode;
  caption?: string;
  label?: string;
}) {
  return (
    <figure className="not-prose my-6 overflow-hidden rounded-xl border border-line bg-surface">
      {label ? (
        <div className="border-b border-line px-5 py-2.5">
          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-faint">
            {label}
          </p>
        </div>
      ) : null}
      <div className="px-4 py-5">{children}</div>
      {caption ? (
        <p className="border-t border-line px-5 py-2.5 text-[11px] leading-relaxed text-muted">
          {caption}
        </p>
      ) : null}
    </figure>
  );
}

export function TermList({
  items,
}: {
  items: { term: string; children: ReactNode }[];
}) {
  return (
    <dl className="not-prose my-5 divide-y divide-line rounded-xl border border-line bg-surface">
      {items.map((item) => (
        <div key={item.term} className="grid gap-1 px-5 py-3.5 sm:grid-cols-[140px_1fr] sm:gap-4">
          <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-accent">
            {item.term}
          </dt>
          <dd className="text-[13px] leading-relaxed text-ink/85">
            {item.children}
          </dd>
        </div>
      ))}
    </dl>
  );
}
