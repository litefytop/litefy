"use client";

import { useState } from "react";
import { DropdownSelect } from "@/ui/skins";

const priorities = [
  { label: "High", value: "high" },
  { label: "Mid", value: "mid" },
  { label: "Low", value: "low" },
];

export default function DropdownSelectNarrowDemo() {
  const [priority, setPriority] = useState("high");
  return (
    <DropdownSelect
      size="compact"
      align="start"
      aria-label="Priority"
      value={priority}
      onValueChange={setPriority}
      options={priorities}
      classNames={{ field: "w-16" }}
    />
  );
}
