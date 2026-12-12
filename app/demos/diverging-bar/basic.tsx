"use client";

import { DivergingBar } from "@/ui/skins";
import type { DivergingBarSeries } from "@/ui";

const categories = ["0-14", "15-29", "30-44", "45-59", "60+"];

const series: DivergingBarSeries[] = [
  { label: "Male", side: "left", values: [12.4, 14.1, 13.6, 11.2, 8.4] },
  { label: "Female", side: "right", values: [11.8, 13.9, 13.2, 11.5, 9.1] },
];

export default function Demo() {
  return (
    <DivergingBar categories={categories} series={series} ariaLabel="Population share by age group" />
  );
}
