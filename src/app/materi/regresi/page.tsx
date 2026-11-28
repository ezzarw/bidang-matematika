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
import { RegressionLab } from "@/components/material/regression-lab";
import { Tex } from "@/components/math/tex";

export const metadata: Metadata = {
  title: "Statistika Regresi",
  description:
    "Belajar regresi linear dari nol: variabel x dan y, rumus garis terbaik, contoh soal dengan tabel bantu, korelasi, R², dan kapan prediksi menyesatkan.",
};

const sections = [
  { id: "kenapa", label: "Kenapa regresi?" },
  { id: "variabel", label: "Variabel x dan y" },
  { id: "garis", label: "Mencari garis terbaik" },
  { id: "contoh-1", label: "Contoh 1: jam belajar" },
  { id: "korelasi", label: "Korelasi dan R²" },
  { id: "contoh-2", label: "Contoh 2: suhu & jaket" },
  { id: "waspada", label: "Kapan menyesatkan" },
  { id: "latihan", label: "Latihan" },
  { id: "ringkasan", label: "Ringkasan" },
];

export default function RegresiPage() {
  return (
    <MaterialShell
      number="01"
      kicker="Materi 01 · Statistika"
      title="Statistika Regresi"
      lead="Regresi adalah cara memakai data masa lalu untuk menebak angka yang belum terjadi. Di materi ini kamu akan mencari satu garis yang paling cocok dengan kumpulan titik, lalu membaca artinya."
      minutes={16}
      prerequisite="Rata-rata, aljabar dasar"
      sections={sections}
      next={{
        href: "/materi/transformasi-fungsi",
        label: "Transformasi Fungsi",
        number: "02",
      }}
    >
      <Section
        id="kenapa"
        index="01"
        title="Kenapa belajar regresi?"
        intro="Pertanyaan sehari-hari yang jawabannya berupa angka perkiraan."
      >
        <p>
          Bayangkan kamu punya catatan jam belajar dan nilai ujian lima teman.
          Guru lalu bertanya: <em>&ldquo;Kalau belajar 7 jam, kira-kira nilainya
          berapa?&rdquo;</em> Tidak ada jawaban pasti, karena banyak hal lain ikut
          berpengaruh. Tapi kita tetap bisa memberi perkiraan yang masuk akal.
        </p>
        <p>
          Alat untuk membuat perkiraan itulah yang disebut <strong>regresi</strong>.
          Regresi memakai pola dari data yang sudah ada untuk menggambar sebuah
          garis, lalu garis itu dipakai untuk menebak nilai di titik yang belum
          diukur.
        </p>

        <KeyPoints
          items={[
            <>
              Menjelaskan hubungan dua besaran dengan satu persamaan garis.
            </>,
            <>
              Memprediksi nilai <Tex>{String.raw`y`}</Tex> ketika{" "}
              <Tex>{String.raw`x`}</Tex> diketahui.
            </>,
            <>
              Membaca apakah hubungannya kuat, lemah, naik, atau turun.
            </>,
            <>
              Sadar batasnya: prediksi bukan kepastian, dan korelasi bukan
              sebab-akibat.
            </>,
          ]}
        />

        <Callout kind="intuisi" title="Satu kalimat saja">
          <p>
            Regresi linear = <strong>menggambar satu garis lurus yang paling
            dekat dengan semua titik data</strong>. Kalau titik-titiknya sudah
            membentuk garis, pekerjaannya mudah. Kalau belum, garis itu menjadi
            ringkasan terbaik yang bisa kita buat.
          </p>
        </Callout>
      </Section>

      <Section
        id="variabel"
        index="02"
        title="Dua variabel: x dan y"
        intro="Sebelum menghitung, tentukan dulu mana yang menerangkan dan mana yang diterangkan."
      >
        <p>
          Dalam regresi linear sederhana hanya ada dua variabel. Kita memberi
          nama keduanya dengan peran yang berbeda:
        </p>
        <TermList
          items={[
            {
              term: "x — bebas",
              children: (
                <>
                  Variabel yang kita atur atau amati lebih dulu. Sering disebut
                  variabel penjelas. Contoh: jam belajar, suhu udara, biaya iklan.
                </>
              ),
            },
            {
              term: "y — terikat",
              children: (
                <>
                  Variabel yang kita duga ikut berubah karena <Tex>x</Tex>.
                  Contoh: nilai ujian, jumlah jaket terjual, omzet penjualan.
                </>
              ),
            },
          ]}
        />
        <p>
          Arah hubungannya penting. <em>Jam belajar</em> masuk akal sebagai
          penyebab, sedangkan <em>nilai ujian</em> sebagai akibat. Kalau posisinya
          ditukar, hasil hitungannya tetap ada, tetapi maknanya jadi aneh.
        </p>

        <Callout kind="tips" title="Cara cepat menentukan x dan y">
          <p>
            Tanyakan: &ldquo;Saat mengubah yang mana, saya ingin tahu dampaknya
            pada yang mana?&rdquo; Yang diubah adalah <Tex>x</Tex>, yang diamati
            dampaknya adalah <Tex>y</Tex>.
          </p>
        </Callout>
      </Section>

      <Section
        id="garis"
        index="03"
        title="Mencari garis terbaik"
        intro="Semua garis punya bentuk yang sama. Yang membedakan hanya dua angka: a dan b."
      >
        <p>
          Persamaan garis regresi selalu berbentuk:
        </p>
        <Formula caption="ŷ dibaca “y topi” — nilai perkiraan, bukan nilai sebenarnya.">
          {String.raw`\hat{y} = a + bx`}
        </Formula>
        <p>
          Di sini <Tex>{String.raw`a`}</Tex> adalah <strong>intersep</strong>
          (titik potong dengan sumbu vertikal) dan <Tex>{String.raw`b`}</Tex>{" "}
          adalah <strong>kemiringan</strong> atau slope. Untuk data berpasangan{" "}
          <Tex>{String.raw`(x, y)`}</Tex>, kedua angka itu dihitung dengan rumus:
        </p>
        <Formula>
          {String.raw`S_{xx} = \sum x^2 - \frac{(\sum x)^2}{n}, \qquad S_{xy} = \sum xy - \frac{(\sum x)(\sum y)}{n}`}
        </Formula>
        <p>
          Kedua nilai itu lalu dimasukkan ke rumus kemiringan dan intersep:
        </p>
        <Formula>
          {String.raw`b = \frac{S_{xy}}{S_{xx}} = \frac{n\sum xy - \sum x \sum y}{n\sum x^2 - (\sum x)^2}`}
        </Formula>
        <Formula>{String.raw`a = \bar{y} - b\,\bar{x}`}</Formula>
        <p>
          Dengan <Tex>{String.raw`n`}</Tex> banyaknya data,{" "}
          <Tex>{String.raw`\bar{x}`}</Tex> rata-rata <Tex>x</Tex>, dan{" "}
          <Tex>{String.raw`\bar{y}`}</Tex> rata-rata <Tex>y</Tex>.{" "}
          <Tex>{String.raw`S_{xx}`}</Tex> mengukur seberapa menyebar nilai{" "}
          <Tex>x</Tex>, sedangkan <Tex>{String.raw`S_{xy}`}</Tex> mengukur
          seberapa sering <Tex>x</Tex> dan <Tex>y</Tex> bergerak bersama.
        </p>

        <Callout kind="intuisi" title="Kenapa disebut kuadrat terkecil?">
          <p>
            Setiap garis kandidat menghasilkan selisih antara nilai asli dan
            nilai perkiraan. Selisih itu disebut <strong>residu</strong>. Garis
            terbaik adalah garis yang membuat jumlah kuadrat residunya paling
            kecil. Dikuadratkan supaya selisih positif dan negatif tidak saling
            menghapus.
          </p>
        </Callout>

        <h3>Langkah praktis</h3>
        <ol>
          <li>
            Buat tabel bantu berisi kolom <Tex>{String.raw`x`}</Tex>,{" "}
            <Tex>{String.raw`y`}</Tex>, <Tex>{String.raw`x^2`}</Tex>, dan{" "}
            <Tex>{String.raw`xy`}</Tex>.
          </li>
          <li>
            Jumlahkan setiap kolom, lalu masukkan ke rumus <Tex>b</Tex>.
          </li>
          <li>
            Setelah <Tex>b</Tex> didapat, hitung <Tex>a</Tex> memakai rata-rata.
          </li>
          <li>Tulis persamaannya, lalu gunakan untuk memprediksi.</li>
        </ol>

        <Callout kind="awas" title="Jangan menukar x dan y">
          <p>
            Menukar posisi <Tex>x</Tex> dan <Tex>y</Tex> akan menghasilkan garis
            yang berbeda. Selalu pastikan variabel penyebab ada di kolom{" "}
            <Tex>x</Tex>.
          </p>
        </Callout>

        <Figure
          label="Coba sendiri · kalkulator regresi"
          caption="Ubah angka pada tabel, lalu perhatikan bagaimana garis, kemiringan, dan R² ikut berubah. Titik kuning adalah hasil prediksi pada nilai x yang kamu isi."
        >
          <RegressionLab />
        </Figure>
      </Section>

      <Section
        id="contoh-1"
        index="04"
        title="Contoh 1: jam belajar dan nilai ujian"
        intro="Hitung dari tabel mentah sampai prediksi, dengan pembulatan yang wajar."
      >
        <Example
          number="1"
          title="Memprediksi nilai dari jam belajar"
          problem={
            <p>
              Lima siswa mencatat jam belajar di rumah dan nilai ujian mereka.
              Tentukan persamaan garis regresinya, lalu perkirakan nilai siswa
              yang belajar 7 jam.
            </p>
          }
          steps={[
            <>
              <p>
                Susun tabel bantu. Kolom <Tex>{String.raw`x^2`}</Tex> dan{" "}
                <Tex>{String.raw`xy`}</Tex> diperlukan untuk rumus.
              </p>
              <DataTable
                columns={["x (jam)", "y (nilai)", "x²", "xy"]}
                rows={[
                  ["2", "60", "4", "120"],
                  ["4", "70", "16", "280"],
                  ["6", "75", "36", "450"],
                  ["8", "85", "64", "680"],
                  ["10", "90", "100", "900"],
                  ["Σ = 30", "Σ = 380", "Σ = 220", "Σ = 2.430"],
                ]}
                caption="n = 5 data."
              />
            </>,
            <>
              <p>
                Hitung penyebaran <Tex>x</Tex> dan kebersamaan{" "}
                <Tex>x</Tex>–<Tex>y</Tex>:
              </p>
              <Tex display>
                {String.raw`S_{xx} = 220 - \frac{30^2}{5} = 220 - 180 = 40`}
              </Tex>
              <Tex display>
                {String.raw`S_{xy} = 2\,430 - \frac{(30)(380)}{5} = 2\,430 - 2\,280 = 150`}
              </Tex>
            </>,
            <>
              <p>Bagi keduanya untuk mendapat kemiringan:</p>
              <Tex display>{String.raw`b = \frac{150}{40} = 3{,}75`}</Tex>
              <p>
                Lalu cari intersep dengan rata-rata:{" "}
                <Tex>{String.raw`\bar{x} = 30/5 = 6`}</Tex> dan{" "}
                <Tex>{String.raw`\bar{y} = 380/5 = 76`}</Tex>.
              </p>
              <Tex display>
                {String.raw`a = 76 - 3{,}75(6) = 76 - 22{,}5 = 53{,}5`}
              </Tex>
            </>,
            <>
              <p>
                Persamaannya <Tex>{String.raw`\hat{y} = 53{,}5 + 3{,}75x`}</Tex>.
                Untuk 7 jam:
              </p>
              <Tex display>
                {String.raw`\hat{y} = 53{,}5 + 3{,}75(7) = 79{,}75`}
              </Tex>
            </>,
          ]}
          result={
            <>
              <p>
                <Tex>{String.raw`\hat{y} = 53{,}5 + 3{,}75x`}</Tex>. Siswa yang
                belajar 7 jam diperkirakan mendapat nilai{" "}
                <strong>79,75</strong>, atau sekitar <strong>80</strong>.
              </p>
              <p className="mt-2">
                Arti kemiringan: setiap tambahan <strong>1 jam</strong> belajar
                berkaitan dengan kenaikan nilai sekitar <strong>3,75 poin</strong>.
              </p>
            </>
          }
          note={
            <>
              Angka 53,5 adalah prediksi untuk 0 jam belajar. Nilai itu di luar
              kebiasaan data, jadi jangan dianggap sebagai &ldquo;nilai tanpa
              belajar&rdquo;. Yang lebih penting dibaca adalah kemiringannya.
            </>
          }
        />
      </Section>

      <Section
        id="korelasi"
        index="05"
        title="Korelasi dan R²"
        intro="Dua angka tambahan untuk menjawab: seberapa yakin kita pada garis itu?"
      >
        <p>
          Garis regresi selalu bisa dibuat, bahkan dari titik yang berserakan.
          Pertanyaannya: apakah garis itu layak dipercaya? Di sinilah{" "}
          <strong>koefisien korelasi</strong> <Tex>{String.raw`r`}</Tex> dipakai.
        </p>
        <Formula>
          {String.raw`r = \frac{S_{xy}}{\sqrt{S_{xx} \cdot S_{yy}}}, \qquad S_{yy} = \sum y^2 - \frac{(\sum y)^2}{n}`}
        </Formula>
        <p>
          Nilai <Tex>{String.raw`r`}</Tex> selalu berada di antara{" "}
          <Tex>{String.raw`-1`}</Tex> dan <Tex>{String.raw`1`}</Tex>:
        </p>
        <DataTable
          columns={["Nilai r", "Arti"]}
          rows={[
            ["0,9 sampai 1", "hubungan positif sangat kuat"],
            ["0,7 sampai 0,9", "kuat"],
            ["0,4 sampai 0,7", "cukup, tapi banyak faktor lain"],
            ["0 sampai 0,4", "lemah"],
            ["negatif", "arahnya terbalik: x naik, y turun"],
            ["0", "tidak ada hubungan linear"],
          ]}
          highlightLast={false}
          align="left"
        />
        <p>
          Kalau <Tex>r</Tex> dikuadratkan, hasilnya disebut{" "}
          <strong>koefisien determinasi</strong> <Tex>{String.raw`R^2`}</Tex>.
          Angka ini menunjukkan <em>persentase</em> variasi <Tex>y</Tex> yang
          bisa dijelaskan oleh garis. Misalnya <Tex>{String.raw`R^2 = 0{,}81`}</Tex>{" "}
          berarti sekitar 81% perubahan nilai <Tex>y</Tex> sejalan dengan model,
          sisanya dipengaruhi hal lain.
        </p>

        <Callout kind="awas" title="r tinggi bukan bukti sebab-akibat">
          <p>
            Dua hal bisa bergerak bersama tanpa saling menyebabkan. Penjualan es
            krim dan angka tenggelam sama-sama naik saat musim panas — penyebab
            sebenarnya adalah cuaca, bukan es krim. Selalu cari penjelasan yang
            masuk akal sebelum menyimpulkan sebab-akibat.
          </p>
        </Callout>
      </Section>

      <Section
        id="contoh-2"
        index="06"
        title="Contoh 2: suhu dan penjualan jaket"
        intro="Contoh dengan kemiringan negatif, supaya kamu terbiasa membaca arah yang berlawanan."
      >
        <Example
          number="2"
          title="Ketika x naik, y justru turun"
          problem={
            <p>
              Sebuah toko mencatat suhu rata-rata harian (<Tex>x</Tex>, °C) dan
              jumlah jaket terjual (<Tex>y</Tex>). Tentukan garis regresinya dan
              perkirakan penjualan saat suhu 22&nbsp;°C.
            </p>
          }
          steps={[
            <>
              <p>Jumlahkan data yang diperlukan:</p>
              <DataTable
                columns={["x (°C)", "y (jaket)", "x²", "xy"]}
                rows={[
                  ["10", "95", "100", "950"],
                  ["15", "85", "225", "1.275"],
                  ["20", "75", "400", "1.500"],
                  ["25", "70", "625", "1.750"],
                  ["30", "60", "900", "1.800"],
                  ["Σ = 100", "Σ = 385", "Σ = 2.250", "Σ = 7.275"],
                ]}
              />
            </>,
            <>
              <Tex display>
                {String.raw`S_{xx} = 2\,250 - \frac{100^2}{5} = 250`}
              </Tex>
              <Tex display>
                {String.raw`S_{xy} = 7\,275 - \frac{(100)(385)}{5} = -425`}
              </Tex>
              <p>
                Nilai <Tex>{String.raw`S_{xy}`}</Tex> negatif — tanda bahwa
                hubungannya berlawanan arah.
              </p>
            </>,
            <>
              <Tex display>
                {String.raw`b = \frac{-425}{250} = -1{,}7`}
              </Tex>
              <p>
                Rata-rata <Tex>{String.raw`\bar{x} = 20`}</Tex> dan{" "}
                <Tex>{String.raw`\bar{y} = 77`}</Tex>, sehingga:
              </p>
              <Tex display>
                {String.raw`a = 77 - (-1{,}7)(20) = 77 + 34 = 111`}
              </Tex>
            </>,
            <>
              <p>
                Persamaannya <Tex>{String.raw`\hat{y} = 111 - 1{,}7x`}</Tex>.
                Untuk suhu 22&nbsp;°C:
              </p>
              <Tex display>
                {String.raw`\hat{y} = 111 - 1{,}7(22) = 111 - 37{,}4 = 73{,}6`}
              </Tex>
            </>,
          ]}
          result={
            <>
              <p>
                <Tex>{String.raw`\hat{y} = 111 - 1{,}7x`}</Tex>. Pada suhu
                22&nbsp;°C, penjualan diperkirakan sekitar{" "}
                <strong>73–74 jaket</strong>.
              </p>
              <p className="mt-2">
                Setiap kenaikan suhu <strong>1&nbsp;°C</strong> berkaitan dengan
                penurunan penjualan sekitar <strong>1,7 jaket</strong>.
              </p>
            </>
          }
          note={
            <>
              Intersep 111 berarti prediksi penjualan pada 0&nbsp;°C. Angka itu di
              luar jangkauan data (10–30&nbsp;°C), jadi hanya berguna sebagai
              pelengkap persamaan, bukan kesimpulan nyata.
            </>
          }
        />
      </Section>

      <Section
        id="waspada"
        index="07"
        title="Kapan regresi menyesatkan"
        intro="Garis yang rapi bisa tetap salah. Empat situasi yang perlu kamu curigai."
      >
        <h3>1. Polanya tidak lurus</h3>
        <p>
          Regresi linear memaksa data menjadi garis. Kalau pola aslinya melengkung
          (misalnya hubungan berbentuk U), garis lurus akan menyesatkan meskipun
          angka <Tex>{String.raw`R^2`}</Tex>-nya terlihat biasa saja. Selalu lihat
          diagram pencarnya dulu.
        </p>

        <h3>2. Ada pencilan (outlier)</h3>
        <p>
          Satu titik yang jauh dari kawan-kawannya bisa menarik garis secara
          berlebihan. Periksa apakah titik itu salah catat, atau memang kejadian
          khusus yang perlu dibahas terpisah.
        </p>

        <h3>3. Ekstrapolasi terlalu jauh</h3>
        <p>
          Model hanya berlaku di sekitar data yang dipakai. Memprediksi nilai
          untuk 40 jam belajar dari data 2–10 jam adalah ekstrapolasi: boleh
          dihitung, tapi jangan dipercaya mentah-mentah.
        </p>

        <h3>4. Menyimpulkan sebab-akibat</h3>
        <p>
          Korelasi hanya mengatakan &ldquo;bergerak bersama&rdquo;. Untuk
          menyimpulkan sebab-akibat dibutuhkan eksperimen atau penjelasan
          mekanisme, bukan sekadar angka <Tex>{String.raw`r`}</Tex>.
        </p>

        <Callout kind="tips" title="Kebiasaan yang menyelamatkan nilai">
          <p>
            Sebelum menghitung, gambar titik-titiknya. Setelah menghitung, tulis
            satu kalimat arti kemiringan dan satu kalimat batas model. Dua
            kalimat itu sering menjadi nilai tambah di soal esai.
          </p>
        </Callout>
      </Section>

      <Section
        id="latihan"
        index="08"
        title="Latihan"
        intro="Coba dulu di kertas. Jawaban terbuka setelah kamu menekan tombolnya."
      >
        <Practice
          items={[
            {
              question: (
                <p>
                  Data: (1, 3), (2, 5), (3, 6), (4, 9), (5, 11). Tentukan
                  persamaan garis regresinya.
                </p>
              ),
              answer: (
                <div className="space-y-2">
                  <p>
                    <Tex>{String.raw`\sum x = 15`}</Tex>,{" "}
                    <Tex>{String.raw`\sum y = 34`}</Tex>,{" "}
                    <Tex>{String.raw`\sum xy = 122`}</Tex>,{" "}
                    <Tex>{String.raw`\sum x^2 = 55`}</Tex>.
                  </p>
                  <p>
                    <Tex>{String.raw`S_{xx} = 55 - 45 = 10`}</Tex>,{" "}
                    <Tex>{String.raw`S_{xy} = 122 - 102 = 20`}</Tex>.
                  </p>
                  <p>
                    <Tex>{String.raw`b = 20/10 = 2`}</Tex>; rata-rata{" "}
                    <Tex>{String.raw`\bar{x} = 3`}</Tex>,{" "}
                    <Tex>{String.raw`\bar{y} = 6{,}8`}</Tex>, jadi{" "}
                    <Tex>{String.raw`a = 6{,}8 - 2(3) = 0{,}8`}</Tex>.
                  </p>
                  <p className="font-medium">
                    <Tex>{String.raw`\hat{y} = 0{,}8 + 2x`}</Tex>.
                  </p>
                </div>
              ),
            },
            {
              question: (
                <p>
                  Sebuah penelitian menghasilkan{" "}
                  <Tex>{String.raw`\hat{y} = 12 - 0{,}8x`}</Tex> dengan{" "}
                  <Tex>x</Tex> = harga (ribu rupiah) dan <Tex>y</Tex> = jumlah
                  pembeli. Apa arti angka 0,8 dan 12?
                </p>
              ),
              answer: (
                <div className="space-y-2">
                  <p>
                    Kemiringan <Tex>{String.raw`-0{,}8`}</Tex>: setiap kenaikan
                    harga <strong>Rp1.000</strong>, jumlah pembeli turun sekitar{" "}
                    <strong>0,8 orang</strong>.
                  </p>
                  <p>
                    Intersep 12: prediksi pembeli bila harga 0 rupiah. Karena
                    harga nol tidak realistis dan berada di luar data, angka 12
                    sebaiknya tidak dijadikan kesimpulan.
                  </p>
                </div>
              ),
            },
            {
              question: (
                <p>
                  Sebuah artikel menyebut korelasi antara penjualan es krim dan
                  jumlah orang tenggelam sebesar <Tex>{String.raw`r = 0{,}85`}</Tex>.
                  Apakah es krim menyebabkan orang tenggelam? Jelaskan.
                </p>
              ),
              answer: (
                <div className="space-y-2">
                  <p>
                    Tidak. Korelasi hanya menunjukkan kedua angka bergerak
                    bersama. Penjelasan yang lebih masuk akal adalah musim panas:
                    cuaca panas membuat orang membeli es krim sekaligus lebih
                    sering berenang. Cuaca berperan sebagai variabel pengganggu.
                  </p>
                  <p>
                    Untuk menyimpulkan sebab-akibat, perlu eksperimen atau
                    analisis yang mengendalikan faktor lain.
                  </p>
                </div>
              ),
            },
          ]}
        />
      </Section>

      <Section
        id="ringkasan"
        index="09"
        title="Ringkasan"
        intro="Simpan bagian ini untuk mengulang sebelum ulangan."
      >
        <SummaryCard
          items={[
            {
              label: "Garis regresi",
              formula: String.raw`\hat{y} = a + bx`,
              note: "ŷ = nilai perkiraan",
            },
            {
              label: "Kemiringan",
              formula: String.raw`b = \frac{n\sum xy - \sum x \sum y}{n\sum x^2 - (\sum x)^2}`,
            },
            {
              label: "Intersep",
              formula: String.raw`a = \bar{y} - b\bar{x}`,
            },
            {
              label: "Korelasi",
              formula: String.raw`r = \frac{S_{xy}}{\sqrt{S_{xx}S_{yy}}}`,
              note: "−1 ≤ r ≤ 1",
            },
            {
              label: "Determinasi",
              formula: String.raw`R^2 = r^2`,
              note: "persentase variasi yang dijelaskan",
            },
            {
              label: "Prediksi",
              formula: String.raw`\hat{y}(x_0) = a + b x_0`,
              note: "hanya aman di sekitar data",
            },
          ]}
        />

        <TermList
          items={[
            { term: "regresi", children: "Metode mencocokkan model ke data untuk menjelaskan atau memprediksi." },
            { term: "residu", children: "Selisih antara nilai asli dan nilai perkiraan, y − ŷ." },
            { term: "kemiringan", children: "Perubahan y untuk setiap satu satuan kenaikan x." },
            { term: "intersep", children: "Nilai ŷ saat x = 0; belum tentu bermakna dalam konteks nyata." },
            { term: "ekstrapolasi", children: "Memprediksi di luar jangkauan data yang dipakai." },
            { term: "R²", children: "Persentase variasi y yang bisa dijelaskan model." },
          ]}
        />

        <Callout kind="tips" title="Langkah berikutnya">
          <p>
            Kalau kamu sudah nyaman dengan garis lurus, materi{" "}
            <strong>Transformasi Fungsi</strong> akan melatih cara membaca
            perubahan grafik — keterampilan yang sama, tetapi tanpa tabel angka.
          </p>
        </Callout>
      </Section>
    </MaterialShell>
  );
}
