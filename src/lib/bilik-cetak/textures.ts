import type { TextureId, TextureScope } from "./types";

export interface TextureSpec {
  id: TextureId;
  code: string;
  name: string;
  defaultScope: TextureScope;
  blendMode: GlobalCompositeOperation;
}

export const TEXTURE_SPECS: TextureSpec[] = [
  {
    id: "paper-01",
    code: "Paper 01",
    name: "Folded paper",
    defaultScope: "all",
    blendMode: "multiply",
  },
  {
    id: "film-02",
    code: "Film 02",
    name: "35mm dust",
    defaultScope: "photo",
    blendMode: "screen",
  },
  {
    id: "toner-03",
    code: "Toner 03",
    name: "Xerox grit",
    defaultScope: "all",
    blendMode: "multiply",
  },
  {
    id: "burn-04",
    code: "Burn 04",
    name: "Light leak",
    defaultScope: "photo",
    blendMode: "screen",
  },
];

function createSeededRng(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

const textureCache = new Map<string, HTMLCanvasElement>();
const previewCache = new Map<string, string>();

export function getTextureSpec(id: TextureId): TextureSpec | undefined {
  return TEXTURE_SPECS.find((item) => item.id === id);
}

export function getTextureCanvas(id: TextureId): HTMLCanvasElement | null {
  if (id === "none" || typeof document === "undefined") return null;
  const cached = textureCache.get(id);
  if (cached) return cached;

  const width = 560;
  const height = 760;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  if (id === "paper-01") {
    // Neutral light grey base for multiply blend + intersecting folded paper creases
    ctx.fillStyle = "#e8e6e1";
    ctx.fillRect(0, 0, width, height);

    const rng = createSeededRng(12401);
    const img = ctx.getImageData(0, 0, width, height);
    const data = img.data;
    for (let i = 0; i < data.length; i += 4) {
      const grain = (rng() - 0.5) * 16;
      data[i] = Math.min(255, Math.max(0, data[i] + grain));
      data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + grain));
      data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + grain));
    }
    ctx.putImageData(img, 0, 0);

    // Horizontal & vertical fold creases + diagonal crinkles
    const creases = [
      { x1: 0, y1: height * 0.24, x2: width, y2: height * 0.25 },
      { x1: 0, y1: height * 0.52, x2: width, y2: height * 0.5 },
      { x1: 0, y1: height * 0.77, x2: width, y2: height * 0.79 },
      { x1: width * 0.48, y1: 0, x2: width * 0.5, y2: height },
      { x1: 0, y1: height * 0.14, x2: width, y2: height * 0.41 },
      { x1: width * 0.12, y1: 0, x2: width * 0.86, y2: height },
      { x1: width, y1: height * 0.18, x2: 0, y2: height * 0.68 },
      { x1: width * 0.82, y1: 0, x2: width * 0.16, y2: height },
      { x1: 0, y1: height * 0.86, x2: width, y2: height * 0.58 },
    ];

    creases.forEach((c, index) => {
      const dx = c.x2 - c.x1;
      const dy = c.y2 - c.y1;
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len;
      const ny = dx / len;

      // Soft shadow band along fold
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(c.x1, c.y1);
      ctx.lineTo(c.x2, c.y2);
      ctx.strokeStyle =
        index % 2 === 0 ? "rgba(45, 42, 38, 0.24)" : "rgba(45, 42, 38, 0.18)";
      ctx.lineWidth = index < 4 ? 3.5 : 2.2;
      ctx.stroke();

      // Bright bevel edge adjacent to fold
      ctx.beginPath();
      ctx.moveTo(c.x1 + nx * 2.2, c.y1 + ny * 2.2);
      ctx.lineTo(c.x2 + nx * 2.2, c.y2 + ny * 2.2);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.72)";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    });
  } else if (id === "film-02") {
    // Dark base for screen blend: bright dust specks + fine scratches + grain
    ctx.fillStyle = "#080808";
    ctx.fillRect(0, 0, width, height);
    const rng = createSeededRng(3502);

    for (let i = 0; i < 4200; i++) {
      const x = rng() * width;
      const y = rng() * height;
      const alpha = rng() * 0.18;
      const size = rng() > 0.92 ? 2 : 1;
      ctx.fillStyle = `rgba(245, 240, 232, ${alpha.toFixed(3)})`;
      ctx.fillRect(x, y, size, size);
    }

    // Fine emulsion dust specks
    for (let i = 0; i < 65; i++) {
      const x = rng() * width;
      const y = rng() * height;
      const r = 0.8 + rng() * 2.1;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 250, 242, ${(0.25 + rng() * 0.45).toFixed(2)})`;
      ctx.fill();
    }

    // Subtle vertical/diagonal film hairlines
    for (let i = 0; i < 14; i++) {
      const x = rng() * width;
      const y = rng() * height;
      const len = 18 + rng() * 90;
      const angle = (rng() - 0.5) * 0.5 + Math.PI / 2;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.cos(angle) * len, y + Math.sin(angle) * len);
      ctx.strokeStyle = `rgba(255, 255, 255, ${(0.18 + rng() * 0.25).toFixed(2)})`;
      ctx.lineWidth = 0.9;
      ctx.stroke();
    }
  } else if (id === "toner-03") {
    // Light neutral base for multiply blend: photocopy toner speckles + halftone grid
    ctx.fillStyle = "#ededeb";
    ctx.fillRect(0, 0, width, height);
    const rng = createSeededRng(80803);

    // Subtle halftone dots
    ctx.fillStyle = "rgba(18, 18, 18, 0.14)";
    for (let y = 0; y < height; y += 7) {
      for (let x = (y % 14 === 0 ? 0 : 3.5); x < width; x += 7) {
        if (rng() > 0.25) {
          ctx.fillRect(x, y, 1.5, 1.5);
        }
      }
    }

    // Heavy toner noise speckles & vertical copier roller streaks
    for (let i = 0; i < 3200; i++) {
      const x = rng() * width;
      const y = rng() * height;
      const size = rng() > 0.9 ? 2.5 : 1.2;
      ctx.fillStyle = `rgba(18, 18, 18, ${(0.12 + rng() * 0.38).toFixed(2)})`;
      ctx.fillRect(x, y, size, size);
    }

    for (let i = 0; i < 8; i++) {
      const x = rng() * width;
      ctx.fillStyle = "rgba(18, 18, 18, 0.08)";
      ctx.fillRect(x, 0, 1 + rng() * 2, height);
    }
  } else if (id === "burn-04") {
    // Black base for screen blend: organic warm crimson & amber edge light leak
    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, width, height);

    const g1 = ctx.createRadialGradient(
      width * 0.08,
      height * 0.22,
      10,
      width * 0.12,
      height * 0.25,
      width * 0.85,
    );
    g1.addColorStop(0, "rgba(255, 132, 42, 0.95)");
    g1.addColorStop(0.35, "rgba(217, 56, 41, 0.65)");
    g1.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, width, height);

    const g2 = ctx.createRadialGradient(
      width * 0.95,
      height * 0.82,
      10,
      width * 0.9,
      height * 0.8,
      width * 0.72,
    );
    g2.addColorStop(0, "rgba(244, 196, 65, 0.85)");
    g2.addColorStop(0.42, "rgba(196, 42, 32, 0.45)");
    g2.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, width, height);
  }

  textureCache.set(id, canvas);
  return canvas;
}

export function getTexturePreviewDataUrl(id: TextureId): string {
  if (id === "none" || typeof document === "undefined") return "";
  const existing = previewCache.get(id);
  if (existing) return existing;

  const source = getTextureCanvas(id);
  if (!source) return "";

  const thumb = document.createElement("canvas");
  thumb.width = 220;
  thumb.height = 140;
  const ctx = thumb.getContext("2d");
  if (!ctx) return "";

  // Render grayscale specimen card preview matching Paper 124 look
  ctx.fillStyle = id === "film-02" || id === "burn-04" ? "#262523" : "#d8d6d0";
  ctx.fillRect(0, 0, thumb.width, thumb.height);
  ctx.drawImage(source, 0, 0, source.width, 360, 0, 0, thumb.width, thumb.height);

  // Convert specimen thumbnail to balanced monochrome specimen tone
  const img = ctx.getImageData(0, 0, thumb.width, thumb.height);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const lum = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
    const mapped =
      id === "film-02" || id === "burn-04"
        ? Math.min(240, 68 + lum * 0.75)
        : Math.max(40, Math.min(235, lum * 0.92));
    d[i] = mapped;
    d[i + 1] = mapped;
    d[i + 2] = mapped;
  }
  ctx.putImageData(img, 0, 0);

  const url = thumb.toDataURL("image/png");
  previewCache.set(id, url);
  return url;
}
