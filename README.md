# Bidang — catatan matematika SMA

Situs belajar untuk tiga materi yang sering dianggap sulit, ditulis ulang dengan
bahasa sehari-hari. Setiap materi punya penjelasan, rumus, minimal dua contoh
soal dengan pembahasan langkah demi langkah, latihan dengan jawaban tersembunyi,
dan ringkasan rumus.

| Materi | Halaman | Isi |
| --- | --- | --- |
| Statistika Regresi | `/materi/regresi` | variabel x/y, kuadrat terkecil, contoh 2 soal, korelasi & R², batas prediksi |
| Transformasi Fungsi | `/materi/transformasi-fungsi` | translasi, refleksi, dilatasi, rotasi, gabungan, contoh 2 soal, domain baru |
| Pencacahan & Peluang | `/materi/pencacahan-peluang` | aturan mencacah, permutasi, kombinasi (termasuk berulang), peluang majemuk & bersyarat, contoh 3 soal |

Tanpa login, tanpa database, tanpa API. Semua halaman dirender statis, jadi bisa
dibuka langsung lewat tautan di mode incognito.

## Stack

- **Next.js 16** (App Router, Turbopack) + **React 19**
- **TypeScript** strict
- **Tailwind CSS v4** + `@tailwindcss/typography`
- **KaTeX** dirender di server — halaman materi tidak mengirim JavaScript untuk
  menampilkan rumus
- Widget interaktif kecil (grafik regresi, transformasi, peluang) memakai React
  client component dan perhitungan lokal

## Menjalankan

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # build produksi; semua rute statis
npm start
npm test        # unit test rumus & contoh soal (node:test via tsx)
npm run lint
```

## Deploy ke Cloudflare Workers

Situs live di <https://bidang-matematika.aliezzar42.workers.dev>.

Memakai `@opennextjs/cloudflare` + Wrangler. Konfigurasi ada di
`wrangler.jsonc` dan `open-next.config.ts`.

```bash
npx wrangler login       # sekali saja
npm run preview          # uji di runtime Workers (localhost:8787)
npm run deploy           # build + deploy ke workers.dev
```

Untuk CI/CD lewat GitHub di dashboard Cloudflare Workers Builds:

- Build command: `npx opennextjs-cloudflare build`
- Deploy command: `npx wrangler deploy`
- Node.js: 22 (set `NODE_VERSION=22` bila default dashboard lebih lama)

Catatan: `cacheComponents` sengaja tidak dipakai karena belum sepenuhnya
didukung runtime Workers; situs ini memang sepenuhnya statis.

## Struktur

```
src/
  app/
    page.tsx                      beranda + peta belajar
    materi/page.tsx               daftar materi
    materi/regresi/page.tsx       materi 01
    materi/transformasi-fungsi/page.tsx
    materi/pencacahan-peluang/page.tsx
    globals.css                   tema terang, tipografi, KaTeX, slider
    not-found.tsx, sitemap.ts
  components/
    site-header.tsx, site-footer.tsx
    material/
      shell.tsx                   kerangka halaman + navigasi antar materi
      blocks.tsx                  Section, Example, Callout, Practice, dll.
      table-of-contents.tsx       daftar isi dengan scroll-spy
      regression-lab.tsx          widget regresi
      transform-lab.tsx           widget transformasi
      probability-lab.tsx         widget peluang
    math/tex.tsx                  KaTeX server component
    topic-figures.tsx             ilustrasi SVG untuk kartu materi
  lib/
    stats.ts                      regresi kuadrat terkecil, prediksi
    combinatorics.ts              faktorial, permutasi, kombinasi (termasuk berulang)
    probability.ts               gabungan, komplemen, saling bebas
tests/math.test.ts                verifikasi angka pada contoh & latihan
wrangler.jsonc                    konfigurasi Worker + static assets
open-next.config.ts               adapter OpenNext untuk Cloudflare
public/_headers                   cache immutable untuk aset _next/static
```

## Konvensi konten

- Setiap halaman memakai `MaterialShell` dengan nomor materi, estimasi waktu,
  prasyarat, dan daftar bagian untuk TOC.
- Urutan bagian: **intuisi → rumus → contoh soal → jebakan → latihan → ringkasan**.
- Contoh soal memakai komponen `Example` dengan `problem`, `steps[]`, `result`,
  dan `note` opsional. Minimal dua contoh per materi.
- Latihan memakai `Practice`; jawaban ada di dalam `<details>` agar pembaca
  mencoba lebih dulu.
- Rumus ditulis sebagai string LaTeX di `Tex`/`Formula` dan dirender KaTeX.
- Angka pada contoh soal diverifikasi oleh `tests/math.test.ts` (`npm test`).

## Catatan implementasi

- `linearRegression()` memakai bentuk deviasi (`Sxx`, `Sxy`, `Syy`) sehingga
  stabil untuk angka besar; mengembalikan `null` bila data kurang dari dua titik
  atau x tidak bervariasi.
- Widget regresi menghitung ulang garis, korelasi, R², dan prediksi dari tabel
  yang bisa diedit; grafiknya SVG tanpa library chart.
- Widget transformasi memakai pemetaan `(x, y) → (x/b + h, ay + k)`; fungsi akar
  menangani domain tidak valid tanpa crash.
- Widget peluang memakai rumus gabungan dan memberi label otomatis "saling
  lepas"/"saling bebas" berdasarkan nilai irisan.
- Semua halaman dapat dibaca tanpa JavaScript; interaksi hanya menambah.
