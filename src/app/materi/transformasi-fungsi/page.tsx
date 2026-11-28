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
import { TransformLab } from "@/components/material/transform-lab";
import { Tex } from "@/components/math/tex";

export const metadata: Metadata = {
  title: "Transformasi Fungsi",
  description:
    "Panduan transformasi fungsi: translasi, refleksi, dilatasi, rotasi, dan gabungan y = a·f(b(x − h)) + k. Lengkap dengan contoh soal, tabel titik, dan grafik interaktif.",
};

const sections = [
  { id: "ide", label: "Ide dasar" },
  { id: "geser", label: "Menggeser grafik" },
  { id: "cermin", label: "Mencerminkan" },
  { id: "regang", label: "Meregangkan" },
  { id: "putar", label: "Memutar grafik" },
  { id: "gabungan", label: "Gabungan & urutan" },
  { id: "contoh-1", label: "Contoh 1: parabola" },
  { id: "contoh-2", label: "Contoh 2: akar" },
  { id: "eksplorasi", label: "Coba sendiri" },
  { id: "salah", label: "Kesalahan umum" },
  { id: "latihan", label: "Latihan" },
  { id: "ringkasan", label: "Ringkasan" },
];

export default function TransformasiPage() {
  return (
    <MaterialShell
      number="02"
      kicker="Materi 02 · Fungsi"
      title="Transformasi Fungsi"
      lead="Grafik tidak perlu digambar ulang dari nol setiap kali rumusnya berubah. Dengan memahami lima jenis transformasi, kamu bisa memindahkan, memutar, dan membentuk ulang grafik hanya dari persamaannya."
      minutes={14}
      prerequisite="Notasi fungsi f(x)"
      sections={sections}
      previous={{
        href: "/materi/regresi",
        label: "Statistika Regresi",
        number: "01",
      }}
      next={{
        href: "/materi/pencacahan-peluang",
        label: "Pencacahan & Peluang",
        number: "03",
      }}
    >
      <Section
        id="ide"
        index="01"
        title="Ide dasar: bentuk yang sama, posisi berbeda"
        intro="Transformasi tidak menciptakan grafik baru. Ia hanya memindahkan atau mengubah ukuran grafik yang sudah ada."
      >
        <p>
          Ambil fungsi <Tex>{String.raw`f(x) = x^2`}</Tex>. Grafiknya parabola
          dengan titik terendah di <Tex>{String.raw`(0, 0)`}</Tex>. Sekarang
          bandingkan dengan:
        </p>
        <Formula>
          {String.raw`y = (x - 3)^2 + 4`}
        </Formula>
        <p>
          Bentuknya tetap parabola. Yang berubah hanya posisinya: bergeser ke
          kanan 3 satuan dan ke atas 4 satuan. Semua titik pada grafik lama
          berpindah dengan aturan yang sama.
        </p>

        <Callout kind="intuisi" title="Kunci seluruh materi ini">
          <p>
            Setiap transformasi bisa dibaca sebagai perintah untuk memindahkan{" "}
            <strong>setiap titik</strong> <Tex>{String.raw`(x, y)`}</Tex> pada
            grafik lama menjadi titik baru. Kalau kamu tahu ke mana tiga atau
            empat titik kunci pergi, bentuk grafiknya sudah bisa dibayangkan.
          </p>
        </Callout>

        <KeyPoints
          items={[
            <>Geser naik/turun tanpa mengubah bentuk.</>,
            <>Cermin membalik grafik terhadap sumbu.</>,
            <>Regang membuat grafik lebih tinggi atau lebih sempit.</>,
            <>Putar memindahkan titik mengelilingi titik asal.</>,
            <>Gabungan: kerjakan dalam urutan yang benar agar tidak tertukar.</>,
          ]}
        />
      </Section>

      <Section
        id="geser"
        index="02"
        title="Menggeser grafik (translasi)"
        intro="Dua rumus, dua arah. Yang horizontal paling sering tertukar."
      >
        <h3>Geser vertikal</h3>
        <Formula caption="k positif → naik, k negatif → turun.">
          {String.raw`y = f(x) + k`}
        </Formula>
        <p>
          Semua nilai <Tex>y</Tex> ditambah <Tex>k</Tex>. Karena arah vertikal
          sesuai dengan tanda, bagian ini biasanya tidak membingungkan.
        </p>

        <h3>Geser horizontal</h3>
        <Formula caption="h positif → geser ke kanan, h negatif → geser ke kiri.">
          {String.raw`y = f(x - h)`}
        </Formula>
        <p>
          Perhatikan tandanya: di dalam kurung muncul <Tex>{String.raw`x - h`}</Tex>.
          Kalau <Tex>{String.raw`h = 3`}</Tex>, grafik bergeser ke{" "}
          <strong>kanan</strong>, bukan ke kiri. Alasannya, nilai{" "}
          <Tex>{String.raw`x = 3`}</Tex> sekarang menghasilkan nilai yang dulu
          dimiliki <Tex>{String.raw`x = 0`}</Tex>.
        </p>

        <Callout kind="tips" title="Cara mengingat tanpa hafal">
          <p>
            Uji satu titik. Untuk <Tex>{String.raw`y = f(x - 3)`}</Tex>, titik
            yang dulu di <Tex>{String.raw`x = 0`}</Tex> sekarang terjadi di{" "}
            <Tex>{String.raw`x = 3`}</Tex>. Berarti grafik pindah ke kanan.
          </p>
        </Callout>

        <DataTable
          columns={["Bentuk", "Efek pada grafik"]}
          rows={[
            ["f(x) + k", "naik k satuan (turun jika k negatif)"],
            ["f(x) − k", "turun k satuan"],
            ["f(x − h)", "geser kanan h satuan"],
            ["f(x + h)", "geser kiri h satuan"],
          ]}
          highlightLast={false}
        />
      </Section>

      <Section
        id="cermin"
        index="03"
        title="Mencerminkan grafik (refleksi)"
        intro="Tanda minus di tempat berbeda menghasilkan cermin yang berbeda."
      >
        <Formula caption="Cermin terhadap sumbu x: semua y berubah tanda.">
          {String.raw`y = -f(x)`}
        </Formula>
        <Formula caption="Cermin terhadap sumbu y: semua x berubah tanda.">
          {String.raw`y = f(-x)`}
        </Formula>
        <p>
          Bagian atas grafik menjadi bawah, dan sebaliknya. Kalau kedua cermin
          dipakai sekaligus, hasilnya <Tex>{String.raw`y = -f(-x)`}</Tex>, yaitu
          putaran 180° terhadap titik asal.
        </p>

        <Callout kind="awas" title="Jangan tertukar">
          <p>
            <Tex>{String.raw`-f(x)`}</Tex> mencerminkan secara{" "}
            <strong>vertikal</strong> (naik-turun), sedangkan{" "}
            <Tex>{String.raw`f(-x)`}</Tex> mencerminkan secara{" "}
            <strong>horizontal</strong> (kiri-kanan). Letak minusnya menentukan
            arah.
          </p>
        </Callout>
      </Section>

      <Section
        id="regang"
        index="04"
        title="Meregangkan dan memampatkan (dilatasi)"
        intro="Pengali di luar kurung bekerja pada y. Pengali di dalam kurung bekerja pada x — dan kebalikannya."
      >
        <h3>Vertikal</h3>
        <Formula caption="|a| > 1 → lebih tinggi; 0 < |a| < 1 → lebih pendek; a negatif → tercermin.">
          {String.raw`y = a \cdot f(x)`}
        </Formula>
        <p>
          Setiap nilai <Tex>y</Tex> dikalikan <Tex>a</Tex>. Kalau{" "}
          <Tex>{String.raw`a = 3`}</Tex>, grafik menjadi tiga kali lebih tinggi.
        </p>

        <h3>Horizontal</h3>
        <Formula caption="b > 1 → lebih sempit (faktor 1/b); 0 < b < 1 → lebih lebar.">
          {String.raw`y = f(bx)`}
        </Formula>
        <p>
          Di sini banyak siswa tertukar. <Tex>{String.raw`f(2x)`}</Tex> membuat
          grafik menjadi <strong>dua kali lebih sempit</strong>, karena untuk
          mencapai nilai yang sama, <Tex>x</Tex> hanya perlu setengahnya.
        </p>

        <Callout kind="intuisi" title="Aturan 1/b">
          <p>
            Pengali horizontal <Tex>b</Tex> bekerja dengan faktor{" "}
            <Tex>{String.raw`1/b`}</Tex>. Jadi <Tex>{String.raw`b = 2`}</Tex>{" "}
            berarti memampatkan menjadi setengah lebar, dan{" "}
            <Tex>{String.raw`b = \tfrac{1}{2}`}</Tex> berarti melebarkan dua kali.
          </p>
        </Callout>
      </Section>

      <Section
        id="putar"
        index="05"
        title="Memutar grafik (rotasi)"
        intro="Rotasi memutar setiap titik mengelilingi titik asal. Hasilnya sering bukan lagi fungsi y = f(x), melainkan x = f(y)."
      >
        <p>
          Rotasi ditentukan oleh titik pusat — di sini titik asal{" "}
          <Tex>{String.raw`(0, 0)`}</Tex> — dan besar sudut. Arah berlawanan
          jarum jam dihitung positif, searah jarum jam negatif.
        </p>

        <h3>Aturan titik</h3>
        <DataTable
          columns={["Rotasi", "Pemetaan titik"]}
          rows={[
            ["90° berlawanan jarum jam", "(x, y) → (−y, x)"],
            ["90° searah jarum jam", "(x, y) → (y, −x)"],
            ["180°", "(x, y) → (−x, −y)"],
          ]}
          highlightLast={false}
        />
        <p>
          Untuk sudut sembarang <Tex>{String.raw`\alpha`}</Tex>, gunakan matriks
          rotasi:
        </p>
        <Formula>
          {String.raw`x' = x\cos\alpha - y\sin\alpha, \qquad y' = x\sin\alpha + y\cos\alpha`}
        </Formula>

        <h3>Contoh singkat</h3>
        <p>
          Garis <Tex>{String.raw`y = 2x + 1`}</Tex> diputar 90° berlawanan jarum
          jam. Dari aturan titik, <Tex>{String.raw`x' = -y`}</Tex> dan{" "}
          <Tex>{String.raw`y' = x`}</Tex>, sehingga{" "}
          <Tex>{String.raw`x = y'`}</Tex> dan <Tex>{String.raw`y = -x'`}</Tex>.
          Substitusi ke persamaan garis:
        </p>
        <Formula>
          {String.raw`-x' = 2y' + 1 \;\Longrightarrow\; x = -2y - 1`}
        </Formula>

        <Callout kind="awas" title="Rotasi bukan bagian bentuk umum">
          <p>
            Karena <Tex>x</Tex> dan <Tex>y</Tex> bertukar peran, hasil rotasi
            umumnya ditulis sebagai <Tex>{String.raw`x = g(y)`}</Tex> atau bentuk
            implisit. Rotasi tidak bisa ditulis sebagai{" "}
            <Tex>{String.raw`y = a\,f(b(x-h)) + k`}</Tex>. Untuk menggabungkannya
            dengan transformasi lain, petakan titik-titiknya satu per satu.
          </p>
        </Callout>
      </Section>

      <Section
        id="gabungan"
        index="06"
        title="Gabungan: satu notasi untuk semuanya"
        intro="Semua transformasi di atas bisa ditulis dalam satu bentuk umum."
      >
        <Formula>
          {String.raw`y = a \cdot f\big(b(x - h)\big) + k`}
        </Formula>
        <p>
          Artinya, titik <Tex>{String.raw`(x, y)`}</Tex> pada grafik asli
          berpindah ke:
        </p>
        <Formula>
          {String.raw`\left(\frac{x}{b} + h,\; ay + k\right)`}
        </Formula>
        <p>
          Bentuk ini mencakup geser, cermin, dan regang — tetapi tidak mencakup
          rotasi. Kalau ada rotasi, petakan titik-titik kunci secara berurutan
          dengan aturan pada bagian sebelumnya.
        </p>

        <h3>Urutan yang aman</h3>
        <ol>
          <li>
            <strong>Horizontal dulu:</strong> terapkan <Tex>b</Tex> (regang atau
            cermin), lalu <Tex>h</Tex> (geser).
          </li>
          <li>
            <strong>Vertikal kemudian:</strong> terapkan <Tex>a</Tex> (regang
            atau cermin), lalu <Tex>k</Tex> (geser).
          </li>
        </ol>
        <p>
          Vertikal dan horizontal boleh bertukar urutan — hasilnya sama. Yang
          tidak boleh dibalik adalah dua transformasi searah: regang lalu geser
          berbeda dengan geser lalu regang.
        </p>
        <p>
          Cara lain yang lebih aman: langsung gunakan rumus pemetaan titik di
          atas untuk tiga atau empat titik kunci. Grafiknya bisa digambar dari
          titik-titik itu.
        </p>

        <Callout kind="awas" title="Urutan vertikal tidak boleh dibalik">
          <p>
            <Tex>{String.raw`2f(x) + 3`}</Tex> berarti &ldquo;regangkan dua kali,
            lalu naik 3&rdquo;. Bukan &ldquo;naik 3, lalu regangkan&rdquo; —
            hasilnya akan berbeda (<Tex>{String.raw`2(f(x) + 3) = 2f(x) + 6`}</Tex>).
          </p>
        </Callout>
      </Section>

      <Section
        id="contoh-1"
        index="07"
        title="Contoh 1: dari parabola dasar"
        intro="Petakan titik-titik kunci, lalu baca bentuk akhirnya."
      >
        <Example
          number="1"
          title="Menggambar y = −2(x − 3)² + 4"
          problem={
            <p>
              Diketahui <Tex>{String.raw`f(x) = x^2`}</Tex>. Jelaskan transformasi
              yang terjadi pada <Tex>{String.raw`y = -2(x - 3)^2 + 4`}</Tex>,
              lalu tentukan titik puncak, arah bukaan, dan titik-titik kunci
              lainnya.
            </p>
          }
          steps={[
            <>
              <p>
                Cocokkan dengan bentuk umum{" "}
                <Tex>{String.raw`a f(b(x - h)) + k`}</Tex>. Diperoleh{" "}
                <Tex>{String.raw`a = -2`}</Tex>, <Tex>{String.raw`b = 1`}</Tex>,{" "}
                <Tex>{String.raw`h = 3`}</Tex>, dan{" "}
                <Tex>{String.raw`k = 4`}</Tex>.
              </p>
            </>,
            <>
              <p>
                Terjemahkan satu per satu: geser kanan 3, regang vertikal 2 kali,
                cermin terhadap sumbu x (karena <Tex>a</Tex> negatif), lalu naik
                4.
              </p>
            </>,
            <>
              <p>Petakan titik-titik kunci dengan rumus:</p>
              <Tex display>
                {String.raw`(x, y) \rightarrow (x + 3,\; -2y + 4)`}
              </Tex>
              <DataTable
                columns={["Titik pada y = x²", "Titik baru"]}
                rows={[
                  ["(−1, 1)", "(2, 2)"],
                  ["(0, 0)", "(3, 4)"],
                  ["(1, 1)", "(4, 2)"],
                  ["(2, 4)", "(5, −4)"],
                ]}
              />
            </>,
          ]}
          result={
            <>
              <p>
                Titik puncak berpindah dari <Tex>{String.raw`(0, 0)`}</Tex> ke{" "}
                <strong>(3, 4)</strong>. Parabola terbuka ke <strong>bawah</strong>{" "}
                dan lebih <strong>sempit</strong> daripada{" "}
                <Tex>{String.raw`y = x^2`}</Tex>.
              </p>
              <p className="mt-2">
                Domain tetap semua bilangan real; range menjadi{" "}
                <Tex>{String.raw`y \le 4`}</Tex>.
              </p>
            </>
          }
          note="Kalau hanya butuh sketsa cepat, tiga titik sudah cukup: puncak, satu titik di kiri, satu titik di kanan."
        />
      </Section>

      <Section
        id="contoh-2"
        index="08"
        title="Contoh 2: akar yang bergeser dan memampat"
        intro="Contoh dengan b di dalam kurung, sekaligus perubahan domain."
      >
        <Example
          number="2"
          title="Membaca y = √(2x + 6) − 1"
          problem={
            <p>
              Tentukan transformasi dari <Tex>{String.raw`f(x) = \sqrt{x}`}</Tex>{" "}
              ke <Tex>{String.raw`y = \sqrt{2x + 6} - 1`}</Tex>. Lalu tentukan
              domain, range, dan tiga titik kunci.
            </p>
          }
          steps={[
            <>
              <p>
                Tulis ulang isi akar agar berbentuk{" "}
                <Tex>{String.raw`b(x - h)`}</Tex>:
              </p>
              <Tex display>
                {String.raw`\sqrt{2x + 6} = \sqrt{2(x + 3)}`}
              </Tex>
              <p>
                Jadi <Tex>{String.raw`b = 2`}</Tex> dan{" "}
                <Tex>{String.raw`h = -3`}</Tex> (geser kiri 3), dengan{" "}
                <Tex>{String.raw`a = 1`}</Tex>, <Tex>{String.raw`k = -1`}</Tex>.
              </p>
            </>,
            <>
              <p>
                Urutannya: geser kiri 3, mampatkan horizontal dengan faktor{" "}
                <Tex>{String.raw`1/2`}</Tex>, lalu turun 1.
              </p>
            </>,
            <>
              <p>Petakan titik kunci dengan rumus:</p>
              <Tex display>
                {String.raw`(x, y) \rightarrow \left(\frac{x}{2} - 3,\; y - 1\right)`}
              </Tex>
              <DataTable
                columns={["Titik pada y = √x", "Titik baru"]}
                rows={[
                  ["(0, 0)", "(−3, −1)"],
                  ["(1, 1)", "(−2,5; 0)"],
                  ["(4, 2)", "(−1, 1)"],
                ]}
              />
            </>,
            <>
              <p>
                Domain ditentukan dari isi akar yang tidak boleh negatif:
              </p>
              <Tex display>
                {String.raw`2x + 6 \ge 0 \Rightarrow x \ge -3`}
              </Tex>
              <p>
                Karena hasil akar selalu ≥ 0, setelah dikurangi 1 range-nya
                menjadi <Tex>{String.raw`y \ge -1`}</Tex>.
              </p>
            </>,
          ]}
          result={
            <>
              <p>
                Grafik bergeser <strong>kiri 3</strong>, <strong>memampat
                horizontal</strong> menjadi setengah lebar, lalu{" "}
                <strong>turun 1</strong>. Titik awal{" "}
                <Tex>{String.raw`(0, 0)`}</Tex> berpindah ke{" "}
                <strong>(−3, −1)</strong>.
              </p>
              <p className="mt-2">
                Domain: <Tex>{String.raw`x \ge -3`}</Tex>. Range:{" "}
                <Tex>{String.raw`y \ge -1`}</Tex>.
              </p>
            </>
          }
          note="Perubahan di dalam kurung ikut mengubah domain. Ini sering terlupa pada fungsi akar dan logaritma."
        />
      </Section>

      <Section
        id="eksplorasi"
        index="09"
        title="Coba sendiri"
        intro="Ubah satu angka, lihat apa yang bergerak lebih dulu."
      >
        <p>
          Gunakan panel di bawah untuk menguji pemahamanmu. Coba geser{" "}
          <Tex>h</Tex> saja, lalu <Tex>k</Tex> saja, sebelum menggabungkan
          keduanya. Panel ini belum memutar grafik; rotasi dihitung dengan aturan
          titik pada bagian sebelumnya.
        </p>
        <Figure
          label="Laboratorium transformasi"
          caption="Garis putus-putus adalah fungsi dasar. Garis hijau adalah hasil transformasi. Titik kuning menandai bayangan titik (0, 0)."
        >
          <TransformLab />
        </Figure>
      </Section>

      <Section
        id="salah"
        index="10"
        title="Kesalahan umum"
        intro="Lima jebakan yang paling sering muncul di ulangan."
      >
        <h3>1. Arah geser horizontal terbalik</h3>
        <p>
          <Tex>{String.raw`f(x - 3)`}</Tex> menggeser ke kanan. Kalau ragu, uji
          dengan titik nol seperti pada bagian sebelumnya.
        </p>

        <h3>2. Lupa bahwa b bekerja dengan 1/b</h3>
        <p>
          <Tex>{String.raw`f(2x)`}</Tex> membuat grafik lebih sempit, bukan lebih
          lebar. Kebalikannya untuk <Tex>{String.raw`f(\tfrac{1}{2}x)`}</Tex>.
        </p>

        <h3>3. Menerapkan +k sebelum regangan</h3>
        <p>
          <Tex>{String.raw`2f(x) + 3`}</Tex> berbeda dari{" "}
          <Tex>{String.raw`2(f(x) + 3)`}</Tex>. Yang benar untuk bentuk umum
          adalah regang dulu, baru geser.
        </p>

        <h3>4. Mengabaikan domain</h3>
        <p>
          Fungsi akar dan logaritma punya batas. Setelah transformasi, batas itu
          ikut bergeser. Selalu periksa isi akar atau isi logaritma.
        </p>
        <h3>5. Arah rotasi tertukar</h3>
        <p>
          Berlawanan jarum jam berarti sudut positif:{" "}
          <Tex>{String.raw`(x, y) \to (-y, x)`}</Tex>. Searah jarum jam berarti
          negatif: <Tex>{String.raw`(x, y) \to (y, -x)`}</Tex>. Tulis arahnya
          dulu sebelum menghitung.
        </p>

        <Callout kind="tips" title="Kebiasaan 30 detik">
          <p>
            Sebelum menghitung, tulis nilai <Tex>a, b, h, k</Tex>. Setelah
            menggambar, periksa satu titik dengan memasukkan angka ke persamaan.
            Kalau titik itu tidak ada di grafikmu, ada langkah yang keliru.
          </p>
        </Callout>
      </Section>

      <Section
        id="latihan"
        index="11"
        title="Latihan"
        intro="Kerjakan tanpa melihat jawaban dulu."
      >
        <Practice
          items={[
            {
              question: (
                <p>
                  Dari <Tex>{String.raw`f(x) = |x|`}</Tex>, jelaskan transformasi
                  pada <Tex>{String.raw`y = |x - 2| + 3`}</Tex> dan tentukan titik
                  sudutnya.
                </p>
              ),
              answer: (
                <p>
                  Geser kanan 2 dan naik 3. Titik sudut yang semula di{" "}
                  <Tex>{String.raw`(0, 0)`}</Tex> berpindah ke{" "}
                  <strong>(2, 3)</strong>.
                </p>
              ),
            },
            {
              question: (
                <p>
                  Apa efek transformasi <Tex>{String.raw`y = -f(2x)`}</Tex>{" "}
                  terhadap grafik <Tex>{String.raw`f(x)`}</Tex>?
                </p>
              ),
              answer: (
                <p>
                  Dua hal: cermin terhadap sumbu x (karena tanda minus di luar)
                  dan mampat horizontal menjadi setengah lebar (karena faktor 2
                  di dalam). Untuk <Tex>{String.raw`f(x) = x^2`}</Tex>, hasilnya{" "}
                  <Tex>{String.raw`y = -4x^2`}</Tex>.
                </p>
              ),
            },
            {
              question: (
                <p>
                  Fungsi <Tex>{String.raw`f(x) = x^2`}</Tex> digeser kiri 1,
                  diregangkan vertikal 3 kali, lalu diturunkan 4. Tulis
                  persamaannya.
                </p>
              ),
              answer: (
                <p>
                  <Tex>{String.raw`y = 3(x + 1)^2 - 4`}</Tex>. Geser kiri 1
                  berarti <Tex>{String.raw`(x + 1)`}</Tex>; regang 3 dan turun 4
                  berada di luar kurung.
                </p>
              ),
            },
            {
              question: (
                <p>
                  Tentukan domain dari{" "}
                  <Tex>{String.raw`y = \sqrt{3x - 12} + 2`}</Tex>.
                </p>
              ),
              answer: (
                <p>
                  Isi akar harus ≥ 0: <Tex>{String.raw`3x - 12 \ge 0`}</Tex>,
                  sehingga <Tex>{String.raw`x \ge 4`}</Tex>. Range-nya{" "}
                  <Tex>{String.raw`y \ge 2`}</Tex>.
                </p>
              ),
            },
            {
              question: (
                <p>
                  Titik <Tex>{String.raw`(4, 2)`}</Tex> diputar 90° berlawanan
                  jarum jam terhadap titik asal. Di mana bayangannya?
                </p>
              ),
              answer: (
                <p>
                  Gunakan <Tex>{String.raw`(x, y) \to (-y, x)`}</Tex>. Hasilnya{" "}
                  <Tex>{String.raw`(-2, 4)`}</Tex>.
                </p>
              ),
            },
          ]}
        />
      </Section>

      <Section
        id="ringkasan"
        index="12"
        title="Ringkasan"
        intro="Semua transformasi dalam satu halaman."
      >
        <SummaryCard
          items={[
            { label: "Geser vertikal", formula: String.raw`y = f(x) + k` },
            { label: "Geser horizontal", formula: String.raw`y = f(x - h)` },
            { label: "Cermin sumbu x", formula: String.raw`y = -f(x)` },
            { label: "Cermin sumbu y", formula: String.raw`y = f(-x)` },
            { label: "Regang vertikal", formula: String.raw`y = a\,f(x)` },
            { label: "Regang horizontal", formula: String.raw`y = f(bx)` },
            {
              label: "Rotasi 90° lawan jarum jam",
              formula: String.raw`(x, y) \to (-y, x)`,
            },
            {
              label: "Rotasi 180°",
              formula: String.raw`(x, y) \to (-x, -y)`,
            },
            {
              label: "Bentuk umum",
              formula: String.raw`y = a\,f(b(x-h)) + k`,
            },
            {
              label: "Peta titik",
              formula: String.raw`(x, y) \to \left(\tfrac{x}{b} + h,\; ay + k\right)`,
            },
          ]}
        />

        <TermList
          items={[
            { term: "translasi", children: "Pergeseran grafik tanpa mengubah bentuk." },
            { term: "refleksi", children: "Pencerminan terhadap sumbu x atau sumbu y." },
            { term: "dilatasi", children: "Perenggangan atau pemampatan grafik." },
            { term: "rotasi", children: "Perputaran titik mengelilingi pusat; sering mengubah fungsi menjadi x = g(y)." },
            { term: "titik kunci", children: "Titik acuan seperti puncak, titik sudut, atau titik awal." },
            { term: "domain", children: "Nilai x yang boleh dipakai; ikut berubah saat grafik digeser." },
          ]}
        />

        <Callout kind="tips" title="Sudah selesai?">
          <p>
            Materi berikutnya, <strong>Pencacahan &amp; Peluang</strong>, mengubah
            cara berpikir dari &ldquo;berapa nilainya&rdquo; menjadi &ldquo;berapa
            banyak kemungkinan&rdquo;.
          </p>
        </Callout>
      </Section>
    </MaterialShell>
  );
}
