"use client";

import { useState } from "react";
import { DropdownSelect } from "@/ui/skins";

/* 按钮触发：值常驻钮上、面板随内容变宽——顶栏 / 侧栏的切换器形态 */
const locales = [
  { label: "English", value: "en" },
  { label: "Chinese", value: "zh" },
  { label: "Japanese", value: "ja" },
];

export default function SelectDropdownDemo() {
  const [locale, setLocale] = useState<string>("en");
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
