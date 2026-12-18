"use client";

import { useSyncExternalStore } from "react";
import { MoonIcon, SunIcon } from "./Icons";

type ThemeMode = "light" | "dark";

const THEME_EVENT = "nirwaktu-theme-change";

function subscribeTheme(callback: () => void) {
  window.addEventListener(THEME_EVENT, callback);
  return () => window.removeEventListener(THEME_EVENT, callback);
}

function getClientTheme(): ThemeMode {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function getServerTheme(): ThemeMode {
  return "light";
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getClientTheme,
    getServerTheme,
  );

  const toggleTheme = () => {
    const next: ThemeMode = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("nirwaktu-theme", next);
    } catch {
      // Ignore storage failures in restricted contexts
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  };

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-pressed={isDark}
      aria-label={
        isDark
          ? "Ganti ke mode terang Zine Senja"
          : "Ganti ke mode gelap Tembok Venue"
      }
      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-ink transition-colors hover:bg-surface-alt active:translate-y-[1px]"
    >
      {isDark ? <SunIcon className="w-4 h-4" /> : <MoonIcon className="w-4 h-4" />}
      <span>{isDark ? "Zine" : "Venue"}</span>
    </button>
  );
}
