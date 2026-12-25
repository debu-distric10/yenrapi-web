/** Data situs yang dipakai di banyak halaman. */
export const situs = {
  nama: "YenRapi",
  alamat: "https://yenrapi.rapikita.com",
  slogan: "Keuangan rapi untuk orang Indonesia di Jepang",
  email: "yenrapi.app@gmail.com",
  /** Diisi setelah aplikasi tayang di Google Play. */
  playStore:
    "https://play.google.com/store/apps/details?id=com.yenrapi.app" as
      | string
      | null,
  /** Tayang 1 Desember 2026, di App Store Jepang dan Indonesia. */
  appStore: "https://apps.apple.com/jp/app/id6840975702",
  /** Uji tertutup: gabung grup dulu, lalu daftar jadi penguji di Play. */
  ujiCoba: {
    grup: "https://groups.google.com/g/yenrapi",
    play: "https://play.google.com/apps/testing/com.yenrapi.app",
  },
  /** Halaman Trakteer. */
  trakteer: "https://trakteer.id/yen_rapi" as string | null,
  /**
   * Kode GoatCounter (mis. "yenrapi" untuk yenrapi.goatcounter.com).
   * Selama null, situs tidak memuat penghitung apa pun.
   */
  goatcounter: null as string | null,
};

/** Awalan alamat untuk file di folder public/ (next/link menambah sendiri). */
export const basePath = process.env.BASE_PATH ?? "";

export function aset(path: string): string {
  return `${basePath}${path}`;
}
