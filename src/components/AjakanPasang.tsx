import Link from "next/link";
import type { ReactNode } from "react";

/** Kartu di bawah kalkulator dan panduan: satu kalimat manfaat, satu tombol. */
export function AjakanPasang({
  dari,
  children,
}: {
  /** Asal untuk dihitung di Play Console, mis. "kalkulator". */
  dari: string;
  children: ReactNode;
}) {
  return (
    <aside className="card ajakan">
      <p>{children}</p>
      <Link className="btn btn-accent" href={`/coba?dari=${dari}`}>
        Pasang YenRapi, gratis
      </Link>
    </aside>
  );
}
