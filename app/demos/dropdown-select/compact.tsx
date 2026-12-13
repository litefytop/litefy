"use client";

import { useState } from "react";
import { DropdownSelect } from "@/ui/skins";

const locales = [
  { label: "English", value: "en" },
  { label: "Chinese", value: "zh" },
  { label: "Japanese", value: "ja" },
];

export default function DropdownSelectCompactDemo() {
  const [locale, setLocale] = useState("en");
  return (
    <DropdownSelect
      size="compact"
      aria-label="Language"
      value={locale}
      onValueChange={setLocale}
      options={locales}
    />
  );
}
