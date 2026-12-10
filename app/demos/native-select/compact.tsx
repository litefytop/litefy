"use client";

import { useState } from "react";
import { NativeSelect } from "@/ui/skins";

const options = [
  { label: "React", value: "react" },
  { label: "Vue", value: "vue" },
  { label: "Angular", value: "angular" },
];

export default function NativeSelectCompactDemo() {
  const [selectedValue, setSelectedValue] = useState<string>("");
  return (
    <NativeSelect
      size="compact"
      value={selectedValue}
      onValueChange={setSelectedValue}
      options={options}
      label="Technology"
    />
  );
}
