"use client";

import { Bar } from "@/ui/skins";

const categories = ["Search", "Direct", "Social", "Email", "Referral"];

const series = [{ label: "Visits", values: [820, 640, 460, 310, 180] }];

export default function Demo() {
  return <Bar orientation="horizontal" categories={categories} series={series} ariaLabel="Visits by source" />;
}
