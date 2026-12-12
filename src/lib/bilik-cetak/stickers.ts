import type { PlacedSticker, StickerKind } from "./types";

export interface StickerCatalogItem {
  kind: StickerKind;
  name: string;
  category: "perekat" | "stempel" | "doodle" | "kata";
}

export const STICKER_PACK: StickerCatalogItem[] = [
  { kind: "duct-tape", name: "Lakban Silver", category: "perekat" },
  { kind: "masking-tape", name: "Selotip Kertas", category: "perekat" },
  { kind: "safety-pin", name: "Peniti", category: "perekat" },
  { kind: "stamp-arsip", name: "Cap ARSIP", category: "stempel" },
  { kind: "stamp-moshpit", name: "Cap MOSHPIT", category: "stempel" },
  { kind: "stamp-nocopy", name: "DO NOT COPY", category: "stempel" },
  { kind: "doodle-petir", name: "Petir", category: "doodle" },
  { kind: "doodle-bintang", name: "Bintang Tajam", category: "doodle" },
  { kind: "word-berisik", name: "BERISIK", category: "kata" },
  { kind: "word-jam2", name: "02:00 WIB", category: "kata" },
];

export function getStickerDisplayName(sticker: PlacedSticker): string {
  if (sticker.kind === "dymo-label") {
    return `Label: ${sticker.label || "NIRWAKTU"}`;
  }
  return (
    STICKER_PACK.find((item) => item.kind === sticker.kind)?.name ??
    sticker.kind
  );
}

export function drawSticker(
  ctx: CanvasRenderingContext2D,
  sticker: PlacedSticker,
  canvasWidth: number,
  canvasHeight: number,
  isSelected = false,
) {
  const px = sticker.x * canvasWidth;
  const py = sticker.y * canvasHeight;

  ctx.save();
  ctx.translate(px, py);
  ctx.rotate((sticker.rotation * Math.PI) / 180);
  ctx.scale(sticker.scale, sticker.scale);

  let boxW = 90;
  let boxH = 36;

  switch (sticker.kind) {
    case "duct-tape": {
      boxW = 108;
      boxH = 30;
      ctx.fillStyle = "rgba(182, 186, 190, 0.88)";
      ctx.beginPath();
      ctx.moveTo(-54, -15);
      ctx.lineTo(52, -14);
      ctx.lineTo(50, -5);
      ctx.lineTo(55, 4);
      ctx.lineTo(51, 15);
      ctx.lineTo(-52, 14);
      ctx.lineTo(-49, 4);
      ctx.lineTo(-55, -6);
      ctx.closePath();
      ctx.fill();

      // Subtle metallic sheen & weave lines
      ctx.strokeStyle = "rgba(255,255,255,0.45)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-48, -6);
      ctx.lineTo(48, -5);
      ctx.moveTo(-48, 5);
      ctx.lineTo(48, 6);
      ctx.stroke();

      ctx.strokeStyle = "rgba(20,20,20,0.28)";
      ctx.strokeRect(-52, -14, 104, 28);
      break;
    }

    case "masking-tape": {
      boxW = 104;
      boxH = 26;
      ctx.fillStyle = "rgba(232, 214, 162, 0.86)";
      ctx.beginPath();
      ctx.moveTo(-52, -13);
      ctx.lineTo(50, -12);
      ctx.lineTo(53, 0);
      ctx.lineTo(49, 13);
      ctx.lineTo(-51, 12);
      ctx.lineTo(-48, -1);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "rgba(95, 78, 38, 0.35)";
      ctx.lineWidth = 1;
      ctx.stroke();
      break;
    }

    case "safety-pin": {
      boxW = 86;
      boxH = 32;
      ctx.strokeStyle = "#2b2b2b";
      ctx.lineWidth = 3.2;
      ctx.lineCap = "round";
      // Top wire
      ctx.beginPath();
      ctx.moveTo(-30, -5);
      ctx.lineTo(24, -5);
      ctx.stroke();
      // Bottom wire
      ctx.beginPath();
      ctx.moveTo(-30, 5);
      ctx.lineTo(20, 5);
      ctx.stroke();
      // Spring coil
      ctx.beginPath();
      ctx.arc(-31, 0, 5.5, 0, Math.PI * 2);
      ctx.stroke();
      // Clasp head
      ctx.fillStyle = "#484848";
      ctx.fillRect(19, -9, 14, 18);
      ctx.strokeStyle = "#111111";
      ctx.lineWidth = 1.4;
      ctx.strokeRect(19, -9, 14, 18);
      break;
    }

    case "stamp-arsip":
    case "stamp-moshpit":
    case "stamp-nocopy": {
      const text =
        sticker.kind === "stamp-arsip"
          ? "ARSIP"
          : sticker.kind === "stamp-moshpit"
            ? "MOSHPIT"
            : "DO NOT COPY";
      boxW = sticker.kind === "stamp-nocopy" ? 130 : 102;
      boxH = 38;
      ctx.strokeStyle = "rgba(181, 28, 18, 0.88)";
      ctx.lineWidth = 2.6;
      ctx.strokeRect(-boxW / 2, -boxH / 2, boxW, boxH);
      ctx.lineWidth = 1;
      ctx.strokeRect(-boxW / 2 + 4, -boxH / 2 + 4, boxW - 8, boxH - 8);
      ctx.fillStyle = "rgba(181, 28, 18, 0.9)";
      ctx.font = "900 15px monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(text, 0, 1);
      break;
    }

    case "doodle-petir": {
      boxW = 52;
      boxH = 74;
      ctx.fillStyle = "#F4E409";
      ctx.strokeStyle = "#121212";
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(4, -34);
      ctx.lineTo(-18, 2);
      ctx.lineTo(-2, 2);
      ctx.lineTo(-8, 34);
      ctx.lineTo(20, -4);
      ctx.lineTo(2, -4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    }

    case "doodle-bintang": {
      boxW = 68;
      boxH = 68;
      ctx.fillStyle = "#121212";
      ctx.strokeStyle = "#FAF8F4";
      ctx.lineWidth = 2;
      ctx.beginPath();
      const spikes = 8;
      for (let i = 0; i < spikes * 2; i++) {
        const radius = i % 2 === 0 ? 30 : 11;
        const angle = (i * Math.PI) / spikes;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    }

    case "word-berisik":
    case "word-jam2": {
      const text = sticker.kind === "word-berisik" ? "BERISIK" : "02:00 WIB";
      boxW = sticker.kind === "word-berisik" ? 104 : 112;
      boxH = 34;
      ctx.fillStyle = "#FAF8F4";
      ctx.strokeStyle = "#121212";
      ctx.lineWidth = 2;
      ctx.fillRect(-boxW / 2, -boxH / 2, boxW, boxH);
      ctx.strokeRect(-boxW / 2, -boxH / 2, boxW, boxH);
      ctx.fillStyle = "#121212";
      ctx.font = "900 16px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(text, 0, 1);
      break;
    }

    case "dymo-label": {
      const labelText = (sticker.label || "NIRWAKTU").toUpperCase().slice(0, 24);
      ctx.font = "700 13px monospace";
      const measured = ctx.measureText(labelText).width;
      boxW = Math.max(76, measured + 26);
      boxH = 28;

      // Black embossed plastic tape
      ctx.fillStyle = "#141414";
      ctx.fillRect(-boxW / 2, -boxH / 2, boxW, boxH);
      ctx.strokeStyle = "#3b3b3b";
      ctx.lineWidth = 1;
      ctx.strokeRect(-boxW / 2 + 2, -boxH / 2 + 2, boxW - 4, boxH - 4);

      // Embossed white text
      ctx.fillStyle = "#FAF8F4";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(labelText, 0, 1);
      break;
    }
  }

  if (isSelected) {
    ctx.strokeStyle = "#D93829";
    ctx.lineWidth = 1.6;
    ctx.setLineDash([4, 3]);
    ctx.strokeRect(-boxW / 2 - 6, -boxH / 2 - 6, boxW + 12, boxH + 12);
    ctx.setLineDash([]);
  }

  ctx.restore();
}
