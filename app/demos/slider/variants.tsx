"use client";

import { Slider } from "@/ui/skins";

export default function Demo() {
  return (
    <div className="flex items-center justify-center gap-10">
      <Slider defaultValue={40} label="Volume" className="w-64" />
      <Slider data-variant="cell" defaultValue={40} label="Volume" className="w-64" />
    </div>
  );
}
