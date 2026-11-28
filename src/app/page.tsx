import Link from "next/link";
import {
  ProbabilityFigure,
  RegressionFigure,
  TransformFigure,
} from "@/components/topic-figures";

const materials = [
  {
    href: "/materi/regresi",
    number: "01",
    title: "Statistika Regresi",
    minutes: 16,
    tag: "Statistika",
    formula: "ŷ = a + bx",
    description:
      "Dari tabel data ke satu garis yang bisa memprediksi. Kamu akan belajar mencari garis terbaik, membaca kemiringannya, dan tahu kapan prediksi boleh dipercaya.",
    points: [
      "Menghitung a dan b dari tabel data",
      "Membaca arti kemiringan dan intersep",
      "Membedakan korelasi dan sebab-akibat",
    ],
    figure: <RegressionFigure />,
  },
  {
    href: "/materi/transformasi-fungsi",
    number: "02",
    title: "Transformasi Fungsi",
    minutes: 14,
    tag: "Aljabar & Fungsi",
    formula: "y = a·f(b(x − h)) + k",
    description:
      "Menggeser, membalik, dan meregangkan grafik tanpa menggambar ulang dari nol. Cukup pahami satu notasi, dan semua bentuk fungsi bisa kamu pindahkan.",
    points: [
      "Membedakan geser vertikal dan horizontal",
      "Menentukan urutan transformasi yang benar",
      "Memetakan titik kunci dengan cepat",
    ],
    figure: <TransformFigure />,
  },
  {
    href: "/materi/pencacahan-peluang",
    number: "03",
    title: "Pencacahan & Peluang",
    minutes: 18,
    tag: "Peluang",
    formula: "P(A ∪ B) = P(A) + P(B) − P(A ∩ B)",
    description:
      "Menghitung kemungkinan tanpa mendaftar satu per satu. Dari permutasi dan kombinasi sampai peluang dua kejadian yang bisa terjadi bersamaan.",
    points: [
      "Memilih permutasi atau kombinasi",
      "Memakai aturan penjumlahan dengan irisan",
      "Mengenali kejadian saling lepas dan saling bebas",
    ],
    figure: <ProbabilityFigure />,
  },
];

const steps = [
  {
    index: "01",
    title: "Baca intuisinya dulu",
    copy: "Setiap materi dibuka dengan alasan kenapa rumus itu ada. Jangan hafal dulu — pahami dulu masalah yang mau diselesaikan.",
  },
  {
    index: "02",
    title: "Ikuti contoh dengan kertas",
    copy: "Hitung sendiri langkahnya, baru cocokkan dengan pembahasan. Contoh di sini ditulis lengkap, termasuk tabel bantu dan pembulatan.",
  },
  {
    index: "03",
    title: "Uji lewat latihan",
    copy: "Jawaban disembunyikan supaya kamu mencoba dulu. Kalau salah, kembali ke bagian Intuisi — bukan mengulang rumus dari awal.",
  },
];

export default function Home() {
  return (
    <>
      <section className="grain relative overflow-hidden border-b border-line">
        <div className="pointer-events-none absolute inset-0 paper-grid opacity-70" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_20%,#e3eedb_0%,transparent_55%)]" />

        <div className="relative mx-auto grid w-full max-w-6xl gap-12 px-5 pb-16 pt-14 sm:px-8 sm:pb-20 sm:pt-20 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-center">
          <div className="animate-rise">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-accent/60" />
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                Untuk SMA · tanpa login
              </p>
            </div>

            <h1 className="mt-5 max-w-2xl font-display text-[clamp(2.9rem,6.4vw,5.4rem)] leading-[0.92] tracking-[-0.015em]">
              Rumusnya rumit.
              <br />
              <span className="italic text-accent">Penjelasannya tidak.</span>
            </h1>

            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base">
              Tiga materi yang sering bikin pusing — statistika regresi,
              transformasi fungsi, dan peluang kejadian majemuk — ditulis ulang
              dengan bahasa sehari-hari. Dari intuisi, ke rumus, lalu ke contoh
              soal yang dibedah langkah demi langkah.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/materi/regresi"
                className="group inline-flex items-center gap-3 rounded-full bg-accent px-5 py-3 text-[13px] font-medium text-paper transition-colors hover:bg-ink"
              >
                Mulai dari Statistika Regresi
                <svg
                  viewBox="0 0 16 16"
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <path d="M2 8h11M9 3.5 13.5 8 9 12.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              <Link
                href="/materi"
                className="inline-flex items-center rounded-full border border-line bg-surface px-5 py-3 text-[13px] text-ink transition-colors hover:border-accent/40"
              >
                Daftar materi
              </Link>
            </div>

            <div className="mt-9 flex flex-wrap gap-x-7 gap-y-2 font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
              <span>3 materi</span>
              <span>7 contoh soal</span>
              <span>11 latihan</span>
              <span>100% gratis</span>
            </div>
          </div>

          <aside className="animate-rise rounded-2xl border border-line bg-surface p-5 shadow-[0_18px_50px_-30px_rgba(25,24,19,0.45)]">
            <div className="flex items-baseline justify-between">
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-faint">
                Peta belajar
              </p>
              <span className="font-mono text-[9px] text-accent">urutan disarankan</span>
            </div>

            <ol className="mt-4 space-y-2">
              {materials.map((material, index) => (
                <li key={material.href}>
                  <Link
                    href={material.href}
                    className={`group flex items-center gap-3 rounded-xl border px-3.5 py-3 transition-colors ${
                      index === 0
                        ? "border-accent/40 bg-accent-soft/70"
                        : "border-line bg-paper/50 hover:border-accent/30"
                    }`}
                  >
                    <span className="font-mono text-[10px] text-accent">
                      {material.number}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[13px] font-medium text-ink">
                        {material.title}
                      </span>
                      <span className="mt-0.5 block font-mono text-[9px] uppercase tracking-[0.1em] text-faint">
                        {material.minutes} menit · {material.tag}
                      </span>
                    </span>
                    <span className="font-mono text-[10px] text-faint transition-transform group-hover:translate-x-0.5">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ol>

            <p className="mt-4 border-t border-line pt-3 text-[11px] leading-relaxed text-muted">
              Belum perlu hafal apa pun. Buka bab pertama, baca bagian{" "}
              <strong className="font-medium text-ink">Intuisi</strong>, lalu ikuti
              satu contoh soal.
            </p>
          </aside>
        </div>
      </section>

      <section
        id="materi"
        className="mx-auto w-full max-w-6xl scroll-mt-20 px-5 py-16 sm:px-8 sm:py-20"
      >
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
              Materi
            </p>
            <h2 className="mt-3 max-w-2xl font-display text-[clamp(2.1rem,4.6vw,3.3rem)] leading-[0.98]">
              Tiga materi, satu tujuan: kamu paham, bukan sekadar hafal.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted">
            Masing-masing materi berdiri sendiri, tapi urutannya disusun supaya
            makin ke bawah makin sedikit hafalan dan makin banyak logika.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {materials.map((material) => (
            <Link
              key={material.href}
              href={material.href}
              className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/35 hover:shadow-[0_18px_40px_-28px_rgba(25,24,19,0.5)]"
            >
              <div className="relative h-40 overflow-hidden border-b border-line bg-paper">
                <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-[1.03]">
                  {material.figure}
                </div>
                <span className="absolute left-4 top-3 rounded-full bg-surface/90 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-muted backdrop-blur">
                  {material.tag}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-mono text-[10px] text-accent">
                    Materi {material.number}
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-faint">
                    {material.minutes} menit
                  </span>
                </div>
                <h3 className="mt-2 font-display text-[26px] leading-none">
                  {material.title}
                </h3>
                <p className="mt-1 font-mono text-[10.5px] text-accent">
                  {material.formula}
                </p>
                <p className="mt-3 text-[12.5px] leading-relaxed text-muted">
                  {material.description}
                </p>

                <ul className="mt-4 space-y-1.5 border-t border-line pt-3">
                  {material.points.map((point) => (
                    <li key={point} className="flex gap-2 text-[11.5px] leading-relaxed text-muted">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex items-center justify-between pt-5 text-[12px]">
                  <span className="font-medium text-ink">Buka materi</span>
                  <span className="text-accent transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-surface/60">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
              Cara pakai
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,2.7rem)] leading-[1]">
              Belajar yang tidak bikin panik.
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              Tidak ada timer, tidak ada nilai, tidak ada akun. Kamu bisa berhenti
              di tengah materi dan kembali kapan saja.
            </p>
          </div>

          <ol className="lg:col-span-8 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
            {steps.map((step) => (
              <li key={step.index} className="bg-surface p-5">
                <span className="font-mono text-[10px] text-accent">
                  {step.index}
                </span>
                <h3 className="mt-3 font-display text-xl leading-tight">
                  {step.title}
                </h3>
                <p className="mt-2 text-[12px] leading-relaxed text-muted">
                  {step.copy}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="relative overflow-hidden rounded-2xl border border-accent/25 bg-accent-soft px-6 py-10 sm:px-10 sm:py-12">
          <div className="pointer-events-none absolute inset-0 paper-grid opacity-40" />
          <div className="relative flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                Mulai dari mana?
              </p>
              <h2 className="mt-3 max-w-xl font-display text-[clamp(1.9rem,4vw,2.9rem)] leading-[1]">
                Kalau bingung, mulai dari data yang paling dekat dengan hidupmu.
              </h2>
              <p className="mt-3 max-w-lg text-[13px] leading-relaxed text-muted">
                Statistika regresi dipakai untuk memprediksi hal sehari-hari:
                nilai ujian, penjualan, sampai cuaca. Cocok sebagai titik awal.
              </p>
            </div>
            <Link
              href="/materi/regresi"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-ink px-5 py-3 text-[13px] font-medium text-paper transition-colors hover:bg-accent"
            >
              Buka materi pertama
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
