"use client";

import { Bar } from "@/ui/skins";

const categories = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

const series = [
  { label: "Desktop", values: [420, 510, 480, 620, 700, 760] },
  { label: "Mobile", values: [360, 420, 540, 580, 640, 690] },
];

export default function Demo() {
  return <Bar categories={categories} series={series} ariaLabel="Monthly sessions by device" />;
}
