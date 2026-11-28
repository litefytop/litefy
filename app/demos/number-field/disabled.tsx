"use client";

import { NumberField } from "@/ui/skins";

export default function Demo() {
  return (
    <NumberField
      prefix="$"
      suffix="USD"
      defaultValue={2026}
      max={999999}
      thousands
      disabled
      aria-label="Amount in US dollars"
    />
  );
}
