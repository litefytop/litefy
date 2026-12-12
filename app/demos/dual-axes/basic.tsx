"use client";

import { DualAxes } from "@/ui/skins";
import type { DualAxesSeries } from "@/ui";

const categories = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

const series: DualAxesSeries[] = [
  { label: "Revenue", type: "bar", values: [7800, 8600, 8100, 9200, 10400, 11800] },
  {
    label: "Conversion",
    type: "line",
    axis: "right",
    values: [2.4, 2.8, 2.6, 3.2, 3.6, 4.0],
    valueFormatter: (value) => `${value.toFixed(1)}%`,
  },
];

export default function Demo() {
  return (
    <DualAxes categories={categories} series={series} ariaLabel="Revenue and conversion by month" />
  );
}
