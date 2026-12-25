/**
 * Daftar kalkulator (urutan sama dengan aplikasi). `judulGoogle` memakai kata
 * yang biasa diketik orang di pencarian; `judul` tetap yang tampil di halaman.
 */
export const daftarKalkulator = [
  {
    slug: "gaji",
    judul: "Kalkulator Gaji",
    judulGoogle: "Kalkulator gaji bersih Jepang 2026 (tedori)",
    ringkas: "Perkiraan gaji kotor dan gaji bersih (手取り).",
    deskripsi:
      "Hitung perkiraan gaji bersih (手取り) di Jepang dari gaji pokok atau upah per jam, lengkap dengan potongan 健康保険, 厚生年金, 雇用保険, dan 所得税 2026.",
  },
  {
    slug: "lembur",
    judul: "Kalkulator Lembur",
    judulGoogle: "Kalkulator lembur Jepang (zangyō)",
    ringkas: "Perkiraan upah lembur (残業 zangyō).",
    deskripsi:
      "Hitung upah lembur (残業手当) di Jepang: lembur 25%, di atas 60 jam 50%, kerja malam, dan hari libur resmi.",
  },
  {
    slug: "pajak",
    judul: "Pajak & Potongan",
    judulGoogle: "Hitung potongan gaji Jepang: pajak & asuransi",
    ringkas: "Perkiraan pajak dan iuran sosial dari gaji kotor.",
    deskripsi:
      "Perkiraan potongan gaji di Jepang 2026: 健康保険 per prefektur, 介護保険, 子ども・子育て支援金, 厚生年金, 雇用保険, dan 所得税.",
  },
  {
    slug: "bonus",
    judul: "Kalkulator Bonus",
    judulGoogle: "Kalkulator bonus Jepang bersih (shōyo)",
    ringkas: "Perkiraan bonus (賞与) bersih.",
    deskripsi:
      "Hitung perkiraan bonus bersih (賞与) di Jepang: iuran asuransi dan pajak bonus menurut tabel resmi 国税庁 (令和8年分 dan 令和9年分).",
  },
  {
    slug: "pajak-penduduk",
    judul: "Pajak Penduduk (住民税)",
    judulGoogle: "Kalkulator pajak penduduk Jepang (jūminzei)",
    ringkas: "Perkiraan 住民税 dari gaji setahun.",
    deskripsi:
      "Perkiraan pajak penduduk (住民税 jūminzei) dari gaji dan iuran asuransi setahun, untuk gaji 2025, 2026, dan 2027.",
  },
  {
    slug: "nenkin",
    judul: "Nenkin Lump-sum (脱退一時金)",
    judulGoogle: "Hitung nenkin Jepang yang kembali saat pulang",
    ringkas: "Perkiraan pengembalian 年金 saat pulang.",
    deskripsi:
      "Hitung perkiraan 脱退一時金 (pengembalian nenkin) 厚生年金 dan 国民年金 untuk pekerja asing yang pulang dari Jepang.",
  },
  {
    slug: "kurs",
    judul: "Konversi Yen ⇄ Rupiah",
    judulGoogle: "Kalkulator yen ke rupiah + biaya kirim",
    ringkas: "Hitung JPY ke IDR dengan kurs pilihan.",
    deskripsi:
      "Konversi Yen ke Rupiah dan sebaliknya dengan kurs pilihanmu, plus total biaya kirim.",
  },
] as const;

export type SlugKalkulator = (typeof daftarKalkulator)[number]["slug"];

export function infoKalkulator(slug: SlugKalkulator) {
  return daftarKalkulator.find((k) => k.slug === slug)!;
}
