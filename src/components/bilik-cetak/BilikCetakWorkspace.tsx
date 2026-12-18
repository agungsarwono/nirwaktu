"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { useSearchParams } from "next/navigation";
import {
  CameraIcon,
  DownloadIcon,
  FlipIcon,
  MinusIcon,
  PlusIcon,
  RefreshIcon,
  RotateCcwIcon,
  RotateCwIcon,
  TrashIcon,
  UploadIcon,
  VolumeOffIcon,
  VolumeOnIcon,
} from "@/components/Icons";
import {
  formatArchiveCode,
  playShutterSound,
  renderStoryToCanvas,
  renderStripToCanvas,
} from "@/lib/bilik-cetak/canvasEngine";
import {
  EDITIONS,
  FILTERS,
  getEditionSpec,
  getLayoutGeometry,
  isValidEditionId,
  LAYOUT_OPTIONS,
} from "@/lib/bilik-cetak/editions";
import {
  getStickerDisplayName,
  STICKER_PACK,
} from "@/lib/bilik-cetak/stickers";
import {
  getTexturePreviewDataUrl,
  TEXTURE_SPECS,
} from "@/lib/bilik-cetak/textures";
import type {
  BilikCetakState,
  EditionId,
  FilterId,
  LayoutId,
  PhotoSlot,
  PlacedSticker,
  StickerKind,
  TextureId,
  TextureScope,
} from "@/lib/bilik-cetak/types";

type SourceMode = "camera" | "upload";
type MobileTab = "foto" | "frame" | "tekstur" | "stiker";
type CountdownOption = 0 | 3 | 5;

const INITIAL_SLOTS: (PhotoSlot | null)[] = [null, null, null, null];

export function BilikCetakWorkspace() {
  const searchParams = useSearchParams();
  const initialEditionParam = searchParams.get("edisi");
  const initialEdition: EditionId = isValidEditionId(initialEditionParam)
    ? initialEditionParam
    : "zine";

  const [state, setState] = useState<BilikCetakState>({
    layout: "strip-4",
    edition: initialEdition,
    paperIndex: 0,
    filter: "flash35",
    texture: "paper-01",
    textureIntensity: 45,
    textureScope: "all",
    showDateStamp: false,
    showFooterDate: true,
    caption: "",
    archiveNumber: 1,
    slots: INITIAL_SLOTS,
    stickers: [],
  });

  const [prevEdisiParam, setPrevEdisiParam] = useState<string | null>(
    initialEditionParam,
  );
  const edisiParam = searchParams.get("edisi");
  if (edisiParam !== prevEdisiParam) {
    setPrevEdisiParam(edisiParam);
    if (isValidEditionId(edisiParam)) {
      setState((prev) => ({
        ...prev,
        edition: edisiParam,
        paperIndex: getEditionSpec(edisiParam).defaultPaperIndex,
      }));
    }
  }

  const [sourceMode, setSourceMode] = useState<SourceMode>("camera");
  const [mobileTab, setMobileTab] = useState<MobileTab>("foto");
  const [selectedSlotIdx, setSelectedSlotIdx] = useState<number>(0);
  const [selectedStickerId, setSelectedStickerId] = useState<string | null>(
    null,
  );
  const [dymoText, setDymoText] = useState<string>("");
  const [printPulseKey, setPrintPulseKey] = useState<number>(0);
  const [exportNotice, setExportNotice] = useState<string>("");

  // Camera state
  const [cameraStatus, setCameraStatus] = useState<
    "idle" | "loading" | "ready" | "error"
  >("idle");
  const [cameraError, setCameraError] = useState<string>("");
  const [mirrorCamera, setMirrorCamera] = useState<boolean>(true);
  const [countdownSec, setCountdownSec] = useState<CountdownOption>(3);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [activeCountdown, setActiveCountdown] = useState<number | null>(null);
  const [isAutoShooting, setIsAutoShooting] = useState<boolean>(false);
  const [flashActive, setFlashActive] = useState<boolean>(false);

  // Texture specimen thumbnail previews (generated client-side)
  const isClient = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const texturePreviews = useMemo(() => {
    if (!isClient) return {} as Record<string, string>;
    const map: Record<string, string> = {};
    TEXTURE_SPECS.forEach((spec) => {
      map[spec.id] = getTexturePreviewDataUrl(spec.id);
    });
    return map;
  }, [isClient]);

  // Refs
  const previewCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const imageCacheRef = useRef<Record<string, HTMLImageElement>>({});
  const objectUrlsRef = useRef<Set<string>>(new Set());
  const singleUploadInputRef = useRef<HTMLInputElement | null>(null);
  const multiUploadInputRef = useRef<HTMLInputElement | null>(null);
  const uploadTargetIdxRef = useRef<number>(0);
  const draggingStickerRef = useRef<{
    id: string;
    offsetX: number;
    offsetY: number;
  } | null>(null);
  const autoShootCancelRef = useRef<boolean>(false);
  const stickerSeqRef = useRef<number>(0);

  const geom = useMemo(() => getLayoutGeometry(state.layout), [state.layout]);
  const editionSpec = useMemo(
    () => getEditionSpec(state.edition),
    [state.edition],
  );
  const currentPaper =
    editionSpec.papers[state.paperIndex] ?? editionSpec.papers[0];

  const activeSlots = state.slots.slice(0, geom.slotCount);
  const filledCount = activeSlots.filter(Boolean).length;

  // Cleanup camera stream and object URLs on unmount
  const stopCamera = useCallback(() => {
    autoShootCancelRef.current = true;
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setCameraStatus("idle");
    setIsAutoShooting(false);
    setActiveCountdown(null);
  }, []);

  useEffect(() => {
    const urls = objectUrlsRef.current;
    return () => {
      stopCamera();
      urls.forEach((url) => URL.revokeObjectURL(url));
      urls.clear();
    };
  }, [stopCamera]);

  // Attach stream when video element mounts
  useEffect(() => {
    if (cameraStatus === "ready" && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
      videoRef.current.play().catch(() => {});
    }
  }, [cameraStatus, sourceMode]);

  const startCamera = useCallback(async () => {
    if (
      typeof navigator === "undefined" ||
      !navigator.mediaDevices?.getUserMedia
    ) {
      setCameraStatus("error");
      setCameraError(
        "Browser ini tidak mendukung akses kamera langsung. Kamu tetap bisa memakai Upload Galeri.",
      );
      return;
    }

    setCameraStatus("loading");
    setCameraError("");

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "user",
          width: { ideal: 1280 },
          height: { ideal: 960 },
        },
        audio: false,
      });
      streamRef.current = stream;
      setCameraStatus("ready");
    } catch {
      setCameraStatus("error");
      setCameraError(
        "Izin kamera ditolak atau perangkat kamera tidak ditemukan. Aktifkan izin di browser atau lanjutkan lewat Upload Galeri.",
      );
    }
  }, []);

  // Render preview canvas whenever state or loaded images change
  const redrawPreview = useCallback(() => {
    const canvas = previewCanvasRef.current;
    if (!canvas) return;
    renderStripToCanvas(canvas, state, imageCacheRef.current, {
      scale: 2,
      selectedStickerId,
    });
  }, [state, selectedStickerId]);

  useEffect(() => {
    // Load any missing slot images into imageCacheRef
    let cancelled = false;
    const sourcesToLoad = state.slots
      .filter((s): s is PhotoSlot => Boolean(s))
      .map((s) => s.src)
      .filter((src) => !imageCacheRef.current[src]);

    if (sourcesToLoad.length === 0) {
      redrawPreview();
      return;
    }

    sourcesToLoad.forEach((src) => {
      const img = new Image();
      img.onload = () => {
        imageCacheRef.current[src] = img;
        if (!cancelled) redrawPreview();
      };
      img.src = src;
    });

    return () => {
      cancelled = true;
    };
  }, [state.slots, redrawPreview]);

  useEffect(() => {
    redrawPreview();
  }, [redrawPreview]);

  const setSlotPhoto = useCallback(
    (index: number, src: string, isObjectUrl = false) => {
      if (isObjectUrl) {
        objectUrlsRef.current.add(src);
      }
      setState((prev) => {
        const nextSlots = [...prev.slots];
        const previous = nextSlots[index];
        if (previous?.isObjectUrl && previous.src !== src) {
          URL.revokeObjectURL(previous.src);
          objectUrlsRef.current.delete(previous.src);
          delete imageCacheRef.current[previous.src];
        }
        nextSlots[index] = {
          src,
          offsetX: 0,
          offsetY: 0,
          zoom: 1,
          isObjectUrl,
        };
        return { ...prev, slots: nextSlots };
      });
    },
    [],
  );

  const clearSlot = useCallback((index: number) => {
    setState((prev) => {
      const nextSlots = [...prev.slots];
      const existing = nextSlots[index];
      if (existing?.isObjectUrl) {
        URL.revokeObjectURL(existing.src);
        objectUrlsRef.current.delete(existing.src);
        delete imageCacheRef.current[existing.src];
      }
      nextSlots[index] = null;
      return { ...prev, slots: nextSlots };
    });
  }, []);

  const captureFromVideo = useCallback(
    (slotIndex: number) => {
      const video = videoRef.current;
      if (!video || video.videoWidth === 0 || video.videoHeight === 0) return;

      const capCanvas = document.createElement("canvas");
      capCanvas.width = video.videoWidth;
      capCanvas.height = video.videoHeight;
      const capCtx = capCanvas.getContext("2d");
      if (!capCtx) return;

      if (mirrorCamera) {
        capCtx.translate(capCanvas.width, 0);
        capCtx.scale(-1, 1);
      }
      capCtx.drawImage(video, 0, 0, capCanvas.width, capCanvas.height);

      if (soundEnabled) {
        playShutterSound();
      }
      setFlashActive(true);
      window.setTimeout(() => setFlashActive(false), 160);

      const dataUrl = capCanvas.toDataURL("image/jpeg", 0.92);
      setSlotPhoto(slotIndex, dataUrl, false);
    },
    [mirrorCamera, soundEnabled, setSlotPhoto],
  );

  const runCountdown = (seconds: number): Promise<boolean> => {
    return new Promise((resolve) => {
      if (seconds <= 0) {
        resolve(true);
        return;
      }
      let remaining = seconds;
      setActiveCountdown(remaining);
      const timer = window.setInterval(() => {
        if (autoShootCancelRef.current) {
          window.clearInterval(timer);
          setActiveCountdown(null);
          resolve(false);
          return;
        }
        remaining -= 1;
        if (remaining <= 0) {
          window.clearInterval(timer);
          setActiveCountdown(null);
          resolve(true);
        } else {
          setActiveCountdown(remaining);
        }
      }, 1000);
    });
  };

  const handleCaptureSingleSlot = async (targetIdx = selectedSlotIdx) => {
    if (cameraStatus !== "ready" || isAutoShooting) return;
    autoShootCancelRef.current = false;
    setIsAutoShooting(true);
    const ok = await runCountdown(countdownSec);
    if (ok && !autoShootCancelRef.current) {
      captureFromVideo(targetIdx);
      const nextEmpty = state.slots
        .slice(0, geom.slotCount)
        .findIndex((s, i) => i !== targetIdx && s === null);
      if (nextEmpty !== -1) {
        setSelectedSlotIdx(nextEmpty);
      }
    }
    setIsAutoShooting(false);
  };

  const handleAutoSession = async () => {
    if (cameraStatus !== "ready" || isAutoShooting) return;
    autoShootCancelRef.current = false;
    setIsAutoShooting(true);

    const targets: number[] = [];
    for (let i = 0; i < geom.slotCount; i++) {
      if (!state.slots[i]) targets.push(i);
    }
    if (targets.length === 0) {
      for (let i = 0; i < geom.slotCount; i++) targets.push(i);
    }

    const waitSec = countdownSec === 0 ? 3 : countdownSec;
    for (const idx of targets) {
      if (autoShootCancelRef.current) break;
      setSelectedSlotIdx(idx);
      const ok = await runCountdown(waitSec);
      if (!ok || autoShootCancelRef.current) break;
      captureFromVideo(idx);
    }

    setIsAutoShooting(false);
    setActiveCountdown(null);
  };

  const handleSingleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    const url = URL.createObjectURL(file);
    setSlotPhoto(uploadTargetIdxRef.current, url, true);
  };

  const handleMultiFileChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const files = Array.from(event.target.files ?? []);
    event.target.value = "";
    if (files.length === 0) return;

    const emptyIndices: number[] = [];
    for (let i = 0; i < geom.slotCount; i++) {
      if (!state.slots[i]) emptyIndices.push(i);
    }
    const targetIndices =
      emptyIndices.length > 0
        ? emptyIndices
        : Array.from({ length: geom.slotCount }, (_, i) => i);

    files.slice(0, targetIndices.length).forEach((file, i) => {
      const url = URL.createObjectURL(file);
      setSlotPhoto(targetIndices[i], url, true);
    });
  };

  const updateSelectedSlotAdjust = (
    patch: Partial<Pick<PhotoSlot, "offsetX" | "offsetY" | "zoom">>,
  ) => {
    setState((prev) => {
      const nextSlots = [...prev.slots];
      const slot = nextSlots[selectedSlotIdx];
      if (!slot) return prev;
      nextSlots[selectedSlotIdx] = { ...slot, ...patch };
      return { ...prev, slots: nextSlots };
    });
  };

  // Stickers
  const addSticker = (kind: StickerKind, customLabel?: string) => {
    stickerSeqRef.current += 1;
    const id = `stk-${stickerSeqRef.current}`;
    const newSticker: PlacedSticker = {
      id,
      kind,
      label: customLabel,
      x: 0.5,
      y: 0.45,
      scale: 1,
      rotation: kind.startsWith("stamp-") ? -8 : 0,
    };
    setState((prev) => ({
      ...prev,
      stickers: [...prev.stickers, newSticker],
    }));
    setSelectedStickerId(id);
  };

  const handleAddDymo = (event: React.FormEvent) => {
    event.preventDefault();
    const cleaned = dymoText.trim().slice(0, 24);
    if (!cleaned) return;
    addSticker("dymo-label", cleaned);
    setDymoText("");
  };

  const updateSelectedSticker = (
    patch: Partial<Pick<PlacedSticker, "x" | "y" | "scale" | "rotation">>,
  ) => {
    if (!selectedStickerId) return;
    setState((prev) => ({
      ...prev,
      stickers: prev.stickers.map((s) =>
        s.id === selectedStickerId ? { ...s, ...patch } : s,
      ),
    }));
  };

  const removeSelectedSticker = () => {
    if (!selectedStickerId) return;
    setState((prev) => ({
      ...prev,
      stickers: prev.stickers.filter((s) => s.id !== selectedStickerId),
    }));
    setSelectedStickerId(null);
  };

  const selectedSticker = useMemo(
    () => state.stickers.find((s) => s.id === selectedStickerId) ?? null,
    [state.stickers, selectedStickerId],
  );

  // Canvas pointer dragging for stickers
  const getNormalizedCoords = (clientX: number, clientY: number) => {
    const canvas = previewCanvasRef.current;
    if (!canvas) return { nx: 0.5, ny: 0.5 };
    const rect = canvas.getBoundingClientRect();
    return {
      nx: Math.min(0.98, Math.max(0.02, (clientX - rect.left) / rect.width)),
      ny: Math.min(0.98, Math.max(0.02, (clientY - rect.top) / rect.height)),
    };
  };

  const handleCanvasPointerDown = (
    event: React.PointerEvent<HTMLCanvasElement>,
  ) => {
    if (state.stickers.length === 0) return;
    const { nx, ny } = getNormalizedCoords(event.clientX, event.clientY);

    // Hit-test stickers in reverse draw order (topmost first)
    let hit: PlacedSticker | null = null;
    for (let i = state.stickers.length - 1; i >= 0; i--) {
      const s = state.stickers[i];
      const dx = (nx - s.x) * geom.width;
      const dy = (ny - s.y) * geom.height;
      const radius = 58 * s.scale;
      if (Math.hypot(dx, dy) <= radius) {
        hit = s;
        break;
      }
    }

    if (hit) {
      setSelectedStickerId(hit.id);
      draggingStickerRef.current = {
        id: hit.id,
        offsetX: nx - hit.x,
        offsetY: ny - hit.y,
      };
      event.currentTarget.setPointerCapture(event.pointerId);
    } else {
      setSelectedStickerId(null);
    }
  };

  const handleCanvasPointerMove = (
    event: React.PointerEvent<HTMLCanvasElement>,
  ) => {
    const drag = draggingStickerRef.current;
    if (!drag) return;
    const { nx, ny } = getNormalizedCoords(event.clientX, event.clientY);
    const nextX = Math.min(0.96, Math.max(0.04, nx - drag.offsetX));
    const nextY = Math.min(0.96, Math.max(0.04, ny - drag.offsetY));

    setState((prev) => ({
      ...prev,
      stickers: prev.stickers.map((s) =>
        s.id === drag.id ? { ...s, x: nextX, y: nextY } : s,
      ),
    }));
  };

  const handleCanvasPointerUp = (
    event: React.PointerEvent<HTMLCanvasElement>,
  ) => {
    if (draggingStickerRef.current) {
      draggingStickerRef.current = null;
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    }
  };

  const handleExport = (mode: "strip" | "story") => {
    if (filledCount === 0) return;

    const exportCanvas = document.createElement("canvas");
    renderStripToCanvas(exportCanvas, state, imageCacheRef.current, {
      scale: 2.5,
      selectedStickerId: null,
    });

    const finalCanvas =
      mode === "story"
        ? renderStoryToCanvas(exportCanvas, currentPaper)
        : exportCanvas;

    const dataUrl = finalCanvas.toDataURL("image/png");
    const link = document.createElement("a");
    const archiveStr = formatArchiveCode(state.archiveNumber).replace("#", "");
    link.download =
      mode === "story"
        ? `nirwaktu-story-${state.edition}-${archiveStr}.png`
        : `nirwaktu-strip-${state.edition}-${archiveStr}.png`;
    link.href = dataUrl;
    link.click();

    setPrintPulseKey((k) => k + 1);
    setState((prev) => ({ ...prev, archiveNumber: prev.archiveNumber + 1 }));
    setExportNotice(
      mode === "story"
        ? `IG Story 9:16 dicetak (${formatArchiveCode(state.archiveNumber)}).`
        : `Strip PNG dicetak (${formatArchiveCode(state.archiveNumber)}).`,
    );
  };

  const handleSelectTexture = (id: TextureId) => {
    const spec = TEXTURE_SPECS.find((t) => t.id === id);
    setState((prev) => ({
      ...prev,
      texture: id,
      textureScope: spec ? spec.defaultScope : prev.textureScope,
    }));
  };

  const handleLayoutChange = (layoutId: LayoutId) => {
    const nextGeom = getLayoutGeometry(layoutId);
    setState((prev) => ({ ...prev, layout: layoutId }));
    if (selectedSlotIdx >= nextGeom.slotCount) {
      setSelectedSlotIdx(0);
    }
  };

  const selectedSlot = state.slots[selectedSlotIdx] ?? null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-6">
      {/* Hidden file inputs */}
      <input
        ref={singleUploadInputRef}
        type="file"
        accept="image/*"
        onChange={handleSingleFileChange}
        className="sr-only"
        aria-label="Pilih satu foto dari galeri"
      />
      <input
        ref={multiUploadInputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={handleMultiFileChange}
        className="sr-only"
        aria-label="Pilih beberapa foto dari galeri"
      />

      {/* Top Workspace Header Bar */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-black uppercase tracking-tight text-ink">
            01. Bilik Cetak
          </h1>
          <p className="font-mono text-xs text-muted">
            Sesi cetak lokal {formatArchiveCode(state.archiveNumber)} / {filledCount} dari {geom.slotCount} slot terisi
          </p>
        </div>

        {/* Source Switcher */}
        <div
          role="group"
          aria-label="Sumber foto"
          className="flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            onClick={() => setSourceMode("camera")}
            aria-pressed={sourceMode === "camera"}
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-wide transition-colors ${
              sourceMode === "camera"
                ? "border-border-strong bg-highlight text-highlight-ink"
                : "border-border bg-surface text-ink hover:bg-surface-alt"
            }`}
          >
            <CameraIcon className="w-4 h-4" />
            <span>Kamera</span>
          </button>

          <button
            type="button"
            onClick={() => {
              stopCamera();
              setSourceMode("upload");
            }}
            aria-pressed={sourceMode === "upload"}
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-wide transition-colors ${
              sourceMode === "upload"
                ? "border-border-strong bg-highlight text-highlight-ink"
                : "border-border bg-surface text-ink hover:bg-surface-alt"
            }`}
          >
            <UploadIcon className="w-4 h-4" />
            <span>Upload Galeri</span>
          </button>
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        {/* LEFT COLUMN (60%): Preview Stage */}
        <section
          aria-label="Pratinjau hasil cetak"
          className="lg:col-span-7 space-y-3 lg:sticky lg:top-24"
        >
          {/* Layout Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-surface p-2 jewel-case">
            <div
              role="group"
              aria-label="Pilih format layout strip"
              className="flex flex-wrap gap-1.5"
            >
              {LAYOUT_OPTIONS.map((opt) => {
                const active = state.layout === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleLayoutChange(opt.id)}
                    aria-pressed={active}
                    className={`min-h-[44px] rounded-lg border px-3 py-1.5 font-mono text-xs font-bold uppercase transition-colors ${
                      active
                        ? "border-border-strong bg-ink text-bg"
                        : "border-border-subtle bg-bg text-ink hover:border-border-strong"
                    }`}
                  >
                    {opt.short}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                for (let i = 0; i < 4; i++) clearSlot(i);
                setSelectedSlotIdx(0);
              }}
              disabled={filledCount === 0}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 font-mono text-xs font-bold uppercase text-accent disabled:opacity-40 hover:bg-surface-alt"
            >
              <RefreshIcon className="w-4 h-4" />
              <span>Ulang Semua</span>
            </button>
          </div>

          {/* Cutting Mat Worktable */}
          <div className="cutting-mat relative flex min-h-[380px] sm:min-h-[520px] flex-col items-center justify-center rounded-2xl border border-border p-4 sm:p-6 jewel-case">
            {flashActive && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-30 rounded-2xl bg-white/80"
              />
            )}

            <div
              key={printPulseKey}
              className={printPulseKey > 0 ? "animate-print-slide" : undefined}
            >
              <canvas
                ref={previewCanvasRef}
                onPointerDown={handleCanvasPointerDown}
                onPointerMove={handleCanvasPointerMove}
                onPointerUp={handleCanvasPointerUp}
                aria-label="Kanvas pratinjau strip photobooth NIRWAKTU. Klik dan seret stiker untuk memindahkan posisi."
                className="max-h-[62vh] lg:max-h-[70vh] w-auto max-w-full border border-border-strong shadow-[0_14px_34px_rgba(0,0,0,0.22)] touch-none"
                style={{
                  aspectRatio: `${geom.width} / ${geom.height}`,
                }}
              />
            </div>

            {state.stickers.length > 0 && (
              <p className="mt-3 rounded-lg border border-border bg-surface px-3 py-1 font-mono text-[11px] text-muted">
                Seret stiker langsung di atas preview untuk menggeser posisinya.
              </p>
            )}
          </div>
        </section>

        {/* RIGHT COLUMN (40%): Customization Sidebar */}
        <section
          aria-label="Panel pengaturan Bilik Cetak"
          className="lg:col-span-5 overflow-hidden rounded-2xl border border-border bg-surface jewel-case"
        >
          {/* Mobile 4-Tab Switcher (<1024px) */}
          <div
            role="tablist"
            aria-label="Bagian pengaturan"
            className="grid grid-cols-4 border-b border-border bg-bg lg:hidden"
          >
            {(
              [
                { id: "foto", label: "1. Foto" },
                { id: "frame", label: "2. Frame" },
                { id: "tekstur", label: "3. Tekstur" },
                { id: "stiker", label: "4. Stiker" },
              ] as { id: MobileTab; label: string }[]
            ).map((tab) => {
              const active = mobileTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMobileTab(tab.id)}
                  className={`min-h-[44px] border-r last:border-r-0 border-border px-1.5 py-2 font-mono text-[11px] font-bold uppercase ${
                    active
                      ? "bg-highlight text-highlight-ink"
                      : "bg-surface text-ink hover:bg-surface-alt"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="divide-y divide-border">
            {/* PANEL 1: FOTO (Kamera / Galeri + Slot Manager) */}
            <div
              className={`p-4 sm:p-5 space-y-4 ${
                mobileTab === "foto" ? "block" : "hidden lg:block"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-sm font-black uppercase tracking-wider text-ink">
                  01 / Sumber Foto
                </h2>
                <span className="font-mono text-[11px] text-muted">
                  Slot {geom.slots[selectedSlotIdx]?.code ?? "01A"} dipilih
                </span>
              </div>

              {sourceMode === "camera" ? (
                <div className="space-y-3">
                  {cameraStatus === "idle" && (
                    <div className="rounded-xl border border-dashed border-border-strong bg-bg p-4 text-center space-y-3">
                      <p className="text-sm text-muted">
                        Aktifkan kamera untuk mulai jepret langsung, atau beralih ke Upload Galeri.
                      </p>
                      <button
                        type="button"
                        onClick={startCamera}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-border-strong bg-accent-bg px-4 py-2 font-display text-xs font-extrabold uppercase tracking-wider text-accent-ink"
                      >
                        <CameraIcon className="w-4 h-4" />
                        <span>Aktifkan Kamera</span>
                      </button>
                    </div>
                  )}

                  {cameraStatus === "loading" && (
                    <div
                      role="status"
                      className="rounded-xl border border-border bg-bg p-6 text-center font-mono text-xs text-muted"
                    >
                      Menyiapkan kamera...
                    </div>
                  )}

                  {cameraStatus === "error" && (
                    <div
                      role="alert"
                      className="rounded-xl border border-accent bg-bg p-4 space-y-3"
                    >
                      <p className="text-sm font-semibold text-accent">
                        Kamera tidak tersedia
                      </p>
                      <p className="text-xs leading-relaxed text-muted">
                        {cameraError}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={startCamera}
                          className="min-h-[44px] rounded-lg border border-border bg-surface px-3 py-2 font-mono text-xs font-bold text-ink hover:bg-surface-alt"
                        >
                          Coba Lagi
                        </button>
                        <button
                          type="button"
                          onClick={() => setSourceMode("upload")}
                          className="min-h-[44px] rounded-lg border border-border-strong bg-highlight px-3 py-2 font-mono text-xs font-bold text-highlight-ink"
                        >
                          Pakai Upload Galeri
                        </button>
                      </div>
                    </div>
                  )}

                  {cameraStatus === "ready" && (
                    <div className="space-y-3">
                      <div className="relative overflow-hidden rounded-xl border border-border-strong bg-black">
                        <video
                          ref={videoRef}
                          autoPlay
                          playsInline
                          muted
                          width={640}
                          height={480}
                          className={`w-full aspect-[4/3] object-cover ${
                            mirrorCamera ? "-scale-x-100" : ""
                          }`}
                        />
                        {activeCountdown !== null && (
                          <div className="absolute inset-0 flex items-center justify-center bg-black/45">
                            <span className="font-display text-6xl font-black text-highlight">
                              {activeCountdown}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Camera Controls */}
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={handleAutoSession}
                          disabled={isAutoShooting}
                          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-border-strong bg-accent-bg px-3 py-2 font-display text-xs font-extrabold uppercase tracking-wider text-accent-ink disabled:opacity-50"
                        >
                          <CameraIcon className="w-4 h-4" />
                          <span>
                            {isAutoShooting
                              ? "Menjepret..."
                              : "Mulai Jepret Semua"}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            handleCaptureSingleSlot(selectedSlotIdx)
                          }
                          disabled={isAutoShooting}
                          className="min-h-[44px] rounded-xl border border-border bg-bg px-3 py-2 font-mono text-xs font-bold text-ink hover:bg-surface-alt disabled:opacity-50"
                        >
                          Jepret Slot {geom.slots[selectedSlotIdx]?.code}
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div
                          role="group"
                          aria-label="Durasi countdown"
                          className="flex items-center gap-1"
                        >
                          {([3, 5, 0] as CountdownOption[]).map((sec) => (
                            <button
                              key={sec}
                              type="button"
                              onClick={() => setCountdownSec(sec)}
                              aria-pressed={countdownSec === sec}
                              className={`min-h-[44px] rounded-lg border px-2.5 py-1 font-mono text-xs font-bold ${
                                countdownSec === sec
                                  ? "border-border-strong bg-ink text-bg"
                                  : "border-border-subtle bg-bg text-ink"
                              }`}
                            >
                              {sec === 0 ? "Manual" : `${sec} dtk`}
                            </button>
                          ))}
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setMirrorCamera((v) => !v)}
                            aria-pressed={mirrorCamera}
                            aria-label="Balik cermin kamera"
                            className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border ${
                              mirrorCamera
                                ? "border-border-strong bg-highlight text-highlight-ink"
                                : "border-border-subtle bg-bg text-ink"
                            }`}
                          >
                            <FlipIcon />
                          </button>

                          <button
                            type="button"
                            onClick={() => setSoundEnabled((v) => !v)}
                            aria-pressed={soundEnabled}
                            aria-label={
                              soundEnabled
                                ? "Matikan suara shutter"
                                : "Nyalakan suara shutter"
                            }
                            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-border-subtle bg-bg text-ink"
                          >
                            {soundEnabled ? <VolumeOnIcon /> : <VolumeOffIcon />}
                          </button>

                          <button
                            type="button"
                            onClick={stopCamera}
                            className="min-h-[44px] rounded-lg border border-border-subtle bg-bg px-2.5 py-1 font-mono text-xs text-muted hover:text-ink"
                          >
                            Tutup
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-border-strong bg-bg p-4 space-y-3">
                  <p className="text-sm text-muted">
                    Pilih satu atau beberapa foto sekaligus dari galeri untuk mengisi slot strip.
                  </p>
                  <button
                    type="button"
                    onClick={() => multiUploadInputRef.current?.click()}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-border-strong bg-accent-bg px-4 py-2 font-display text-xs font-extrabold uppercase tracking-wider text-accent-ink"
                  >
                    <UploadIcon className="w-4 h-4" />
                    <span>Pilih Foto dari Galeri</span>
                  </button>
                </div>
              )}

              {/* Slot Manager */}
              <div className="space-y-2 pt-1">
                <p className="font-mono text-xs font-bold uppercase text-ink">
                  Daftar Slot Foto
                </p>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {geom.slots.map((slotMeta, idx) => {
                    const filled = Boolean(state.slots[idx]);
                    const isSelected = selectedSlotIdx === idx;
                    return (
                      <button
                        key={slotMeta.code}
                        type="button"
                        onClick={() => setSelectedSlotIdx(idx)}
                        aria-pressed={isSelected}
                        className={`min-h-[44px] rounded-lg border px-2.5 py-2 text-left font-mono text-xs transition-colors ${
                          isSelected
                            ? "border-border-strong bg-highlight text-highlight-ink font-bold"
                            : "border-border bg-bg text-ink hover:border-border-strong"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span>{slotMeta.code}</span>
                          <span>{filled ? "ISI" : "KOSONG"}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Selected Slot Quick Actions */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      uploadTargetIdxRef.current = selectedSlotIdx;
                      singleUploadInputRef.current?.click();
                    }}
                    className="min-h-[44px] rounded-lg border border-border bg-bg px-3 py-1.5 font-mono text-xs font-bold text-ink hover:bg-surface-alt"
                  >
                    {selectedSlot
                      ? `Ganti Slot ${geom.slots[selectedSlotIdx]?.code}`
                      : `Unggah ke ${geom.slots[selectedSlotIdx]?.code}`}
                  </button>

                  {sourceMode === "camera" && cameraStatus === "ready" && (
                    <button
                      type="button"
                      onClick={() => handleCaptureSingleSlot(selectedSlotIdx)}
                      disabled={isAutoShooting}
                      className="min-h-[44px] rounded-lg border border-border bg-bg px-3 py-1.5 font-mono text-xs font-bold text-ink hover:bg-surface-alt disabled:opacity-50"
                    >
                      Retake {geom.slots[selectedSlotIdx]?.code}
                    </button>
                  )}

                  {selectedSlot && (
                    <button
                      type="button"
                      onClick={() => clearSlot(selectedSlotIdx)}
                      aria-label={`Hapus foto di slot ${geom.slots[selectedSlotIdx]?.code}`}
                      className="inline-flex min-h-[44px] items-center gap-1 rounded-lg border border-border-subtle bg-bg px-3 py-1.5 font-mono text-xs font-bold text-accent hover:border-border-strong"
                    >
                      <TrashIcon className="w-3.5 h-3.5" />
                      <span>Hapus</span>
                    </button>
                  )}
                </div>

                {/* Crop/Pan Adjustments for Selected Slot */}
                {selectedSlot && (
                  <div className="grid gap-2.5 rounded-xl border border-border bg-bg p-3 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="slot-zoom"
                        className="block font-mono text-[11px] font-semibold text-ink"
                      >
                        Zoom ({selectedSlot.zoom.toFixed(1)}x)
                      </label>
                      <input
                        id="slot-zoom"
                        type="range"
                        min={1}
                        max={2.2}
                        step={0.1}
                        value={selectedSlot.zoom}
                        onChange={(e) =>
                          updateSelectedSlotAdjust({
                            zoom: Number(e.target.value),
                          })
                        }
                        className="mt-1 w-full accent-accent-bg min-h-[32px]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="slot-pan-x"
                        className="block font-mono text-[11px] font-semibold text-ink"
                      >
                        Geser Kiri/Kanan
                      </label>
                      <input
                        id="slot-pan-x"
                        type="range"
                        min={-1}
                        max={1}
                        step={0.1}
                        value={selectedSlot.offsetX}
                        onChange={(e) =>
                          updateSelectedSlotAdjust({
                            offsetX: Number(e.target.value),
                          })
                        }
                        className="mt-1 w-full accent-accent-bg min-h-[32px]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="slot-pan-y"
                        className="block font-mono text-[11px] font-semibold text-ink"
                      >
                        Geser Atas/Bawah
                      </label>
                      <input
                        id="slot-pan-y"
                        type="range"
                        min={-1}
                        max={1}
                        step={0.1}
                        value={selectedSlot.offsetY}
                        onChange={(e) =>
                          updateSelectedSlotAdjust({
                            offsetY: Number(e.target.value),
                          })
                        }
                        className="mt-1 w-full accent-accent-bg min-h-[32px]"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* PANEL 2: EDISI FRAME & WARNA KERTAS */}
            <div
              className={`p-4 sm:p-5 space-y-4 ${
                mobileTab === "frame" ? "block" : "hidden lg:block"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-sm font-black uppercase tracking-wider text-ink">
                  02 / Edisi Frame
                </h2>
                <span className="font-mono text-[11px] text-muted">
                  6 Edisi
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {EDITIONS.map((ed) => {
                  const active = state.edition === ed.id;
                  const swatch = ed.papers[ed.defaultPaperIndex];
                  return (
                    <button
                      key={ed.id}
                      type="button"
                      onClick={() =>
                        setState((prev) => ({
                          ...prev,
                          edition: ed.id,
                          paperIndex: ed.defaultPaperIndex,
                        }))
                      }
                      aria-pressed={active}
                      className={`min-h-[56px] rounded-xl border p-2.5 text-left transition-colors ${
                        active
                          ? "border-border-strong bg-highlight text-highlight-ink"
                          : "border-border bg-bg text-ink hover:border-border-strong"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11px] font-bold">
                          {ed.code}
                        </span>
                        <span
                          aria-hidden="true"
                          className="h-3.5 w-3.5 rounded-sm border border-border-strong"
                          style={{ backgroundColor: swatch.bg }}
                        />
                      </div>
                      <p className="mt-1 font-display text-xs font-black uppercase">
                        {ed.name}
                      </p>
                      <p
                        className={`font-mono text-[10px] ${
                          active ? "text-highlight-ink/80" : "text-muted"
                        }`}
                      >
                        {ed.subtitle}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Paper Swatches for Active Edition */}
              <div className="space-y-2">
                <p className="font-mono text-xs font-bold uppercase text-ink">
                  Warna Kertas ({editionSpec.name})
                </p>
                <div className="flex flex-wrap gap-2">
                  {editionSpec.papers.map((paper, idx) => {
                    const active = state.paperIndex === idx;
                    return (
                      <button
                        key={paper.id}
                        type="button"
                        onClick={() =>
                          setState((prev) => ({ ...prev, paperIndex: idx }))
                        }
                        aria-pressed={active}
                        className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors ${
                          active
                            ? "border-border-strong bg-surface-alt font-bold text-ink"
                            : "border-border bg-bg text-ink hover:border-border-strong"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="h-4 w-4 rounded-sm border border-border-strong"
                          style={{ backgroundColor: paper.bg }}
                        />
                        <span>{paper.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* PANEL 3: TEKSTUR SPECIMEN & FILTER FOTO */}
            <div
              className={`p-4 sm:p-5 space-y-4 ${
                mobileTab === "tekstur" ? "block" : "hidden lg:block"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-sm font-black uppercase tracking-wider text-ink">
                  03 / Tekstur &amp; Filter
                </h2>
                <span className="font-mono text-[11px] text-muted">
                  Specimen Kertas
                </span>
              </div>

              {/* Filter Selector */}
              <div className="space-y-2">
                <p className="font-mono text-xs font-bold uppercase text-ink">
                  Filter Warna Foto
                </p>
                <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                  {FILTERS.map((flt) => {
                    const active = state.filter === flt.id;
                    return (
                      <button
                        key={flt.id}
                        type="button"
                        onClick={() =>
                          setState((prev) => ({
                            ...prev,
                            filter: flt.id as FilterId,
                          }))
                        }
                        aria-pressed={active}
                        className={`min-h-[44px] rounded-lg border px-2.5 py-1.5 text-left font-mono text-xs transition-colors ${
                          active
                            ? "border-border-strong bg-ink text-bg font-bold"
                            : "border-border bg-bg text-ink hover:border-border-strong"
                        }`}
                      >
                        {flt.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Texture Specimen Swatch Grid (styled after Paper 124 reference) */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-xs font-bold uppercase text-ink">
                    Tekstur Permukaan
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      setState((prev) => ({ ...prev, texture: "none" }))
                    }
                    aria-pressed={state.texture === "none"}
                    className={`min-h-[36px] rounded-lg border px-2.5 py-1 font-mono text-[11px] ${
                      state.texture === "none"
                        ? "border-border-strong bg-ink text-bg font-bold"
                        : "border-border bg-bg text-muted hover:text-ink"
                    }`}
                  >
                    Tanpa Tekstur
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  {TEXTURE_SPECS.map((spec) => {
                    const active = state.texture === spec.id;
                    const previewUrl = texturePreviews[spec.id];
                    return (
                      <button
                        key={spec.id}
                        type="button"
                        onClick={() => handleSelectTexture(spec.id)}
                        aria-pressed={active}
                        className={`group flex flex-col overflow-hidden rounded-xl border text-left transition-colors ${
                          active
                            ? "border-border-strong bg-highlight text-highlight-ink"
                            : "border-border bg-bg text-ink hover:border-border-strong"
                        }`}
                      >
                        <div className="h-20 w-full overflow-hidden border-b border-border-subtle bg-surface-alt">
                          {previewUrl ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={previewUrl}
                              alt={`Contoh tekstur ${spec.code} ${spec.name}`}
                              width={220}
                              height={140}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="h-full w-full bg-surface-alt" />
                          )}
                        </div>
                        <div className="px-2.5 py-2">
                          <p className="font-display text-xs font-extrabold italic leading-tight">
                            {spec.code}
                          </p>
                          <p
                            className={`text-xs italic leading-tight ${
                              active ? "text-highlight-ink" : "text-muted"
                            }`}
                          >
                            {spec.name}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Intensity + Scope Toggle */}
              {state.texture !== "none" && (
                <div className="space-y-3 rounded-xl border border-border bg-bg p-3">
                  <div>
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="texture-intensity"
                        className="font-mono text-xs font-bold text-ink"
                      >
                        Intensitas Tekstur
                      </label>
                      <span className="font-mono text-xs font-bold text-ink">
                        {state.textureIntensity}%
                      </span>
                    </div>
                    <input
                      id="texture-intensity"
                      type="range"
                      min={0}
                      max={100}
                      value={state.textureIntensity}
                      onChange={(e) =>
                        setState((prev) => ({
                          ...prev,
                          textureIntensity: Number(e.target.value),
                        }))
                      }
                      className="mt-1.5 w-full accent-accent-bg min-h-[36px]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <span className="block font-mono text-xs font-bold text-ink">
                      Terapkan ke:
                    </span>
                    <div
                      role="group"
                      aria-label="Cakupan penerapan tekstur"
                      className="grid grid-cols-2 gap-1.5"
                    >
                      {(
                        [
                          { id: "photo", label: "Foto Saja" },
                          { id: "all", label: "Seluruh Cetak" },
                        ] as { id: TextureScope; label: string }[]
                      ).map((opt) => {
                        const active = state.textureScope === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() =>
                              setState((prev) => ({
                                ...prev,
                                textureScope: opt.id,
                              }))
                            }
                            aria-pressed={active}
                            className={`min-h-[44px] rounded-lg border px-2 py-1.5 font-mono text-xs font-bold ${
                              active
                                ? "border-border-strong bg-ink text-bg"
                                : "border-border bg-surface text-ink"
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* 90s Date Stamp Toggle */}
              <label
                htmlFor="toggle-datestamp"
                className="flex min-h-[44px] items-center justify-between gap-3 rounded-xl border border-border bg-bg px-3 py-2"
              >
                <span className="font-mono text-xs font-semibold text-ink">
                  Timestamp Kamera 90an (&apos;26 12 13)
                </span>
                <input
                  id="toggle-datestamp"
                  type="checkbox"
                  checked={state.showDateStamp}
                  onChange={(e) =>
                    setState((prev) => ({
                      ...prev,
                      showDateStamp: e.target.checked,
                    }))
                  }
                  className="h-5 w-5 accent-accent-bg"
                />
              </label>
            </div>

            {/* PANEL 4: STIKER, LABEL DYMO & CAPTION FOOTER */}
            <div
              className={`p-4 sm:p-5 space-y-4 ${
                mobileTab === "stiker" ? "block" : "hidden lg:block"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-sm font-black uppercase tracking-wider text-ink">
                  04 / Stiker &amp; Teks
                </h2>
                <span className="font-mono text-[11px] text-muted">
                  {state.stickers.length} tempelan
                </span>
              </div>

              {/* Sticker Pack Grid */}
              <div className="flex flex-wrap gap-1.5">
                {STICKER_PACK.map((item) => (
                  <button
                    key={item.kind}
                    type="button"
                    onClick={() => addSticker(item.kind)}
                    className="min-h-[44px] rounded-lg border border-border bg-bg px-2.5 py-1.5 font-mono text-xs font-bold text-ink hover:bg-surface-alt active:translate-y-[1px]"
                  >
                    + {item.name}
                  </button>
                ))}
              </div>

              {/* Custom Dymo Label Maker */}
              <form
                onSubmit={handleAddDymo}
                className="space-y-1.5 rounded-xl border border-border bg-bg p-3"
              >
                <label
                  htmlFor="dymo-input"
                  className="block font-mono text-xs font-bold uppercase text-ink"
                >
                  Stiker Label Dymo (Ketik Sendiri)
                </label>
                <div className="flex gap-2">
                  <input
                    id="dymo-input"
                    type="text"
                    maxLength={24}
                    value={dymoText}
                    onChange={(e) => setDymoText(e.target.value)}
                    placeholder="Contoh: DONGKER / BANDUNG"
                    className="min-h-[44px] min-w-0 flex-1 rounded-lg border border-border bg-surface px-3 py-2 font-mono text-xs text-ink placeholder:text-muted"
                  />
                  <button
                    type="submit"
                    disabled={!dymoText.trim()}
                    className="min-h-[44px] rounded-lg border border-border-strong bg-ink px-3.5 py-2 font-mono text-xs font-bold uppercase text-bg disabled:opacity-40"
                  >
                    Tambah
                  </button>
                </div>
              </form>

              {/* Selected Sticker Controls (Keyboard Accessible!) */}
              {state.stickers.length > 0 && (
                <div className="space-y-2.5 rounded-xl border border-border bg-bg p-3">
                  <div className="flex flex-wrap gap-1.5">
                    {state.stickers.map((stk) => {
                      const active = stk.id === selectedStickerId;
                      return (
                        <button
                          key={stk.id}
                          type="button"
                          onClick={() => setSelectedStickerId(stk.id)}
                          aria-pressed={active}
                          className={`min-h-[36px] rounded-lg border px-2 py-1 font-mono text-[11px] ${
                            active
                              ? "border-border-strong bg-highlight text-highlight-ink font-bold"
                              : "border-border bg-surface text-ink"
                          }`}
                        >
                          {getStickerDisplayName(stk)}
                        </button>
                      );
                    })}
                  </div>

                  {selectedSticker && (
                    <div className="space-y-2 border-t border-border-subtle pt-2.5">
                      <p className="font-mono text-[11px] font-bold text-ink">
                        Atur Stiker: {getStickerDisplayName(selectedSticker)}
                      </p>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            updateSelectedSticker({
                              scale: Math.max(0.5, selectedSticker.scale - 0.15),
                            })
                          }
                          aria-label="Perkecil stiker"
                          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-border bg-surface text-ink hover:bg-surface-alt"
                        >
                          <MinusIcon />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            updateSelectedSticker({
                              scale: Math.min(2.0, selectedSticker.scale + 0.15),
                            })
                          }
                          aria-label="Perbesar stiker"
                          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-border bg-surface text-ink hover:bg-surface-alt"
                        >
                          <PlusIcon />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            updateSelectedSticker({
                              rotation: selectedSticker.rotation - 15,
                            })
                          }
                          aria-label="Putar stiker ke kiri"
                          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-border bg-surface text-ink hover:bg-surface-alt"
                        >
                          <RotateCcwIcon />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            updateSelectedSticker({
                              rotation: selectedSticker.rotation + 15,
                            })
                          }
                          aria-label="Putar stiker ke kanan"
                          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-border bg-surface text-ink hover:bg-surface-alt"
                        >
                          <RotateCwIcon />
                        </button>
                        <button
                          type="button"
                          onClick={removeSelectedSticker}
                          aria-label="Hapus stiker terpilih"
                          className="inline-flex min-h-[44px] items-center gap-1 rounded-lg border border-border bg-surface px-3 py-2 font-mono text-xs font-bold text-accent hover:bg-surface-alt"
                        >
                          <TrashIcon className="w-3.5 h-3.5" />
                          <span>Hapus</span>
                        </button>
                      </div>

                      {/* Keyboard Position Nudge */}
                      <div className="flex flex-wrap items-center gap-1.5 pt-1">
                        <span className="font-mono text-[11px] text-muted mr-1">
                          Geser:
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateSelectedSticker({
                              x: Math.max(0.04, selectedSticker.x - 0.04),
                            })
                          }
                          className="min-h-[44px] min-w-[44px] rounded-lg border border-border bg-surface px-2 font-mono text-xs text-ink"
                        >
                          Kiri
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            updateSelectedSticker({
                              x: Math.min(0.96, selectedSticker.x + 0.04),
                            })
                          }
                          className="min-h-[44px] min-w-[44px] rounded-lg border border-border bg-surface px-2 font-mono text-xs text-ink"
                        >
                          Kanan
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            updateSelectedSticker({
                              y: Math.max(0.04, selectedSticker.y - 0.04),
                            })
                          }
                          className="min-h-[44px] min-w-[44px] rounded-lg border border-border bg-surface px-2 font-mono text-xs text-ink"
                        >
                          Atas
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            updateSelectedSticker({
                              y: Math.min(0.96, selectedSticker.y + 0.04),
                            })
                          }
                          className="min-h-[44px] min-w-[44px] rounded-lg border border-border bg-surface px-2 font-mono text-xs text-ink"
                        >
                          Bawah
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Footer Caption & Date */}
              <div className="space-y-2.5">
                <div>
                  <label
                    htmlFor="footer-caption"
                    className="block font-mono text-xs font-bold uppercase text-ink"
                  >
                    Teks Footer Strip
                  </label>
                  <input
                    id="footer-caption"
                    type="text"
                    maxLength={34}
                    value={state.caption}
                    onChange={(e) =>
                      setState((prev) => ({ ...prev, caption: e.target.value }))
                    }
                    placeholder="Contoh: Malam ini di panggung"
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-border bg-bg px-3 py-2 font-mono text-xs text-ink placeholder:text-muted"
                  />
                </div>

                <label
                  htmlFor="toggle-footer-date"
                  className="flex min-h-[44px] items-center justify-between gap-3 rounded-xl border border-border bg-bg px-3 py-2"
                >
                  <span className="font-mono text-xs font-semibold text-ink">
                    Tampilkan Tanggal di Footer
                  </span>
                  <input
                    id="toggle-footer-date"
                    type="checkbox"
                    checked={state.showFooterDate}
                    onChange={(e) =>
                      setState((prev) => ({
                        ...prev,
                        showFooterDate: e.target.checked,
                      }))
                    }
                    className="h-5 w-5 accent-accent-bg"
                  />
                </label>
              </div>
            </div>
          </div>

          {/* Sticky Bottom Export Bar (Frosted Glass Dock) */}
          <div className="sticky bottom-0 z-20 border-t border-border bg-glass backdrop-blur-xl p-4 space-y-2">
            {filledCount === 0 && (
              <p className="font-mono text-[11px] text-muted">
                Isi minimal 1 foto (dari Kamera atau Upload Galeri) untuk mencetak hasil.
              </p>
            )}
            {exportNotice && (
              <p
                role="status"
                className="font-mono text-[11px] font-bold text-accent"
              >
                {exportNotice}
              </p>
            )}
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => handleExport("strip")}
                disabled={filledCount === 0}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-border-strong bg-accent-bg px-4 py-2.5 font-display text-xs font-extrabold uppercase tracking-wider text-accent-ink disabled:opacity-45"
              >
                <DownloadIcon className="w-4 h-4" />
                <span>Cetak Strip (PNG)</span>
              </button>
              <button
                type="button"
                onClick={() => handleExport("story")}
                disabled={filledCount === 0}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 font-display text-xs font-extrabold uppercase tracking-wider text-ink hover:bg-surface-alt disabled:opacity-45"
              >
                <DownloadIcon className="w-4 h-4" />
                <span>Simpan IG Story (9:16)</span>
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
