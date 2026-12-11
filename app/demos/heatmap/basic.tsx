"use client";

import { Heatmap } from "@/ui/skins";

const rows = ["Mon", "Tue", "Wed", "Thu", "Fri"];

const columns = ["09", "10", "11", "12", "13", "14", "15", "16"];

const values = [
  [12, 18, 24, 30, 22, 16, 14, 9],
  [10, 16, 22, 28, 26, 20, 15, 8],
  [14, 20, 28, 34, 30, 24, 18, 11],
  [16, 24, 32, 38, 34, 28, 20, 12],
  [18, 26, 30, 36, 32, 26, 21, 13],
];

export default function Demo() {
  return <Heatmap rows={rows} columns={columns} values={values} ariaLabel="Requests by weekday and hour" />;
}
