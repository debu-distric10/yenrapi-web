// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { AjakanPasang } from "./AjakanPasang";
import { TombolToko } from "./TombolToko";

afterEach(() => {
  cleanup();
  window.history.replaceState(null, "", "/");
});

describe("ajakan memasang di bawah kalkulator dan panduan", () => {
  it("mengarah ke halaman dua toko, dengan asalnya", () => {
    render(<AjakanPasang dari="kalkulator">Slip gajimu bisa difoto.</AjakanPasang>);
    expect(screen.getByText("Slip gajimu bisa difoto.")).toBeTruthy();
    expect(screen.getByRole("link", { name: /pasang yenrapi/i }).getAttribute("href")).toBe(
      "/coba?dari=kalkulator",
    );
  });
});

describe("tombol toko di halaman Coba", () => {
  it("dari kode QR panduan: Google Play menerima sumbernya", () => {
    window.history.replaceState(null, "", "/coba?dari=panduan");
    render(<TombolToko />);
    const play = screen.getByRole("link", { name: /google play/i }).getAttribute("href")!;
    expect(new URL(play).searchParams.get("referrer")).toContain("utm_source=panduan");
    expect(screen.getByRole("link", { name: /app store/i }).getAttribute("href")).toContain(
      "apps.apple.com",
    );
  });

  it("dibuka langsung: tautan Google Play polos", () => {
    render(<TombolToko />);
    const play = screen.getByRole("link", { name: /google play/i }).getAttribute("href")!;
    expect(new URL(play).searchParams.has("referrer")).toBe(false);
  });
});
