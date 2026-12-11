"use client";

import { Bar } from "@/ui/skins";

const categories = ["Q1", "Q2", "Q3", "Q4"];

const series = [
  { label: "New", values: [320, 410, 380, 460] },
  { label: "Returning", values: [180, 220, 260, 300] },
  { label: "Referral", values: [90, 120, 140, 160] },
];

export default function Demo() {
  return <Bar stacked categories={categories} series={series} ariaLabel="Quarterly revenue by channel" />;
}
