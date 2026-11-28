import Link from "next/link";

const materials = [
  { href: "/materi/regresi", label: "Statistika Regresi" },
  { href: "/materi/transformasi-fungsi", label: "Transformasi Fungsi" },
  { href: "/materi/pencacahan-peluang", label: "Pencacahan & Peluang" },
];

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line bg-surface/60">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-2xl text-accent">∇</span>
            <span className="font-display text-2xl">Bidang</span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Catatan matematika SMA yang ditulis ulang dengan bahasa manusia:
            dari intuisi, ke rumus, lalu ke contoh soal yang dibedah langkah
            demi langkah.
          </p>
        </div>

        <div className="flex flex-col gap-8 sm:flex-row sm:gap-16">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-faint">
              Materi
            </p>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li>
                <Link href="/materi" className="transition-colors hover:text-accent">
                  Daftar materi
                </Link>
              </li>
              {materials.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-accent">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-faint">
              Catatan
            </p>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li>Tanpa login</li>
              <li>Bisa dibuka di mana saja</li>
              <li>Rumus ditulis dengan LaTeX</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 py-5 font-mono text-[10px] uppercase tracking-[0.16em] text-faint sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span>© Bidang — catatan matematika</span>
          <span>regresi · transformasi · peluang</span>
        </div>
      </div>
    </footer>
  );
}
