import type { Metadata } from "next";
import { HalamanKalkulator } from "@/components/kalkulator/HalamanKalkulator";
import { KalkulatorKurs } from "@/components/kalkulator/KalkulatorLain";
import { infoKalkulator } from "@/lib/kalkulator/daftar";

const info = infoKalkulator("kurs");

export const metadata: Metadata = {
  title: info.judulGoogle,
  description: info.deskripsi,
};

export default function Page() {
  return (
    <HalamanKalkulator slug="kurs">
      <KalkulatorKurs />
    </HalamanKalkulator>
  );
}
