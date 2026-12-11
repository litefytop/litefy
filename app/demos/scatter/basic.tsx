"use client";

import { Scatter } from "@/ui/skins";

const series = [
  {
    label: "Campaign A",
    points: [
      { x: 12, y: 34 },
      { x: 18, y: 41 },
      { x: 24, y: 37 },
      { x: 31, y: 52 },
      { x: 36, y: 47 },
      { x: 42, y: 61 },
    ],
  },
  {
    label: "Campaign B",
    points: [
      { x: 10, y: 22 },
      { x: 16, y: 28 },
      { x: 22, y: 25 },
      { x: 29, y: 33 },
      { x: 34, y: 30 },
      { x: 40, y: 38 },
    ],
  },
];

export default function Demo() {
  return <Scatter height={260} series={series} ariaLabel="Spend versus conversions by campaign" />;
}
