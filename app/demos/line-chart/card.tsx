"use client";

import { LineChart } from "@/ui/skins";
import type { LineChartSeriesConfig } from "@/ui";

function seeded(seed: number) {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

const random = seeded(7);
const day = 86400;
const points = 30;
const now = Math.floor(Date.now() / 1000);

const x = Array.from({ length: points }, (_, i) => now - (points - 1 - i) * day);
const visits = x.map((_, i) => Math.round(700 + Math.sin(i / 4) * 150 + random() * 80));
const revenue = x.map((_, i) => Math.round(1000 + Math.sin(i / 6) * 250 + random() * 120));

const data: [number[], ...number[][]] = [x, visits, revenue];

const series: LineChartSeriesConfig[] = [
  { label: "Visits" },
  { label: "Revenue", width: 2 },
];

export default function Demo() {
  return (
    <LineChart
      className="card bg-card p-4 text-card-foreground"
      data={data}
      series={series}
      height={260}
    />
  );
}
