"use client";

import { useState } from "react";
import { Input } from "@/ui/skins";

export default function Demo() {
  const [value, setValue] = useState("ada@example.com");
  const invalid = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/u.test(value);

  return (
    <Input
      label="Email"
      value={value}
      onChange={(event) => setValue(event.target.value)}
      invalid={invalid}
      error={invalid ? "Enter a valid email address" : undefined}
    />
  );
}