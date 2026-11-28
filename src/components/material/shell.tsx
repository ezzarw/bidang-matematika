import Link from "next/link";
import type { ReactNode } from "react";
import { TableOfContents } from "@/components/material/table-of-contents";

type MaterialLink = { href: string; label: string; number: string };

export function MaterialShell({
  number,
  kicker,
  title,
  lead,
  minutes,
  prerequisite,
  sections,
  previous,
  next,
  children,
}: {
  number: string;
  kicker: string;
  title: string;
  lead: string;
  minutes: number;
  prerequisite: string;
  sections: { id: string; label: string }[];
  previous?: MaterialLink;
  next?: MaterialLink;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-8 sm:px-8 sm:py-12">
      <nav aria-label="Remah roti" className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
        <Link href="/" className="transition-colors hover:text-accent">
          Beranda
        </Link>
        <span aria-hidden="true">/</span>
        <span>Materi {number}</span>
      </nav>

      <header className="mt-5 border-b border-line pb-8">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
          {kicker}
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-[clamp(2.2rem,6vw,4.2rem)] leading-[0.95] tracking-[-0.01em]">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">
          {lead}
        </p>

        <dl className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-2 font-mono text-[10px] uppercase tracking-[0.12em] text-faint">
          <div className="flex items-center gap-1.5">
            <dt className="text-muted">Waktu baca</dt>
            <dd>{minutes} menit</dd>
          </div>
          <div className="flex items-center gap-1.5">
            <dt className="text-muted">Prasyarat</dt>
            <dd className="normal-case tracking-normal">{prerequisite}</dd>
          </div>
          <div className="flex items-center gap-1.5">
            <dt className="text-muted">Tingkat</dt>
            <dd>SMA</dd>
          </div>
        </dl>
      </header>

      <div className="mt-10 grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-14">
        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <TableOfContents items={sections} />
            <Link
              href="/#materi"
              className="mt-8 inline-flex items-center gap-2 border-t border-line pt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-faint transition-colors hover:text-accent"
            >
              ← Semua materi
            </Link>
          </div>
        </aside>

        <article className="min-w-0 space-y-12">
          <details className="rounded-xl border border-line bg-surface px-4 py-3 lg:hidden">
            <summary className="flex items-center justify-between gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
                Daftar isi · {sections.length} bagian
              </span>
              <span className="font-mono text-[10px] text-accent">buka</span>
            </summary>
            <ol className="mt-3 grid gap-1 border-t border-line pt-3 sm:grid-cols-2">
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="block rounded px-1 py-1.5 text-[12px] text-muted transition-colors hover:text-accent"
                  >
                    {section.label}
                  </a>
                </li>
              ))}
            </ol>
          </details>

          {children}
        </article>
      </div>

      <nav className="mt-16 grid gap-3 border-t border-line pt-8 sm:grid-cols-2">
        {previous ? (
          <Link
            href={previous.href}
            className="group rounded-xl border border-line bg-surface px-5 py-4 transition-colors hover:border-accent/40"
          >
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-faint">
              ← Sebelumnya · Materi {previous.number}
            </p>
            <p className="mt-1 font-display text-xl transition-colors group-hover:text-accent">
              {previous.label}
            </p>
          </Link>
        ) : (
          <div className="hidden sm:block" />
        )}
        {next ? (
          <Link
            href={next.href}
            className="group rounded-xl border border-line bg-accent-soft/50 px-5 py-4 text-right transition-colors hover:border-accent/40"
          >
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-accent">
              Berikutnya · Materi {next.number} →
            </p>
            <p className="mt-1 font-display text-xl transition-colors group-hover:text-accent">
              {next.label}
            </p>
          </Link>
        ) : (
          <Link
            href="/"
            className="group rounded-xl border border-line bg-accent-soft/50 px-5 py-4 text-right transition-colors hover:border-accent/40"
          >
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-accent">
              Selesai →
            </p>
            <p className="mt-1 font-display text-xl group-hover:text-accent">
              Kembali ke beranda
            </p>
          </Link>
        )}
      </nav>
    </div>
  );
}
