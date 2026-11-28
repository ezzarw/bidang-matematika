"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/materi/regresi", label: "Regresi", short: "Regresi", index: "01" },
  {
    href: "/materi/transformasi-fungsi",
    label: "Transformasi",
    short: "Fungsi",
    index: "02",
  },
  {
    href: "/materi/pencacahan-peluang",
    label: "Peluang",
    short: "Peluang",
    index: "03",
  },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-5 sm:px-8">
        <Link href="/" className="group flex items-baseline gap-2.5" aria-label="Bidang — beranda">
          <span className="font-display text-[28px] leading-none text-accent transition-transform duration-300 group-hover:-translate-y-0.5">
            ∇
          </span>
          <span className="font-display text-[26px] leading-none tracking-tight text-ink">
            Bidang
          </span>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-faint md:inline">
            catatan matematika
          </span>
        </Link>

        <nav aria-label="Materi" className="flex items-center gap-0.5 sm:gap-1">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`relative rounded-full px-2.5 py-2 text-[12.5px] transition-colors sm:px-3.5 ${
                  active
                    ? "bg-accent-soft text-accent"
                    : "text-muted hover:bg-black/[0.03] hover:text-ink"
                }`}
              >
                <span className="mr-1.5 hidden font-mono text-[9px] text-faint sm:inline">
                  {link.index}
                </span>
                <span className="sm:hidden">{link.short}</span>
                <span className="hidden sm:inline">{link.label}</span>
              </Link>
            );
          })}
          <Link
            href="/materi/regresi"
            className="ml-1 hidden rounded-full bg-ink px-4 py-2 text-[12.5px] font-medium text-paper transition-colors hover:bg-accent sm:inline-block"
          >
            Mulai
          </Link>
        </nav>
      </div>
    </header>
  );
}
