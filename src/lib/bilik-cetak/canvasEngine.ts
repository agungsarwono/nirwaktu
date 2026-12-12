import { getEditionSpec, getLayoutGeometry } from "./editions";
import { drawSticker } from "./stickers";
import { getTextureCanvas, getTextureSpec } from "./textures";
import type {
  BilikCetakState,
  FilterId,
  PaperVariant,
  PhotoSlot,
} from "./types";

export function formatArchiveCode(num: number): string {
  return `#${String(Math.max(1, num)).padStart(3, "0")}`;
}

export function formatFooterDate(date = new Date()): string {
  const dd = String(date.getDate()).padStart(2, "0");
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const yy = String(date.getFullYear()).slice(-2);
  return `${dd}.${mm}.${yy}`;
}

export function formatAnalogDateStamp(date = new Date()): string {
  const yy = String(date.getFullYear()).slice(-2);
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  return `'${yy} ${mm} ${dd}`;
}

function clampByte(val: number): number {
  return val < 0 ? 0 : val > 255 ? 255 : val;
}

function applyPixelFilter(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  filter: FilterId,
) {
  if (filter === "natural") return;
  const img = ctx.getImageData(0, 0, w, h);
  const d = img.data;

  for (let i = 0; i < d.length; i += 4) {
    let r = d[i];
    let g = d[i + 1];
    let b = d[i + 2];

    if (filter === "flash35") {
      // High-contrast direct flash with subtle warm/green film cast
      r = clampByte((r - 128) * 1.24 + 132);
      g = clampByte((g - 128) * 1.22 + 131);
      b = clampByte((b - 128) * 1.18 + 122);
    } else if (filter === "xerox") {
      // Hard photocopy B&W
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      const contrast = clampByte((lum - 126) * 1.65 + 128);
      r = g = b = contrast;
    } else if (filter === "melankoli") {
      // Warm theatrical sepia film
      const nr = r * 0.42 + g * 0.62 + b * 0.16;
      const ng = r * 0.32 + g * 0.54 + b * 0.14;
      const nb = r * 0.22 + g * 0.4 + b * 0.12;
      r = clampByte((nr - 128) * 1.1 + 132);
      g = clampByte((ng - 128) * 1.06 + 126);
      b = clampByte((nb - 128) * 1.04 + 118);
    } else if (filter === "kabut") {
      // Cool low-key shoegaze haze
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      r = clampByte(r * 0.62 + lum * 0.28 + 10);
      g = clampByte(g * 0.68 + lum * 0.28 + 14);
      b = clampByte(b * 0.8 + lum * 0.24 + 26);
    } else if (filter === "riso") {
      // Risograph 2-ink duotone: deep ink shadows -> crimson highlights
      const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
      const cLum = Math.min(1, Math.max(0, (lum - 0.5) * 1.25 + 0.5));
      r = clampByte(24 + cLum * 204);
      g = clampByte(18 + cLum * 72);
      b = clampByte(22 + cLum * 54);
    }

    d[i] = r;
    d[i + 1] = g;
    d[i + 2] = b;
  }

  ctx.putImageData(img, 0, 0);
}

function drawSlotPhoto(
  targetCtx: CanvasRenderingContext2D,
  slot: PhotoSlot | null,
  rect: { x: number; y: number; w: number; h: number; code: string },
  imgEl: HTMLImageElement | undefined,
  filter: FilterId,
  paper: PaperVariant,
  showDateStamp: boolean,
  scale: number,
) {
  const sx = rect.x * scale;
  const sy = rect.y * scale;
  const sw = Math.round(rect.w * scale);
  const sh = Math.round(rect.h * scale);

  targetCtx.save();
  targetCtx.beginPath();
  targetCtx.rect(sx, sy, sw, sh);
  targetCtx.clip();

  if (!slot || !imgEl || !imgEl.complete || imgEl.naturalWidth === 0) {
    // Empty viewfinder placeholder
    targetCtx.fillStyle =
      paper.bg === "#121212" || paper.bg === "#141413" || paper.bg === "#131720"
        ? "#1e1e1c"
        : "#e5e0d5";
    targetCtx.fillRect(sx, sy, sw, sh);

    targetCtx.strokeStyle = paper.muted;
    targetCtx.lineWidth = Math.max(1, scale * 0.8);
    targetCtx.setLineDash([6 * scale, 5 * scale]);
    targetCtx.strokeRect(sx + 6 * scale, sy + 6 * scale, sw - 12 * scale, sh - 12 * scale);
    targetCtx.setLineDash([]);

    targetCtx.fillStyle = paper.muted;
    targetCtx.font = `700 ${Math.round(13 * scale)}px monospace`;
    targetCtx.textAlign = "center";
    targetCtx.textBaseline = "middle";
    targetCtx.fillText(`SLOT ${rect.code}`, sx + sw / 2, sy + sh / 2);
    targetCtx.restore();
    return;
  }

  // Render slot into an offscreen buffer so pixel filter never affects frame
  const off = document.createElement("canvas");
  off.width = sw;
  off.height = sh;
  const offCtx = off.getContext("2d");
  if (offCtx) {
    const iw = imgEl.naturalWidth;
    const ih = imgEl.naturalHeight;
    const coverScale = Math.max(sw / iw, sh / ih) * slot.zoom;
    const drawW = iw * coverScale;
    const drawH = ih * coverScale;
    const maxPanX = Math.max(0, (drawW - sw) / 2);
    const maxPanY = Math.max(0, (drawH - sh) / 2);
    const dx = (sw - drawW) / 2 + slot.offsetX * maxPanX;
    const dy = (sh - drawH) / 2 + slot.offsetY * maxPanY;

    offCtx.drawImage(imgEl, dx, dy, drawW, drawH);
    applyPixelFilter(offCtx, sw, sh, filter);
    targetCtx.drawImage(off, sx, sy);
  }

  // Optional 90s analog orange date stamp
  if (showDateStamp) {
    const stamp = formatAnalogDateStamp();
    targetCtx.fillStyle = "rgba(255, 118, 28, 0.92)";
    targetCtx.font = `700 ${Math.round(12 * scale)}px monospace`;
    targetCtx.textAlign = "right";
    targetCtx.textBaseline = "bottom";
    targetCtx.fillText(stamp, sx + sw - 10 * scale, sy + sh - 8 * scale);
  }

  targetCtx.restore();

  // Sharp slot border
  targetCtx.strokeStyle = paper.border;
  targetCtx.lineWidth = Math.max(1.5, 1.5 * scale);
  targetCtx.strokeRect(sx, sy, sw, sh);
}

function drawEditionFrameDetails(
  ctx: CanvasRenderingContext2D,
  state: BilikCetakState,
  paper: PaperVariant,
  scale: number,
) {
  const geom = getLayoutGeometry(state.layout);
  const w = geom.width * scale;
  const h = geom.height * scale;

  // Base paper background
  ctx.fillStyle = paper.bg;
  ctx.fillRect(0, 0, w, h);

  // Outer frame border
  ctx.strokeStyle = paper.border;
  ctx.lineWidth = 3 * scale;
  ctx.strokeRect(1.5 * scale, 1.5 * scale, w - 3 * scale, h - 3 * scale);

  if (state.edition === "zine") {
    // Registration marks + inner dashed zine trim
    ctx.strokeStyle = paper.border;
    ctx.lineWidth = 1.2 * scale;
    ctx.strokeRect(10 * scale, 10 * scale, w - 20 * scale, h - 20 * scale);
  } else if (state.edition === "manifesto") {
    // Bold top/bottom manifesto bar
    ctx.fillStyle = paper.accent;
    ctx.fillRect(14 * scale, 12 * scale, w - 28 * scale, 6 * scale);
    ctx.fillRect(14 * scale, h - 18 * scale, w - 28 * scale, 6 * scale);
  } else if (state.edition === "distorsi") {
    // Brutalist top redaction bar & side markers
    ctx.fillStyle = paper.accent;
    ctx.fillRect(0, 0, w, 12 * scale);
    ctx.fillStyle = paper.fg;
    ctx.fillRect(14 * scale, h - 20 * scale, 88 * scale, 8 * scale);
  } else if (state.edition === "melankoli") {
    // Thin double hairline theatrical frame
    ctx.strokeStyle = paper.border;
    ctx.lineWidth = 1 * scale;
    ctx.strokeRect(12 * scale, 12 * scale, w - 24 * scale, h - 24 * scale);
    ctx.strokeRect(16 * scale, 16 * scale, w - 32 * scale, h - 32 * scale);
  } else if (state.edition === "kabut") {
    // Film negative sprocket holes along left & right edges
    ctx.fillStyle = paper.border;
    const holeW = 7 * scale;
    const holeH = 12 * scale;
    for (let y = 26 * scale; y < h - 26 * scale; y += 26 * scale) {
      ctx.fillRect(7 * scale, y, holeW, holeH);
      ctx.fillRect(w - 7 * scale - holeW, y, holeW, holeH);
    }
  } else if (state.edition === "karcis") {
    // Checkered header/footer edge + ticket perforation notches
    const cell = 12 * scale;
    const cols = Math.floor((w - 24 * scale) / cell);
    for (let c = 0; c < cols; c++) {
      ctx.fillStyle = c % 2 === 0 ? paper.border : "transparent";
      ctx.fillRect(12 * scale + c * cell, 8 * scale, cell, 8 * scale);
    }
    // Perforated notches on left & right near footer
    const notchY = (geom.footerY - 10) * scale;
    ctx.fillStyle = "#121212";
    ctx.beginPath();
    ctx.arc(0, notchY, 10 * scale, -Math.PI / 2, Math.PI / 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(w, notchY, 10 * scale, Math.PI / 2, (Math.PI * 3) / 2);
    ctx.fill();

    ctx.strokeStyle = paper.muted;
    ctx.lineWidth = 1 * scale;
    ctx.setLineDash([4 * scale, 4 * scale]);
    ctx.beginPath();
    ctx.moveTo(18 * scale, notchY);
    ctx.lineTo(w - 18 * scale, notchY);
    ctx.stroke();
    ctx.setLineDash([]);
  }
}

function drawBarcode(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string,
  scale: number,
) {
  ctx.fillStyle = color;
  const pattern = [2, 1, 3, 1, 1, 2, 4, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2, 1];
  let cx = x;
  let idx = 0;
  while (cx < x + w) {
    const barW = pattern[idx % pattern.length] * 1.4 * scale;
    if (idx % 2 === 0 && cx + barW <= x + w) {
      ctx.fillRect(cx, y, barW, h);
    }
    cx += barW + 1.2 * scale;
    idx++;
  }
}

export function renderStripToCanvas(
  canvas: HTMLCanvasElement,
  state: BilikCetakState,
  imageMap: Record<string, HTMLImageElement>,
  options: { scale?: number; selectedStickerId?: string | null } = {},
) {
  const scale = options.scale ?? 2;
  const geom = getLayoutGeometry(state.layout);
  const edition = getEditionSpec(state.edition);
  const paper = edition.papers[state.paperIndex] ?? edition.papers[0];

  const targetW = Math.round(geom.width * scale);
  const targetH = Math.round(geom.height * scale);
  if (canvas.width !== targetW || canvas.height !== targetH) {
    canvas.width = targetW;
    canvas.height = targetH;
  }

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  drawEditionFrameDetails(ctx, state, paper, scale);

  // Top Header Strip Typography
  const padX = state.layout === "karcis-3" ? 32 : 28;
  ctx.fillStyle = paper.fg;
  ctx.font = `900 ${Math.round(20 * scale)}px sans-serif`;
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillText("NIRWAKTU", padX * scale, geom.headerY * scale);

  ctx.fillStyle = paper.accent;
  ctx.font = `700 ${Math.round(11 * scale)}px monospace`;
  ctx.textAlign = "right";
  ctx.fillText(
    `EDISI ${edition.code} / ${edition.name.toUpperCase()}`,
    (geom.width - padX) * scale,
    (geom.headerY + 5) * scale,
  );

  // Thin rule under header
  ctx.strokeStyle = paper.border;
  ctx.lineWidth = 1.5 * scale;
  ctx.beginPath();
  ctx.moveTo(padX * scale, (geom.headerY + 34) * scale);
  ctx.lineTo((geom.width - padX) * scale, (geom.headerY + 34) * scale);
  ctx.stroke();

  // Draw Photo Slots
  geom.slots.forEach((slotRect, idx) => {
    const slotData = state.slots[idx] ?? null;
    const imgEl = slotData ? imageMap[slotData.src] : undefined;
    drawSlotPhoto(
      ctx,
      slotData,
      slotRect,
      imgEl,
      state.filter,
      paper,
      state.showDateStamp,
      scale,
    );
  });

  // Bento Grid dedicated editorial note block
  if (geom.bentoNoteRect) {
    const nr = geom.bentoNoteRect;
    ctx.save();
    ctx.strokeStyle = paper.border;
    ctx.lineWidth = 1.5 * scale;
    ctx.strokeRect(nr.x * scale, nr.y * scale, nr.w * scale, nr.h * scale);

    ctx.fillStyle = paper.accent;
    ctx.font = `900 ${Math.round(12 * scale)}px monospace`;
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText(
      `ARSIP ${formatArchiveCode(state.archiveNumber)}`,
      (nr.x + 14) * scale,
      (nr.y + 14) * scale,
    );

    ctx.fillStyle = paper.fg;
    ctx.font = `800 ${Math.round(17 * scale)}px sans-serif`;
    ctx.fillText(
      edition.subtitle.toUpperCase(),
      (nr.x + 14) * scale,
      (nr.y + 42) * scale,
    );

    const noteLine = state.caption.trim() || "SIMPAN MALAM INI";
    ctx.fillStyle = paper.muted;
    ctx.font = `600 ${Math.round(12 * scale)}px monospace`;
    ctx.fillText(
      noteLine.slice(0, 28),
      (nr.x + 14) * scale,
      (nr.y + 74) * scale,
    );

    drawBarcode(
      ctx,
      (nr.x + 14) * scale,
      (nr.y + nr.h - 46) * scale,
      (nr.w - 28) * scale,
      28 * scale,
      paper.fg,
      scale,
    );
    ctx.restore();
  }

  // Texture Overlay
  if (state.texture !== "none" && state.textureIntensity > 0) {
    const texCanvas = getTextureCanvas(state.texture);
    const texSpec = getTextureSpec(state.texture);
    if (texCanvas && texSpec) {
      const alpha = Math.min(1, Math.max(0, state.textureIntensity / 100));
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.globalCompositeOperation = texSpec.blendMode;

      if (state.textureScope === "photo") {
        geom.slots.forEach((slotRect) => {
          ctx.save();
          ctx.beginPath();
          ctx.rect(
            slotRect.x * scale,
            slotRect.y * scale,
            slotRect.w * scale,
            slotRect.h * scale,
          );
          ctx.clip();
          ctx.drawImage(
            texCanvas,
            slotRect.x * scale,
            slotRect.y * scale,
            slotRect.w * scale,
            slotRect.h * scale,
          );
          ctx.restore();
        });
      } else {
        ctx.drawImage(texCanvas, 0, 0, targetW, targetH);
      }
      ctx.restore();
    }
  }

  // Footer Typography
  const footerY = geom.footerY * scale;
  const userCaption = state.caption.trim();
  const datePart = state.showFooterDate ? formatFooterDate() : "";
  const archivePart = formatArchiveCode(state.archiveNumber);

  ctx.fillStyle = paper.fg;
  ctx.font = `800 ${Math.round(14 * scale)}px sans-serif`;
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillText(
    (userCaption || edition.subtitle).toUpperCase().slice(0, 34),
    padX * scale,
    footerY,
  );

  ctx.fillStyle = paper.muted;
  ctx.font = `500 ${Math.round(11 * scale)}px monospace`;
  const metaRight = [datePart, archivePart].filter(Boolean).join(" / ");
  ctx.textAlign = "left";
  ctx.fillText(
    `NIRWAKTU / JASKIDING.XYZ${metaRight ? ` (${metaRight})` : ""}`,
    padX * scale,
    footerY + 24 * scale,
  );

  if (state.layout === "karcis-3") {
    drawBarcode(
      ctx,
      padX * scale,
      footerY + 54 * scale,
      (geom.width - padX * 2) * scale,
      36 * scale,
      paper.fg,
      scale,
    );
  }

  // Placed Stickers (drawn on top of frame & texture, like real stickers pasted on print)
  state.stickers.forEach((sticker) => {
    drawSticker(
      ctx,
      sticker,
      targetW,
      targetH,
      options.selectedStickerId === sticker.id,
    );
  });
}

export function renderStoryToCanvas(
  stripCanvas: HTMLCanvasElement,
  paper: PaperVariant,
): HTMLCanvasElement {
  const story = document.createElement("canvas");
  story.width = 1080;
  story.height = 1920;
  const ctx = story.getContext("2d");
  if (!ctx) return story;

  // Textured dark studio paper backdrop for IG Story 9:16
  ctx.fillStyle = "#161513";
  ctx.fillRect(0, 0, story.width, story.height);

  const paperTex = getTextureCanvas("paper-01");
  if (paperTex) {
    ctx.save();
    ctx.globalAlpha = 0.25;
    ctx.globalCompositeOperation = "overlay";
    ctx.drawImage(paperTex, 0, 0, story.width, story.height);
    ctx.restore();
  }

  // Fit strip cleanly in center with generous breathing room
  const maxW = 840;
  const maxH = 1540;
  const ratio = Math.min(maxW / stripCanvas.width, maxH / stripCanvas.height);
  const drawW = Math.round(stripCanvas.width * ratio);
  const drawH = Math.round(stripCanvas.height * ratio);
  const dx = Math.round((story.width - drawW) / 2);
  const dy = Math.round((story.height - drawH) / 2) - 24;

  ctx.save();
  ctx.shadowColor = "rgba(0, 0, 0, 0.55)";
  ctx.shadowBlur = 32;
  ctx.shadowOffsetY = 16;
  ctx.drawImage(stripCanvas, dx, dy, drawW, drawH);
  ctx.restore();

  // Subtle accent tag at bottom
  ctx.fillStyle = paper.accent;
  ctx.fillRect(Math.round(story.width / 2 - 24), story.height - 110, 48, 3);
  ctx.fillStyle = "#E6E1D6";
  ctx.font = "600 22px monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("NIRWAKTU / JASKIDING.XYZ", story.width / 2, story.height - 76);

  return story;
}

export function playShutterSound() {
  if (typeof window === "undefined") return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const bufferSize = ctx.sampleRate * 0.06;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 1800;

    const gain = ctx.createGain();
    gain.gain.value = 0.25;

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start();
    noise.onended = () => {
      ctx.close().catch(() => {});
    };
  } catch {
    // Ignore audio context restrictions
  }
}
