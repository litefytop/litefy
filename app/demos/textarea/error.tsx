"use client";

import { useState } from "react";
import { Textarea } from "@/ui/skins";

export default function Demo() {
  const [value, setValue] = useState("This message is long enough.");
  const invalid = value.length < 20;

  return (
    <Textarea
      label="Message"
      description="Invalid when shorter than 20 characters"
      value={value}
      onChange={(event) => setValue(event.target.value)}
      invalid={invalid}
      error={invalid ? "Message must be at least 20 characters" : undefined}
    />
  );
}