"use client";

import { Gauge } from "@/ui/skins";

export default function Demo() {
  return <Gauge value={72} label="Uptime" ariaLabel="Uptime 72 percent" />;
}
