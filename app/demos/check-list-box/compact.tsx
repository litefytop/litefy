"use client";

import { useState } from "react";
import { CheckListBox } from "@/ui/skins";

export default function Demo() {
  const [value, setValue] = useState<string[]>(["doing"]);
  return (
    <div className="flex w-full flex-col items-center">
      <CheckListBox
        size="compact"
        aria-label="Task status"
        options={[
          { label: "Todo", value: "todo" },
          { label: "Doing", value: "doing" },
          { label: "Done", value: "done" },
        ]}
        value={value}
        onChange={setValue}
      />
    </div>
  );
}
