"use client";

import { Treemap } from "@/ui/skins";
import type { TreemapItem } from "@/ui";

const data: TreemapItem[] = [
  { label: "Documents", value: 42 },
  { label: "Media", value: 28 },
  { label: "Photos", value: 16 },
  { label: "Code", value: 9 },
  { label: "Other", value: 5 },
];

export default function Demo() {
  return <Treemap data={data} ariaLabel="Storage usage by folder" />;
}
