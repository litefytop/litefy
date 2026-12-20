"use client";

import { useState } from "react";
import { MultiSelect, type MultiSelectOption } from "@/ui/skins";

const options: MultiSelectOption[] = [
  { label: "Apple", value: "apple", group: "Fruits" },
  { label: "Banana", value: "banana", group: "Fruits" },
  { label: "Carrot", value: "carrot", group: "Vegetables" },
  { label: "Potato", value: "potato", group: "Vegetables" },
];

export default function Demo() {
  const [value, setValue] = useState(["apple", "banana"]);
  const invalid = value.length > 2;

  return (
    <MultiSelect
      label="Categories"
      description="Invalid when more than 2 categories are selected"
      options={options}
      value={value}
      onChange={setValue}
      invalid={invalid}
      error={invalid ? "Choose up to 2 categories" : undefined}
    />
  );
}