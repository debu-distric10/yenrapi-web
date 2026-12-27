import type { Metadata } from "next";
import Link from "next/link";
import { situs } from "@/lib/situs";
import { daftarUlasan } from "@/lib/ulasan";

export const metadata: Metadata = {
  title: "Tentang & AI",
  description:
    "Apakah YenRapi dibuat dengan AI? Penjelasan jujur tentang siapa yang membuat, apa peran AI, dan apa yang tetap dikerjakan manusia.",
};

export default function TentangPage() {
  return (
    <div className="wrap page">
      <div className="prose">
        <article>
          <h1>Tentang YenRapi &amp; AI</h1>
          <p className="meta">Dibuat oleh Achmad, pekerja Indonesia di Jepang</p>

          <div className="note">
            <strong>Jawaban singkat:</strong> ya, sebagian kode YenRapi ditulis dengan bantuan AI
            sebagai asisten pemrograman. Ide, aturan keuangan, pilihan fitur, dan pengujian di HP
            tetap dikerjakan oleh pengembangnya sendiri.
          </div>

          <h2>Siapa yang membuat</h2>
          <p>
            Nama saya Achmad. Saya antusias dengan dunia IT dan pemrograman dengan AI, dan sudah
            lebih dari dua tahun bekerja di Jepang. YenRapi saya buat sendiri, dibantu AI. Aplikasi ini lahir dari masalah yang dialami sendiri: bekerja jauh dari
            keluarga, bingung uang pergi ke mana, dan slip gaji yang penuh huruf Jepang.
          </p>

          <h2>Apa peran AI</h2>
          <ul>
            <li>
              Membantu menulis sebagian kode aplikasi dan website, misalnya layar, perhitungan,
              dan tata letak. AI yang dipakai adalah Claude, buatan Anthropic.
            </li>
            <li>
              Membantu merapikan teks dan menyusun materi. Tulisan tetap diperiksa ulang oleh
              pengembangnya.
            </li>
          </ul>

          <h2>Apa yang tetap dikerjakan manusia</h2>
          <ul>
            <li>Menentukan apa saja yang dibuat, dan aturan keuangan yang dipakai.</li>
            <li>
              Membandingkan aturan pajak, asuransi, dan pensiun dengan sumber resmi Jepang,
              seperti 国税庁, 協会けんぽ, dan 日本年金機構.
            </li>
            <li>
              Menguji aplikasi langsung di HP sungguhan, termasuk membandingkan hasil kalkulator
              dan memeriksa data yang disimpan.
            </li>
            <li>Bertanggung jawab atas setiap fitur yang dirilis.</li>
          </ul>

          <h2>Yang bisa kamu periksa sendiri</h2>
          <ul>
            <li>
              Aplikasi memakai internet untuk <strong>mengambil kurs</strong> ¥ → Rp, tanpa membawa
              data keuanganmu, dan itu bisa dimatikan di Pengaturan → Kurs otomatis. Kalau kamu menyalakan
              cadangan Google Drive (mati secara bawaan), file cadangan yang sudah dikunci password
              dikirim ke Drive milikmu. Pembaca teks Google ML Kit di dalamnya juga dapat mengirim data
              teknis pemakaian ke Google.
            </li>
            <li>
              Semua hitungan kalkulator dilakukan di HP (atau di browser untuk versi website),
              tanpa mengirim data ke server.
            </li>
            <li>
              Hasil kalkulator adalah <strong>perkiraan</strong>. Angka resmi tetap berasal dari
              perusahaan, kantor pajak, atau kantor nenkin.
            </li>
          </ul>

          <h2 id="pemeriksaan">Apa yang sudah diperiksa</h2>
          <ul>
            <li>
              <strong>27 Desember 2026, enkripsi dan PIN.</strong> 33 tes otomatis untuk enkripsi
              catatan, PIN, file cadangan, dan foto dijalankan ulang, semuanya lulus. Salah satunya
              memastikan catatan tidak bisa dibaca dengan kunci yang salah.
            </li>
            <li>
              <strong>20 November 2026, kode aplikasi.</strong> Kodenya ditinjau oleh AI, lalu
              temuan beratnya dicek ulang satu per satu. Dari 12 temuan berat, 11 sudah
              ditangani. Contohnya: salinan foto dokumen yang tertinggal di HP sekarang dihapus, dan
              PIN profil sekarang diminta sebelum datanya ikut dicadangkan. Satu sisanya soal cara
              menghitung pinjaman dan arisan di ringkasan, bukan soal keamanan.
            </li>
          </ul>
          <p>
            <strong>Yang perlu kamu tahu:</strong> YenRapi belum pernah diperiksa oleh perusahaan
            keamanan dari luar. PIN di aplikasi menutup tampilan, jadi tetap pasang kunci layar di
            HP-mu.
          </p>

          <h2 id="ulasan">Kata pengguna</h2>
          {daftarUlasan.map((u) => (
            <blockquote className="ulasan" key={`${u.nama}-${u.tanggal}`}>
              <p>“{u.isi}”</p>
              <footer>
                {u.nama}, bintang {u.bintang} di {u.toko}, {u.tanggal}
              </footer>
            </blockquote>
          ))}
          <p>
            Ulasan disalin apa adanya. Semua ulasan, termasuk yang mengkritik, bisa kamu baca di{" "}
            {situs.playStore && (
              <>
                <a href={situs.playStore} rel="noopener">
                  Google Play
                </a>{" "}
                dan{" "}
              </>
            )}
            <a href={situs.appStore} rel="noopener">
              App Store
            </a>
            .
          </p>

          <h2>Kalau AI keliru</h2>
          <p>
            AI bisa saja salah. Karena itu setiap angka dan aturan dicek ulang oleh pengembang.
            Kalau kamu menemukan kesalahan, tolong kabari lewat{" "}
            <a href={`mailto:${situs.email}`}>{situs.email}</a>. Masukanmu akan diperbaiki.
          </p>

          <h2>Website ini</h2>
          <p>
            Website ini juga dibuat dengan bantuan AI dengan cara yang sama. Tidak ada iklan
            dan tidak ada pelacak.{" "}
            {situs.goatcounter
              ? "Jumlah pengunjung dihitung tanpa cookie. "
              : "Tidak ada analitik. "}
            Kebijakan lengkapnya ada di{" "}
            <Link href="/privasi">kebijakan privasi</Link>.
          </p>
        </article>
      </div>
    </div>
  );
}
