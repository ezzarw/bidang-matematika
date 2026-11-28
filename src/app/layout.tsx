import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "katex/dist/katex.min.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Bidang — belajar matematika dengan bahasa manusia",
    template: "%s · Bidang",
  },
  description:
    "Materi matematika SMA yang dijelaskan dari nol: statistika regresi, transformasi fungsi, serta kaidah pencacahan dan peluang kejadian majemuk. Lengkap dengan rumus, contoh soal, dan pembahasan.",
  keywords: [
    "statistika regresi",
    "regresi linear",
    "transformasi fungsi",
    "kaidah pencacahan",
    "peluang kejadian majemuk",
    "matematika SMA",
  ],
  authors: [{ name: "Bidang" }],
  openGraph: {
    title: "Bidang — belajar matematika dengan bahasa manusia",
    description:
      "Tiga materi matematika SMA dengan penjelasan, rumus, contoh soal, dan pembahasan langkah demi langkah.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f6f2e8",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="flex min-h-svh flex-col bg-paper text-ink">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
