/**
 * Supaya orang yang mengetik di Google menemukan situs ini, dan kita tahu
 * jalur mana yang benar-benar mendatangkan pemasangan.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it, vi } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { asalDari, tautanPlay } from "./asal";
import { daftarKalkulator } from "./kalkulator/daftar";
import { situs } from "./situs";

// Huruf situs dibuat oleh Next saat build; di tes cukup nama kosong.
vi.mock("next/font/local", () => ({ default: () => ({ variable: "" }) }));

const app = join(process.cwd(), "src", "app");

/** Semua alamat halaman, dibaca dari folder src/app. */
function semuaHalaman(folder = app, alamat = ""): string[] {
  const isi = existsSync(join(folder, "page.tsx")) ? [alamat || "/"] : [];
  for (const d of readdirSync(folder, { withFileTypes: true })) {
    if (d.isDirectory()) isi.push(...semuaHalaman(join(folder, d.name), `${alamat}/${d.name}`));
  }
  return isi;
}

describe("peta situs untuk Google", () => {
  it("memuat setiap halaman, tepat satu kali", () => {
    const diPeta = sitemap().map((s) => s.url.replace(situs.alamat, "") || "/");
    expect([...diPeta].sort()).toEqual(semuaHalaman().sort());
  });

  it("robots.txt mengizinkan semua halaman dan menunjuk peta situs", () => {
    const r = robots();
    expect(r.rules).toEqual({ userAgent: "*", allow: "/" });
    expect(r.sitemap).toBe(`${situs.alamat}/sitemap.xml`);
  });
});

describe("satu alamat utama per halaman", () => {
  // /coba?dari=panduan dan /coba.html berisi halaman yang sama dengan /coba.
  // Tanpa penanda ini Google bisa menganggapnya halaman kembar.
  it("tiap halaman menunjuk ke alamatnya sendiri", async () => {
    const { metadata } = await import("@/app/layout");
    expect(metadata.alternates?.canonical).toBe("./");
    expect(String(metadata.metadataBase)).toBe(`${situs.alamat}/`);
  });
});

describe("keterangan di Google", () => {
  // Achmad, 14 Des 2026: nanti pengguna perlu masuk dengan akun.
  it.each(semuaHalaman())("%s tidak menulis 'tanpa akun'", (alamat) => {
    const kode = readFileSync(join(app, alamat, "page.tsx"), "utf8");
    expect(kode.slice(0, kode.indexOf("export default"))).not.toMatch(/tanpa akun/i);
  });
});

describe("judul di Google", () => {
  it.each(daftarKalkulator.map((k) => [k.slug, k.judulGoogle] as const))(
    "kalkulator %s memakai kata yang diketik orang dan tidak terpotong",
    (_slug, judul) => {
      expect(judul).toMatch(/jepang|yen/i);
      // Ditambah " · YenRapi"; Google memotong di sekitar 60 huruf.
      expect(`${judul} · ${situs.nama}`.length).toBeLessThanOrEqual(60);
    },
  );

  it("judul kalkulator tidak ada yang sama", () => {
    const j = daftarKalkulator.map((k) => k.judulGoogle);
    expect(new Set(j).size).toBe(j.length);
  });
});

describe("asal pengunjung (?dari=...)", () => {
  it("dibaca dari alamat", () => {
    expect(asalDari("?dari=panduan")).toBe("panduan");
    expect(asalDari("")).toBeNull();
  });

  it("isi yang aneh diabaikan", () => {
    for (const s of ["?dari=", "?dari=<script>", "?dari=a%26b", `?dari=${"a".repeat(31)}`, "?dari=PPI Fukuoka"]) {
      expect(asalDari(s), s).toBeNull();
    }
  });

  it("diteruskan ke Google Play sebagai sumber UTM", () => {
    const u = new URL(tautanPlay(situs.playStore!, "panduan"));
    expect(u.searchParams.get("id")).toBe("com.yenrapi.app");
    const r = new URLSearchParams(u.searchParams.get("referrer")!);
    expect(r.get("utm_source")).toBe("panduan");
    expect(r.get("utm_medium")).toBe("situs");
  });

  it("tanpa asal, tautannya tetap polos", () => {
    expect(tautanPlay(situs.playStore!, null)).toBe(situs.playStore);
  });
});
