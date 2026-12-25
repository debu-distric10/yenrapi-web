import type { Metadata } from "next";
import { AjakanPasang } from "@/components/AjakanPasang";
import { CariIstilah } from "@/components/istilah/CariIstilah";
import data from "@/lib/istilah.json";

export const metadata: Metadata = {
  title: "Arti istilah slip gaji Jepang (kanji & romaji)",
  description:
    "Arti istilah Jepang yang sering ditemui pekerja Indonesia: 給与明細, 手取り (tedori), 控除 (kōjo), 厚生年金, 住民税, dan lainnya, dijelaskan dalam bahasa Indonesia.",
};

export default function IstilahPage() {
  return (
    <div className="wrap page">
      <h1>Istilah Jepang</h1>
      <p className="muted">
        {data.terms.length} istilah yang sering ditemui di slip gaji, pajak,
        asuransi, dan administrasi — sama dengan panduan di aplikasi YenRapi.
      </p>
      <CariIstilah />
      <AjakanPasang dari="istilah">
        Bingung dengan kanji di slip gajimu sendiri? Foto slipnya di YenRapi,
        rinciannya dijelaskan dalam bahasa Indonesia. Tanpa iklan.
      </AjakanPasang>
    </div>
  );
}
