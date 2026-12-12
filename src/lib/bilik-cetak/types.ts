export type LayoutId = "strip-4" | "grid-2x2" | "karcis-3" | "bento";

export type EditionId =
  | "zine"
  | "manifesto"
  | "distorsi"
  | "melankoli"
  | "kabut"
  | "karcis";

export type FilterId =
  | "natural"
  | "flash35"
  | "xerox"
  | "melankoli"
  | "kabut"
  | "riso";

export type TextureId =
  | "none"
  | "paper-01"
  | "film-02"
  | "toner-03"
  | "burn-04";

export type TextureScope = "photo" | "all";

export type StickerKind =
  | "duct-tape"
  | "masking-tape"
  | "safety-pin"
  | "stamp-arsip"
  | "stamp-moshpit"
  | "stamp-nocopy"
  | "doodle-petir"
  | "doodle-bintang"
  | "word-berisik"
  | "word-jam2"
  | "dymo-label";

export interface PhotoSlot {
  src: string;
  offsetX: number; // -1 to 1
  offsetY: number; // -1 to 1
  zoom: number; // 1 to 2.2
  isObjectUrl?: boolean;
}

export interface PlacedSticker {
  id: string;
  kind: StickerKind;
  label?: string;
  x: number; // normalized 0..1 on logical strip width
  y: number; // normalized 0..1 on logical strip height
  scale: number; // 0.5..2.0
  rotation: number; // degrees -180..180
}

export interface PaperVariant {
  id: string;
  name: string;
  bg: string;
  fg: string;
  accent: string;
  border: string;
  muted: string;
}

export interface EditionSpec {
  id: EditionId;
  code: string;
  name: string;
  subtitle: string;
  inspiration: string;
  defaultPaperIndex: number;
  papers: PaperVariant[];
}

export interface SlotRect {
  x: number;
  y: number;
  w: number;
  h: number;
  code: string;
}

export interface LayoutGeometry {
  id: LayoutId;
  label: string;
  slotCount: number;
  width: number;
  height: number;
  slots: SlotRect[];
  headerY: number;
  footerY: number;
  bentoNoteRect?: { x: number; y: number; w: number; h: number };
}

export interface BilikCetakState {
  layout: LayoutId;
  edition: EditionId;
  paperIndex: number;
  filter: FilterId;
  texture: TextureId;
  textureIntensity: number; // 0..100
  textureScope: TextureScope;
  showDateStamp: boolean;
  showFooterDate: boolean;
  caption: string;
  archiveNumber: number;
  slots: (PhotoSlot | null)[];
  stickers: PlacedSticker[];
}
