"use client";

import { useRef, useState } from "react";
import { Select } from "@/ui/skins";

const options = [
  { label: "React", value: "react" },
  { label: "Vue", value: "vue" },
  { label: "Svelte", value: "svelte" },
];

export default function Demo() {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [value, setValue] = useState("react");
  const invalid = value === "svelte";

  return (
    <Select
      ref={triggerRef}
      label="Framework"
      description="Invalid when Svelte is selected"
      options={options}
      value={value}
      onValueChange={(next) => {
        setValue(next);
        if (next === "svelte") {
          setTimeout(() => triggerRef.current?.blur(), 0);
        }
      }}
      invalid={invalid}
      error={invalid ? "Svelte isn't supported yet" : undefined}
    />
  );
}