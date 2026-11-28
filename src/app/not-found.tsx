import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70svh] w-full max-w-6xl flex-col justify-center px-5 py-20 sm:px-8">
      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">
        404 · halaman tidak ditemukan
      </p>
      <h1 className="mt-4 max-w-xl font-display text-[clamp(2.6rem,6vw,4.6rem)] leading-[0.94]">
        Alamat ini tidak ada di <span className="italic text-accent">catatan.</span>
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
        Mungkin tautannya salah ketik, atau halaman sudah dipindahkan. Kembali ke
        beranda, atau langsung pilih materi yang ingin kamu buka.
      </p>
      <div className="mt-7 flex flex-wrap gap-3">
        <Link
          href="/"
          className="rounded-full bg-accent px-5 py-3 text-[13px] font-medium text-paper transition-colors hover:bg-ink"
        >
          Kembali ke beranda
        </Link>
        <Link
          href="/materi"
          className="rounded-full border border-line bg-surface px-5 py-3 text-[13px] text-ink transition-colors hover:border-accent/40"
        >
          Daftar materi
        </Link>
      </div>
    </div>
  );
}
