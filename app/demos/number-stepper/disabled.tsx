"use client";

import { NumberStepper } from "@/ui/skins";

export default function Demo() {
  return (
    <NumberStepper
      defaultValue={2026}
      max={999999}
      thousands
      disabled
      aria-label="Amount"
    />
  );
}
