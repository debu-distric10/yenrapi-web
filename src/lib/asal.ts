/**
 * Asal pengunjung, supaya kita tahu jalur mana yang mendatangkan pemasangan.
 * Alamat seperti /coba?dari=panduan diteruskan ke Google Play sebagai
 * "Sumber UTM" (terlihat di Play Console, hanya jumlahnya). Tidak ada yang
 * disimpan atau dikirim oleh situs ini.
 */
export function asalDari(search: string): string | null {
  const nilai = new URLSearchParams(search).get("dari");
  return nilai && /^[a-z0-9-]{1,30}$/.test(nilai) ? nilai : null;
}

/** Tautan Google Play dengan sumbernya; tanpa asal, tautannya tetap polos. */
export function tautanPlay(play: string, asal: string | null): string {
  if (!asal) return play;
  const sumber = new URLSearchParams({ utm_source: asal, utm_medium: "situs" });
  return `${play}&referrer=${encodeURIComponent(sumber.toString())}`;
}
