"use client";

import { NumberField } from "@/ui/skins";

export default function Demo() {
  return (
    <div className="mx-auto flex w-full max-w-[20rem] flex-col gap-3">
      <NumberField
        prefix="$"
        suffix="USD"
        defaultValue={2026}
        max={999999}
        thousands
        aria-label="Amount in US dollars"
      />
      <NumberField
        prefix="¥"
        positiveInteger
        min={0}
        max={999}
        defaultValue={88}
        aria-label="Amount in yuan"
      />
      <NumberField
        suffix="kg"
        min={0}
        max={999}
        defaultValue={5}
        aria-label="Weight"
      />
    </div>
  );
}
