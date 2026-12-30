"use client";

import { Combobox } from "@/ui/skins";

const options = Array.from({ length: 500 }, (_, i) => `Item ${String(i + 1).padStart(3, "0")}`);

export default function Demo() {
  return <Combobox options={options} label="Item" virtual />;
}
