"use client";

import { useState } from "react";
import { Password } from "@/ui/skins";

export default function Demo() {
  const [value, setValue] = useState("litefy-demo");
  const invalid = value.length < 8;

  return (
    <Password
      label="Password"
      description="Invalid when shorter than 8 characters"
      value={value}
      onChange={(event) => setValue(event.target.value)}
      invalid={invalid}
      error={invalid ? "Use at least 8 characters" : undefined}
    />
  );
}