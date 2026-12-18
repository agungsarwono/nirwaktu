import Link from "next/link";
import { AutoSlideShowcase } from "@/components/landing/AutoSlideShowcase";
import { EDITIONS } from "@/lib/bilik-cetak/editions";

export default function HomePage() {
  return (
    <div className="w-full">
      {/* Screen 1: Editorial Hero Header + Full-Bleed Horizontal Poster Slider */}
      <section aria-label="Pembuka NIRWAKTU" className="space-y-6 pb-8">
        <div className="mx-auto max-w-7xl px-4 pt-7 sm:px-6 sm:pt-10">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7 min-w-0 space-y-3">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
                Ruang Cetak &amp; Arsip Skena / jaskiding.xyz
              </p>
              <h1 className="font-display font-black uppercase tracking-tight leading-[0.94] text-[clamp(3rem,7vw,5.75rem)] text-ink">
                NIRWAKTU
              </h1>
              <p className="font-display text-xl sm:text-2xl font-bold leading-snug text-ink max-w-xl">
                Simpan malam ini sebelum waktu sempat mencurinya.
              </p>
            </div>

            <div className="lg:col-span-5 min-w-0 space-y-4">
              <p className="text-base leading-relaxed text-muted">
                Studio cetak web untuk anak skena musik indie: bilik foto bertekstur kertas, kartu lagu Sisi B, dan kartu identitas. Semua diproses langsung di browser.
              </p>
              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                <Link
                  href="/bilik-cetak"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-border-strong bg-accent-bg px-6 py-3 font-display text-sm font-extrabold uppercase tracking-wider text-accent-ink jewel-case transition-transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  Masuk Bilik Cetak
                </Link>
                <a
                  href="#ruang-nirwaktu"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-border bg-surface px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-ink jewel-case transition-colors hover:bg-surface-alt"
                >
                  Gulir ke Daftar Ruang
                </a>
              </div>
              <div
                aria-hidden="true"
                className="grid grid-cols-4 h-2 overflow-hidden rounded-full border border-border max-w-xs"
              >
                <span className="bg-[#73A5CA]" />
                <span className="bg-[#FFE9A9]" />
                <span className="bg-[#FFCB56]" />
                <span className="bg-[#FF933E]" />
              </div>
            </div>
          </div>
        </div>

        <AutoSlideShowcase />
      </section>

      {/* Scroll-Down Room Sections */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 space-y-14 sm:space-y-20">
        {/* Scroll-Down Section 01: 01. BILIK CETAK */}
        <section
          id="ruang-nirwaktu"
          aria-labelledby="ruang-01-heading"
          className="scroll-mt-24 space-y-6"
        >
          <div className="rounded-2xl border border-border bg-surface p-6 sm:p-10 jewel-case">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              {/* Layered Visual Preview of Strip + Bento + Karcis */}
              <div className="lg:col-span-6 rounded-xl border border-border bg-surface-alt p-4 sm:p-6">
                <div className="grid grid-cols-12 gap-3 items-end">
                  {/* 4-Strip */}
                  <div className="col-span-5 rounded-md border border-[#121212]/70 bg-[#FFF8E7] p-2 text-[#121212] shadow-sm">
                    <div className="mb-1.5 flex items-center justify-between font-mono text-[9px] font-bold">
                      <span>4-STRIP</span>
                      <span>01A</span>
                    </div>
                    <div className="space-y-1.5">
                      {["#FF933E", "#FFCB56", "#73A5CA", "#FFE9A9"].map(
                        (tone, idx) => (
                          <div
                            key={tone}
                            className="h-9 border border-[#121212]/70 flex items-center justify-between px-2"
                            style={{ backgroundColor: tone }}
                          >
                            <span className="font-mono text-[9px] font-bold">
                              0{idx + 1}A
                            </span>
                            <span className="h-2 w-2 border border-[#121212]/70 bg-[#FFF8E7]" />
                          </div>
                        ),
                      )}
                    </div>
                  </div>

                  {/* Bento + Karcis stack */}
                  <div className="col-span-7 space-y-3">
                    <div className="rounded-md border border-[#121212]/70 bg-[#FFE9A9] p-2.5 text-[#121212] shadow-sm">
                      <div className="mb-1.5 flex items-center justify-between font-mono text-[9px] font-bold">
                        <span>BENTO GRID</span>
                        <span>ASIMETRIS</span>
                      </div>
                      <div className="grid grid-cols-3 gap-1.5">
                        <div className="col-span-2 h-20 border border-[#121212]/70 bg-[#73A5CA] p-1.5 font-mono text-[9px] font-bold">
                          UTAMA
                        </div>
                        <div className="col-span-1 flex flex-col gap-1.5">
                          <div className="flex-1 border border-[#121212]/70 bg-[#FF933E]" />
                          <div className="flex-1 border border-[#121212]/70 bg-[#FFCB56]" />
                        </div>
                      </div>
                    </div>

                    <div className="rounded-md border border-[#121212]/70 bg-[#FFCB56] p-2.5 text-[#121212] shadow-sm flex items-center justify-between">
                      <div>
                        <p className="font-display text-xs font-black uppercase">
                          3-STRIP KARCIS
                        </p>
                        <p className="font-mono text-[9px]">
                          Sobekan tiket &amp; barcode
                        </p>
                      </div>
                      <span className="rounded border border-[#121212]/70 bg-[#FFF8E7] px-2 py-0.5 font-mono text-[9px] font-bold">
                        GIG PASS
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Copy & Direct CTA */}
              <div className="lg:col-span-6 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md border border-border-strong bg-highlight px-2.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-highlight-ink">
                    01 / Siap Dipakai
                  </span>
                  <span className="font-mono text-xs uppercase text-muted">
                    PHOTOBOOTH ZINE
                  </span>
                </div>

                <h2
                  id="ruang-01-heading"
                  className="font-display text-3xl sm:text-4xl font-black uppercase tracking-tight text-ink"
                >
                  01. Bilik Cetak
                </h2>

                <p className="text-base leading-relaxed text-muted">
                  Ambil foto langsung dari kamera dengan countdown atau unggah dari galeri. Atur posisi dan zoom tiap foto, pilih empat format termasuk Bento Grid, lapisi tekstur kertas lipat, lalu hias dengan stiker dan label Dymo.
                </p>

                <ul className="grid gap-2 sm:grid-cols-2 border-t border-border-subtle pt-3 font-mono text-xs text-ink">
                  <li>4 layout: 4-Strip, 2x2, Karcis, Bento</li>
                  <li>6 edisi frame x 3 warna kertas</li>
                  <li>4 tekstur specimen + filter analog</li>
                  <li>Download PNG &amp; IG Story 9:16</li>
                </ul>

                <div className="pt-2">
                  <Link
                    href="/bilik-cetak"
                    className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-border-strong bg-accent-bg px-6 py-3 font-display text-sm font-extrabold uppercase tracking-wider text-accent-ink jewel-case transition-transform hover:-translate-y-0.5"
                  >
                    Buka Bilik Cetak
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Quick-Launch 6 Editions directly tied to Bilik Cetak */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-lg font-black uppercase tracking-tight text-ink">
                Enam Edisi Frame Bilik Cetak
              </h3>
              <span className="font-mono text-xs text-muted">
                Pilih edisi untuk langsung masuk dengan bingkai tersebut
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {EDITIONS.map((edition) => {
                const defaultPaper = edition.papers[edition.defaultPaperIndex];
                return (
                  <Link
                    key={edition.id}
                    href={`/bilik-cetak?edisi=${edition.id}`}
                    className="group flex min-h-[44px] flex-col justify-between rounded-xl border border-border bg-surface p-4 jewel-case transition-all hover:border-border-strong hover:bg-surface-alt/60"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold text-muted">
                          EDISI {edition.code}
                        </span>
                        <div className="flex items-center gap-1" aria-hidden="true">
                          {edition.papers.map((paper) => (
                            <span
                              key={paper.id}
                              className="h-3.5 w-3.5 rounded-sm border border-border-strong"
                              style={{ backgroundColor: paper.bg }}
                              title={paper.name}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="font-display text-base font-black uppercase text-ink group-hover:underline">
                        {edition.name}{" "}
                        <span className="font-mono text-xs font-normal text-muted">
                          / {edition.subtitle}
                        </span>
                      </p>
                      <p className="text-sm text-muted">{edition.inspiration}</p>
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-border-subtle pt-2 font-mono text-[11px] text-ink">
                      <span>Kertas utama: {defaultPaper.name}</span>
                      <span className="font-bold text-accent">Pakai Edisi</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* Scroll-Down Section 02: 02. SISI B */}
        <section
          aria-labelledby="ruang-02-heading"
          className="rounded-2xl border border-border bg-surface-alt p-6 sm:p-10 jewel-case"
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-ink">
                  02 / Segera Hadir (Fase 2)
                </span>
                <span className="font-mono text-xs uppercase text-muted">
                  KARTU LAGU 9:16 + SPIDOL
                </span>
              </div>

              <h2
                id="ruang-02-heading"
                className="font-display text-3xl sm:text-4xl font-black uppercase tracking-tight text-ink"
              >
                02. Sisi B
              </h2>

              <p className="text-base leading-relaxed text-muted max-w-xl">
                Seperti membalik kaset pita ke sisi paling personal. Cari lagu favoritmu atau isi manual, pilih gaya kartu player atau kaset, lalu corat-coret kabel earphone dan penggalan lirik di kanvas vertikal 9:16 dengan kuas Tip-Ex, spidol permanen, dan stabilo.
              </p>

              <div className="pt-2">
                <Link
                  href="/sisi-b"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-border-strong bg-surface px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-ink transition-colors hover:bg-highlight hover:text-highlight-ink"
                >
                  Lihat Rencana Sisi B
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-[270px] rounded-xl border border-white/15 bg-[#121418] p-4 text-[#FFF6DF] shadow-xl">
                <div className="mb-3 flex items-center justify-between font-mono text-[10px] text-[#FFE9A9]">
                  <span>SISI B / 90 MENIT</span>
                  <span>9:16 STORY</span>
                </div>
                <div className="rounded-lg border border-[#FFE9A9]/40 bg-[#1A1D23] p-3 space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="h-14 w-14 shrink-0 rounded-md border border-[#FFE9A9]/60 bg-[#FF933E] flex items-center justify-center">
                      <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
                        <circle cx="20" cy="20" r="14" fill="#121212" />
                        <circle cx="20" cy="20" r="4.5" fill="#FFCB56" />
                      </svg>
                    </div>
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="h-3 w-4/5 rounded-sm bg-[#FFF6DF]" />
                      <div className="h-2.5 w-1/2 rounded-sm bg-[#73A5CA]" />
                    </div>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-[#232832] overflow-hidden">
                    <div className="h-full w-3/5 bg-[#FFCB56]" />
                  </div>
                </div>
                <svg
                  viewBox="0 0 220 72"
                  className="mt-3 h-14 w-full"
                  aria-hidden="true"
                >
                  <path
                    d="M24,10 C60,58 110,8 148,46 C168,66 192,22 204,26"
                    fill="none"
                    stroke="#FFF8E7"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                  />
                  <circle cx="20" cy="10" r="5" fill="#FFCB56" />
                  <rect x="200" y="21" width="12" height="10" fill="#73A5CA" />
                </svg>
              </div>
            </div>
          </div>
        </section>

        {/* Scroll-Down Section 03: 03. IDENTITAS */}
        <section
          aria-labelledby="ruang-03-heading"
          className="rounded-2xl border border-border bg-surface p-6 sm:p-10 jewel-case"
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="rounded-xl border border-border bg-[#73A5CA]/40 p-4 sm:p-5">
                <div className="rounded-md border border-dashed border-[#121212]/70 bg-[#FFE9A9] p-4 text-[#121212] space-y-3 shadow-sm">
                  <div className="flex items-center justify-between border-b border-[#121212]/40 pb-1.5">
                    <span className="font-mono text-[10px] font-bold uppercase">
                      PASPOR NIRWAKTU
                    </span>
                    <span className="font-mono text-[10px] font-bold text-[#9A4704]">
                      STYLE TERKUNCI
                    </span>
                  </div>
                  <div className="grid grid-cols-12 gap-3 items-center">
                    <div className="col-span-5 aspect-[3/4] rounded-sm border border-[#121212]/70 bg-[#FFF8E7] flex items-center justify-center font-mono text-[10px]">
                      PAS FOTO
                    </div>
                    <div className="col-span-7 space-y-2.5 font-mono text-[10px]">
                      <div>
                        <span className="block text-[9px] uppercase">Diterbitkan untuk</span>
                        <div className="mt-1 h-3 border-b border-dotted border-[#121212]/60" />
                      </div>
                      <div>
                        <span className="block text-[9px] uppercase">Kota &amp; Tanggal</span>
                        <div className="mt-1 h-3 border-b border-dotted border-[#121212]/60" />
                      </div>
                      <span className="inline-block rounded-sm border border-[#121212]/80 bg-[#FF933E] px-2 py-0.5 text-[9px] font-bold -rotate-3">
                        ALL ACCESS PASS
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md border border-border-strong bg-sky px-2.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-sky-ink">
                  03 / Segera Hadir (Fase 3)
                </span>
                <span className="font-mono text-xs uppercase text-muted">
                  CARD MAKER TERKUNCI
                </span>
              </div>

              <h2
                id="ruang-03-heading"
                className="font-display text-3xl sm:text-4xl font-black uppercase tracking-tight text-ink"
              >
                03. Identitas
              </h2>

              <p className="text-base leading-relaxed text-muted max-w-xl">
                Buat kartu identitas skena dengan artstyle, stempel, dan tipografi yang sudah dikunci rapi. Cukup unggah pas foto, ketik nama dan kota, lalu bubuhkan tanda tangan untuk Paspor Nirwaktu, All Access Pass, atau Kartu Anggota Toko Kaset.
              </p>

              <div className="pt-2">
                <Link
                  href="/identitas"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-border-strong bg-sky px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-sky-ink transition-colors hover:bg-highlight hover:text-highlight-ink"
                >
                  Lihat Rencana Identitas
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
