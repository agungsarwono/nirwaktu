import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface/90">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <p className="font-display text-sm font-extrabold tracking-tight text-ink">
            NIRWAKTU / JASKIDING.XYZ
          </p>
          <p className="font-mono text-xs text-muted">
            Semua foto diproses lokal di perangkat kamu. Tidak ada foto yang dikirim ke server.
          </p>
        </div>

        <nav
          aria-label="Tautan ruang"
          className="flex flex-wrap items-center gap-2"
        >
          <Link
            href="/bilik-cetak"
            className="inline-flex min-h-[44px] items-center rounded-lg border border-border bg-bg px-3.5 py-2 font-mono text-xs font-semibold text-ink transition-colors hover:bg-surface-alt"
          >
            01. Bilik Cetak
          </Link>
          <Link
            href="/sisi-b"
            className="inline-flex min-h-[44px] items-center rounded-lg border border-border bg-bg px-3.5 py-2 font-mono text-xs font-semibold text-ink transition-colors hover:bg-surface-alt"
          >
            02. Sisi B
          </Link>
          <Link
            href="/identitas"
            className="inline-flex min-h-[44px] items-center rounded-lg border border-border bg-bg px-3.5 py-2 font-mono text-xs font-semibold text-ink transition-colors hover:bg-surface-alt"
          >
            03. Identitas
          </Link>
        </nav>
      </div>
    </footer>
  );
}
