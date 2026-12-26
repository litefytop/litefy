"use client";

import { useState } from "react";
import { ColorSwatch } from "@/ui/skins";
import { STYLE_TEMPLATES } from "@/lib/style-templates";

const OPTIONS = STYLE_TEMPLATES.map((template) => ({
  value: template.slug,
  label: template.name.zh,
  color: template.identity.light.primary,
}));

export default function Demo() {
  const [active, setActive] = useState(OPTIONS[0].value);

  return (
    <ColorSwatch
      aria-label="配色方案"
      options={OPTIONS}
      value={active}
      onValueChange={setActive}
    />
  );
}
