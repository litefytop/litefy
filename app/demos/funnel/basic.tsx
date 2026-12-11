"use client";

import { Funnel } from "@/ui/skins";

const data = [
  { label: "Visited", value: 12400 },
  { label: "Signed up", value: 6800 },
  { label: "Activated", value: 3200 },
  { label: "Subscribed", value: 1400 },
];

export default function Demo() {
  return <Funnel data={data} ariaLabel="Signup funnel" />;
}
