"use client";

import { Slider } from "@/ui/skins";

export default function Demo() {
  return (
    <div className="flex items-center justify-center gap-16">
      <Slider orientation="vertical" defaultValue={60} aria-label="Volume" />
      <Slider data-variant="cell" orientation="vertical" defaultValue={60} aria-label="Volume" />
    </div>
  );
}
