"use client";

import { DropdownSelect } from "@/ui/skins";

const locales = [
  { label: "English", value: "en" },
  { label: "Chinese", value: "zh" },
  { label: "Japanese", value: "ja" },
];

export default function DropdownSelectDisabledDemo() {
  return (
    <DropdownSelect
      size="compact"
      aria-label="Language"
      defaultValue="en"
      options={locales}
      disabled
    />
  );
}
