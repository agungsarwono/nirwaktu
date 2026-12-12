import Link from "next/link";
import { EDITIONS } from "@/lib/bilik-cetak/editions";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 space-y-14 sm:space-y-20">
      {/* Hero Pembuka */}
      <section className="border-b border-border pb-10 sm:pb-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8 space-y-4">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
              Ruang Cetak &amp; Arsip Skena / jaskiding.xyz
            </p>
            <h1 className="font-display font-black uppercase tracking-tight leading-[0.95] text-[clamp(2.75rem,7vw,5.5rem)] text-ink">
              NIRWAKTU
            </h1>
            <p className="font-display text-xl sm:text-2xl font-bold leading-snug text-ink max-w-2xl">
              Simpan malam ini sebelum waktu sempat mencurinya.
            </p>
            <p className="text-base leading-relaxed text-muted max-w-xl">
              Meja arsip cetak untuk anak skena musik indie: bilik foto bertekstur kertas, kartu lagu Sisi B, dan kartu identitas. Semua foto diproses langsung di browser kamu.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3">
            <Link
              href="/bilik-cetak"
              className="inline-flex min-h-[48px] items-center justify-center border-2 border-border bg-accent-bg px-6 py-3 font-display text-sm font-extrabold uppercase tracking-wider text-accent-ink transition-transform hover:-translate-y-0.5 active:translate-y-0"
            >
              Masuk Bilik Cetak
            </Link>
            <p className="font-mono text-xs text-muted lg:text-right">
              Tanpa login. Tanpa unggah ke server.
            </p>
          </div>
        </div>
      </section>

      {/* Section 2: Meja Arsip (Asymmetric 3 Printed Artifacts) */}
      <section aria-labelledby="meja-arsip-heading" className="space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border-subtle pb-3">
          <h2
            id="meja-arsip-heading"
            className="font-display text-2xl sm:text-3xl font-black uppercase tracking-tight text-ink"
          >
            Meja Arsip
          </h2>
          <span className="font-mono text-xs text-muted">
            Pilih satu benda cetak untuk mulai bekerja
          </span>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-12 lg:items-stretch">
          {/* Artifact 01: Bilik Cetak (Tall vertical strip flagship) */}
          <article className="md:col-span-2 lg:col-span-5 flex flex-col justify-between border-2 border-border bg-surface p-5 sm:p-6">
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold uppercase tracking-wider bg-highlight text-highlight-ink border border-border px-2.5 py-1">
                  01 / Siap Dipakai
                </span>
                <span className="font-mono text-xs text-muted">
                  PHOTOBOOTH
                </span>
              </div>

              {/* Blank 4-Slot Vertical Contact Strip Visual */}
              <Link
                href="/bilik-cetak"
                aria-label="Buka 01. Bilik Cetak"
                className="group block border border-border bg-surface-alt p-4 transition-transform hover:-translate-y-0.5"
              >
                <div className="mx-auto max-w-[210px] border-2 border-border bg-bg p-3 relative">
                  {/* Duct tape accent */}
                  <div
                    aria-hidden="true"
                    className="mx-auto -mt-5 mb-2 h-4 w-16 border border-border bg-surface-alt/90 -rotate-2"
                  />
                  <div className="flex items-center justify-between border-b border-border pb-1.5 mb-2.5">
                    <span className="font-display text-xs font-black tracking-tight text-ink">
                      NIRWAKTU
                    </span>
                    <span className="font-mono text-[10px] text-muted">
                      EDISI 01
                    </span>
                  </div>

                  <div className="space-y-2">
                    {["01A", "02A", "03A", "04A"].map((code) => (
                      <div
                        key={code}
                        className="relative flex h-12 items-center justify-between border border-dashed border-border-subtle bg-surface px-2.5"
                      >
                        <span className="font-mono text-[10px] text-muted">
                          {code}
                        </span>
                        <span
                          aria-hidden="true"
                          className="h-3 w-3 border border-border-subtle"
                        />
                        <span className="font-mono text-[10px] text-muted">
                          SLOT FOTO
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-2.5 flex items-center justify-between border-t border-border pt-1.5">
                    <span className="font-mono text-[9px] text-muted">
                      JASKIDING.XYZ
                    </span>
                    <span className="font-mono text-[9px] font-bold text-accent group-hover:underline">
                      BUKA BILIK
                    </span>
                  </div>
                </div>
              </Link>

              <div className="space-y-2">
                <h3 className="font-display text-2xl font-black uppercase tracking-tight text-ink">
                  01. Bilik Cetak
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  Ambil foto dari kamera atau unggah dari galeri, pilih empat format strip termasuk Bento Grid, lapisi tekstur kertas lipat dan filter film, lalu hias dengan stiker zine dan label Dymo.
                </p>
              </div>

              <ul className="space-y-1.5 border-t border-border-subtle pt-3 font-mono text-xs text-ink">
                <li>4 layout: 4-Strip, 2x2 Grid, 3-Karcis, Bento Grid</li>
                <li>6 edisi frame dengan 3 pilihan warna kertas</li>
                <li>4 tekstur specimen + stiker drag, putar, resize</li>
              </ul>
            </div>

            <div className="pt-6">
              <Link
                href="/bilik-cetak"
                className="inline-flex min-h-[44px] w-full items-center justify-center border-2 border-border bg-accent-bg px-4 py-2.5 font-display text-sm font-extrabold uppercase tracking-wider text-accent-ink hover:opacity-95"
              >
                Buka Bilik Cetak
              </Link>
            </div>
          </article>

          {/* Right Column: Artifacts 02 & 03 stacked with different internal structures */}
          <div className="md:col-span-2 lg:col-span-7 flex flex-col gap-6">
            {/* Artifact 02: Sisi B (Cassette Shell layout) */}
            <article className="flex-1 border-2 border-border bg-surface p-5 sm:p-6 flex flex-col justify-between gap-5">
              <div className="grid gap-5 sm:grid-cols-12 sm:items-center">
                {/* Cassette blank illustration */}
                <div className="sm:col-span-5 border border-border bg-surface-alt p-3">
                  <div className="border-2 border-border bg-bg p-3 space-y-2.5">
                    <div className="flex items-center justify-between border-b border-border pb-1">
                      <span className="font-mono text-[10px] font-bold text-ink">
                        SISI B / 90 MENIT
                      </span>
                      <span className="font-mono text-[10px] text-muted">
                        9:16
                      </span>
                    </div>
                    <div className="h-3 border-b border-dotted border-border-subtle" />
                    <div className="h-3 border-b border-dotted border-border-subtle" />
                    <div className="flex items-center justify-center gap-4 border border-border bg-surface py-2">
                      <span
                        aria-hidden="true"
                        className="h-5 w-5 rounded-full border-2 border-border"
                      />
                      <span className="h-2 w-10 border border-border bg-surface-alt" />
                      <span
                        aria-hidden="true"
                        className="h-5 w-5 rounded-full border-2 border-border"
                      />
                    </div>
                  </div>
                </div>

                <div className="sm:col-span-7 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider border border-border-subtle px-2 py-0.5 text-muted">
                      02 / Segera Hadir (Fase 2)
                    </span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-black uppercase tracking-tight text-ink">
                    02. Sisi B
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">
                    Kartu lagu vertikal 9:16 siap Story. Pilih lagu favoritmu lalu corat-coret kabel earphone atau lirik dengan kuas Tip-Ex, spidol permanen, dan stabilo.
                  </p>
                  <div className="pt-1">
                    <Link
                      href="/sisi-b"
                      className="inline-flex min-h-[44px] items-center border border-border bg-bg px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-ink hover:bg-surface-alt"
                    >
                      Lihat Rencana Sisi B
                    </Link>
                  </div>
                </div>
              </div>
            </article>

            {/* Artifact 03: Identitas (Vintage Pass layout) */}
            <article className="flex-1 border-2 border-border bg-surface p-5 sm:p-6 flex flex-col justify-between gap-5">
              <div className="grid gap-5 sm:grid-cols-12 sm:items-center">
                <div className="sm:col-span-7 space-y-2.5 order-2 sm:order-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider border border-border-subtle px-2 py-0.5 text-muted">
                      03 / Segera Hadir (Fase 3)
                    </span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-black uppercase tracking-tight text-ink">
                    03. Identitas
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">
                    Pembuat kartu identitas dengan gaya dan tipografi terkunci: Paspor Nirwaktu, All Access Pass, dan Kartu Anggota. Cukup ganti pas foto, nama, dan tanda tangan.
                  </p>
                  <div className="pt-1">
                    <Link
                      href="/identitas"
                      className="inline-flex min-h-[44px] items-center border border-border bg-bg px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-ink hover:bg-surface-alt"
                    >
                      Lihat Rencana Identitas
                    </Link>
                  </div>
                </div>

                {/* Blank ID Card Visual */}
                <div className="sm:col-span-5 order-1 sm:order-2 border border-border bg-surface-alt p-3">
                  <div className="border-2 border-dashed border-border bg-bg p-3 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-bold uppercase text-ink">
                        PASPOR NIRWAKTU
                      </span>
                      <span className="font-mono text-[10px] text-accent">
                        PASS
                      </span>
                    </div>
                    <div className="grid grid-cols-12 gap-2 items-center">
                      <div className="col-span-5 h-16 border border-border bg-surface flex items-center justify-center font-mono text-[9px] text-muted">
                        FOTO
                      </div>
                      <div className="col-span-7 space-y-1.5">
                        <div className="h-2.5 border-b border-dotted border-border" />
                        <div className="h-2.5 border-b border-dotted border-border" />
                        <div className="h-2.5 border-b border-dotted border-border" />
                        <span className="inline-block border border-accent px-1.5 py-0.5 font-mono text-[9px] font-bold text-accent -rotate-3">
                          ARSIP
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Section 3: Katalog 6 Edisi Bilik Cetak */}
      <section aria-labelledby="edisi-heading" className="space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border-subtle pb-3">
          <h2
            id="edisi-heading"
            className="font-display text-2xl sm:text-3xl font-black uppercase tracking-tight text-ink"
          >
            Enam Edisi Frame
          </h2>
          <span className="font-mono text-xs text-muted">
            Klik salah satu edisi untuk langsung membuka Bilik Cetak
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {EDITIONS.map((edition) => {
            const defaultPaper = edition.papers[edition.defaultPaperIndex];
            return (
              <Link
                key={edition.id}
                href={`/bilik-cetak?edisi=${edition.id}`}
                className="group flex min-h-[44px] flex-col justify-between border border-border bg-surface p-4 transition-colors hover:bg-surface-alt"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-muted">
                      EDISI {edition.code}
                    </span>
                    <div className="flex items-center gap-1" aria-hidden="true">
                      {edition.papers.map((paper) => (
                        <span
                          key={paper.id}
                          className="h-4 w-4 border border-border"
                          style={{ backgroundColor: paper.bg }}
                          title={paper.name}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <h3 className="font-display text-lg font-black uppercase text-ink group-hover:underline">
                      {edition.name}
                    </h3>
                    <span className="font-mono text-xs text-muted">
                      / {edition.subtitle}
                    </span>
                  </div>
                  <p className="text-sm text-muted">{edition.inspiration}</p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-border-subtle pt-2 font-mono text-[11px] text-ink">
                  <span>Kertas utama: {defaultPaper.name}</span>
                  <span className="font-bold text-accent">Pakai Edisi</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
