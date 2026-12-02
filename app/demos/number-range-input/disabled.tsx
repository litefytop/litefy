"use client";

import { NumberRangeInput } from "@/ui/skins";

export default function Demo() {
  return (
    <NumberRangeInput
      value={{ start: "1", end: "9" }}
      startPlaceholder="Min"
      endPlaceholder="Max"
      maxLength={5}
      disabled
    />
  );
}
