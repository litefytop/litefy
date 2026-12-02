"use client";

import { useState } from "react";
import { NumberRangeInput, type NumberRangeValue } from "@/ui/skins";

export default function Demo() {
  const [range, setRange] = useState<NumberRangeValue>({ start: null, end: null });
  return (
    <NumberRangeInput
      value={range}
      onValueChange={setRange}
      startPlaceholder="Min"
      endPlaceholder="Max"
      maxLength={5}
    />
  );
}
