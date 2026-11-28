import type { Metadata } from "next";
import { MaterialShell } from "@/components/material/shell";
import {
  Callout,
  DataTable,
  Example,
  Figure,
  Formula,
  KeyPoints,
  Practice,
  Section,
  SummaryCard,
  TermList,
} from "@/components/material/blocks";
import { ProbabilityLab } from "@/components/material/probability-lab";
import { Tex } from "@/components/math/tex";

export const metadata: Metadata = {
  title: "Pencacahan & Peluang Kejadian Majemuk",
  description:
    "Belajar kaidah pencacahan (permutasi, kombinasi) dan peluang kejadian majemuk: aturan penjumlahan, saling lepas, saling bebas, dan peluang bersyarat — dengan contoh soal dan pembahasan.",
};

const sections = [
  { id: "aturan", label: "Aturan mencacah" },
  { id: "permutasi", label: "Permutasi" },
  { id: "kombinasi", label: "Kombinasi" },
  { id: "contoh-1", label: "Contoh 1: pengurus" },
  { id: "peluang", label: "Peluang dasar" },
  { id: "majemuk", label: "Kejadian majemuk" },
  { id: "contoh-2", label: "Contoh 2: kartu" },
  { id: "contoh-3", label: "Contoh 3: survei" },
  { id: "kalkulator", label: "Coba sendiri" },
  { id: "salah", label: "Kesalahan umum" },
  { id: "latihan", label: "Latihan" },
  { id: "ringkasan", label: "Ringkasan" },
];

export default function PeluangPage() {
  return (
    <MaterialShell
      number="03"
      kicker="Materi 03 · Peluang"
      title="Kaidah Pencacahan & Peluang Kejadian Majemuk"
      lead="Sebelum menghitung peluang, kita harus tahu berapa banyak kemungkinan yang ada. Materi ini dimulai dari cara mencacah yang rapi, lalu masuk ke peluang satu kejadian dan dua kejadian yang bisa terjadi bersamaan."
      minutes={18}
      prerequisite="Pecahan dan operasi bilangan"
      sections={sections}
      previous={{
        href: "/materi/transformasi-fungsi",
        label: "Transformasi Fungsi",
        number: "02",
      }}
    >
      <Section
        id="aturan"
        index="01"
        title="Aturan dasar mencacah"
        intro="Dua kata kunci: “dan” berarti dikali, “atau” berarti ditambah."
      >
        <p>
          Pencacahan adalah seni menghitung banyak kemungkinan tanpa mendaftar
          satu per satu. Dalam buku Kurikulum Merdeka, fondasinya disebut{" "}
          <strong>aturan pengisian tempat</strong>, yang berisi dua aturan
          berikut.
        </p>

        <h3>Aturan perkalian — untuk tahapan yang terjadi bersamaan</h3>
        <p>
          Kalau sebuah kejadian tersusun dari beberapa tahap, dan setiap tahap
          punya pilihan sebanyak <Tex>{String.raw`n_1, n_2, \dots`}</Tex>, maka
          total susunannya adalah hasil kali semua pilihan.
        </p>
        <Formula>
          {String.raw`\text{total} = n_1 \times n_2 \times \cdots \times n_k`}
        </Formula>
        <p>
          Contoh: menu warung punya 3 pilihan makanan dan 4 pilihan minuman.
          Kombinasi makan siang yang mungkin: <Tex>{String.raw`3 \times 4 = 12`}</Tex>.
        </p>

        <h3>Aturan penjumlahan — untuk pilihan yang saling menggantikan</h3>
        <p>
          Kalau kamu hanya memilih <em>satu</em> dari beberapa kelompok yang tidak
          tumpang tindih, jumlahkan pilihannya. Di rak ada 3 buku fiksi dan 5
          buku nonfiksi; banyak cara memilih satu buku adalah{" "}
          <Tex>{String.raw`3 + 5 = 8`}</Tex>.
        </p>

        <KeyPoints
          items={[
            <>“Dan” antar tahap → kalikan.</>,
            <>“Atau” antar pilihan → jumlahkan.</>,
            <>Kalau boleh berulang, pilihan tiap tahap tetap sama.</>,
            <>Kalau tidak boleh berulang, pilihan berkurang tiap tahap.</>,
          ]}
        />
      </Section>

      <Section
        id="permutasi"
        index="02"
        title="Permutasi: urutan diperhatikan"
        intro="Memilih ketua, wakil, dan sekretaris berbeda dengan memilih tiga orang untuk panitia."
      >
        <p>
          Permutasi dipakai ketika <strong>posisi atau urutan</strong> ikut
          menentukan hasil. Memilih A sebagai ketua dan B sebagai wakil berbeda
          dengan B ketua dan A wakil.
        </p>
        <Formula caption="n objek diambil r, tanpa pengulangan.">
          {String.raw`P(n, r) = \frac{n!}{(n-r)!} = n(n-1)\cdots(n-r+1)`}
        </Formula>
        <p>
          Contoh: dari 8 calon akan dipilih ketua, wakil, dan sekretaris.
          Banyak susunan jabatannya:
        </p>
        <Formula>
          {String.raw`P(8,3) = 8 \times 7 \times 6 = 336`}
        </Formula>

        <h3>Permutasi dengan unsur yang sama</h3>
        <p>
          Kalau sebagian objek identik, susunan yang tertukar hanya karena
          benda kembar tidak dihitung ulang. Bagi dengan faktorial masing-masing
          kelompok:
        </p>
        <Formula>
          {String.raw`\frac{n!}{n_1!\,n_2!\cdots n_k!}`}
        </Formula>
        <p>
          Kata <strong>MATEMATIKA</strong> punya 10 huruf dengan A muncul 3 kali,
          M 2 kali, dan T 2 kali:
        </p>
        <Formula>
          {String.raw`\frac{10!}{3!\,2!\,2!} = \frac{3\,628\,800}{24} = 151\,200`}
        </Formula>

        <h3>Permutasi siklis</h3>
        <p>
          Untuk susunan melingkar, putaran dianggap sama. Karena itu satu posisi
          dipatok, dan sisanya dipermutasikan:
        </p>
        <Formula>{String.raw`P_{\text{siklis}}(n) = (n-1)!`}</Formula>
        <p>
          Lima orang duduk mengelilingi meja:{" "}
          <Tex>{String.raw`(5-1)! = 24`}</Tex> cara.
        </p>
      </Section>

      <Section
        id="kombinasi"
        index="03"
        title="Kombinasi: urutan tidak diperhatikan"
        intro="Kalau hasil akhirnya hanya “siapa masuk tim”, urutan pemilihan tidak menambah kemungkinan baru."
      >
        <p>
          Kombinasi dipakai untuk memilih sekelompok objek tanpa memperhatikan
          urutannya. Karena setiap kelompok berukuran <Tex>r</Tex> punya{" "}
          <Tex>{String.raw`r!`}</Tex> urutan internal, hasil permutasi dibagi{" "}
          <Tex>{String.raw`r!`}</Tex>.
        </p>
        <Formula>
          {String.raw`C(n, r) = \binom{n}{r} = \frac{n!}{r!\,(n-r)!}`}
        </Formula>
        <p>
          Dari 8 calon yang sama, memilih 3 orang untuk panitia (tanpa jabatan):
        </p>
        <Formula>
          {String.raw`C(8,3) = \frac{8!}{3!\,5!} = \frac{8 \times 7 \times 6}{3 \times 2 \times 1} = 56`}
        </Formula>
        <p>
          Perhatikan hubungannya: <Tex>{String.raw`P(8,3) = C(8,3) \times 3!`}</Tex>.
          Setiap tim berisi 3 orang bisa disusun dalam 6 urutan jabatan.
        </p>
        <h3>Kombinasi dengan pengulangan</h3>
        <p>
          Terkadang objek yang sama boleh dipilih lebih dari sekali — misalnya
          membeli 4 scoop es krim dari 3 rasa. Urutan tetap tidak diperhatikan,
          tetapi pilihan boleh berulang. Banyak caranya:
        </p>
        <Formula>
          {String.raw`C(n+r-1,\; r) = C(n+r-1,\; n-1)`}
        </Formula>
        <p>
          Untuk 3 rasa dan 4 scoop:{" "}
          <Tex>{String.raw`C(3+4-1,4) = C(6,4) = 15`}</Tex> kombinasi.
        </p>

        <Callout kind="intuisi" title="Cara memilih rumus dalam 5 detik">
          <p>
            Tanyakan: &ldquo;Kalau dua orang bertukar posisi, apakah hasilnya
            dianggap berbeda?&rdquo; Kalau <strong>ya</strong>, pakai permutasi.
            Kalau <strong>tidak</strong>, pakai kombinasi.
          </p>
        </Callout>
      </Section>

      <Section
        id="contoh-1"
        index="04"
        title="Contoh 1: pengurus atau panitia?"
        intro="Data sama, pertanyaan berbeda, rumus berbeda."
      >
        <Example
          number="1"
          title="Dari 8 calon anggota"
          problem={
            <div className="space-y-2">
              <p>
                Sebuah organisasi punya 8 calon pengurus. Hitung banyak cara:
              </p>
              <p>
                <strong>a.</strong> memilih ketua, wakil, dan sekretaris;{" "}
                <strong>b.</strong> memilih 3 orang untuk menjadi panitia tanpa
                jabatan.
              </p>
            </div>
          }
          steps={[
            <>
              <p>
                Bagian <strong>a</strong> memperhatikan jabatan, jadi urutan
                penting. Pilihan berkurang setiap kali satu jabatan terisi:
              </p>
              <Tex display>
                {String.raw`8 \times 7 \times 6 = P(8,3) = 336`}
              </Tex>
            </>,
            <>
              <p>
                Bagian <strong>b</strong> tidak memperhatikan urutan. Tiga orang
                yang sama tetap satu tim, jadi bagi dengan{" "}
                <Tex>{String.raw`3!`}</Tex>:
              </p>
              <Tex display>
                {String.raw`C(8,3) = \frac{336}{6} = 56`}
              </Tex>
            </>,
            <>
              <p>
                Periksa logikanya: setiap tim berisi 3 orang bisa menghasilkan 6
                susunan jabatan berbeda (ABC, ACB, BAC, BCA, CAB, CBA). Karena
                itu <Tex>{String.raw`56 \times 6 = 336`}</Tex>.
              </p>
            </>,
          ]}
          result={
            <>
              <p>
                Ada <strong>336 cara</strong> menyusun pengurus dan{" "}
                <strong>56 cara</strong> membentuk panitia.
              </p>
              <p className="mt-2">
                Selisih besar itu muncul karena urutan dihitung pada bagian a,
                tetapi diabaikan pada bagian b.
              </p>
            </>
          }
          note="Kalau soal menyebut “ketua, wakil, sekretaris”, itu permutasi. Kalau menyebut “tim” atau “panitia”, biasanya kombinasi."
        />
      </Section>

      <Section
        id="peluang"
        index="05"
        title="Peluang dasar"
        intro="Peluang adalah perbandingan: kejadian yang kita inginkan dibagi semua kemungkinan."
      >
        <p>
          Ruang sampel <Tex>{String.raw`S`}</Tex> adalah himpunan semua hasil yang
          mungkin. Kejadian <Tex>{String.raw`A`}</Tex> adalah bagian dari{" "}
          <Tex>{String.raw`S`}</Tex> yang kita perhatikan.
        </p>
        <Formula>
          {String.raw`P(A) = \frac{n(A)}{n(S)}`}
        </Formula>
        <p>
          Nilainya selalu antara 0 dan 1. Peluang 0 berarti mustahil, peluang 1
          berarti pasti terjadi. Untuk dadu enam sisi,{" "}
          <Tex>{String.raw`S = \{1,2,3,4,5,6\}`}</Tex> dan peluang muncul mata
          dadu genap adalah <Tex>{String.raw`3/6 = 1/2`}</Tex>.
        </p>
        <Formula caption="Komplemen: peluang kejadian TIDAK terjadi.">
          {String.raw`P(A^c) = 1 - P(A)`}
        </Formula>
        <p>
          Komplemen sering lebih cepat. Peluang mendapat <em>paling sedikit satu</em>{" "}
          angka 6 pada dua dadu lebih mudah dihitung lewat komplemen:{" "}
          <Tex>{String.raw`1 - (5/6)^2 = 11/36`}</Tex>.
        </p>

        <Callout kind="tips" title="Selalu tulis ruang sampelnya">
          <p>
            Sebagian besar kesalahan peluang terjadi bukan karena rumusnya, tapi
            karena salah menghitung <Tex>n(S)</Tex>. Untuk dua dadu,{" "}
            <Tex>n(S) = 36</Tex>, bukan 12 — karena urutan dadu pertama dan kedua
            dibedakan.
          </p>
        </Callout>
      </Section>

      <Section
        id="majemuk"
        index="06"
        title="Peluang kejadian majemuk"
        intro="Ketika dua kejadian terlibat, kita perlu tahu apakah keduanya bisa terjadi bersamaan."
      >
        <h3>Gabungan dua kejadian</h3>
        <Formula>
          {String.raw`P(A \cup B) = P(A) + P(B) - P(A \cap B)`}
        </Formula>
        <p>
          Kita mengurangi irisan karena bagian itu terhitung dua kali saat
          menjumlahkan. Ini aturan yang sama seperti menghitung banyak anggota
          dua himpunan.
        </p>

        <h3>Kejadian saling lepas</h3>
        <p>
          Dua kejadian saling lepas jika tidak mungkin terjadi bersamaan, yaitu{" "}
          <Tex>{String.raw`P(A \cap B) = 0`}</Tex>. Rumusnya menyederhana menjadi{" "}
          <Tex>{String.raw`P(A \cup B) = P(A) + P(B)`}</Tex>.
        </p>
        <p>
          Contoh: pada satu lemparan dadu, kejadian &ldquo;mata genap&rdquo; dan
          &ldquo;mata 5&rdquo; tidak bisa terjadi sekaligus. Peluang salah satunya:{" "}
          <Tex>{String.raw`\tfrac{3}{6} + \tfrac{1}{6} = \tfrac{2}{3}`}</Tex>.
        </p>

        <h3>Kejadian saling bebas</h3>
        <p>
          Dua kejadian saling bebas jika terjadinya yang satu tidak mengubah
          peluang yang lain. Secara hitungan:
        </p>
        <Formula>{String.raw`P(A \cap B) = P(A) \times P(B)`}</Formula>
        <p>
          Contoh: dua koin dilempar. Peluang koin pertama angka dan koin kedua
          gambar adalah <Tex>{String.raw`\tfrac12 \times \tfrac12 = \tfrac14`}</Tex>.
        </p>

        <h3>Peluang bersyarat</h3>
        <p>
          Kadang informasi tambahan mengubah peluang. Jika diketahui{" "}
          <Tex>B</Tex> terjadi, peluang <Tex>A</Tex> dihitung dalam ruang yang
          lebih kecil:
        </p>
        <Formula>
          {String.raw`P(A \mid B) = \frac{P(A \cap B)}{P(B)}, \quad P(B) > 0`}
        </Formula>
        <h3>Saling bebas bersyarat (kejadian berurutan)</h3>
        <p>
          Kalau dua kejadian terjadi berurutan dan peluang kejadian kedua
          berubah setelah kejadian pertama, kalikan peluang pertama dengan
          peluang bersyarat yang kedua:
        </p>
        <Formula>
          {String.raw`P(A \cap B) = P(A) \times P(B \mid A)`}
        </Formula>
        <p>
          Contoh: dua kartu hati diambil berurutan tanpa pengembalian. Peluangnya{" "}
          <Tex>{String.raw`\tfrac{13}{52} \times \tfrac{12}{51} = \tfrac{1}{17}`}</Tex>.
        </p>

        <Callout kind="awas" title="Saling lepas ≠ saling bebas">
          <p>
            Dua kejadian yang saling lepas justru sangat bergantung: kalau A
            terjadi, B pasti tidak terjadi. Jangan memakai{" "}
            <Tex>{String.raw`P(A \cap B) = P(A)P(B)`}</Tex> untuk kejadian saling
            lepas, karena hasilnya akan salah kecuali salah satunya berpeluang 0.
          </p>
        </Callout>
      </Section>

      <Section
        id="contoh-2"
        index="07"
        title="Contoh 2: satu set kartu remi"
        intro="Kartu adalah contoh klasik karena ruang sampelnya rapi: 52 kartu, 4 jenis, 13 angka."
      >
        <Example
          number="2"
          title="Kartu As atau kartu hati?"
          problem={
            <p>
              Dari 52 kartu diambil satu kartu secara acak. Misalkan{" "}
              <Tex>A</Tex> = terambil kartu As, dan <Tex>B</Tex> = terambil kartu
              bergambar hati. Hitung <Tex>{String.raw`P(A \cup B)`}</Tex>, lalu
              periksa apakah <Tex>A</Tex> dan <Tex>B</Tex> saling lepas atau
              saling bebas.
            </p>
          }
          steps={[
            <>
              <p>Hitung masing-masing peluang:</p>
              <Tex display>
                {String.raw`P(A) = \frac{4}{52}, \quad P(B) = \frac{13}{52}, \quad P(A \cap B) = \frac{1}{52}`}
              </Tex>
              <p>
                Irisannya ada satu: As hati. Jadi keduanya{" "}
                <strong>tidak saling lepas</strong>.
              </p>
            </>,
            <>
              <p>Gunakan aturan penjumlahan:</p>
              <Tex display>
                {String.raw`P(A \cup B) = \frac{4}{52} + \frac{13}{52} - \frac{1}{52} = \frac{16}{52} = \frac{4}{13}`}
              </Tex>
            </>,
            <>
              <p>Uji saling bebas dengan mengalikan peluangnya:</p>
              <Tex display>
                {String.raw`P(A) \times P(B) = \frac{4}{52} \times \frac{13}{52} = \frac{1}{52}`}
              </Tex>
              <p>
                Hasilnya sama dengan <Tex>{String.raw`P(A \cap B)`}</Tex>, jadi
                kedua kejadian <strong>saling bebas</strong>.
              </p>
            </>,
          ]}
          result={
            <>
              <p>
                <Tex>{String.raw`P(A \cup B) = \frac{4}{13} \approx 0{,}308`}</Tex>{" "}
                atau sekitar <strong>30,8%</strong>.
              </p>
              <p className="mt-2">
                Keduanya tidak saling lepas, tetapi saling bebas. Dua sifat ini
                memang berbeda dan bisa muncul bersamaan.
              </p>
            </>
          }
          note={
            <>
              Cek cepat: <Tex>{String.raw`P(A \mid B) = \frac{1/52}{13/52} = \frac{1}{13} = P(A)`}</Tex>.
              Peluang mendapat As tidak berubah meskipun kita tahu kartunya hati.
            </>
          }
        />
      </Section>

      <Section
        id="contoh-3"
        index="08"
        title="Contoh 3: survei 100 siswa"
        intro="Data dua kategori paling mudah dibaca lewat tabel silang."
      >
        <Example
          number="3"
          title="Matematika, fisika, atau keduanya"
          problem={
            <p>
              Dari 100 siswa, 60 ikut matematika, 45 ikut fisika, dan 25 ikut
              keduanya. Seorang siswa dipilih acak. Hitung peluang ia ikut
              matematika atau fisika, peluang ikut fisika jika diketahui ikut
              matematika, dan periksa apakah kedua pilihan itu saling bebas.
            </p>
          }
          steps={[
            <>
              <p>Susun tabel silang agar semua bagian terlihat:</p>
              <DataTable
                columns={["Kelompok", "Fisika", "Bukan fisika", "Total"]}
                rows={[
                  ["Matematika", "25", "35", "60"],
                  ["Bukan matematika", "20", "20", "40"],
                  ["Total", "45", "55", "100"],
                ]}
                caption="Angka 35 dan 20 diperoleh dari selisih terhadap total."
              />
            </>,
            <>
              <p>
                Peluang gabungan memakai aturan penjumlahan:
              </p>
              <Tex display>
                {String.raw`P(M \cup F) = \frac{60}{100} + \frac{45}{100} - \frac{25}{100} = 0{,}8`}
              </Tex>
            </>,
            <>
              <p>
                Peluang bersyarat dihitung di dalam kelompok fisika saja
                (45 siswa):
              </p>
              <Tex display>
                {String.raw`P(M \mid F) = \frac{P(M \cap F)}{P(F)} = \frac{25/100}{45/100} = \frac{5}{9} \approx 0{,}556`}
              </Tex>
            </>,
            <>
              <p>Uji saling bebas:</p>
              <Tex display>
                {String.raw`P(M) \times P(F) = 0{,}6 \times 0{,}45 = 0{,}27 \ne 0{,}25`}
              </Tex>
              <p>
                Karena hasilnya tidak sama dengan{" "}
                <Tex>{String.raw`P(M \cap F)`}</Tex>, kedua kejadian{" "}
                <strong>tidak saling bebas</strong>.
              </p>
            </>,
          ]}
          result={
            <>
              <p>
                <Tex>{String.raw`P(M \cup F) = 0{,}8`}</Tex> (80%),{" "}
                <Tex>{String.raw`P(M \mid F) = 5/9 \approx 0{,}556`}</Tex>, dan
                keduanya tidak saling bebas.
              </p>
              <p className="mt-2">
                Ada 20 siswa (20%) yang tidak ikut keduanya — bisa dihitung dari{" "}
                <Tex>{String.raw`1 - 0{,}8`}</Tex>.
              </p>
            </>
          }
          note="Kalau soal memberi tabel silang, jangan langsung menjumlahkan semua angka. Pastikan total baris dan kolom konsisten."
        />
      </Section>

      <Section
        id="kalkulator"
        index="09"
        title="Coba sendiri"
        intro="Geser peluangnya dan lihat kapan kedua kejadian berubah sifat."
      >
        <Figure
          label="Pemeriksa dua kejadian"
          caption="Batang menunjukkan pembagian peluang: hanya A, irisan, hanya B, dan bagian yang tidak termasuk keduanya. Angka di kanan dihitung ulang setiap kali kamu menggeser."
        >
          <ProbabilityLab />
        </Figure>
        <p>
          Perhatikan dua hal: saat irisan dibuat 0, keduanya menjadi saling
          lepas. Saat irisan tepat sama dengan hasil kali peluangnya, keduanya
          menjadi saling bebas.
        </p>
      </Section>

      <Section
        id="salah"
        index="10"
        title="Kesalahan umum"
        intro="Empat jebakan yang paling sering mencuri nilai."
      >
        <h3>1. Menjumlahkan tanpa mengurangi irisan</h3>
        <p>
          Untuk kejadian yang bisa terjadi bersamaan,{" "}
          <Tex>{String.raw`P(A \cup B) \ne P(A) + P(B)`}</Tex>. Kurangi dulu{" "}
          <Tex>{String.raw`P(A \cap B)`}</Tex>.
        </p>

        <h3>2. Menyamakan saling lepas dengan saling bebas</h3>
        <p>
          Saling lepas berarti tidak bisa terjadi bersamaan. Saling bebas berarti
          kejadian satu tidak memengaruhi peluang yang lain. Keduanya konsep
          berbeda.
        </p>

        <h3>3. Salah memilih permutasi atau kombinasi</h3>
        <p>
          Kalau urutan dianggap penting (jabatan, susunan, kode), pakai
          permutasi. Kalau tidak (tim, panitia, kelompok), pakai kombinasi.
        </p>

        <h3>4. Membalik peluang bersyarat</h3>
        <p>
          <Tex>{String.raw`P(A \mid B)`}</Tex> tidak sama dengan{" "}
          <Tex>{String.raw`P(B \mid A)`}</Tex>. Penyebutnya adalah peluang
          kejadian yang <em>sudah diketahui</em>.
        </p>

        <Callout kind="tips" title="Urutan mengerjakan soal cerita">
          <p>
            (1) Tulis ruang sampel, (2) tentukan kejadian yang diminta, (3)
            pilih rumus, (4) hitung, (5) periksa apakah jawabannya masuk akal
            (antara 0 dan 1).
          </p>
        </Callout>
      </Section>

      <Section
        id="latihan"
        index="11"
        title="Latihan"
        intro="Empat soal campuran. Buka jawaban hanya setelah mencoba."
      >
        <Practice
          items={[
            {
              question: (
                <p>
                  Dari 7 siswa akan dipilih 4 orang untuk mewakili sekolah dalam
                  lomba. Berapa banyak susunan tim yang mungkin?
                </p>
              ),
              answer: (
                <p>
                  Urutan tidak penting karena hanya memilih anggota tim:{" "}
                  <Tex>{String.raw`C(7,4) = \frac{7!}{4!\,3!} = 35`}</Tex> tim.
                </p>
              ),
            },
            {
              question: (
                <p>
                  Sebuah PIN terdiri dari 4 angka berbeda yang dipilih dari 0–9.
                  Berapa banyak PIN yang mungkin?
                </p>
              ),
              answer: (
                <p>
                  Angka tidak boleh berulang dan urutan penting, jadi gunakan
                  permutasi: <Tex>{String.raw`P(10,4) = 10 \times 9 \times 8 \times 7 = 5\,040`}</Tex>.
                </p>
              ),
            },
            {
              question: (
                <p>
                  Dua dadu dilempar. Hitung peluang jumlah kedua mata dadu 8
                  atau kedua dadu kembar.
                </p>
              ),
              answer: (
                <div className="space-y-2">
                  <p>
                    Jumlah 8: (2,6), (3,5), (4,4), (5,3), (6,2) → 5 hasil.
                    Kembar: (1,1) sampai (6,6) → 6 hasil. Irisan: (4,4) → 1 hasil.
                  </p>
                  <p>
                    <Tex>{String.raw`P = \frac{5 + 6 - 1}{36} = \frac{10}{36} = \frac{5}{18}`}</Tex>.
                  </p>
                </div>
              ),
            },
            {
              question: (
                <p>
                  Diketahui <Tex>{String.raw`P(A) = 0{,}5`}</Tex> dan{" "}
                  <Tex>{String.raw`P(B) = 0{,}4`}</Tex>. Jika A dan B saling
                  bebas, hitung <Tex>{String.raw`P(A \cap B)`}</Tex>,{" "}
                  <Tex>{String.raw`P(A \cup B)`}</Tex>, dan{" "}
                  <Tex>{String.raw`P(A \mid B)`}</Tex>.
                </p>
              ),
              answer: (
                <div className="space-y-2">
                  <p>
                    Saling bebas berarti{" "}
                    <Tex>{String.raw`P(A \cap B) = 0{,}5 \times 0{,}4 = 0{,}2`}</Tex>.
                  </p>
                  <p>
                    Gabungan: <Tex>{String.raw`0{,}5 + 0{,}4 - 0{,}2 = 0{,}7`}</Tex>.
                    Bersyarat: <Tex>{String.raw`0{,}2 / 0{,}4 = 0{,}5`}</Tex> —
                    sama dengan <Tex>{String.raw`P(A)`}</Tex>, sesuai sifat saling
                    bebas.
                  </p>
                </div>
              ),
            },
          ]}
        />
      </Section>

      <Section
        id="ringkasan"
        index="12"
        title="Ringkasan"
        intro="Rumus yang perlu kamu bawa ke ulangan."
      >
        <SummaryCard
          items={[
            {
              label: "Aturan perkalian",
              formula: String.raw`n_1 \times n_2 \times \cdots`,
              note: "tahap demi tahap",
            },
            { label: "Permutasi", formula: String.raw`P(n,r) = \frac{n!}{(n-r)!}` },
            { label: "Kombinasi", formula: String.raw`C(n,r) = \frac{n!}{r!(n-r)!}` },
            {
              label: "Kombinasi berulang",
              formula: String.raw`C(n+r-1,\; r)`,
            },
            {
              label: "Unsur sama",
              formula: String.raw`\frac{n!}{n_1!\,n_2!\cdots}`,
            },
            {
              label: "Peluang",
              formula: String.raw`P(A) = \frac{n(A)}{n(S)}`,
              note: "0 ≤ P(A) ≤ 1",
            },
            { label: "Komplemen", formula: String.raw`P(A^c) = 1 - P(A)` },
            {
              label: "Gabungan",
              formula: String.raw`P(A \cup B) = P(A) + P(B) - P(A \cap B)`,
            },
            {
              label: "Saling bebas",
              formula: String.raw`P(A \cap B) = P(A)\,P(B)`,
            },
            {
              label: "Bersyarat",
              formula: String.raw`P(A \mid B) = \frac{P(A \cap B)}{P(B)}`,
            },
            {
              label: "Bebas bersyarat",
              formula: String.raw`P(A \cap B) = P(A)\,P(B \mid A)`,
            },
          ]}
        />

        <TermList
          items={[
            { term: "ruang sampel", children: "Himpunan semua hasil yang mungkin, dilambangkan S." },
            { term: "kaidah pencacahan", children: "Aturan pengisian tempat untuk menghitung banyak susunan tanpa mendaftar." },
            { term: "kejadian", children: "Bagian dari ruang sampel yang kita perhatikan." },
            { term: "permutasi", children: "Susunan objek dengan urutan yang diperhatikan." },
            { term: "kombinasi", children: "Pemilihan objek tanpa memperhatikan urutan." },
            { term: "saling lepas", children: "Dua kejadian yang tidak bisa terjadi bersamaan." },
            { term: "saling bebas", children: "Kejadian yang peluangnya tidak saling memengaruhi." },
            { term: "bersyarat", children: "Peluang yang dihitung setelah mengetahui kejadian lain terjadi." },
          ]}
        />

        <Callout kind="tips" title="Selamat, ketiga materi selesai">
          <p>
            Kamu sudah melewati regresi, transformasi, dan peluang. Untuk
            mengulang, kembali ke <strong>ringkasan rumus</strong> tiap materi,
            lalu kerjakan latihannya sekali lagi tanpa melihat jawaban.
          </p>
        </Callout>
      </Section>
    </MaterialShell>
  );
}
