import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Cara Pakai",
  description:
    "Langkah-langkah memakai YenRapi: catat belanja, foto struk dan slip gaji, arti sisa sampai gajian, simpan dokumen, cadangan, dan pindah HP.",
};

const isi = [
  ["#catat", "Mencatat belanja"],
  ["#struk", "Foto struk"],
  ["#slip", "Foto slip gaji"],
  ["#sisa", "Arti Sisa sampai gajian"],
  ["#pintasan", "Mengganti pintasan"],
  ["#dokumen", "Menyimpan dokumen"],
  ["#cadangan", "Cadangan dan pindah HP"],
  ["#arsip", "Menghapus dompet/rekening"],
  ["#dompet-utama", "Kenapa Dompet Utama tidak bisa dihapus"],
] as const;

export default function PakaiPage() {
  return (
    <div className="wrap page">
      <div className="prose">
        <article>
          <h1>Cara Pakai 🧭</h1>
          <p>
            Langkah singkat untuk hal-hal yang sering ditanyakan. Berawal dari
            pertanyaan pengguna, jadi daftarnya akan bertambah pelan-pelan.
          </p>
          <p className="meta">Diperbarui 2026-12-25, berlaku untuk YenRapi 2.4</p>

          <div className="note">
            <strong>Isi halaman ini:</strong>
            <ul>
              {isi.map(([tautan, judul]) => (
                <li key={tautan}>
                  <a href={tautan}>{judul}</a>
                </li>
              ))}
            </ul>
          </div>

          <h2 id="catat">Mencatat belanja</h2>
          <ol>
            <li>
              Ketuk tombol <strong>+</strong> di tengah bawah, lalu pilih{" "}
              <strong>Keluar</strong>. Untuk uang yang diterima, pilih{" "}
              <strong>Masuk</strong>.
            </li>
            <li>Ketik nominalnya, lalu pilih kategorinya.</li>
            <li>
              Kalau perlu, ganti dompet/rekening, tanggal, atau tambah catatan.
            </li>
            <li>
              Ketuk <strong>Simpan</strong>. Salah ketik? Ketuk{" "}
              <strong>Batalkan</strong> di pesan yang muncul sesudahnya.
            </li>
          </ol>

          <h2 id="struk">Foto struk (beta)</h2>
          <p>
            Di halaman catat, ketuk <strong>Struk</strong> di dekat nominal,
            lalu pilih <strong>Kamera</strong> atau <strong>Galeri</strong>.
            Total dan tanggalnya terisi sendiri kalau terbaca.
          </p>
          <ul>
            <li>
              Baris total (合計, <em>goukei</em>, jumlah semua) harus masuk
              foto.
            </li>
            <li>Ratakan struknya dan hindari bayangan.</li>
          </ul>
          <div className="note">
            <strong>Cek lagi totalnya sebelum disimpan.</strong> Fitur ini
            masih beta, jadi bisa salah baca. Struk dibaca di HP-mu, tidak
            dikirim ke internet, dan fotonya tidak disimpan YenRapi.
          </div>

          <h2 id="slip">Foto slip gaji (beta)</h2>
          <ol>
            <li>
              Ketuk <strong>+</strong>, lalu <strong>Scan slip</strong>.
            </li>
            <li>
              Pilih <strong>Kamera</strong> atau <strong>Galeri</strong>.
              Seluruh tabel angkanya harus masuk foto.
            </li>
            <li>
              Cocokkan dengan slip asli, terutama gaji bersih (手取り,{" "}
              <em>tedori</em>, uang yang benar-benar kamu terima).
            </li>
            <li>
              Pilih rekening tempat gaji masuk, lalu ketuk{" "}
              <strong>Simpan slip</strong>.
            </li>
          </ol>
          <p>
            Gajinya sudah kamu catat sendiri? Matikan{" "}
            <strong>Catat gaji bersih sebagai pemasukan</strong> supaya tidak
            terhitung dua kali. Slipnya tetap tersimpan.
          </p>

          <h2 id="sisa">Arti &ldquo;Sisa sampai gajian&rdquo;</h2>
          <p>Angka besar di Beranda dihitung seperti ini:</p>
          <div className="note">
            uang masuk sejak gajian terakhir
            <br />− pengeluaran sejak gajian terakhir
            <br />− tagihan yang belum dibayar sebelum gajian berikutnya
          </div>
          <ul>
            <li>
              Tanggal gajian diambil dari slip gaji terakhir. Belum ada slip?
              Hitungannya sampai akhir bulan dan judulnya{" "}
              <strong>Sisa bulan ini</strong>.
            </li>
            <li>
              Angka ini bisa berbeda dengan <strong>Total saldo</strong>, karena
              saldo memuat tabungan lama dan belum dikurangi tagihan.
            </li>
            <li>
              Kalau angkanya minus, pengeluaran dan tagihanmu lebih besar dari
              uang masuk di periode ini. Itu tidak berarti saldomu minus.
            </li>
          </ul>

          <h2 id="pintasan">Mengganti pintasan di Beranda</h2>
          <p>
            Ketuk <strong>Atur</strong> di ujung baris pintasan. Pilih menu yang
            paling sering kamu buka, paling banyak lima. Kalau sudah penuh,
            lepas satu centang dulu.
          </p>

          <h2 id="dokumen">Menyimpan dokumen</h2>
          <ol>
            <li>
              Buka <strong>Lainnya</strong>, lalu <strong>Dokumen</strong>. Map
              untuk Zairyu card, paspor, dan dokumen lain sudah disiapkan.
            </li>
            <li>Ketuk map yang masih kosong, lalu tambahkan fotonya.</li>
            <li>
              Isi <strong>tanggal kedaluwarsa</strong> kalau ada. Dengan
              pengingat yang menyala, kamu diberi tahu 90, 30, dan 7 hari
              sebelumnya.
            </li>
          </ol>
          <p>
            Foto dokumen dienkripsi dan disimpan di HP-mu. Supaya lebih aman
            lagi, nyalakan <strong>PIN Dokumen</strong> di Pengaturan.
          </p>

          <h2 id="cadangan">Cadangan dan pindah HP</h2>
          <p>
            Catatanmu tersimpan di HP. Kalau HP hilang atau rusak dan kamu belum
            punya cadangan, <strong>datanya tidak bisa dikembalikan</strong>,
            termasuk oleh saya. Jadi buat salah satu dari dua cadangan ini, di{" "}
            <strong>Pengaturan → Backup &amp; pulihkan</strong>:
          </p>
          <ul>
            <li>
              <strong>Buat backup</strong>: satu file berpassword. Simpan di
              tempat lain, misalnya komputer.
            </li>
            <li>
              <strong>Cadangan otomatis ke Google Drive</strong>: ketuk{" "}
              <strong>Nyalakan</strong>. Sesudah itu dicadangkan sendiri paling
              cepat tujuh hari sekali, saat kamu membuka aplikasi dan ada
              catatan baru.
            </li>
          </ul>
          <p>
            <strong>Di HP baru:</strong> pasang YenRapi, lalu di layar pembuka
            pilih <strong>Pulihkan dari file backup</strong> atau{" "}
            <strong>Pulihkan dari Google Drive</strong>, dan ketik password-nya.
          </p>
          <div className="note">
            <strong>Catat password cadanganmu di kertas.</strong> Kalau lupa,
            cadangannya tidak bisa dibuka oleh siapa pun.
          </div>

          <h2 id="arsip">Menghapus (mengarsipkan) dompet/rekening</h2>
          <p>
            Dompet atau rekening yang tidak dipakai lagi{" "}
            <strong>diarsipkan</strong>, bukan dihapus. Namanya hilang dari
            daftar, tetapi riwayat transaksinya tetap utuh, jadi statistik dan
            laporan lama tidak berubah.
          </p>
          <ol>
            <li>
              Buka tab <strong>Keuangan</strong>, lalu{" "}
              <strong>Dompet &amp; Rekening</strong>.
            </li>
            <li>Ketuk kartu yang mau disembunyikan.</li>
            <li>
              Ketuk ikon <strong>Arsipkan</strong> di pojok kanan atas, lalu
              konfirmasi.
            </li>
          </ol>
          <div className="note">
            <strong>Syaratnya saldo harus 0.</strong> Kalau masih ada sisa,
            pindahkan dulu lewat <strong>Transfer</strong>, baru diarsipkan.
            Aturan ini ada supaya uangmu tidak tiba-tiba hilang dari total.
          </div>

          <h2 id="dompet-utama">Kenapa Dompet Utama tidak bisa dihapus</h2>
          <p>
            <strong>Dompet Utama</strong> adalah tempat uang tunai bawaan
            aplikasi. Catatan baru masuk ke sana sebelum kamu memilih yang lain,
            jadi untuk sekarang belum bisa diarsipkan.
          </p>
          <p>
            Kalau kamu hanya memakai satu bank, misalnya Yucho, biarkan Dompet
            Utama di ¥0. Saldo 0 tidak memengaruhi total. Saat mencatat, pilih
            rekening banknya.
          </p>

          <p className="meta">
            Ada hal lain yang membingungkan? Tulis lewat DM Instagram{" "}
            <a href="https://www.instagram.com/yenrapi.app/">@yenrapi.app</a>,
            nanti dijawab dan dimasukkan ke halaman ini. Untuk panduan uang di
            Jepang, lihat <Link href="/panduan">Panduan</Link>.
          </p>
        </article>
      </div>
    </div>
  );
}
