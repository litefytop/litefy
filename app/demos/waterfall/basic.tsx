"use client";

import { Waterfall } from "@/ui/skins";
import type { WaterfallItem } from "@/ui";

const items: WaterfallItem[] = [
  { label: "Revenue", value: 12000, type: "total" },
  { label: "Refunds", value: -1600 },
  { label: "Costs", value: -4200 },
  { label: "Upsell", value: 2100 },
  { label: "Net", value: 8300, type: "total" },
];

export default function Demo() {
  return <Waterfall items={items} ariaLabel="Revenue bridge to net result" />;
}
