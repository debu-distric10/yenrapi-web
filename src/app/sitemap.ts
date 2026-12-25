import type { MetadataRoute } from "next";
import { daftarKalkulator } from "@/lib/kalkulator/daftar";
import { daftarPanduan } from "@/lib/panduan";
import { situs } from "@/lib/situs";

// Wajib untuk situs statis (output: "export").
export const dynamic = "force-static";

/** Daftar semua halaman untuk Google. Tes menolak halaman yang tertinggal. */
export default function sitemap(): MetadataRoute.Sitemap {
  const alamat = [
    "",
    "/coba",
    "/kalkulator",
    ...daftarKalkulator.map((k) => `/kalkulator/${k.slug}`),
    "/istilah",
    "/panduan",
    ...daftarPanduan.map((p) => `/panduan/${p.slug}`),
    "/kuis",
    "/pakai",
    "/perjalanan",
    "/tentang",
    "/privasi",
    "/dukung",
    "/sponsor",
    "/lainnya",
  ];
  return alamat.map((a) => ({ url: `${situs.alamat}${a}` }));
}
