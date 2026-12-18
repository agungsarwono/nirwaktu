"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CloseIcon, MenuIcon } from "./Icons";
import { ThemeToggle } from "./ThemeToggle";

const NAV_ITEMS = [
  { href: "/bilik-cetak", label: "01. BILIK CETAK" },
  { href: "/sisi-b", label: "02. SISI B" },
  { href: "/identitas", label: "03. IDENTITAS" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const menuOpen = openPath === pathname;

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenPath(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 px-4 pt-3 sm:px-6">
      <div className="mx-auto max-w-7xl rounded-2xl border border-border bg-glass backdrop-blur-xl jewel-case">
        <div className="flex items-center justify-between gap-3 px-4 py-2 sm:px-5">
          <Link
            href="/"
            className="inline-flex min-h-[44px] flex-col justify-center pr-2"
          >
            <span className="font-display text-xl font-black tracking-tight text-ink leading-none">
              NIRWAKTU
            </span>
            <span className="font-mono text-[11px] text-muted leading-tight mt-0.5">
              jaskiding.xyz
            </span>
          </Link>

          <nav
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-1.5"
          >
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex min-h-[44px] items-center rounded-lg border px-3.5 py-2 font-mono text-xs font-bold tracking-wide transition-colors ${
                    active
                      ? "border-border-strong bg-highlight text-highlight-ink"
                      : "border-transparent text-ink hover:border-border hover:bg-surface/80"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setOpenPath(menuOpen ? null : pathname)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-border bg-surface text-ink md:hidden hover:bg-surface-alt"
            >
              {menuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Navigasi seluler"
            className="border-t border-border px-4 py-3 md:hidden"
          >
            <ul className="flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => {
                const active = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpenPath(null)}
                      aria-current={active ? "page" : undefined}
                      className={`flex min-h-[44px] w-full items-center justify-between rounded-lg border px-3 py-2.5 font-mono text-xs font-bold tracking-wide ${
                        active
                          ? "border-border-strong bg-highlight text-highlight-ink"
                          : "border-border bg-surface text-ink hover:bg-surface-alt"
                      }`}
                    >
                      <span>{item.label}</span>
                      {active && <span className="text-[11px]">AKTIF</span>}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
