import type {
  EditionId,
  EditionSpec,
  FilterId,
  LayoutGeometry,
  LayoutId,
} from "./types";

export const EDITIONS: EditionSpec[] = [
  {
    id: "zine",
    code: "01",
    name: "Zine",
    subtitle: "Kliping Fotokopi",
    inspiration: "Terinspirasi kultur zine & komik punk Bandung",
    defaultPaperIndex: 0,
    papers: [
      {
        id: "newsprint",
        name: "Kertas Koran",
        bg: "#F2EFE9",
        fg: "#121212",
        accent: "#B51C12",
        border: "#121212",
        muted: "#4D4A44",
      },
      {
        id: "stabilo",
        name: "Kuning Stabilo",
        bg: "#F4E409",
        fg: "#121212",
        accent: "#B51C12",
        border: "#121212",
        muted: "#333022",
      },
      {
        id: "karat",
        name: "Merah Karat",
        bg: "#B51C12",
        fg: "#FAF8F4",
        accent: "#F4E409",
        border: "#121212",
        muted: "#F2EFE9",
      },
    ],
  },
  {
    id: "manifesto",
    code: "02",
    name: "Manifesto",
    subtitle: "Pamflet Stensil",
    inspiration: "Tipografi tajam ala poster street art Jogja",
    defaultPaperIndex: 0,
    papers: [
      {
        id: "kapur",
        name: "Putih Kapur",
        bg: "#FAF8F4",
        fg: "#121212",
        accent: "#B51C12",
        border: "#121212",
        muted: "#4D4A44",
      },
      {
        id: "arang",
        name: "Hitam Arang",
        bg: "#121212",
        fg: "#F2EFE9",
        accent: "#F0655B",
        border: "#F2EFE9",
        muted: "#B5B0A6",
      },
      {
        id: "semen",
        name: "Abu Tembok",
        bg: "#D7D2C8",
        fg: "#121212",
        accent: "#121212",
        border: "#121212",
        muted: "#3D3A34",
      },
    ],
  },
  {
    id: "distorsi",
    code: "03",
    name: "Distorsi",
    subtitle: "Grid Brutal",
    inspiration: "Blok sensor tegas & grafis rock alternatif",
    defaultPaperIndex: 0,
    papers: [
      {
        id: "hitam",
        name: "Hitam Pekat",
        bg: "#141413",
        fg: "#FAF8F4",
        accent: "#D93829",
        border: "#FAF8F4",
        muted: "#B5B0A6",
      },
      {
        id: "kertas",
        name: "Putih Kotor",
        bg: "#ECE8DF",
        fg: "#121212",
        accent: "#D93829",
        border: "#121212",
        muted: "#4D4A44",
      },
      {
        id: "crimson",
        name: "Darah Panggung",
        bg: "#260E0C",
        fg: "#FAF8F4",
        accent: "#F4E409",
        border: "#D93829",
        muted: "#E5C6C3",
      },
    ],
  },
  {
    id: "melankoli",
    code: "04",
    name: "Melankoli",
    subtitle: "Arsip Teater",
    inspiration: "Bingkai tipis dramatis ala pop barok melankolis",
    defaultPaperIndex: 0,
    papers: [
      {
        id: "burgundy",
        name: "Merah Anggur",
        bg: "#3B1419",
        fg: "#F5EFE6",
        accent: "#D8A48F",
        border: "#D8A48F",
        muted: "#DFC8BE",
      },
      {
        id: "gading",
        name: "Gading Tua",
        bg: "#EFE7D6",
        fg: "#231917",
        accent: "#7A2021",
        border: "#231917",
        muted: "#574843",
      },
      {
        id: "kelam",
        name: "Malam Gelap",
        bg: "#171416",
        fg: "#EDE6DC",
        accent: "#C97C73",
        border: "#8E7E78",
        muted: "#B8AEA7",
      },
    ],
  },
  {
    id: "kabut",
    code: "05",
    name: "Kabut",
    subtitle: "Bootleg 35mm",
    inspiration: "Nuansa shoegaze, post-punk & rilisan kaset malam",
    defaultPaperIndex: 0,
    papers: [
      {
        id: "malam",
        name: "Biru Malam",
        bg: "#131720",
        fg: "#E8ECF2",
        accent: "#7AA2D6",
        border: "#5E6B80",
        muted: "#A6B2C4",
      },
      {
        id: "kabut-abu",
        name: "Kabut Pagi",
        bg: "#D8DDE3",
        fg: "#161A20",
        accent: "#29466E",
        border: "#161A20",
        muted: "#424B57",
      },
      {
        id: "seluloid",
        name: "Seluloid Gelap",
        bg: "#1A1918",
        fg: "#EAE5DC",
        accent: "#E09F5A",
        border: "#686259",
        muted: "#B3ACA0",
      },
    ],
  },
  {
    id: "karcis",
    code: "06",
    name: "Karcis",
    subtitle: "Tiket Gig",
    inspiration: "Karcis konser sobek, papan catur & pop punk 2000an",
    defaultPaperIndex: 0,
    papers: [
      {
        id: "tiket-krem",
        name: "Kertas Karcis",
        bg: "#F3E8C8",
        fg: "#121212",
        accent: "#B51C12",
        border: "#121212",
        muted: "#4A4332",
      },
      {
        id: "putih-catur",
        name: "Putih Catur",
        bg: "#F8F7F4",
        fg: "#121212",
        accent: "#B51C12",
        border: "#121212",
        muted: "#4D4A44",
      },
      {
        id: "hijau-mint",
        name: "Tiket Kolektif",
        bg: "#CFE3D0",
        fg: "#111A12",
        accent: "#B51C12",
        border: "#111A12",
        muted: "#324534",
      },
    ],
  },
];

export const FILTERS: { id: FilterId; name: string; note: string }[] = [
  { id: "natural", name: "Asli", note: "Tanpa filter warna" },
  { id: "flash35", name: "35mm Flash", note: "Kontras kamera poket" },
  { id: "xerox", name: "Xerox B&W", note: "Hitam putih fotokopi" },
  { id: "melankoli", name: "Warm 35mm", note: "Hangat bernuansa sepia" },
  { id: "kabut", name: "Kabut", note: "Dingin redup ala shoegaze" },
  { id: "riso", name: "Risograph", note: "Duotone merah & tinta gelap" },
];

export function getEditionSpec(id: EditionId): EditionSpec {
  return EDITIONS.find((e) => e.id === id) ?? EDITIONS[0];
}

export function isValidEditionId(value: string | null): value is EditionId {
  return EDITIONS.some((e) => e.id === value);
}

export const LAYOUT_OPTIONS: { id: LayoutId; label: string; short: string }[] = [
  { id: "strip-4", label: "4-Strip Klasik", short: "4-Strip" },
  { id: "grid-2x2", label: "2x2 Kotak", short: "2x2 Grid" },
  { id: "karcis-3", label: "3-Strip Karcis", short: "3-Karcis" },
  { id: "bento", label: "Bento Grid", short: "Bento" },
];

export function getLayoutGeometry(id: LayoutId): LayoutGeometry {
  switch (id) {
    case "strip-4": {
      const width = 460;
      const pad = 28;
      const gap = 16;
      const slotW = width - pad * 2;
      const slotH = 248;
      const startY = 82;
      const slots = [0, 1, 2, 3].map((idx) => ({
        x: pad,
        y: startY + idx * (slotH + gap),
        w: slotW,
        h: slotH,
        code: `0${idx + 1}A`,
      }));
      const lastBottom = startY + 4 * slotH + 3 * gap;
      return {
        id,
        label: "4-Strip Klasik",
        slotCount: 4,
        width,
        height: lastBottom + 104,
        slots,
        headerY: 26,
        footerY: lastBottom + 24,
      };
    }

    case "grid-2x2": {
      const width = 620;
      const pad = 28;
      const gap = 16;
      const slotW = (width - pad * 2 - gap) / 2;
      const slotH = 264;
      const startY = 82;
      const slots = [
        { x: pad, y: startY, w: slotW, h: slotH, code: "01A" },
        { x: pad + slotW + gap, y: startY, w: slotW, h: slotH, code: "02A" },
        { x: pad, y: startY + slotH + gap, w: slotW, h: slotH, code: "03A" },
        {
          x: pad + slotW + gap,
          y: startY + slotH + gap,
          w: slotW,
          h: slotH,
          code: "04A",
        },
      ];
      const lastBottom = startY + slotH * 2 + gap;
      return {
        id,
        label: "2x2 Kotak",
        slotCount: 4,
        width,
        height: lastBottom + 106,
        slots,
        headerY: 26,
        footerY: lastBottom + 24,
      };
    }

    case "karcis-3": {
      const width = 500;
      const pad = 32;
      const gap = 18;
      const slotW = width - pad * 2;
      const slotH = 250;
      const startY = 92;
      const slots = [0, 1, 2].map((idx) => ({
        x: pad,
        y: startY + idx * (slotH + gap),
        w: slotW,
        h: slotH,
        code: `0${idx + 1}A`,
      }));
      const lastBottom = startY + 3 * slotH + 2 * gap;
      return {
        id,
        label: "3-Strip Karcis",
        slotCount: 3,
        width,
        height: lastBottom + 150,
        slots,
        headerY: 28,
        footerY: lastBottom + 32,
      };
    }

    case "bento": {
      const width = 620;
      const pad = 28;
      const gap = 14;
      const innerW = width - pad * 2;
      const startY = 82;
      const leftW = Math.round(innerW * 0.58);
      const rightW = innerW - leftW - gap;
      const topRowH = 440;
      const sideH = (topRowH - gap) / 2;
      const bottomRowY = startY + topRowH + gap;
      const bottomH = 190;

      const slots = [
        { x: pad, y: startY, w: leftW, h: topRowH, code: "01A" },
        { x: pad + leftW + gap, y: startY, w: rightW, h: sideH, code: "02A" },
        {
          x: pad + leftW + gap,
          y: startY + sideH + gap,
          w: rightW,
          h: sideH,
          code: "03A",
        },
        { x: pad, y: bottomRowY, w: rightW, h: bottomH, code: "04A" },
      ];

      const bentoNoteRect = {
        x: pad + rightW + gap,
        y: bottomRowY,
        w: leftW,
        h: bottomH,
      };
      const lastBottom = bottomRowY + bottomH;

      return {
        id,
        label: "Bento Grid",
        slotCount: 4,
        width,
        height: lastBottom + 88,
        slots,
        headerY: 26,
        footerY: lastBottom + 20,
        bentoNoteRect,
      };
    }
  }
}
