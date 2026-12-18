import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "02. Sisi B",
  description:
    "Kartu lagu vertikal 9:16 dengan kanvas coretan spidol Tip-Ex, spidol permanen, dan stabilo di NIRWAKTU.",
};

export default function SisiBPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 space-y-10">
      <section className="border-b border-border pb-8 space-y-4">
        <span className="inline-block rounded-md border border-border bg-surface-alt px-2.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-ink">
          Tahap Berikutnya: Fase 2
        </span>
        <h1 className="font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-ink">
          02. Sisi B
        </h1>
        <p className="text-base leading-relaxed text-muted max-w-2xl">
          Ruang khusus untuk membuat kartu lagu vertikal 9:16 siap Story, lengkap dengan kanvas coretan spidol bebas untuk menggambar kabel earphone, lirik tulisan tangan, atau catatan kecil.
        </p>
      </section>

      <section className="grid gap-8 lg:grid-cols-12 lg:items-center">
        {/* Blank 9:16 Cassette Story Mock Preview */}
        <div className="lg:col-span-5 flex justify-center rounded-2xl border border-border bg-surface-alt p-6 jewel-case">
          <div className="w-full max-w-[260px] aspect-[9/16] rounded-xl border border-border-strong bg-bg p-4 flex flex-col justify-between shadow-sm">
            <div className="flex items-center justify-between font-mono text-[10px] text-muted">
              <span>SISI B / 9:16</span>
              <span>KANVAS SPIDOL</span>
            </div>

            <div className="rounded-lg border border-border bg-surface p-3 space-y-3">
              <div className="aspect-square w-full rounded-md border border-dashed border-border-strong bg-surface-alt flex items-center justify-center font-mono text-[11px] text-muted">
                COVER ALBUM
              </div>
              <div className="space-y-1.5">
                <div className="h-3 w-3/4 border-b border-dotted border-border-strong" />
                <div className="h-2.5 w-1/2 border-b border-dotted border-border" />
              </div>
              <div className="h-1.5 w-full rounded-full border border-border bg-surface-alt overflow-hidden">
                <div className="h-full w-2/5 bg-accent-bg" />
              </div>
            </div>

            <div className="space-y-1 border-t border-border-subtle pt-2 font-mono text-[10px] text-muted">
              <p>AREA CORETAN KABEL EARPHONE</p>
              <p>NIRWAKTU / JASKIDING.XYZ</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-6 rounded-2xl border border-border bg-surface p-6 sm:p-8 jewel-case">
          <div className="space-y-3">
            <h2 className="font-display text-xl sm:text-2xl font-black uppercase text-ink">
              Yang Disiapkan untuk Sisi B
            </h2>
            <ul className="space-y-2.5 border-l-2 border-accent-bg pl-4 text-sm text-ink">
              <li>
                <strong>Cari Lagu atau Input Manual:</strong> ketik judul lagu dan nama band untuk mengambil cover album resolusi tinggi, atau unggah cover demo sendiri.
              </li>
              <li>
                <strong>Tiga Gaya Kartu 9:16:</strong> Player Klasik, Kaset Pita Sisi B, dan Kartu Lirik dengan progress bar yang bisa digeser ke bagian lagu favorit.
              </li>
              <li>
                <strong>Alat Coretan Fisik:</strong> kuas Tip-Ex, spidol permanen, stabilo, plus bantuan stempel earpiece dan colokan 3.5mm.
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
