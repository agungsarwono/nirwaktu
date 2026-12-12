import type { Metadata } from "next";
import { Suspense } from "react";
import { BilikCetakWorkspace } from "@/components/bilik-cetak/BilikCetakWorkspace";

export const metadata: Metadata = {
  title: "01. Bilik Cetak",
  description:
    "Photobooth online skena musik indie: pilih layout strip atau Bento Grid, 6 edisi frame, tekstur kertas lipat, dan stiker custom.",
};

function BilikCetakLoading() {
  return (
    <div
      role="status"
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 font-mono text-sm text-muted"
    >
      Menyiapkan Bilik Cetak NIRWAKTU...
    </div>
  );
}

export default function BilikCetakPage() {
  return (
    <Suspense fallback={<BilikCetakLoading />}>
      <BilikCetakWorkspace />
    </Suspense>
  );
}
