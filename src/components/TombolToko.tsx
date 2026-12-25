"use client";

import { useSyncExternalStore } from "react";
import { asalDari, tautanPlay } from "@/lib/asal";
import { situs } from "@/lib/situs";

const tanpaLangganan = () => () => {};

/** Tombol dua toko. Google Play ikut diberi tahu asalnya (?dari=...). */
export function TombolToko() {
  const search = useSyncExternalStore(
    tanpaLangganan,
    () => window.location.search,
    () => "",
  );
  return (
    <p style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
      {situs.playStore && (
        <a
          className="btn btn-accent"
          href={tautanPlay(situs.playStore, asalDari(search))}
          rel="noopener"
        >
          Buka di Google Play
        </a>
      )}
      <a className="btn btn-accent" href={situs.appStore} rel="noopener">
        Buka di App Store
      </a>
    </p>
  );
}
