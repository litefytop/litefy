"use client";

import { Slider } from "@/ui/skins";

export default function Demo() {
  return (
    <div className="flex items-center justify-center gap-16">
      <Slider data-variant="cell" defaultValue={40} label="Volume" className="w-80" />
      <Slider data-variant="cell" orientation="vertical" defaultValue={60} label="Depth" />
    </div>
  );
}