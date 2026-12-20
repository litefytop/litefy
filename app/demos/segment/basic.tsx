"use client";

import { useState } from "react";
import { SegmentGroup } from "@/ui/skins";

const options = [
  { label: "12", value: "12" },
  { label: "14", value: "14" },
  { label: "16", value: "16" },
  { label: "18", value: "18" },
];

export default function Demo() {
  const [value, setValue] = useState("14");
  return (
    <div className="flex flex-col items-center gap-2">
      <span className="self-start text-sm font-label tracking-label case-label">Font size</span>
      <SegmentGroup
        aria-label="Font size"
        value={value}
        onValueChange={setValue}
        options={options}
      />
    </div>
  );
}