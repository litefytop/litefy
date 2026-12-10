"use client";

import { useState } from "react";
import { Select } from "@/ui/skins";

const options = [
  { label: "React", value: "react" },
  { label: "Vue", value: "vue" },
  { label: "Angular", value: "angular" },
];

export default function SelectCompactDemo() {
  const [selectedValue, setSelectedValue] = useState<string>("");
  return (
    <Select
      size="compact"
      value={selectedValue}
      onValueChange={setSelectedValue}
      options={options}
      label="Technology"
    />
  );
}
