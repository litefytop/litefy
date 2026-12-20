"use client";

import { useState } from "react";
import { NativeSelect } from "@/ui/skins";

const options = [
  {
    group: "Frontend",
    options: [
      { label: "React", value: "react" },
      { label: "Vue", value: "vue" },
      { label: "Angular", value: "angular" },
    ],
  },
  {
    group: "Backend",
    options: [
      { label: "Node.js", value: "node" },
      { label: "Python", value: "python" },
      { label: "Go", value: "go" },
    ],
  },
];

export default function NativeSelectFlatDemo() {
  const [selectedValue, setSelectedValue] = useState<string>("react");
  return (
    <NativeSelect
      value={selectedValue}
      onValueChange={setSelectedValue}
      options={options}
      label="Technology"
      variant="flat"
    />
  );
}