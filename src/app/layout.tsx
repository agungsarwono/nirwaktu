import type { Metadata } from "next";
import { Archivo, Commissioner, Spline_Sans_Mono } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
});

const commissioner = Commissioner({
  variable: "--font-commissioner",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const splineMono = Spline_Sans_Mono({
  variable: "--font-spline-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "NIRWAKTU | Ruang Cetak & Arsip Skena",
    template: "%s | NIRWAKTU",
  },
  description:
    "Bilik cetak photobooth, Sisi B, dan kartu identitas berjiwa zine indie Indonesia. Semua foto diproses langsung di browser.",
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('nirwaktu-theme');
    if (saved === 'dark' || saved === 'light') {
      document.documentElement.dataset.theme = saved;
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      data-theme="light"
      suppressHydrationWarning
      className={`${archivo.variable} ${commissioner.variable} ${splineMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-bg text-ink">
        <a href="#konten-utama" className="skip-link">
          Lewati ke konten utama
        </a>
        <SiteHeader />
        <main id="konten-utama" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
