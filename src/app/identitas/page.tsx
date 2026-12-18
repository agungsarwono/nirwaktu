import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "03. Identitas",
  description:
    "Pembuat kartu identitas dengan gaya visual terkunci: Paspor Nirwaktu, All Access Pass, dan Kartu Anggota di NIRWAKTU.",
};

export default function IdentitasPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 space-y-10">
      <section className="border-b border-border pb-8 space-y-4">
        <span className="inline-block rounded-md border border-border bg-sky px-2.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-sky-ink">
          Tahap Berikutnya: Fase 3
        </span>
        <h1 className="font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-ink">
          03. Identitas
        </h1>
        <p className="text-base leading-relaxed text-muted max-w-2xl">
          Pembuat kartu identitas dengan artstyle, tekstur kertas tua, stempel, dan gaya tipografi terkunci. Kamu cukup mengganti pas foto, mengisi nama atau tanggal, dan membubuhkan tanda tangan.
        </p>
      </section>

      <section className="grid gap-8 lg:grid-cols-12 lg:items-center">
        {/* Blank Travel License Preview */}
        <div className="lg:col-span-6 rounded-2xl border border-border bg-surface-alt p-5 sm:p-6 jewel-case">
          <div className="rounded-xl border border-dashed border-border-strong bg-bg p-4 sm:p-5 space-y-4 shadow-sm">
            <div className="flex items-center justify-between border-b border-border pb-2">
              <span className="font-display text-sm font-black uppercase tracking-wider text-ink">
                PASPOR / LICENSE OF TRAVEL
              </span>
              <span className="font-mono text-xs text-muted">
                TEMPLATE TERKUNCI
              </span>
            </div>

            <div className="grid grid-cols-12 gap-4 items-start">
              <div className="col-span-5 aspect-[3/4] rounded-md border border-border-strong bg-surface flex items-center justify-center font-mono text-xs text-muted">
                PAS FOTO
              </div>
              <div className="col-span-7 space-y-3 font-mono text-xs text-muted">
                <div>
                  <span className="block text-[10px] uppercase">Diterbitkan untuk</span>
                  <div className="mt-1 h-4 border-b border-dotted border-border-strong" />
                </div>
                <div>
                  <span className="block text-[10px] uppercase">Tanggal &amp; Kota</span>
                  <div className="mt-1 h-4 border-b border-dotted border-border-strong" />
                </div>
                <div>
                  <span className="block text-[10px] uppercase">Tanda Tangan</span>
                  <div className="mt-1 h-6 border-b border-dotted border-border-strong" />
                </div>
                <span className="inline-block rounded-sm border border-accent px-2.5 py-1 text-[10px] font-bold text-accent -rotate-3">
                  NIRWAKTU PASS
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-6 rounded-2xl border border-border bg-surface p-6 sm:p-8 jewel-case">
          <div className="space-y-3">
            <h2 className="font-display text-xl sm:text-2xl font-black uppercase text-ink">
              Tiga Template Kartu Identitas
            </h2>
            <ul className="space-y-2.5 border-l-2 border-sky pl-4 text-sm text-ink">
              <li>
                <strong>01. Paspor / License of Travel:</strong> kertas vintage berbingkai bintang, stempel oval pudar, tulisan tangan otomatis, dan kolom tanda tangan langsung.
              </li>
              <li>
                <strong>02. All Access / Backstage Pass:</strong> kartu lanyard vertikal konser dengan pas foto kontras tinggi, barcode, nama, dan peran di panggung.
              </li>
              <li>
                <strong>03. Kartu Anggota Toko Kaset:</strong> kartu karton arsip dengan pas foto ditempel selotip, nama, kota, dan daftar band wajib.
              </li>
            </ul>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/bilik-cetak"
              className="inline-flex min-h-[44px] items-center rounded-xl border border-border-strong bg-accent-bg px-5 py-2.5 font-display text-xs font-extrabold uppercase tracking-wider text-accent-ink jewel-case"
            >
              Pakai 01. Bilik Cetak Sekarang
            </Link>
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center rounded-xl border border-border bg-bg px-5 py-2.5 font-mono text-xs font-bold uppercase text-ink hover:bg-surface-alt"
            >
              Kembali ke Meja Arsip
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
