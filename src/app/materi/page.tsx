import type { Metadata } from "next";
import Link from "next/link";
import {
  ProbabilityFigure,
  RegressionFigure,
  TransformFigure,
} from "@/components/topic-figures";

export const metadata: Metadata = {
  title: "Daftar Materi",
  description:
    "Tiga materi matematika SMA: statistika regresi, transformasi fungsi, dan kaidah pencacahan serta peluang kejadian majemuk.",
};

const materials = [
  {
    href: "/materi/regresi",
    number: "01",
    title: "Statistika Regresi",
    minutes: 16,
    tag: "Statistika",
    summary:
      "Mencari garis terbaik dari tabel data, membaca kemiringan, dan memakai garis itu untuk memprediksi.",
    outcomes: ["Menghitung a dan b", "Membaca slope & intersep", "Memahami R² dan batas prediksi"],
    figure: <RegressionFigure />,
  },
  {
    href: "/materi/transformasi-fungsi",
    number: "02",
    title: "Transformasi Fungsi",
    minutes: 14,
    tag: "Fungsi",
    summary:
      "Menggeser, mencerminkan, dan meregangkan grafik lewat satu notasi: a·f(b(x − h)) + k.",
    outcomes: ["Translasi & refleksi", "Dilatasi vertikal/horizontal", "Membaca domain baru"],
    figure: <TransformFigure />,
  },
  {
    href: "/materi/pencacahan-peluang",
    number: "03",
    title: "Pencacahan & Peluang",
    minutes: 18,
    tag: "Peluang",
    summary:
      "Menghitung kemungkinan dengan permutasi dan kombinasi, lalu menghitung peluang dua kejadian majemuk.",
    outcomes: ["Permutasi vs kombinasi", "Aturan penjumlahan", "Saling lepas & saling bebas"],
    figure: <ProbabilityFigure />,
  },
];

export default function MateriIndexPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
      <nav aria-label="Remah roti" className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
        <Link href="/" className="transition-colors hover:text-accent">
          Beranda
        </Link>
        <span aria-hidden="true">/</span>
        <span>Materi</span>
      </nav>

      <header className="mt-5 border-b border-line pb-8">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
          Daftar materi
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-[clamp(2.5rem,6vw,4.2rem)] leading-[0.95]">
          Tiga bab, bisa dibaca dari mana saja.
        </h1>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">
          Urutan di bawah adalah jalur yang disarankan, tetapi setiap materi
          berdiri sendiri. Kalau kamu sedang mengejar satu topik tertentu,
          langsung buka babnya.
        </p>
      </header>

      <div className="mt-8 space-y-3">
        {materials.map((material, index) => (
          <Link
            key={material.href}
            href={material.href}
            className="group grid gap-4 rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-accent/35 sm:grid-cols-[132px_minmax(0,1fr)_auto] sm:items-center sm:p-6"
          >
            <div className="relative h-24 overflow-hidden rounded-lg border border-line bg-paper sm:h-20">
              {material.figure}
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-mono text-[10px] text-accent">
                  Materi {material.number}
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-faint">
                  {material.tag} · {material.minutes} menit
                </span>
                {index === 0 ? (
                  <span className="rounded-full bg-accent-soft px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-accent">
                    mulai di sini
                  </span>
                ) : null}
              </div>
              <h2 className="mt-1 font-display text-[26px] leading-tight">
                {material.title}
              </h2>
              <p className="mt-1 max-w-xl text-[12.5px] leading-relaxed text-muted">
                {material.summary}
              </p>
              <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
                {material.outcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="font-mono text-[9px] uppercase tracking-[0.08em] text-faint"
                  >
                    · {outcome}
                  </li>
                ))}
              </ul>
            </div>

            <span className="hidden shrink-0 items-center gap-2 text-[12px] font-medium text-ink sm:flex">
              Buka
              <span className="text-accent transition-transform group-hover:translate-x-1">
                →
              </span>
            </span>
          </Link>
        ))}
      </div>

      <p className="mt-8 rounded-xl border border-line bg-accent-soft/50 px-5 py-4 text-[12px] leading-relaxed text-muted">
        Belum perlu hafal rumus apa pun. Mulai dari bagian{" "}
        <strong className="text-ink">Intuisi</strong> di setiap materi — di situ
        dijelaskan masalah apa yang sebenarnya sedang diselesaikan.
      </p>
    </div>
  );
}
