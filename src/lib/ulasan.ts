/**
 * Ulasan ASLI dari toko aplikasi, disalin apa adanya. Jangan mengarang, jangan
 * mengubah kata-katanya, dan jangan hanya memilih yang memuji: tautan ke semua
 * ulasan selalu ditampilkan di bawahnya.
 */
export type Ulasan = {
  nama: string;
  isi: string;
  bintang: 1 | 2 | 3 | 4 | 5;
  toko: "Google Play" | "App Store";
  tanggal: string;
};

export const daftarUlasan: Ulasan[] = [
  {
    nama: "Arifin",
    isi: "terimakasih sudah membuat aplikasi ini 🥹",
    bintang: 5,
    toko: "Google Play",
    tanggal: "17 November 2026",
  },
];
