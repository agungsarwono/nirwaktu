"use client";

import Link from "next/link";
import { useState } from "react";

type PosterId =
  | "poster-zine"
  | "poster-manifesto"
  | "poster-karcis"
  | "poster-sisi-b"
  | "poster-identitas"
  | "poster-melankoli";

interface PosterMeta {
  id: PosterId;
  href: string;
  ariaLabel: string;
}

const POSTERS: PosterMeta[] = [
  {
    id: "poster-zine",
    href: "/bilik-cetak?edisi=zine",
    ariaLabel: "Contoh Poster Edisi Zine, buka Bilik Cetak edisi Zine",
  },
  {
    id: "poster-manifesto",
    href: "/bilik-cetak?edisi=manifesto",
    ariaLabel: "Contoh Poster Edisi Manifesto, buka Bilik Cetak edisi Manifesto",
  },
  {
    id: "poster-karcis",
    href: "/bilik-cetak?edisi=karcis",
    ariaLabel: "Contoh Poster Edisi Karcis Bento, buka Bilik Cetak edisi Karcis",
  },
  {
    id: "poster-sisi-b",
    href: "/sisi-b",
    ariaLabel: "Contoh Poster Kartu Lagu Sisi B, buka halaman 02. Sisi B",
  },
  {
    id: "poster-identitas",
    href: "/identitas",
    ariaLabel: "Contoh Poster Paspor Nirwaktu, buka halaman 03. Identitas",
  },
  {
    id: "poster-melankoli",
    href: "/bilik-cetak?edisi=melankoli",
    ariaLabel: "Contoh Poster Edisi Melankoli, buka Bilik Cetak edisi Melankoli",
  },
];

function PosterArtwork({ id }: { id: PosterId }) {
  if (id === "poster-zine") {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#FFE9A9] p-4 sm:p-5 text-[#121212]">
        {/* Angled metallic duct tape at top */}
        <div
          aria-hidden="true"
          className="mx-auto -mt-2 h-4 w-24 border border-[#121212] bg-[#d2d5da] -rotate-2"
        />

        <div className="flex items-baseline justify-between border-b-2 border-[#121212] pb-2">
          <span className="font-display text-2xl font-black tracking-tight leading-none">
            NIRWAKTU
          </span>
          <span className="font-mono text-[10px] font-bold uppercase">
            EDISI 01 / ZINE
          </span>
        </div>

        {/* 3-Frame Vertical Candid Graphic Strip */}
        <div className="my-3 grid flex-1 grid-rows-3 gap-2 border-2 border-[#121212] bg-[#FFF8E7] p-2">
          {/* Frame 01A: Stage spotlight */}
          <div className="relative overflow-hidden border border-[#121212] bg-[#121212]">
            <svg viewBox="0 0 180 80" className="h-full w-full" aria-hidden="true">
              <polygon points="40,0 140,0 172,80 8,80" fill="#FFCB56" opacity="0.28" />
              <circle cx="90" cy="30" r="13" fill="#FF933E" />
              <path d="M58,80 C58,52 122,52 122,80 Z" fill="#FFE9A9" />
              <line x1="90" y1="6" x2="90" y2="52" stroke="#121212" strokeWidth="2.5" />
            </svg>
            <span className="absolute bottom-1 right-1.5 font-mono text-[9px] font-bold text-[#FFCB56]">
              01A
            </span>
          </div>

          {/* Frame 02A: Guitar headstock */}
          <div className="relative overflow-hidden border border-[#121212] bg-[#FF933E]">
            <svg viewBox="0 0 180 80" className="h-full w-full" aria-hidden="true">
              <path d="M22,74 L102,22 L134,8 L152,22 L122,40 L48,80 Z" fill="#121212" />
              <circle cx="122" cy="12" r="4" fill="#FFE9A9" />
              <circle cx="138" cy="18" r="4" fill="#FFE9A9" />
              <line x1="28" y1="74" x2="130" y2="18" stroke="#FFCB56" strokeWidth="2" />
            </svg>
            <span className="absolute bottom-1 right-1.5 font-mono text-[9px] font-bold text-[#121212]">
              02A
            </span>
          </div>

          {/* Frame 03A: Vinyl groove */}
          <div className="relative overflow-hidden border border-[#121212] bg-[#73A5CA]">
            <svg viewBox="0 0 180 80" className="h-full w-full" aria-hidden="true">
              <circle cx="90" cy="40" r="32" fill="#121212" />
              <circle cx="90" cy="40" r="22" fill="none" stroke="#73A5CA" strokeWidth="1.4" />
              <circle cx="90" cy="40" r="11" fill="#FFCB56" />
              <circle cx="90" cy="40" r="3.5" fill="#121212" />
            </svg>
            <span className="absolute bottom-1 right-1.5 font-mono text-[9px] font-bold text-[#121212]">
              03A
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-1 font-mono text-[10px]">
          <span className="font-bold">JASKIDING.XYZ</span>
          <span className="border-2 border-[#9A4704] px-2 py-0.5 font-black text-[#9A4704] -rotate-6">
            ARSIP
          </span>
        </div>
      </div>
    );
  }

  if (id === "poster-manifesto") {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#FFF8E7] p-5 text-[#121212]">
        <div className="flex items-start justify-between gap-2 font-mono text-[9px] uppercase leading-tight text-[#4A4336]">
          <span>EDISI 02 / MANIFESTO</span>
          <span className="text-right">
            BILIK CETAK
            <br />
            JASKIDING.XYZ
          </span>
        </div>

        <div className="my-2">
          <p className="font-display text-[2.1rem] sm:text-[2.45rem] font-black uppercase leading-[0.88] tracking-tight">
            SIMPAN
            <br />
            MALAM
            <br />
            INI
          </p>
        </div>

        {/* Bold architectural composition inspired by Swiss poster rhythm */}
        <div className="relative flex-1 min-h-0">
          <div className="absolute left-0 top-1 h-28 w-28 sm:h-32 sm:w-32 bg-[#FF933E]" />
          <svg
            viewBox="0 0 180 150"
            className="relative z-10 h-full w-full"
            aria-hidden="true"
          >
            <rect x="64" y="18" width="96" height="126" fill="#121212" />
            <rect x="74" y="30" width="76" height="44" fill="#FFE9A9" />
            <circle cx="112" cy="52" r="15" fill="#121212" />
            <circle cx="112" cy="52" r="5" fill="#FFCB56" />
            <rect x="74" y="84" width="76" height="48" fill="#73A5CA" />
            <line x1="82" y1="96" x2="142" y2="96" stroke="#121212" strokeWidth="3" />
            <line x1="82" y1="108" x2="142" y2="108" stroke="#121212" strokeWidth="3" />
            <line x1="82" y1="120" x2="120" y2="120" stroke="#121212" strokeWidth="3" />
          </svg>
        </div>

        <div className="flex items-center justify-between border-t border-[#121212] pt-2 font-mono text-[9px] uppercase">
          <span>PAMFLET STENSIL</span>
          <span className="font-bold">CETAK LOKAL</span>
        </div>
      </div>
    );
  }

  if (id === "poster-karcis") {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#73A5CA] p-4 sm:p-5 text-[#121212]">
        {/* Checkered top edge */}
        <div
          aria-hidden="true"
          className="h-3 w-full border border-[#121212]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, #121212 0 10px, #FFF8E7 10px 20px)",
          }}
        />

        <div className="mt-2 flex items-baseline justify-between">
          <span className="font-display text-lg font-black uppercase tracking-tight">
            KARCIS BENTO
          </span>
          <span className="font-mono text-[10px] font-bold">06 / GIG</span>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="my-3 grid flex-1 grid-cols-12 grid-rows-6 gap-2">
          <div className="col-span-7 row-span-4 border-2 border-[#121212] bg-[#FFCB56] p-2.5 flex flex-col justify-between">
            <span className="w-fit border border-[#121212] bg-[#FFF8E7] px-1.5 py-0.5 font-mono text-[9px] font-bold">
              01A / UTAMA
            </span>
            <svg viewBox="0 0 100 80" className="h-24 w-full" aria-hidden="true">
              <rect x="10" y="20" width="80" height="52" fill="#121212" />
              <circle cx="34" cy="46" r="14" fill="#FF933E" />
              <circle cx="66" cy="46" r="14" fill="#FFE9A9" />
              <rect x="40" y="8" width="20" height="12" fill="#121212" />
            </svg>
          </div>

          <div className="col-span-5 row-span-2 border-2 border-[#121212] bg-[#FFF8E7] p-2 flex flex-col justify-between">
            <span className="font-mono text-[9px] font-bold">02A</span>
            <span className="font-display text-xs font-black uppercase leading-none">
              CROWD
            </span>
          </div>

          <div className="col-span-5 row-span-2 border-2 border-[#121212] bg-[#FF933E] p-2 flex flex-col justify-between">
            <span className="font-mono text-[9px] font-bold">03A</span>
            <span className="font-display text-xs font-black uppercase leading-none">
              STAGE
            </span>
          </div>

          <div className="col-span-5 row-span-2 border-2 border-[#121212] bg-[#121212] p-2 text-[#FFE9A9] flex flex-col justify-between">
            <span className="font-mono text-[9px] font-bold">04A</span>
            <span className="font-mono text-[9px]">FLASH 35MM</span>
          </div>

          <div className="col-span-7 row-span-2 border-2 border-[#121212] bg-[#FFE9A9] p-2 flex flex-col justify-between">
            <span className="font-mono text-[9px] font-bold">ADMIT ONE</span>
            <div
              aria-hidden="true"
              className="h-5 w-full"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg, #121212 0 2px, transparent 2px 5px, #121212 5px 7px, transparent 7px 11px)",
              }}
            />
          </div>
        </div>

        <div className="flex items-center justify-between border-t-2 border-dashed border-[#121212] pt-2 font-mono text-[9px] font-bold">
          <span>NIRWAKTU TICKET</span>
          <span>9:16 READY</span>
        </div>
      </div>
    );
  }

  if (id === "poster-sisi-b") {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#191D26] p-5 text-[#FFF6DF]">
        <div className="flex items-center justify-between font-mono text-[10px] text-[#FFE9A9]">
          <span>02. SISI B</span>
          <span>9:16 SPIDOL</span>
        </div>

        {/* Floating Song Card + Sweeping White Tip-Ex Earphone Wire */}
        <div className="relative my-auto space-y-4">
          <div className="border-2 border-[#FFE9A9] bg-[#121418] p-3.5 space-y-3">
            <div className="aspect-square w-full border border-[#FFE9A9] bg-[#FF933E] p-3 flex items-center justify-center">
              <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
                <circle cx="60" cy="60" r="48" fill="#121212" />
                <circle cx="60" cy="60" r="34" fill="none" stroke="#FFE9A9" strokeWidth="1.5" />
                <circle cx="60" cy="60" r="18" fill="#FFCB56" />
                <circle cx="60" cy="60" r="5" fill="#121212" />
              </svg>
            </div>
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-black uppercase text-[#FFF6DF]">
                  CERIWIS NECIS
                </p>
                <p className="font-mono text-[10px] text-[#73A5CA]">
                  DONGKER
                </p>
              </div>
              <span className="font-mono text-[10px] text-[#FFCB56]">
                02:14
              </span>
            </div>
            <div className="h-1.5 w-full bg-[#232832]">
              <div className="h-full w-2/3 bg-[#FFCB56]" />
            </div>
          </div>

          <svg
            viewBox="0 0 240 60"
            className="h-12 w-full"
            aria-hidden="true"
          >
            <path
              d="M16,10 C56,56 108,4 152,42 C176,62 204,14 224,22"
              fill="none"
              stroke="#FFF8E7"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="14" cy="10" r="6" fill="#FFCB56" />
            <rect x="218" y="16" width="14" height="11" fill="#73A5CA" />
          </svg>
        </div>

        <p className="font-mono text-[9px] uppercase tracking-wider text-[#B9C2CE]">
          TIP-EX / SPIDOL PERMANEN / STABILO
        </p>
      </div>
    );
  }

  if (id === "poster-identitas") {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#FF933E] p-5 text-[#121212]">
        <div className="flex items-center justify-between font-mono text-[10px] font-bold uppercase">
          <span>03. IDENTITAS</span>
          <span>CARD MAKER</span>
        </div>

        {/* Tilted Vintage Star-Frame Travel Card */}
        <div className="my-auto border-2 border-[#121212] bg-[#FFE9A9] p-3.5 shadow-[6px_6px_0_#121212] -rotate-2">
          <div className="border border-dashed border-[#121212] bg-[#FFF8E7] p-3 space-y-2.5">
            <div className="flex items-center justify-between border-b border-[#121212] pb-1 font-mono text-[9px] font-bold">
              <span>LICENSE OF TRAVEL</span>
              <span className="text-[#9A4704]">PASS</span>
            </div>
            <div className="grid grid-cols-12 gap-2.5 items-center">
              <div className="col-span-5 aspect-[3/4] border border-[#121212] bg-[#73A5CA] flex items-center justify-center">
                <svg viewBox="0 0 40 50" className="h-12 w-10" aria-hidden="true">
                  <circle cx="20" cy="17" r="8" fill="#121212" />
                  <path d="M5,47 C5,32 35,32 35,47" fill="#121212" />
                </svg>
              </div>
              <div className="col-span-7 space-y-2 font-mono text-[9px]">
                <div className="border-b border-dotted border-[#121212] pb-0.5 font-bold">
                  NAMA PENGGUNA
                </div>
                <div className="border-b border-dotted border-[#121212] pb-0.5">
                  BDG / JKT / YK
                </div>
                <span className="inline-block border border-[#121212] bg-[#FFCB56] px-1.5 py-0.5 font-bold -rotate-3">
                  NIRWAKTU PASS
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t-2 border-[#121212] pt-2 font-mono text-[9px] font-bold uppercase">
          <span>GANTI FOTO &amp; NAMA</span>
          <span>STYLE TERKUNCI</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#181A20] p-5 text-[#FFF6DF]">
      {/* Warm light-leak diagonal glow inside poster artwork */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full opacity-45 blur-2xl"
        style={{ backgroundColor: "#FF933E" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-8 bottom-8 h-36 w-36 rounded-full opacity-30 blur-2xl"
        style={{ backgroundColor: "#FFCB56" }}
      />

      <div className="relative z-10 flex items-center justify-between font-mono text-[10px] text-[#FFE9A9]">
        <span>EDISI 04 / MELANKOLI</span>
        <span>35MM</span>
      </div>

      {/* Double hairline theatrical frame */}
      <div className="relative z-10 my-3 flex-1 border border-[#FFE9A9] p-2">
        <div className="flex h-full flex-col justify-between border border-[#FFE9A9]/60 bg-[#121418]/80 p-4">
          <div className="flex justify-between font-mono text-[9px] text-[#73A5CA]">
            <span>FRAME 04A</span>
            <span>WARM FILM</span>
          </div>

          <div className="my-auto text-center space-y-2">
            <svg viewBox="0 0 120 90" className="mx-auto h-24 w-32" aria-hidden="true">
              <rect x="18" y="10" width="84" height="70" fill="none" stroke="#FFE9A9" strokeWidth="1.5" />
              <circle cx="60" cy="40" r="18" fill="#FF933E" opacity="0.85" />
              <path d="M26,76 L56,46 L74,62 L94,38 L94,76 Z" fill="#FFE9A9" />
            </svg>
            <p className="font-display text-lg font-black uppercase tracking-wide text-[#FFF6DF]">
              ARSIP TEATER
            </p>
          </div>

          <p className="text-center font-mono text-[9px] text-[#FFCB56]">
            &apos;26 12 13 / NIRWAKTU
          </p>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between font-mono text-[9px] text-[#B9C2CE]">
        <span>LIPATAN KERTAS</span>
        <span>JASKIDING.XYZ</span>
      </div>
    </div>
  );
}

export function AutoSlideShowcase() {
  const [paused, setPaused] = useState(false);

  return (
    <div className="w-full">
      <div className="marquee-container w-full overflow-hidden border-y border-border bg-[#121418] py-7 sm:py-10">
        <div
          className={`marquee-track flex w-max animate-poster-loop ${
            paused ? "marquee-paused" : ""
          }`}
        >
          {/* Set 1: Interactive focusable links */}
          <div className="flex shrink-0 gap-5 sm:gap-7 pr-5 sm:pr-7">
            {POSTERS.map((poster) => (
              <Link
                key={poster.id}
                href={poster.href}
                aria-label={poster.ariaLabel}
                className="block w-[235px] sm:w-[285px] lg:w-[325px] aspect-[3/4] shrink-0 overflow-hidden rounded-xl ring-1 ring-white/15 shadow-[0_14px_32px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:scale-[1.02] focus-visible:scale-[1.02]"
              >
                <PosterArtwork id={poster.id} />
              </Link>
            ))}
          </div>

          {/* Set 2: Seamless non-focusable duplicate for infinite -50% translation */}
          <div
            aria-hidden="true"
            className="flex shrink-0 gap-5 sm:gap-7 pr-5 sm:pr-7"
          >
            {POSTERS.map((poster) => (
              <div
                key={`dup-${poster.id}`}
                className="block w-[235px] sm:w-[285px] lg:w-[325px] aspect-[3/4] shrink-0 overflow-hidden rounded-xl ring-1 ring-white/15 shadow-[0_14px_32px_rgba(0,0,0,0.45)]"
              >
                <PosterArtwork id={poster.id} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 pt-3 sm:px-6">
        <p className="font-mono text-xs text-muted">
          Klik poster untuk membuka ruangnya, atau tekan Jeda Slide untuk berhenti.
        </p>
        <button
          type="button"
          onClick={() => setPaused((prev) => !prev)}
          aria-pressed={paused}
          className="inline-flex min-h-[44px] items-center rounded-lg border border-border bg-surface px-3.5 py-1.5 font-mono text-xs font-bold uppercase text-ink transition-colors hover:bg-surface-alt"
        >
          {paused ? "Putar Slide" : "Jeda Slide"}
        </button>
      </div>
    </div>
  );
}
