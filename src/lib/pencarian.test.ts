/**
 * Supaya orang yang mengetik di Google menemukan situs ini, dan kita tahu
 * jalur mana yang benar-benar mendatangkan pemasangan.
 */
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { asalDari, tautanPlay } from "./asal";
import { daftarKalkulator } from "./kalkulator/daftar";
import { situs } from "./situs";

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
